"use client";

const INQUIRIES = [
  { id:"1", company:"펫푸드컴퍼니(주)", name:"김대표", email:"kim@petfood.kr", qty:"10-20톤", date:"2024.07.08", status:"상담중" },
  { id:"2", company:"도그마트", name:"이지원", email:"lee@dogmart.kr", qty:"5-10톤", date:"2024.07.06", status:"견적발송" },
  { id:"3", company:"러빙펫", name:"박수진", email:"park@lovingpet.com", qty:"20-50톤", date:"2024.07.05", status:"계약완료" },
  { id:"4", company:"(주)해피독", name:"최민호", email:"choi@happydog.kr", qty:"5톤 미만", date:"2024.07.03", status:"신규" },
];

const STATUS_STYLES: Record<string, string> = {
  "신규": "bg-blue-50 text-blue-600",
  "상담중": "bg-amber-50 text-amber-600",
  "견적발송": "bg-purple-50 text-purple-600",
  "계약완료": "bg-brand-green/10 text-brand-green",
};

export default function AdminOEMPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-brand-dark">OEM 문의 관리</h1>
        <p className="text-sm text-brand-gray mt-1">접수된 OEM & Private Label 문의를 관리합니다.</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-beige text-left">
                {["회사명","담당자","이메일","희망수량","문의일","상태"].map((h)=>(
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-brand-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INQUIRIES.map((inq)=>(
                <tr key={inq.id} className="border-b border-brand-beige/60 hover:bg-brand-beige/20 transition-colors">
                  <td className="px-5 py-4 text-sm font-semibold text-brand-dark">{inq.company}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{inq.name}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{inq.email}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{inq.qty}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{inq.date}</td>
                  <td className="px-5 py-4"><span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_STYLES[inq.status]}`}>{inq.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
