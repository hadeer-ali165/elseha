import React from 'react';
import { ChevronLeft, Calendar, User, FileText } from 'lucide-react';

const PharmacySection = () => {
  const sidebarArticles = [
    {
      id: 1,
      title: "علاج آلام العضلات والشد العضلي، وأهم أدوية مرخي العضلات Muscle Pain",
      date: "27/12/2023",
      img: "https://images.unsplash.com/photo-1559839734-2b71f1e3c7e0?w=200"
    },
    {
      id: 2,
      title: "أفضل علاج لطرد البلغم سريعاً من الصدر والحلق، أفضل مذيب بلغم!",
      date: "26/12/2023",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200"
    },
    {
      id: 3,
      title: "المضادات الحيوية، أنواعها، أهميتها، وأضرارها!",
      date: "21/11/2023",
      img: "https://images.unsplash.com/photo-1471864190281-ad5f9f33d70e?w=200"
    },
    {
      id: 4,
      title: "الأعشاب الموجودة في المنزل وفوائدها لعلاج بعض الأمراض",
      date: "19/01/2023",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10" dir="rtl">
      {/* هيدر السكشن */}
      <div className="flex justify-between items-center mb-6 bg-[#fdf5f8] p-3 rounded-xl border-r-4 border-[#5b0b42]">
        <div className="flex items-center gap-2">
          <div className="bg-[#5b0b42] p-1.5 rounded text-white">
            <FileText size={20} fill="white" />
          </div>
          <h2 className="text-[#5b0b42] font-extrabold text-xl italic">الصيدلية</h2>
        </div>
        <button className="flex items-center gap-1 text-gray-500 text-xs font-bold bg-white px-4 py-2 rounded-lg shadow-sm hover:text-[#5b0b42] transition-all">
          عرض المزيد <ChevronLeft size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* --- المقال الكبير المميز (أصبح الآن الأول جهة اليمين في الشاشات الكبيرة) --- */}
        <div className="lg:col-span-7 lg:order-1 order-1">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50 h-full flex flex-col group">
            <div className="relative h-72 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
              <div className="absolute bottom-4 right-4 bg-[#5b0b42] text-white px-4 py-1.5 rounded-lg text-[10px] font-bold shadow-xl">
                 الصحة العامة
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-extrabold text-xl text-gray-800 mb-4 leading-relaxed group-hover:text-[#5b0b42] transition-colors">
                الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا
              </h3>
              <p className="text-gray-500 text-sm leading-7 mb-6 line-clamp-3 italic">
                تعتبر الأنيميا أو فقر الدم ونقص مخزون الحديد من المشاكل الصحية الشائعة التي تؤثر على طاقة الجسم وقدرته على أداء المهام اليومية...
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs text-gray-400">
                <span className="flex items-center gap-1"><User size={14} className="text-[#5b0b42]" /> مدير الموقع</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> 09/09/2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- قائمة المقالات الصغيرة (أصبحت الآن جهة اليسار في الشاشات الكبيرة) --- */}
        <div className="lg:col-span-5 lg:order-2 order-2 space-y-4">
          {sidebarArticles.map((art) => (
            <div key={art.id} className="bg-white p-3 rounded-2xl flex gap-4 border border-gray-50 shadow-sm hover:shadow-md transition-all group cursor-pointer">
              <div className="w-28 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                <img src={art.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
              </div>
              <div className="flex flex-col justify-center flex-1">
                <span className="bg-[#fdf5f8] text-[#5b0b42] text-[9px] font-bold px-2 py-0.5 rounded w-fit mb-2">الصيدلية</span>
                <h4 className="text-[12px] font-bold text-gray-800 group-hover:text-[#5b0b42] line-clamp-2 leading-relaxed">
                  {art.title}
                </h4>
                <div className="flex items-center gap-3 text-[10px] text-gray-400 mt-2">
                   <span className="flex items-center gap-1"><User size={10} /> مدير الموقع</span>
                   <span className="flex items-center gap-1"><Calendar size={10} /> {art.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default PharmacySection;