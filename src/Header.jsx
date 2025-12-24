import React, { useState } from 'react';
import { Search, Sun, Bookmark, Home, Youtube, Send, Instagram, Twitter, Facebook, Phone as WhatsApp, User, Mail, ShieldCheck, FileText, Archive, Briefcase, Pi as Pinterest, X, Menu } from 'lucide-react';
import logoImg from './assets/logo.webp'; 

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sections = [
    "الصحة الإنجابية", "الصحة النفسية", "العناية بالبشرة", 
    "العناية بالشعر", "فوائد غذائية", "الصيدلية"
  ];

  return (
    <header className="w-full font-sans" dir="rtl">
      
      {/* 1. منطقة الخلفية المارونية (#5b0b42) */}
      <div className="bg-[#5b0b42] pt-16 md:pt-20 pb-10 relative shadow-md"> 
        
        {/* الشريط الأبيض العائم (الكبسولة) - مخفي في الموبايل hidden وموجود في md فأعلى */}
        <div className="absolute top-0 left-0 right-0 hidden md:flex justify-center z-50 px-4">
          <div className="w-full max-w-6xl bg-white rounded-full h-9 flex justify-between items-center px-6 shadow-lg">
            <nav className="flex items-center text-[11px] font-bold">
              <a href="#" className="flex items-center gap-1 text-[#5b0b42] hover:opacity-80 px-3 border-l border-gray-100 transition-colors"><User size={13} className="opacity-70"/> من نحن</a>
              <a href="#" className="flex items-center gap-1 text-[#5b0b42] hover:opacity-80 px-3 border-l border-gray-100 transition-colors"><Mail size={13} className="opacity-70"/> اتصل بنا</a>
              <a href="#" className="flex items-center gap-1 text-[#5b0b42] hover:opacity-80 px-3 border-l border-gray-100 transition-colors"><ShieldCheck size={13} className="opacity-70"/> سياسة الخصوصية</a>
              <a href="#" className="flex items-center gap-1 text-[#5b0b42] hover:opacity-80 px-3 border-l border-gray-100 transition-colors"><FileText size={13} className="opacity-70"/> اتفاقية الاستخدام</a>
              <a href="#" className="flex items-center gap-1 text-[#5b0b42] hover:opacity-80 px-3 border-l border-gray-100 transition-colors"><Archive size={13} className="opacity-70"/> الأرشيف</a>
              <a href="#" className="flex items-center gap-1 text-[#5b0b42] hover:opacity-80 px-3 transition-colors"><Briefcase size={13} className="opacity-70"/> خدماتنا</a>
            </nav>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 cursor-pointer text-[#5b0b42] text-[11px] font-bold border-r pr-4 border-gray-100">
                <WhatsApp size={14} className="text-green-600" />
                <span>واتساب</span>
              </div>
              <div className="flex gap-2.5 items-center">
                 <Youtube size={15} className="text-[#5b0b42] hover:text-red-600 cursor-pointer" />
                 <Send size={14} className="text-[#5b0b42] hover:text-blue-500 cursor-pointer" />
                 <Pinterest size={15} className="text-[#5b0b42] hover:text-red-700 cursor-pointer" />
                 <Instagram size={15} className="text-[#5b0b42] hover:text-pink-600 cursor-pointer" />
                 <X size={13} className="text-[#5b0b42] hover:text-black cursor-pointer" />
                 <Facebook size={15} className="text-[#5b0b42] hover:text-blue-600 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        {/* زر المنيو للموبايل فقط - يظهر بجانب اللوجو أو في الزاوية */}
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="md:hidden absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-lg transition-all"
        >
          <Menu size={30} />
        </button>

        {/* اللوجو في المنتصف */}
        <div className="container mx-auto flex justify-center items-center mt-2">
          <img 
            src={logoImg} 
            alt="الصحة والجمال" 
            className="h-24 md:h-32 object-contain drop-shadow-lg"
          />
        </div>
      </div>

      {/* 2. شريط الأقسام السفلي */}
      <div className="bg-[#480834] text-white sticky top-0 z-40 shadow-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-14 px-4">
          
          <div className="flex items-center h-full">
            {/* أيقونة البيت */}
            <div className="bg-[#5b0b42] h-full w-14 md:w-16 flex items-center justify-center cursor-pointer hover:bg-[#6d0d4f] transition-all border-l border-white/5 shadow-md">
              <Home size={24} fill="white" />
            </div>
            
            {/* الأقسام - تختفي في الموبايل وتظهر في الديسكتوب */}
            <ul className="hidden md:flex items-center gap-9 px-10 text-[16px] font-extrabold whitespace-nowrap">
              {sections.map((sec) => (
                <li key={sec} className="cursor-pointer hover:text-pink-300 transition-colors">{sec}</li>
              ))}
            </ul>
            
            {/* كلمة بسيطة تظهر في الموبايل لملء الفراغ */}
            <span className="md:hidden mr-4 font-bold text-pink-200">الرئيسية</span>
          </div>
          
          {/* أيقونات البحث والمساعدة */}
          <div className="flex items-center gap-2 h-full border-r border-white/10 pr-4 md:pr-6">
            <div className="relative cursor-pointer p-2 hover:bg-white/10 rounded-full transition-all group">
              <Bookmark size={22} />
              <span className="absolute top-1 right-0 bg-red-600 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border border-[#480834]">0</span>
            </div>
            <div className="p-2 hover:bg-white/10 rounded-full cursor-pointer transition-all"><Sun size={22} /></div>
            <div className="p-2 hover:bg-white/10 rounded-full cursor-pointer transition-all"><Search size={22} /></div>
          </div>
        </div>
      </div>

      {/* 3. القائمة الجانبية للموبايل مع أنيميشن */}
      <div 
        className={`fixed inset-0 z-[100] transition-visibility duration-300 ${isMenuOpen ? 'visible' : 'invisible'}`}
      >
        {/* الخلفية المظلمة (Overlay) */}
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setIsMenuOpen(false)}
        ></div>

        {/* جسم القائمة (Drawer) */}
        <div 
          className={`absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl transition-transform duration-300 ease-in-out transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex flex-col h-full">
            {/* رأس القائمة */}
            <div className="p-6 bg-[#5b0b42] text-white flex justify-between items-center">
              <span className="font-bold">قائمة الأقسام</span>
              <button onClick={() => setIsMenuOpen(false)} className="hover:rotate-90 transition-transform duration-300">
                <X size={24} />
              </button>
            </div>

            {/* روابط الأقسام */}
            <div className="py-4 overflow-y-auto">
              {sections.map((sec, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="flex items-center px-6 py-4 text-gray-700 font-bold border-b border-gray-50 hover:bg-[#fdf5f8] hover:text-[#5b0b42] transition-all"
                >
                  <div className="w-2 h-2 bg-[#5b0b42] rounded-full ml-3 opacity-0 transition-opacity"></div>
                  {sec}
                </a>
              ))}
            </div>

            {/* روابط إضافية (التي كانت في الكبسولة) */}
            <div className="mt-auto p-6 bg-gray-50 grid grid-cols-2 gap-4 text-[11px] font-bold text-gray-500">
              <a href="#" className="flex items-center gap-1 hover:text-[#5b0b42]"><User size={14}/> من نحن</a>
              <a href="#" className="flex items-center gap-1 hover:text-[#5b0b42]"><Mail size={14}/> اتصل بنا</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;