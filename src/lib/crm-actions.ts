"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import type { InquiryStatus } from "@/lib/crm-constants";

export async function getCRMStats() {
  const total = await prisma.inquiry.count();
  const today = new Date(); today.setHours(0,0,0,0);
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0,0,0,0);

  const [todayCount, monthCount, newCount, negotiating, samplesSent, quotationsSent, production, completed, cancelled, revenueResult] = await Promise.all([
    prisma.inquiry.count({ where: { createdAt: { gte: today } } }),
    prisma.inquiry.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.inquiry.count({ where: { status: "NEGOTIATING" } }),
    prisma.inquiry.count({ where: { status: "SAMPLE_SENT" } }),
    prisma.inquiry.count({ where: { status: "QUOTATION_SENT" } }),
    prisma.inquiry.count({ where: { status: "PRODUCTION" } }),
    prisma.inquiry.count({ where: { status: "COMPLETED" } }),
    prisma.inquiry.count({ where: { status: "CANCELLED" } }),
    prisma.inquiry.aggregate({ _sum: { revenueEstimate: true } }),
  ]);

  return {
    total, todayCount, monthCount, newCount, negotiating: negotiating + samplesSent + quotationsSent,
    samplesSent, quotationsSent, production, completed, cancelled,
    conversionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    revenueEstimate: revenueResult._sum.revenueEstimate || 0,
  };
}

export async function getInquiries(status?: InquiryStatus) {
  const where = status ? { status } : {};
  return prisma.inquiry.findMany({
    where,
    include: { assignedTo: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getInquiry(id: string) {
  return prisma.inquiry.findUnique({
    where: { id },
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      activities: { orderBy: { createdAt: "desc" }, take: 50 },
      notes: { orderBy: { createdAt: "desc" } },
      quotations: { orderBy: { createdAt: "desc" } },
      samples: { orderBy: { createdAt: "desc" } },
    },
  });
}

export async function updateInquiryStatus(id: string, status: InquiryStatus) {
  const inquiry = await prisma.inquiry.findUnique({ where: { id } });
  if (!inquiry) throw new Error("Inquiry not found");

  await prisma.activity.create({
    data: { inquiryId: id, type: "STATUS_CHANGE", content: `${inquiry.status} → ${status}` },
  });

  const updated = await prisma.inquiry.update({ where: { id }, data: { status, updatedAt: new Date() } });

  await prisma.notification.create({
    data: {
      type: "STATUS_CHANGE", title: "문의 상태 변경",
      content: `${inquiry.companyName} 상태가 ${status}(으)로 변경되었습니다.`,
      inquiryId: id,
    },
  });

  revalidatePath("/admin/crm");
  return updated;
}

export async function assinInquiry(id: string, assignedToId: string) {
  await prisma.inquiry.update({ where: { id }, data: { assignedToId } });
  await prisma.activity.create({ data: { inquiryId: id, type: "STAFF_CHANGE", content: `담당자 변경` } });
  revalidatePath("/admin/crm");
}

export async function addNote(inquiryId: string, content: string, isInternal: boolean = true) {
  await prisma.note.create({ data: { inquiryId, content, isInternal } });
  await prisma.activity.create({ data: { inquiryId, type: "NOTE", content: "메모 추가됨" } });
  revalidatePath("/admin/crm");
}

export async function getStaff() {
  return prisma.admin.findMany({ select: { id: true, name: true, email: true, role: true } });
}

export async function seedCRMData() {
  const admin = await prisma.admin.findFirst();
  if (!admin) {
    await prisma.admin.create({
      data: { email: "admin@Dr.Vite.kr", password: "password", name: "관리자", role: "ADMIN" },
    });
  }

  const count = await prisma.inquiry.count();
  if (count > 0) return { seeded: false, message: "데이터가 이미 존재합니다" };

  const inquiries = [
    { companyName: "펫푸드컴퍼니(주)", contactPerson: "김대표", email: "kim@petfood.kr", phone: "010-1234-5678", country: "대한민국", status: "NEGOTIATING" as const, priority: "HIGH" as const, revenueEstimate: 50000000 },
    { companyName: "도그마트", contactPerson: "이지원", email: "lee@dogmart.kr", phone: "010-2345-6789", country: "대한민국", status: "QUOTATION_SENT" as const, priority: "MEDIUM" as const, revenueEstimate: 25000000 },
    { companyName: "러빙펫", contactPerson: "박수진", email: "park@lovingpet.com", phone: "010-3456-7890", country: "대한민국", status: "COMPLETED" as const, priority: "HIGH" as const, revenueEstimate: 80000000 },
    { companyName: "Tokyo Pet Ltd", contactPerson: "Yuki Tanaka", email: "yuki@tokyopet.jp", phone: "+81-3-1234-5678", country: "일본", status: "SAMPLE_SENT" as const, priority: "URGENT" as const, revenueEstimate: 120000000 },
    { companyName: "PetLove Inc.", contactPerson: "John Smith", email: "john@petlove.com", phone: "+1-213-555-0123", country: "미국", status: "NEW" as const, priority: "MEDIUM" as const, revenueEstimate: 200000000 },
    { companyName: "Gourmet Canin", contactPerson: "Marie Laurent", email: "marie@gourmetcanin.fr", phone: "+33-1-2345-6789", country: "프랑스", status: "CONTACTED" as const, priority: "LOW" as const, revenueEstimate: 75000000 },
    { companyName: "(주)해피독", contactPerson: "최민호", email: "choi@happydog.kr", phone: "010-4567-8901", country: "대한민국", status: "WAITING_CUSTOMER" as const, priority: "MEDIUM" as const, revenueEstimate: 15000000 },
    { companyName: "GreenPet Thailand", contactPerson: "Somsak", email: "somsak@greenpet.co.th", phone: "+66-2-123-4567", country: "태국", status: "PRODUCTION" as const, priority: "HIGH" as const, revenueEstimate: 45000000 },
    { companyName: "멍멍이네", contactPerson: "강호동", email: "kang@meongmeong.kr", phone: "010-5678-9012", country: "대한민국", status: "CANCELLED" as const, priority: "LOW" as const, revenueEstimate: 5000000 },
    { companyName: "PetVital GmbH", contactPerson: "Hans Mueller", email: "hans@petvital.de", phone: "+49-30-1234567", country: "독일", status: "NEW" as const, priority: "URGENT" as const, revenueEstimate: 180000000 },
  ];

  for (const data of inquiries) {
    await prisma.inquiry.create({ data });
  }

  return { seeded: true, count: inquiries.length };
}
