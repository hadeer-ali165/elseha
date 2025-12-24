// 1. استيراد المكتبات الأساسية
import React from 'react';

// 2. استيراد المكونات (تأكدي من صحة المسارات)
import NewsTicker from '../../assets/NewsTicker'; // لو NewsTicker جزء من الهيدر ممكن تشيليه من هنا
import TagsBar from './TagsBar';
import BlogCategories from './BlogCategories';
import MainContent from './MainContent';
import LatestPostsSection from './LatestPostsSection';
import SkinCareMainSection from './SkinCareMainSection';
import ReproductiveHealth from './ReproductiveHealth';
import PharmacySection from './PharmacySection';
import Blogs from './Blogs';

const Home = () => {
  return (
    /* - شيلنا الـ bg-gray-50 لأننا اعتمدنا اللون #fff7fa في App.jsx
       - عدلنا الـ padding عشان السكاشن متنزلش تحت أوي 
    */
    <div className="min-h-screen flex flex-col">
      
      {/* شريط الأخبار يفضل يكون فوق الـ main مباشرة 
          إذا كان مش موجود في App.jsx أو Header.jsx 
      */}
      {/* <NewsTicker /> */}

      <main className="flex-grow container mx-auto px-4 py-4 space-y-2">
        
        {/* سكشن الوسوم (Tags) */}
        <TagsBar />

        {/* سكشن أيقونات الأقسام (التي تظهر فيها الحركة عند الـ Hover) */}
        <BlogCategories />

        {/* ملاحظة: كان فيه TagsBar متكرر هنا وشيلناه عشان 
            التصميم يكون أنضف، إلا لو كنتِ محتاجاه فعلاً 
        */}

        {/* سكشن المقالات الرئيسي والسايد بار */}
        <MainContent />
        
        <LatestPostsSection/>
        <SkinCareMainSection/>
        <ReproductiveHealth/>
        <TagsBar/>
        <PharmacySection/>
        <Blogs/>
      </main>

      {/* الفوتر مكانه هنا مستقبلاً */}
    </div>
  );
};

export default Home;