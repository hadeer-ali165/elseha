import React from 'react';
import { 
  Send, 
  User, 
  Mail, 
  MessageSquare, 
  ExternalLink, 
  Tag, 
  Link as LinkIcon, 
  Mail as MailIcon 
} from 'lucide-react';
import TagsBar from './TagsBar';

const Blogs = () => {
  // بيانات أقسام الموقع
  const siteSections = [
    "الصحة الإنجابية", "الصحة العامة", "الصحة النفسية", 
    "الصيدلية", "العناية بالبشرة", "العناية بالشعر", "فوائد غذائية"
  ];

  // بيانات المواقع الخارجية
  const favoriteLinks = [
    { title: "فوريو لايك للتقنية", url: "#" },
    { title: "دليل مواقع كت فلاي", url: "#" },
    { title: "الخطاط والمصمم/ حمدي خويطر", url: "#" },
    { title: "متجر فوريو لايك للستلايت", url: "#" }
  ];

  return (
    <footer className="bg-[#f9f9f9] pt-12 pb-6 border-t border-gray-200" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* --- العمود الأول: أقسام الموقع --- */}
        <div>
          <div className="flex items-center gap-2 mb-6 bg-[#f2e6ee] p-2 rounded-lg border-r-4 border-[#5b0b42]">
             <div className="bg-[#5b0b42] p-1.5 rounded-full text-white">
                <Tag size={18} />
             </div>
             <h3 className="text-[#5b0b42] font-extrabold text-lg italic">أقسام الموقع</h3>
          </div>
          <div className="space-y-2">
            {siteSections.map((item, index) => (
              <a key={index} href="#" className="flex items-center justify-between bg-white border border-gray-100 p-3 rounded-lg hover:bg-[#fdf5f8] hover:border-[#5b0b42]/30 transition-all group">
                <span className="text-gray-700 font-bold text-sm group-hover:text-[#5b0b42]">{item}</span>
                <Tag size={14} className="text-gray-400 group-hover:text-[#5b0b42]" />
              </a>
            ))}
          </div>
        </div>

        {/* --- العمود الثاني: مواقع قد تعجبك --- */}
        <div>
          <div className="flex items-center gap-2 mb-6 bg-[#f2e6ee] p-2 rounded-lg border-r-4 border-[#5b0b42]">
             <div className="bg-[#5b0b42] p-1.5 rounded-full text-white">
                <LinkIcon size={18} />
             </div>
             <h3 className="text-[#5b0b42] font-extrabold text-lg italic">مواقع قد تعجبك</h3>
          </div>
          <div className="space-y-3">
            {favoriteLinks.map((link, index) => (
              <a key={index} href={link.url} className="flex items-center gap-3 bg-[#5b0b42] text-white p-3 rounded-full hover:bg-[#7a0f58] transition-all shadow-md group">
                <div className="bg-white/20 p-1.5 rounded-full">
                  <ExternalLink size={16} />
                </div>
                <span className="font-bold text-sm">{link.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* --- العمود الثالث: نموذج الاتصال --- */}
        <div>
          <div className="flex items-center gap-2 mb-6 bg-[#f2e6ee] p-2 rounded-lg border-r-4 border-[#5b0b42]">
             <div className="bg-[#5b0b42] p-1.5 rounded-full text-white">
                <MailIcon size={18} />
             </div>
             <h3 className="text-[#5b0b42] font-extrabold text-lg italic">نموذج الاتصال</h3>
          </div>
          <form className="space-y-4">
            <div className="relative">
              <label className="block text-gray-700 font-bold text-xs mb-2 mr-1 flex items-center gap-1">
                الاسم <User size={12} className="text-[#5b0b42]" />
              </label>
              <input type="text" placeholder="الاسم الأول الاسم الأخير" className="w-full p-3 bg-white border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5b0b42]/20" />
            </div>
            
            <div className="relative">
              <label className="block text-gray-700 font-bold text-xs mb-2 mr-1 flex items-center gap-1">
                البريد الإلكتروني <span className="text-red-500">*</span> <Mail size={12} className="text-[#5b0b42]" />
              </label>
              <input type="email" placeholder="example@example.com" className="w-full p-3 bg-white border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5b0b42]/20 text-left" dir="ltr" />
            </div>

            <div className="relative">
              <label className="block text-gray-700 font-bold text-xs mb-2 mr-1 flex items-center gap-1">
                نص الرسالة <span className="text-red-500">*</span> <MessageSquare size={12} className="text-[#5b0b42]" />
              </label>
              <textarea rows="4" placeholder="ضع هنا نص الرسالة التي تريد" className="w-full p-3 bg-white border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5b0b42]/20 resize-none"></textarea>
            </div>

            <button type="submit" className="w-full bg-[#5b0b42] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#7a0f58] transition-all shadow-lg">
              إرسال <Send size={16} />
            </button>
          </form>
        </div>

      </div>
<TagsBar/>
      {/* الحقوق السفلى */}
      <div className="mt-12 text-center border-t border-gray-100 pt-6">
        <p className="text-gray-400 text-xs font-bold">
          جميع الحقوق محفوظة © {new Date().getFullYear()} - مدونة الصحة والجمال
        </p>
      </div>

    </footer>
  );
};

export default Blogs;