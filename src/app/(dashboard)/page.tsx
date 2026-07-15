import { Plus, CheckSquare, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HomeDashboard() {
  return (
    <div className="space-y-6">
      {/* Tasks Section */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-4 items-center">
            <button className="px-5 py-2 rounded-full text-sm font-medium bg-[#111827] text-white">الجميع</button>
            <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-500 hover:bg-gray-50">قيد الانتظار</button>
            <button className="px-5 py-2 rounded-full text-sm font-medium text-gray-500 hover:bg-gray-50">مكتملة</button>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-50 p-1 rounded-full border border-gray-100">
              <button className="px-5 py-1.5 rounded-full text-sm font-bold bg-white shadow-sm text-gray-900">مهامي</button>
              <button className="px-5 py-1.5 rounded-full text-sm font-medium text-gray-500 flex items-center gap-2">
                المهام الموكلة إلي
                <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs">4</span>
              </button>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-colors">
              <Plus className="w-5 h-5" />
              مهمة جديدة
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
          <CheckSquare className="w-16 h-16 mb-4 text-gray-200" strokeWidth={1} />
          <p className="text-gray-400">لا توجد مهام مطابقة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Log */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm col-span-1">
          <h2 className="text-lg font-bold text-gray-900 mb-6">سجل الأنشطة</h2>
          <div className="space-y-6">
            <ActivityItem 
              user="فارس وليد الحربي"
              initials="ف"
              action="تم رفع تقرير أسبوعي لمشروع النرجس"
              date="2024-07-09T22:54:58.478Z"
            />
            <ActivityItem 
              user="أحمد القحطاني"
              initials="أ"
              action="تم تحديث نسبة إنجاز مرحلة الميدات إلى 35%"
              date="2024-07-09T22:54:58.478Z"
              icon={<Info className="w-4 h-4" />}
            />
            <ActivityItem 
              user="أحمد الشمري"
              initials="أ"
              action="تم إضافة ملاحظة جديدة على الاستشاري"
              date="2024-07-09T22:54:58.478Z"
              icon={<Info className="w-4 h-4" />}
            />
          </div>
        </div>

        {/* Ongoing Projects */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm col-span-1 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">المشاريع الجارية</h2>
            <button className="text-sm text-gray-400 hover:text-gray-600 font-medium">عرض الكل</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="text-gray-400 border-b border-gray-50">
                <tr>
                  <th className="pb-4 font-medium">اسم المشروع</th>
                  <th className="pb-4 font-medium">الإنجاز</th>
                  <th className="pb-4 font-medium text-center">المتبقي</th>
                  <th className="pb-4 font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <ProjectRow name="مشروع فلل النرجس" progress={0} remaining="منتهي" status="جاري" statusColor="green" />
                <ProjectRow name="مشروع الياسمين" progress={0} remaining="منتهي" status="متأخر" statusColor="orange" />
                <ProjectRow name="مشروع الملقا" progress={0} remaining="منتهي" status="متأخر" statusColor="orange" />
                <ProjectRow name="مشروع الاستراحة" progress={0} remaining="منتهي" status="جاري" statusColor="green" />
                <ProjectRow name="مشروع مكتب الراجحي" progress={0} remaining="منتهي" status="متأخر" statusColor="orange" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ user, initials, action, date, icon }: { user: string, initials: string, action: string, date: string, icon?: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-sm font-bold text-gray-600 flex-shrink-0">
        {icon ? icon : initials}
      </div>
      <div>
        <p className="text-sm font-bold text-gray-900 mb-1">{user} <span className="font-normal text-gray-500">{action}</span></p>
        <p className="text-xs text-gray-400">{new Date(date).toLocaleString('en-US', { hour12: false }).replace(',', '')}</p>
      </div>
    </div>
  );
}

function ProjectRow({ name, progress, remaining, status, statusColor }: { name: string, progress: number, remaining: string, status: string, statusColor: 'green' | 'orange' }) {
  return (
    <tr className="hover:bg-gray-50/50 transition-colors">
      <td className="py-4 font-bold text-gray-900">{name}</td>
      <td className="py-4">
        <div className="flex items-center gap-3">
          <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="text-xs font-bold text-gray-700">{progress}%</span>
        </div>
      </td>
      <td className="py-4 text-center text-gray-500 text-sm">{remaining}</td>
      <td className="py-4">
        <span className={cn(
          "px-3 py-1 rounded-full text-xs font-bold",
          statusColor === 'green' ? "bg-green-50 text-green-600 border border-green-100" : "bg-orange-50 text-orange-600 border border-orange-100"
        )}>
          {status}
        </span>
      </td>
    </tr>
  );
}
