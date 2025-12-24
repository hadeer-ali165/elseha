import React from 'react';
import { Heart, ChevronLeft, Calendar, User, Share2, Facebook, MessageCircle, Send } from 'lucide-react';
import TagsBar from './TagsBar';

const MainContent = () => {
  // مصفوفة تجريبية للمقالات (سيتم جلبها لاحقاً من الداتابيز)
  const articles = [
    { id: 1, title: "التهاب العصب الوركي والديسك الضابط على العصب", date: "01/04/2024", author: "مدير الموقع", img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400" },
    { id: 2, title: "الوقاية من نزلات البرد في فصل الشتاء وطرق العلاج", date: "21/11/2024", author: "مدير الموقع", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400" },
    { id: 3, title: "الأنيميا (فقر الدم) ونقص مخزون الحديد: جرس إنذار", date: "09/09/2025", author: "مدير الموقع", img: "https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=400" },
    { id: 4, title: "مشروب سحري يخلصك من دهون البطن وجرثومة المعدة", date: "21/01/2024", author: "مدير الموقع", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400" },
    { id: 5, title: "التهابات الأعصاب الطرفية وألم أسفل الظهر", date: "31/01/2024", author: "مدير الموقع", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400" },
    { id: 6, title: "أسباب طقطقة الركبة وطرق علاجها ومدى خطورتها", date: "06/02/2024", author: "مدير الموقع", img: "https://images.unsplash.com/photo-1576091160550-2173dad99901?w=400" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6" dir="rtl">
      
      {/* --- القسم الأيمن: شبكة المقالات --- */}
      <div className="flex-1">
        {/* عنوان القسم */}
        <div className="flex justify-between items-center mb-6 bg-white p-2 rounded-lg shadow-sm border-r-4 border-[#5b0b42]">
          <div className="flex items-center gap-2">
            <div className="bg-[#5b0b42] p-1.5 rounded text-white text-xs">
              <Heart size={16} fill="white" />
            </div>
            <h2 className="text-[#5b0b42] font-bold text-base md:text-lg italic">الصحة العامة</h2>
          </div>
          <button className="flex items-center gap-1 text-gray-500 text-xs font-bold border border-gray-200 px-3 py-1 rounded hover:bg-gray-50">
            عرض المزيد <ChevronLeft size={14} />
          </button>
        </div>

        {/* شبكة المقالات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((art) => (
            <div key={art.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col h-full">
              <div className="relative h-40 overflow-hidden">
                <img src={art.img} className="w-full h-full object-cover" alt="" />
                <span className="absolute bottom-2 right-2 bg-[#5b0b42] text-white text-[10px] px-2 py-0.5 rounded font-bold">الصحة العامة</span>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-[13px] text-gray-800 leading-snug mb-3 hover:text-[#5b0b42] cursor-pointer line-clamp-2">
                  {art.title}
                </h3>
                <div className="mt-auto flex items-center justify-between text-[10px] text-gray-400 border-t pt-2">
                  <div className="flex items-center gap-1"><User size={12} /> {art.author}</div>
                  <div className="flex items-center gap-1"><Calendar size={12} /> {art.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <TagsBar/>
      </div>
      {/* --- القسم الأيسر: السايد بار --- */}
      <aside className="w-full lg:w-72 flex flex-col gap-6">
        
        {/* كارت المشاركة المميزة */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=400" className="w-full h-44 object-cover" alt="" />
            <div className="absolute top-3 right-3 bg-[#5b0b42] text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
              <Heart size={10} fill="white" /> مشاركة مميزة
            </div>
          </div>
          <div className="p-4 text-center">
            <h3 className="font-bold text-[13px] text-[#5b0b42] mb-2 leading-relaxed">
              الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا
            </h3>
            <p className="text-gray-500 text-[11px] leading-5 mb-4 line-clamp-3">
              الأنيميا ليست مجرد تعب عابر، بل هي حالة طبية تستوجب الاهتمام بمخزون الحديد في الدم...
            </p>
            <div className="flex gap-2">
               <button className="flex-1 bg-[#5b0b42] text-white py-1.5 rounded text-[11px] font-bold hover:bg-[#4a0835] flex items-center justify-center gap-1">
                 متابعة القراءة <ChevronLeft size={14} />
               </button>
               <button className="bg-[#5b0b42] text-white p-2 rounded hover:opacity-90">
                 <Share2 size={14} />
               </button>
            </div>
          </div>
        </div>

        {/* كارت تابعنا على */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-center font-bold text-[#5b0b42] text-sm mb-5 relative">
            <span className="bg-white px-3 relative z-10 italic">تابعنا على</span>
            <br />
              <TagsBar/>
            <div className="absolute w-full h-[1px] bg-gray-100 top-1/2 left-0 z-0">
            </div>
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <a href="#" className="flex justify-center py-2 bg-[#3b5998] text-white rounded hover:opacity-90 transition-opacity"><Facebook size={18} /></a>
            <a href="#" className="flex justify-center py-2 bg-[#25d366] text-white rounded hover:opacity-90 transition-opacity"><MessageCircle size={18} /></a>
            <a href="#" className="flex justify-center py-2 bg-[#0088cc] text-white rounded hover:opacity-90 transition-opacity"><Send size={18} /></a>
          </div>
        </div>

      </aside>

    </div>
  );
};

export default MainContent;