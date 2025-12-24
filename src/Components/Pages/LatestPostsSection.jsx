import React from 'react';
import { ChevronLeft, Calendar, User, FileText, Share2 } from 'lucide-react';
import MainContent from './MainContent';

const LatestPostsSection = () => {
  // بيانات المقالات الكبيرة (آخر المشاركات)
  const mainArticles = [
    {
      id: 1,
      title: "الوقاية من نزلات البرد في فصل الشتاء وطرق العلاج الفعالة",
      date: "نوفمبر 21, 2024",
      author: "مدير الموقع",
      excerpt: "الوقاية من نزلات البرد في فصل الشتاء تزداد احتمالية الإصابة بنزلات البرد نتيجة التغيرات المناخية وبرودة الـ...",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
      category: "الصحة العامة"
    },
    {
      id: 2,
      title: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا",
      date: "سبتمبر 09, 2025",
      author: "مدير الموقع",
      excerpt: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا تعتبر الأنيميا، أو فقر الدم، ونقص مخزون الحديد من المشاكل الصحية الشائعة التي تؤث...",
      img: "https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=500",
      category: "الصحة العامة"
    },
    {
      id: 3,
      title: "الوقاية من نزلات البرد في فصل الشتاء وطرق العلاج الفعالة",
      date: "نوفمبر 21, 2024",
      author: "مدير الموقع",
      excerpt: "الوقاية من نزلات البرد في فصل الشتاء تزداد احتمالية الإصابة بنزلات البرد نتيجة التغيرات المناخية وبرودة الـ...",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
      category: "الصحة العامة"
    },
    {
      id: 4,
      title: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا",
      date: "سبتمبر 09, 2025",
      author: "مدير الموقع",
      excerpt: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا تعتبر الأنيميا، أو فقر الدم، ونقص مخزون الحديد من المشاكل الصحية الشائعة التي تؤث...",
      img: "https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=500",
      category: "الصحة العامة"
    },
        {
      id: 1,
      title: "الوقاية من نزلات البرد في فصل الشتاء وطرق العلاج الفعالة",
      date: "نوفمبر 21, 2024",
      author: "مدير الموقع",
      excerpt: "الوقاية من نزلات البرد في فصل الشتاء تزداد احتمالية الإصابة بنزلات البرد نتيجة التغيرات المناخية وبرودة الـ...",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
      category: "الصحة العامة"
    },
    {
      id: 2,
      title: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا",
      date: "سبتمبر 09, 2025",
      author: "مدير الموقع",
      excerpt: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا تعتبر الأنيميا، أو فقر الدم، ونقص مخزون الحديد من المشاكل الصحية الشائعة التي تؤث...",
      img: "https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=500",
      category: "الصحة العامة"
    },
    {
      id: 3,
      title: "الوقاية من نزلات البرد في فصل الشتاء وطرق العلاج الفعالة",
      date: "نوفمبر 21, 2024",
      author: "مدير الموقع",
      excerpt: "الوقاية من نزلات البرد في فصل الشتاء تزداد احتمالية الإصابة بنزلات البرد نتيجة التغيرات المناخية وبرودة الـ...",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
      category: "الصحة العامة"
    },
    {
      id: 4,
      title: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا",
      date: "سبتمبر 09, 2025",
      author: "مدير الموقع",
      excerpt: "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا تعتبر الأنيميا، أو فقر الدم، ونقص مخزون الحديد من المشاكل الصحية الشائعة التي تؤث...",
      img: "https://images.unsplash.com/photo-1579154235823-6b8373a8046d?w=500",
      category: "الصحة العامة"
    }
  ];
const hairArticles = [
    {
      id: 1,
      title: "أسباب تقصف الشعر وطرق علاجه!",
      date: "23/01/2024",
      img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400"
    },
    {
      id: 2,
      title: "12 نصيحة للحصول على شعر طويل صحي ولامع!",
      date: "15/01/2024",
      img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400"
    },
    {
      id: 3,
      title: "أفضل الزيوت الطبيعية لعلاج تساقط الشعر وتكثيفه",
      date: "05/01/2024",
      img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400"
    }
  ];
  // بيانات السايد بار (العناية بالبشرة)
  const sidebarArticles = [
    { id: 101, title: "ماسكات طبيعية لتقشير وتبييض اليدين والقدمين وإزالة الشوائب!", date: "28/01/2024", img: "https://images.unsplash.com/photo-1596462502278-27bfac4033c8?w=200" },
    { id: 102, title: "البشرة الدهنية ! Oily Skin | الأسباب، وطرق العناية", date: "09/01/2024", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200" },
    { id: 103, title: "ماسكات ووصفات طبيعية لعلاج البشرة الدهنية", date: "05/01/2024", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=200" },
    { id: 104, title: "البشرة الدهنية ! Oily Skin | الأسباب، وطرق العناية", date: "09/01/2024", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200" },
    { id: 105, title: "ماسكات ووصفات طبيعية لعلاج البشرة الدهنية", date: "05/01/2024", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=200" },
    { id: 102, title: "البشرة الدهنية ! Oily Skin | الأسباب، وطرق العناية", date: "09/01/2024", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200" },
    { id: 103, title: "ماسكات ووصفات طبيعية لعلاج البشرة الدهنية", date: "05/01/2024", img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=200" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8" dir="rtl">

      {/* الجزء الأيمن: آخر المشاركات (عرض شبكي بمقتطفات) */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6 bg-[#fdf5f8] p-2 rounded-lg border-r-4 border-[#5b0b42]">
          <div className="flex items-center gap-2">
            <div className="bg-[#5b0b42] p-1.5 rounded text-white"><FileText size={18} fill="white" /></div>
            <h2 className="text-[#5b0b42] font-extrabold text-lg italic">آخر المشاركات</h2>
          </div>
          <button className="text-gray-500 text-xs font-bold bg-white px-3 py-1 rounded shadow-sm hover:text-[#5b0b42] flex items-center gap-1">
             عرض المزيد <ChevronLeft size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mainArticles.map((art) => (
            <div key={art.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm group">
              <div className="h-56 overflow-hidden relative">
                <img src={art.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
                <span className="absolute bottom-3 right-3 bg-[#5b0b42] text-white text-[10px] px-3 py-1 rounded font-bold">{art.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-gray-800 mb-3 hover:text-[#5b0b42] cursor-pointer leading-relaxed">{art.title}</h3>
                <div className="flex items-center gap-4 text-[11px] text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><User size={12} className="text-[#5b0b42]" /> {art.author}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} className="text-[#5b0b42]" /> {art.date}</span>
                </div>
                <p className="text-gray-500 text-xs leading-6 mb-6 line-clamp-3 italic bg-gray-50 p-3 rounded-lg border-r-2 border-gray-200">
                  {art.excerpt}
                </p>
                <button className="w-full md:w-fit bg-[#fdf5f8] text-[#5b0b42] px-6 py-2 rounded-lg text-xs font-bold hover:bg-[#5b0b42] hover:text-white transition-all flex items-center justify-center gap-2">
                  متابعة القراءة <ChevronLeft size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* الجزء الأيسر: Sidebar (العناية بالبشرة - عرض رأسي مصغر) */}
      <aside className="w-full lg:w-80">
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="bg-[#fdf5f8] p-4 border-b border-gray-50 flex items-center justify-between">
            <h3 className="text-[#5b0b42] font-bold italic text-sm">العناية بالبشرة</h3>
            <FileText size={16} className="text-[#5b0b42]" />
          </div>
          
          <div className="p-4 space-y-6">
            {sidebarArticles.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="flex gap-3 mb-3">
                  <div className="w-24 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                    <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="bg-[#fdf5f8] text-[#5b0b42] text-[9px] font-bold px-2 py-0.5 rounded w-fit mb-2">العناية بالبشرة</span>
                    <h4 className="text-[12px] font-bold text-gray-800 group-hover:text-[#5b0b42] transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-50 pt-2">
                  <span className="flex items-center gap-1"><User size={10} /> مدير الموقع</span>
                  <span className="flex items-center gap-1"><Calendar size={10} /> {item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm mt-6">
      {/* هيدر السكشن باللون الماروني المميز */}
      <div className="bg-[#fdf5f8] p-4 border-b border-gray-50 flex items-center justify-between">
        <h3 className="text-[#5b0b42] font-bold italic text-sm">العناية بالشعر</h3>
        <div className="bg-[#5b0b42] p-1 rounded text-white shadow-sm">
          <FileText size={16} />
        </div>
      </div>
      
      {/* قائمة المقالات */}
      <div className="p-4 space-y-6">
        {hairArticles.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            {/* الصورة مع تأثير الـ Zoom */}
            <div className="relative h-40 rounded-xl overflow-hidden mb-3 shadow-sm">
              <img 
                src={item.img} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                alt={item.title} 
              />
              <span className="absolute bottom-2 right-2 bg-[#5b0b42] text-white text-[9px] px-2 py-0.5 rounded font-bold flex items-center gap-1">
                 <div className="w-1 h-1 bg-white rounded-full"></div>
                 العناية بالشعر
              </span>
            </div>

            {/* محتوى النص */}
            <div className="px-1">
              <h4 className="text-[13px] font-bold text-gray-800 group-hover:text-[#5b0b42] transition-colors line-clamp-2 leading-relaxed mb-2">
                {item.title}
              </h4>
              
              {/* بيانات الميتا */}
              <div className="flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-50 pt-2">
                <span className="flex items-center gap-1">
                  <User size={10} className="text-[#5b0b42]" /> مدير الموقع
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={10} className="text-[#5b0b42]" /> {item.date}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* زر عرض المزيد للقسم */}
      <button className="w-full py-3 bg-gray-50 text-[#5b0b42] text-[11px] font-bold hover:bg-[#fdf5f8] transition-colors border-t border-gray-50 flex items-center justify-center gap-1">
        عرض جميع مقالات الشعر <ChevronLeft size={14} />
      </button>
    </div>
      </aside>

    </div>
  );
};

export default LatestPostsSection;