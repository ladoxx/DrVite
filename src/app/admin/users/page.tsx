"use client";

import { Plus, Edit2, Trash2, Shield } from "lucide-react";

const USERS = [
  { id:"1", name:"관리자", email:"admin@Dr.Vite.kr", role:"슈퍼 관리자", lastLogin:"2024.07.09 14:30", status:"활성" },
  { id:"2", name:"마케팅 팀", email:"marketing@Dr.Vite.kr", role:"편집자", lastLogin:"2024.07.09 11:15", status:"활성" },
  { id:"3", name:"고객지원", email:"support@Dr.Vite.kr", role:"뷰어", lastLogin:"2024.07.08 17:45", status:"활성" },
];

export default function AdminUsersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark">사용자 관리</h1>
          <p className="text-sm text-brand-gray mt-1">관리자 계정을 추가하고 권한을 관리합니다.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-brand-green text-white rounded-xl text-sm font-bold hover:bg-brand-dark-green transition-colors shadow-lg shadow-brand-green/20">
          <Plus className="w-4 h-4" /> 사용자 추가
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-beige text-left">
                {["이름","이메일","권한","마지막 로그인","상태",""].map((h)=>(
                  <th key={h} className="px-5 py-3 text-xs font-semibold text-brand-gray uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {USERS.map((u)=>(
                <tr key={u.id} className="border-b border-brand-beige/60 hover:bg-brand-beige/20">
                  <td className="px-5 py-4 text-sm font-semibold text-brand-dark">{u.name}</td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{u.email}</td>
                  <td className="px-5 py-4"><span className="text-xs px-2 py-1 rounded-full bg-brand-beige text-brand-gray font-medium flex items-center gap-1 w-fit"><Shield className="w-3 h-3" />{u.role}</span></td>
                  <td className="px-5 py-4 text-sm text-brand-gray">{u.lastLogin}</td>
                  <td className="px-5 py-4"><span className="text-xs px-2 py-1 rounded-full bg-brand-green/10 text-brand-green font-medium">{u.status}</span></td>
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
