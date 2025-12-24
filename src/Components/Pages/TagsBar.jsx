import { Zap } from 'lucide-react';

const TagsBar = () => {
  const tags = [
    "صحية",
    "العناية بالبشرة",
    "شراء الفيتامينات والمكملات الغذائية",
    "الصحية",
    "الصحة",
    "للعلاج",
    "صحة",
    "علاج",
    "العلاج"
  ];

  return (
    /* جعلنا الخلفية شفافة هنا لتأخذ لون الصفحة الأساسي */
    <div className="w-full bg-transparent py-15" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-3">
        
        {/* كلمة اكتشاف المزيد */}
        <span className="bg-white px-4 py-1.5 rounded-md text-gray-500 text-[13px] font-bold ml-2 shadow-sm border border-gray-100">
          اكتشاف المزيد
        </span>

        {/* عرض الوسوم */}
        {tags.map((tag, index) => (
          <a
            key={index}
            href="#"
            className="flex items-center gap-2 px-4 py-1.5 bg-white border border-blue-50 rounded-full hover:shadow-md hover:border-blue-200 transition-all group shadow-sm"
          >
            {/* أيقونة البرق الزرقاء */}
            <div className="flex items-center justify-center border border-blue-400 rounded-full p-0.5">
               <Zap size={10} className="text-blue-500 fill-blue-500" />
            </div>
            
            {/* نص الوسم */}
            <span className="text-[#1a73e8] text-[13px] font-bold">
              {tag}
            </span>
          </a>
        ))}
        
      </div>
    </div>
  );
};

export default TagsBar;