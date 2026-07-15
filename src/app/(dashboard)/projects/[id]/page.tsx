import { MapPin, Image as ImageIcon, Plus, List, CalendarDays, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProjectDetails() {
  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col lg:flex-row-reverse gap-8">
        
        {/* Project Info & Stats */}
        <div className="flex-1 space-y-8">
          <div className="flex justify-between items-start">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
              جاري
            </span>
            <div className="text-right">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">مشروع فلل النرجس</h1>
              <div className="flex items-center justify-end gap-3 text-sm text-gray-500">
                <a href="#" className="text-blue-500 hover:underline">موقع المشروع</a>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  حي النرجس، الرياض
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-6 text-right">
            <div>
              <div className="text-xs text-gray-400 mb-1">مدير المشروع</div>
              <div className="flex items-center justify-end gap-2 font-medium">
                أحمد القحطاني
                <div className="w-6 h-6 rounded-full bg-gray-100 text-[10px] flex items-center justify-center font-bold text-gray-600">أ</div>
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">تاريخ البدء</div>
              <div className="font-bold text-gray-900">2024-05-01</div>
            </div>
            
            <div>
              <div className="text-xs text-gray-400 mb-1">المنفذ</div>
              <div className="font-medium text-gray-900">منتهي</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">تاريخ التسليم المتوقع</div>
              <div className="font-bold text-gray-900">2024-11-01</div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 text-right pt-4 border-t border-gray-50">
            <div>
              <div className="text-xs text-gray-400 mb-1">نسبة الإنجاز</div>
              <div className="font-bold text-xl text-gray-900">24%</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">السيولة المتوفرة</div>
              <div className="font-bold text-xl text-green-600">0 ر.س</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">الدفعات المستلمة</div>
              <div className="font-bold text-xl text-gray-900">5,362,500 ر.س</div>
            </div>
            <div>
              <div className="text-xs text-gray-400 mb-1">ميزانية المشروع</div>
              <div className="font-bold text-xl text-gray-900">8,250,000 ر.س</div>
            </div>
          </div>
        </div>

        {/* Project Image Placeholder */}
        <div className="lg:w-80 w-full bg-gray-50 rounded-xl border border-gray-100 flex flex-col items-center justify-center relative min-h-[300px]">
          <ImageIcon className="w-12 h-12 text-gray-300 mb-2" strokeWidth={1} />
          <span className="text-sm text-gray-400">لا توجد صورة</span>
          <div className="absolute bottom-4 left-4 bg-gray-900/40 backdrop-blur text-white text-xs px-3 py-1 rounded-full font-medium">
            1 / 1
          </div>
        </div>

      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <Tab active>متابعة المشروع</Tab>
        <Tab>الجدول الزمني</Tab>
        <Tab>الميزانية</Tab>
        <Tab>المستندات</Tab>
        <Tab>التقارير</Tab>
        <Tab>النشاط</Tab>
      </div>

      {/* Tracking Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center bg-white rounded-lg p-1 border border-gray-100 shadow-sm">
            <button className="px-4 py-1.5 text-sm font-bold flex items-center gap-2 bg-gray-50 rounded-md text-gray-900"><List className="w-4 h-4" /> قائمة</button>
            <button className="px-4 py-1.5 text-sm font-medium flex items-center gap-2 text-gray-500 hover:bg-gray-50 rounded-md"><CalendarDays className="w-4 h-4" /> شهري</button>
            <button className="px-4 py-1.5 text-sm font-medium flex items-center gap-2 text-gray-500 hover:bg-gray-50 rounded-md"><Calendar className="w-4 h-4" /> سنوي</button>
          </div>
          
          <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-colors">
            <Plus className="w-5 h-5" />
            مرحلة جديدة
          </button>
        </div>

        <div className="space-y-4">
          <PhaseCard 
            title="مرحلة الحفر والردم"
            weight={5}
            progress={100}
            tasks="3/3 مهام"
            color="bg-blue-500"
          />
          <PhaseCard 
            title="مرحلة القواعد"
            weight={10}
            progress={100}
            tasks="3/3 مهام"
            color="bg-purple-500"
          />
        </div>
      </div>
    </div>
  );
}

function Tab({ children, active }: { children: React.ReactNode, active?: boolean }) {
  return (
    <button className={cn(
      "px-6 py-4 text-sm font-bold border-b-2 transition-colors",
      active 
        ? "border-gray-900 text-gray-900" 
        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
    )}>
      {children}
    </button>
  );
}

function PhaseCard({ title, weight, progress, tasks, color }: { title: string, weight: number, progress: number, tasks: string, color: string }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("w-3 h-3 rounded", color)}></div>
          <h3 className="font-bold text-gray-900">{title}</h3>
          <span className="text-xs text-gray-400">الوزن: {weight}%</span>
        </div>
        {/* Expand Icon Placeholder */}
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <span className="font-bold text-gray-900 w-12">{progress}%</span>
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className={cn("h-full", color === 'bg-blue-500' ? 'bg-[#111827]' : 'bg-[#111827]')} style={{ width: `${progress}%` }}></div>
        </div>
        <span className="text-gray-500">{tasks}</span>
      </div>
    </div>
  );
}
