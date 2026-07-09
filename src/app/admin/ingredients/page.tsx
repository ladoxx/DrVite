"use client";

import { Plus, Edit2, Trash2, Leaf } from "lucide-react";

const INGREDIENTS = [
  { id: "1", name: "완두콩 단백질", origin: "북미 (Non-GMO)", protein: "85%", status: "사용중" },
  { id: "2", name: "현미 & 귀리", origin: "국내산 / 유기농", protein: "12%", status: "사용중" },
  { id: "3", name: "아마씨", origin: "캐나다 (유기농)", protein: "18%", status: "사용중" },
  { id: "4", name: "블루베리 & 크랜베리", origin: "미국 (야생)", protein: "2%", status: "사용중" },
  { id: "5", name: "고구마 & 당근", origin: "국내산 (무농약)", protein: "6%", status: "사용중" },
  { id: "6", name: "해바라기씨 오일", origin: "유럽 (고올레산)", protein: "0%", status: "사용중" },
];

export default function AdminIngredientsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">원료 관리</h1>
          <p className="text-sm text-brand-gray mt-1">원료 정보를 수정하고 관리할 수 있습니다.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
          <Plus className="w-4 h-4" /> 원료 추가
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-beige text-left">
                {["원료명", "원산지", "단백질 함량", "상태", ""].map((h) => (
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-brand-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INGREDIENTS.map((ing) => (
                <tr key={ing.id} className="border-b border-brand-beige/60 hover:bg-brand-beige/20 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-green/10 flex items-center justify-center"><Leaf className="w-4 h-4 text-brand-green" /></div>
                      <span className="text-sm font-semibold text-brand-dark">{ing.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{ing.origin}</td>
                  <td className="px-5 py-4 text-sm font-semibold text-brand-green">{ing.protein}</td>
                  <td className="px-5 py-4"><span className="text-xs px-2 py-1 rounded-full bg-brand-green/10 text-brand-green font-medium">{ing.status}</span></td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-brand-beige text-brand-gray"><Edit2 className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-brand-gray hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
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
