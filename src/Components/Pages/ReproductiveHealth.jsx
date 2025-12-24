import React from 'react';
import { ChevronLeft, Calendar, User, FileText } from 'lucide-react';

const ReproductiveHealth = () => {
  const articles = [
    {
      id: 1,
      title: "طريقة بناء العلاقات الاجتماعية لطفلك خلال العام الأول من عمره",
      date: "23/01/2024",
      author: "مدير الموقع",
      img: "https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=400"
    },
    {
      id: 2,
      title: "تقرير هام: الأدوية المسموحة والأدوية الممنوعة خلال فترة الحمل والرضاعة",
      date: "01/12/2019",
      author: "مدير الموقع",
      img: "https://images.unsplash.com/photo-1559839734-2b71f1e3c7e0?w=400"
    },
    {
      id: 3,
      title: "تناول الرضع للبيض والفول السوداني يقي من الحساسية",
      date: "30/10/2016",
      author: "مدير الموقع",
      img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10" dir="rtl">
      {/* هيدر السكشن */}
      <div className="flex justify-between items-center mb-8 bg-[#fdf5f8] p-3 rounded-xl border-r-4 border-[#5b0b42]">
        <div className="flex items-center gap-2">
          <div className="bg-[#5b0b42] p-1.5 rounded text-white shadow-md">
            <FileText size={20} fill="white" />
          </div>
          <h2 className="text-[#5b0b42] font-extrabold text-xl italic">الصحة الإنجابية</h2>
        </div>
        <button className="flex items-center gap-1 text-gray-500 text-xs font-bold bg-white px-4 py-2 rounded-lg shadow-sm hover:text-[#5b0b42] transition-all">
          عرض المزيد <ChevronLeft size={16} />
        </button>
      </div>

      {/* شبكة الكروت الرأسية */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((art) => (
          <div key={art.id} className="relative group h-[450px] rounded-3xl overflow-hidden shadow-lg cursor-pointer">
            {/* الصورة الأساسية */}
            <img 
              src={art.img} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt={art.title} 
            />
            
            {/* التراكب اللوني (Overlay) لضمان وضوح النص */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#5b0b42]/90 via-[#5b0b42]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

            {/* المحتوى النصي فوق الصورة */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full text-white">
              {/* التاج الصغير */}
              <div className="mb-3 bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-lg text-[10px] font-bold border border-white/30">
                الصحة الإنجابية
              </div>

              {/* العنوان */}
              <h3 className="text-lg font-bold leading-relaxed mb-4 group-hover:text-pink-200 transition-colors">
                {art.title}
              </h3>

              {/* بيانات الميتا */}
              <div className="flex items-center justify-between text-[11px] font-medium border-t border-white/20 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <User size={12} />
                  </div>
                  <span>{art.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  <span>{art.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReproductiveHealth;