import React from 'react';
import { ChevronLeft, Calendar, User, FileText, Bookmark } from 'lucide-react';

const SkinCareMainSectionReversed = () => {
  // المقالات الصغيرة (التي ستصبح في المنتصف أو اليسار)
  const middleArticles = [
    { id: 1, title: "البشرة الدهنية ! Oily Skin | الأسباب، وطرق العناية", date: "09/01/2024", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200" },
    { id: 2, title: "ماسكات ووصفات طبيعية لعلاج البشرة الدهنية!", date: "08/01/2024", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=200" },
    { id: 3, title: "طريقة علاج الهالات الداكنة والانتفاخات تحت العين", date: "03/01/2024", img: "https://images.unsplash.com/photo-1590439471364-192aa70bd0b5?w=200" },
    { id: 4, title: "كيف يمكن التخلص من ظهور السيلوليت بالجسم؟", date: "03/01/2024", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=200" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir="rtl">
      {/* هيدر السكشن */}
      <div className="flex justify-between items-center mb-6 bg-[#fdf5f8] p-3 rounded-xl border-r-4 border-[#5b0b42]">
        <div className="flex items-center gap-2">
          <div className="bg-[#5b0b42] p-1.5 rounded text-white shadow-sm">
            <FileText size={20} fill="white" />
          </div>
          <h2 className="text-[#5b0b42] font-extrabold text-xl italic">العناية بالبشرة</h2>
        </div>
        <button className="flex items-center gap-1 text-gray-500 text-xs font-bold bg-white px-4 py-2 rounded-lg shadow-sm hover:text-[#5b0b42] transition-all">
          عرض المزيد <ChevronLeft size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* --- 1. اليمين: المقال الكبير المميز (أصبح هو الأول) --- */}
        <div className="lg:col-span-4 order-1">
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-50 h-full flex flex-col group">
            <div className="relative h-64 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
              <div className="absolute top-4 right-4 bg-[#5b0b42] text-white px-4 py-1.5 rounded-full text-[10px] font-bold shadow-lg">
                مقال مميز
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-extrabold text-lg text-gray-800 mb-4 leading-relaxed group-hover:text-[#5b0b42] transition-colors">
                ماسكات طبيعية لتقشير وتبييض اليدين والقدمين وإزالة الشوائب!
              </h3>
              <p className="text-gray-500 text-sm leading-7 mb-6 line-clamp-4 italic">
                إذا كنتِ تعانين من حساسية البشرة وتتعرضين لاحتمال امتصاص الشمس بشكل زائد، قد تجدين أن يديكِ يمكن أن تتأثرا وتظهرا بلون داكن...
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50 text-xs text-gray-400">
                <span className="flex items-center gap-1"><User size={14} className="text-[#5b0b42]" /> مدير الموقع</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> 28/01/2024</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- 2. الوسط: قائمة المقالات المتوسطة --- */}
        <div className="lg:col-span-5 order-2 space-y-4">
          {middleArticles.map((art) => (
            <div key={art.id} className="bg-white p-3 rounded-2xl flex gap-4 border border-gray-50 shadow-sm hover:shadow-md transition-all group cursor-pointer">
              <div className="w-24 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img src={art.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="bg-[#fdf5f8] text-[#5b0b42] text-[9px] font-bold px-2 py-0.5 rounded w-fit mb-2">العناية بالبشرة</span>
                <h4 className="text-[12px] font-bold text-gray-800 group-hover:text-[#5b0b42] line-clamp-2 leading-snug">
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

        {/* --- 3. اليسار: السايد بار الصغير (أصبح هو الأخير) --- */}
        <div className="lg:col-span-3 order-3 space-y-6">
           <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 h-full">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-50">
                <Bookmark size={16} className="text-[#5b0b42]" fill="#5b0b42" />
                <h3 className="text-[#5b0b42] font-bold text-sm italic">فوائد تهمك</h3>
              </div>
              <div className="group cursor-pointer">
                <div className="relative h-40 rounded-xl overflow-hidden mb-3">
                  <img src="https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                </div>
                <h4 className="text-[13px] font-bold text-gray-800 leading-relaxed group-hover:text-[#5b0b42]">مشروب سحري يخلصك من دهون البطن وجرثومة المعدة</h4>
                <p className="text-[11px] text-gray-400 mt-3 line-clamp-2">تعرف على المكونات الطبيعية التي تساعدك في تحسين الهضم...</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default SkinCareMainSectionReversed;