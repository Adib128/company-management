import { Plus, Upload, Search, Folder, FileText, Image as ImageIcon } from "lucide-react";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Upload className="w-4 h-4" /> رفع ملف
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors">
            <Plus className="w-5 h-5" />
            إضافة ملف أو مجلد
          </button>
        </div>
        
        <div className="text-right">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">أوراق الشركة</h1>
          <p className="text-sm text-gray-500">جميع المستندات الرسمية والتراخيص والوثائق الخاصة بالشركة</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <div className="w-48">
            <select className="w-full bg-gray-50 border border-gray-200 text-gray-700 py-2.5 px-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 text-right appearance-none" dir="rtl">
              <option>الكل</option>
              <option>مجلدات</option>
              <option>ملفات</option>
            </select>
          </div>
          <div className="flex-1 max-w-md relative">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="البحث في الملفات..." 
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 py-2.5 pl-4 pr-10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 text-right"
              dir="rtl"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="text-gray-400 border-b border-gray-100 bg-white">
              <tr>
                <th className="py-4 px-6 font-medium w-32">الحجم</th>
                <th className="py-4 px-6 font-medium w-32 text-center">عدد العناصر</th>
                <th className="py-4 px-6 font-medium w-32 text-center">النوع</th>
                <th className="py-4 px-6 font-medium">الاسم</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <FolderRow name="التراخيص والسجلات" desc="جميع تراخيص الشركة والسجلات الرسمية" />
              <FolderRow name="العقود والاتفاقيات" desc="العقود مع العملاء والموردين والشركاء" />
              <FolderRow name="الملفات المالية والمحاسبية" desc="التقارير المالية والإقرارات الضريبية" />
              <FolderRow name="الملفات الإدارية" desc="الخطابات والمراسلات الإدارية" />
              <FolderRow name="شهادات الجودة والتصنيفات" desc="شهادات الجودة والتصنيفات والموافقات" />
              
              {/* File Row Example */}
              <tr className="hover:bg-gray-50/50 group cursor-pointer transition-colors">
                <td className="py-4 px-6 text-gray-500 font-medium" dir="ltr">2.4 MB</td>
                <td className="py-4 px-6 text-center text-gray-400">-</td>
                <td className="py-4 px-6 text-center">
                  <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded">PDF</span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4 justify-end">
                    <div className="text-right">
                      <div className="font-bold text-gray-900">السجل التجاري.pdf</div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-500 shrink-0 group-hover:scale-105 transition-transform">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

function FolderRow({ name, desc }: { name: string, desc: string }) {
  return (
    <tr className="hover:bg-gray-50/50 group cursor-pointer transition-colors">
      <td className="py-4 px-6 text-gray-400">-</td>
      <td className="py-4 px-6 text-center text-gray-500 text-xs">0 عناصر</td>
      <td className="py-4 px-6 text-center">
        <span className="text-xs font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded">مجلد</span>
      </td>
      <td className="py-4 px-6">
        <div className="flex items-center gap-4 justify-end">
          <div className="text-right">
            <div className="font-bold text-gray-900">{name}</div>
            <div className="text-xs text-gray-400 mt-0.5">{desc}</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shrink-0 group-hover:scale-105 transition-transform">
            <Folder className="w-5 h-5 fill-blue-100" />
          </div>
        </div>
      </td>
    </tr>
  );
}
