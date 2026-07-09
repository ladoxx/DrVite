"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getImpactData() {
  const [org, shelters, gallery, settings] = await Promise.all([
    prisma.welfareOrg.findFirst({ where: { published: true } }),
    prisma.shelter.findMany({ where: { published: true }, include: { images: { orderBy: { sortOrder: "asc" } } }, orderBy: { sortOrder: "asc" } }),
    prisma.impactGallery.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    prisma.impactSettings.findFirst(),
  ]);
  return { org, shelters, gallery, settings };
}

export async function getWelfareOrg() {
  return prisma.welfareOrg.findFirst();
}

export async function saveWelfareOrg(data: { name: string; description: string; logo: string; coverImage: string; website: string; published: boolean }) {
  const existing = await prisma.welfareOrg.findFirst();
  if (existing) {
    await prisma.welfareOrg.update({ where: { id: existing.id }, data });
  } else {
    await prisma.welfareOrg.create({ data });
  }
  revalidatePath("/admin/impact");
}

export async function getShelters() {
  return prisma.shelter.findMany({ include: { images: { orderBy: { sortOrder: "asc" } } }, orderBy: { sortOrder: "asc" } });
}

export async function saveShelter(data: { id?: string; name: string; location: string; description: string; coverImage: string; published: boolean }) {
  if (data.id) {
    await prisma.shelter.update({ where: { id: data.id }, data: { name: data.name, location: data.location, description: data.description, coverImage: data.coverImage, published: data.published } });
  } else {
    const count = await prisma.shelter.count();
    await prisma.shelter.create({ data: { ...data, sortOrder: count + 1 } });
  }
  revalidatePath("/admin/impact");
}

export async function deleteShelter(id: string) {
  await prisma.shelter.delete({ where: { id } });
  revalidatePath("/admin/impact");
}

export async function addShelterImage(shelterId: string, url: string, caption: string) {
  const count = await prisma.shelterImage.count({ where: { shelterId } });
  await prisma.shelterImage.create({ data: { shelterId, url, caption, sortOrder: count + 1 } });
  revalidatePath("/admin/impact");
}

export async function deleteShelterImage(id: string) {
  await prisma.shelterImage.delete({ where: { id } });
  revalidatePath("/admin/impact");
}

export async function getGallery() {
  return prisma.impactGallery.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function addGalleryImage(url: string, caption: string) {
  const count = await prisma.impactGallery.count();
  await prisma.impactGallery.create({ data: { url, caption, sortOrder: count + 1 } });
  revalidatePath("/admin/impact");
}

export async function deleteGalleryImage(id: string) {
  await prisma.impactGallery.delete({ where: { id } });
  revalidatePath("/admin/impact");
}

export async function updateGallerySort(ids: string[]) {
  for (let i = 0; i < ids.length; i++) {
    await prisma.impactGallery.update({ where: { id: ids[i] }, data: { sortOrder: i + 1 } });
  }
  revalidatePath("/admin/impact");
}

export async function saveImpactSettings(data: { heroTitle: string; heroSubtitle: string; supportMessage: string; published: boolean }) {
  const existing = await prisma.impactSettings.findFirst();
  if (existing) {
    await prisma.impactSettings.update({ where: { id: existing.id }, data });
  } else {
    await prisma.impactSettings.create({ data });
  }
  revalidatePath("/admin/impact");
}

export async function seedImpactData() {
  const existing = await prisma.welfareOrg.findFirst();
  if (existing) return { seeded: false };

  await prisma.welfareOrg.create({
    data: { name: "한국동물보호연합", description: "유기견 보호와 동물 권리 증진을 위해 2005년부터 활동해 온 공식 동물 보호 단체입니다.", logo: "", coverImage: "", website: "https://example.org", published: true },
  });

  await prisma.shelter.create({
    data: { name: "행복한 유기견 센터", location: "서울특별시 강북구", description: "100마리 이상의 유기견을 보호하고 있는 서울 최대 유기견 보호소입니다.", coverImage: "", published: true, sortOrder: 1,
      images: { create: [{ url: "", caption: "급여 시간", sortOrder: 1 }, { url: "", caption: "산책 시간", sortOrder: 2 }] }
    },
  });

  await prisma.shelter.create({
    data: { name: "제주 동물 쉼터", location: "제주특별자치도", description: "제주도에서 버려진 유기견들을 구조하고 보호하는 비영리 쉼터입니다.", coverImage: "", published: true, sortOrder: 2 },
  });

  await prisma.shelter.create({
    data: { name: "부산 유기견 보호소", location: "부산광역시 해운대구", description: "부산 지역 유기견 구조와 입양을 연결하는 보호소입니다.", coverImage: "", published: true, sortOrder: 3 },
  });

  await prisma.impactGallery.createMany({
    data: [{ url: "", caption: "사료 배달 현장", sortOrder: 1 }, { url: "", caption: "봉사 활동", sortOrder: 2 }, { url: "", caption: "보호소 방문", sortOrder: 3 }, { url: "", caption: "강아지 식사 시간", sortOrder: 4 }],
  });

  await prisma.impactSettings.create({
    data: { heroTitle: "Our Impact", heroSubtitle: "건강한 사료로 반려견의 삶을 변화시킵니다", supportMessage: "Dr.Vite 수익의 일부는 유기견 보호소와 동물 복지 단체에 기부됩니다.", published: true },
  });

  return { seeded: true };
}
