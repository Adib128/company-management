import { Plus, ChevronLeft, ChevronRight, MapPin, Briefcase } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end">
        <button className="bg-[#111827] hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-colors">
          <Plus className="w-5 h-5" />
          إضافة موعد
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Schedule View (Right Side in RTL) */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-8 text-right">الجمعة، 10 يوليو 2026</h2>
          
          <div className="space-y-4">
            {/* Appointment Item */}
            <div className="flex gap-6 items-start border border-gray-100 rounded-2xl p-6 relative overflow-hidden bg-white hover:border-gray-200 transition-colors">
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500"></div>
              
              <div className="flex flex-col items-center justify-center min-w-[60px] border-l border-gray-100 pl-6">
                <span className="font-bold text-gray-900 text-lg">12:00</span>
                <span className="text-xs text-gray-400">13:00</span>
              </div>
              
              <div className="flex-1 text-right">
                <h3 className="font-bold text-gray-900 text-lg mb-1">للا</h3>
              </div>
            </div>

            {/* Appointment Item */}
            <div className="flex gap-6 items-start border border-gray-100 rounded-2xl p-6 relative overflow-hidden bg-white hover:border-gray-200 transition-colors">
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500"></div>
              
              <div className="flex flex-col items-center justify-center min-w-[60px] border-l border-gray-100 pl-6">
                <span className="font-bold text-gray-900 text-lg">13:00</span>
                <span className="text-xs text-gray-400">14:00</span>
              </div>
              
              <div className="flex-1 text-right space-y-2">
                <h3 className="font-bold text-gray-900 text-lg">اجتماع متابعة مشروع الياسمين</h3>
                <div className="flex items-center justify-end gap-4 text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> مشروع الياسمين</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> الموقع</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Sidebar (Left Side in RTL) */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Mini Calendar */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900">يوليو 2026</h3>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-gray-50 rounded text-gray-400 hover:text-gray-600"><ChevronRight className="w-4 h-4" /></button>
                <button className="p-1 hover:bg-gray-50 rounded text-gray-400 hover:text-gray-600"><ChevronLeft className="w-4 h-4" /></button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-y-4 text-center text-xs mb-4">
              <div className="text-gray-400">ح</div>
              <div className="text-gray-400">ن</div>
              <div className="text-gray-400">ث</div>
              <div className="text-gray-400">ر</div>
              <div className="text-gray-400">خ</div>
              <div className="text-gray-400">ج</div>
              <div className="text-gray-400">س</div>
            </div>
            
            {/* Note: This is a static mock to match the visual representation */}
            <div className="grid grid-cols-7 gap-y-4 text-center text-sm font-medium text-gray-600">
              <div className="text-gray-300">28</div><div className="text-gray-300">29</div><div className="text-gray-300">30</div><div>1</div><div>2</div><div>3</div><div>4</div>
              <div>5</div><div>6</div><div>7</div><div>8</div><div>9</div>
              <div className="relative flex justify-center items-center">
                <span className="w-8 h-8 flex items-center justify-center bg-[#111827] text-white rounded-full">10</span>
                <span className="absolute bottom-[-6px] w-1 h-1 bg-green-500 rounded-full"></span>
              </div>
              <div>11</div>
              <div>12</div><div>13</div><div>14</div><div>15</div><div>16</div><div>17</div><div>18</div>
              <div>19</div><div>20</div><div>21</div><div>22</div><div>23</div><div>24</div><div>25</div>
              <div>26</div><div>27</div><div>28</div><div>29</div><div>30</div><div>31</div><div className="text-gray-300">1</div>
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 text-right">تصنيف التقويم</h3>
            
            <div className="space-y-4 text-right">
              <label className="flex items-center justify-end gap-3 cursor-pointer group">
                <span className="text-sm font-bold text-gray-900">جميع المواعيد</span>
                <div className="w-4 h-4 rounded-full border-2 border-gray-300 bg-gray-500 flex items-center justify-center">
                </div>
              </label>
              
              <label className="flex items-center justify-end gap-3 cursor-pointer group">
                <span className="text-sm font-medium text-gray-500">مواعيد الاجتماعات</span>
                <div className="w-4 h-4 rounded-full border-2 border-gray-200"></div>
              </label>
              
              <label className="flex items-center justify-end gap-3 cursor-pointer group">
                <span className="text-sm font-medium text-gray-500">مواعيدي الشخصية</span>
                <div className="w-4 h-4 rounded-full border-2 border-gray-200"></div>
              </label>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
