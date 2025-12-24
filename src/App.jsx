import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import NewsTicker from './assets/NewsTicker';
import Home from './Components/Pages/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#fff7fa]">
        {/* الهيدر ثابت في كل الصفحات */}
        <Header />
        <NewsTicker/>
        {/* هنا المحتوى اللي بيتغير حسب اللينك */}
        <Routes>
           <Route path="/" element={<Home/>} /> 
          {/* هنا هنضيف طرق تانية زي صفحة المقال لاحقاً */}
        </Routes>

        {/* Footer (تقدري تعمليه لاحقاً) */}
      </div>
    </Router>
  );
}

export default App;