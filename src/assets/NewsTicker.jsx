import { Newspaper, FileText } from 'lucide-react';

const NewsTicker = () => {
  const newsItems = [
    "الأنيميا (فقر الدم)، ونقص مخزون الحديد: جرس إنذار صامت في أجسادنا",
    "الوقاية من نزلات البرد في فصل الشتاء وطرق العلاج الفعّالة",
    "التهاب العصب الوركي والديسك الضاغط على العصب: الأسباب والحلول",
    "نصائح للعناية بالبشرة في الأجواء الجافة والباردة"
  ];

  return (
    <div className="w-full bg-[#f3edf0] border-b border-gray-200 h-10 flex items-center overflow-hidden" dir="rtl">
      <div className="w-full flex items-center h-full">
        
        {/* الجزء الثابت: أيقونة الأخبار الرئيسية */}
        <div className="bg-[#5b0b42] h-full px-4 flex items-center gap-2 text-white relative z-10 shadow-[5px_0_15px_rgba(0,0,0,0.1)]">
          <Newspaper size={18} />
          {/* المثلث الصغير في طرف العنوان */}
          <div className="absolute left-[-10px] top-0 bottom-0 w-0 h-0 border-y-[20px] border-y-transparent border-r-[10px] border-[#5b0b42]"></div>
        </div>

        {/* الجزء المتحرك: الروابط مع الأيقونة الجديدة */}
        <div className="flex-1 overflow-hidden relative h-full flex items-center">
          <div className="flex animate-ticker whitespace-nowrap gap-12 items-center">
            {newsItems.map((news, index) => (
              <a 
                key={index} 
                href="#" 
                className="flex items-center gap-2 text-[14px] font-bold text-[#5b0b42] hover:underline transition-all"
              >
                {/* استبدال النقطة بالأيقونة المطلوبة */}
                <div className="bg-[#5b0b42] p-1 rounded-sm text-white flex items-center justify-center">
                  <FileText size={12} fill="white" />
                </div>
                {news}
              </a>
            ))}
            
            {/* تكرار للعنصر لضمان انسيابية الحركة بدون تقطيع */}
            {newsItems.map((news, index) => (
              <a 
                key={`dup-${index}`} 
                href="#" 
                className="flex items-center gap-2 text-[14px] font-bold text-[#5b0b42] hover:underline"
              >
                <div className="bg-[#5b0b42] p-1 rounded-sm text-white flex items-center justify-center">
                  <FileText size={12} fill="white" />
                </div>
                {news}
              </a>
            ))}
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        .animate-ticker {
          display: flex;
          animation: ticker 35s linear infinite;
        }
        .animate-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;