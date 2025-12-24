import React from 'react';
import { Utensils, Pill, Apple, Brain, Baby, UserCircle, HeartPulse, Sparkles, Tag } from 'lucide-react';

const categories = [
  { id: 1, title: 'وصفات المطبخ', icon: <Utensils size={40} /> },
  { id: 2, title: 'الصيدلية', icon: <Pill size={40} /> },
  { id: 3, title: 'نصائح غذائية', icon: <Apple size={40} /> },
  { id: 4, title: 'الصحة النفسية', icon: <Brain size={40} /> },
  { id: 5, title: 'الصحة الإنجابية', icon: <Baby size={40} /> },
  { id: 6, title: 'العناية بالشعر', icon: <UserCircle size={40} /> },
  { id: 7, title: 'الصحة العامة', icon: <HeartPulse size={40} /> },
  { id: 8, title: 'العناية بالبشرة', icon: <Sparkles size={40} /> },
];

const BlogCategories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10" dir="rtl">
      
      {/* العنوان العلوي للسكشن */}
      <div className="flex items-center gap-2 mb-8 bg-[#f9f1f5] w-fit px-6 py-2 rounded-l-full border-r-4 border-[#5b0b42]">
        <span className="text-[#5b0b42] font-extrabold text-xl">أهم أقسام المدونة</span>
        <Tag className="text-[#5b0b42] rotate-90" size={24} />
      </div>

      {/* شبكة الكروت */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <div 
            key={cat.id}
            className="group relative bg-white border border-gray-100 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-500 shadow-sm h-48"
          >
            {/* الخلفية اللي بتطلع من تحت (Layer) */}
            <div className="absolute inset-0 bg-[#5b0b42] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>

            {/* الأيقونة */}
            <div className="relative z-10 text-[#5b0b42] group-hover:text-white transition-colors duration-500 mb-4">
              {cat.icon}
            </div>

            {/* اسم القسم */}
            <h3 className="relative z-10 text-gray-800 group-hover:text-white transition-colors duration-500 font-bold text-lg text-center">
              {cat.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogCategories;