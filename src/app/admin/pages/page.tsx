"use client";

import { Edit2, Eye } from "lucide-react";

const PAGES = [
  { id: "1", name: "홈페이지", route: "/", sections: "12 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "2", name: "제품 상세", route: "/products", sections: "10 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "3", name: "원료 정보", route: "/ingredients", sections: "3 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "4", name: "인증서", route: "/certificates", sections: "2 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "5", name: "OEM / B2B", route: "/b2b", sections: "6 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "6", name: "회사 소개", route: "/company", sections: "8 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "7", name: "문의하기", route: "/contact", sections: "3 섹션", updated: "2024.07.09", status: "게시됨" },
  { id: "8", name: "구매처", route: "/buy", sections: "2 섹션", updated: "2024.07.09", status: "게시됨" },
];

export default function AdminPagesPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-brand-dark">페이지 관리</h1>
        <p className="text-sm text-brand-gray mt-1">각 페이지의 섹션을 편집하고 상태를 관리합니다.</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-beige text-left">
                {["페이지명","경로","섹션","수정일","상태",""].map((h)=>(
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-brand-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PAGES.map((p)=>(
                <tr key={p.id} className="border-b border-brand-beige/60 hover:bg-brand-beige/20">
                  <td className="px-5 py-4 text-sm font-semibold text-brand-dark">{p.name}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray font-mono">{p.route}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{p.sections}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{p.updated}</td>
                  <td className="px-5 py-4"><span className="text-xs px-2 py-1 rounded-full bg-brand-green/10 text-brand-green font-medium">{p.status}</span></td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <a href={p.route} target="_blank" className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray" title="미리보기"><Eye className="w-4 h-4" /></a>
                      <button className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray" title="편집"><Edit2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
