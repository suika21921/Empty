import React, { useState } from 'react';
import OrderForm from './components/OrderForm';
import SetupGuide from './components/SetupGuide';
import OrderList from './components/OrderList';
import { Coffee, Settings, List } from 'lucide-react';
import { scriptUrl as defaultGasUrl } from './services/api';


export default function App() {
  const [activeTab, setActiveTab] = useState<'order' | 'list' | 'setup'>('order');
  const [gasUrl, setGasUrl] = useState<string>(defaultGasUrl);

  const handleUrlSave = (url: string) => {
    setGasUrl(url);
    alert("設定已儲存！現在您可以回到訂購頁面進行測試，或查看訂單列表。");
    setActiveTab('order');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('order')}>
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white">
              <Coffee size={20} strokeWidth={2.5} />
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">BobaOrder</h1>
          </div>
          
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('order')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2
                ${activeTab === 'order' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Coffee size={16} />
              <span className="hidden sm:inline">線上點餐</span>
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2
                ${activeTab === 'list' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'}`}
            >
              <List size={16} />
              <span className="hidden sm:inline">訂單列表</span>
            </button>
            <button
              onClick={() => setActiveTab('setup')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2
                ${activeTab === 'setup' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Settings size={16} />
              <span className="hidden sm:inline">後端設定</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8">
        {activeTab === 'order' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
               <OrderForm scriptUrl={gasUrl} />
            </div>
            
            {/* Sidebar / Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-gray-800">最新消息</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded mt-1">HOT</span>
                    <p className="text-gray-600 text-sm">珍珠奶茶第二杯半價活動開跑中！</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-xs font-bold rounded mt-1">NEW</span>
                    <p className="text-gray-600 text-sm">全新推出「燕麥奶系列」，健康好選擇。</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-lg text-white">
                <h3 className="font-bold text-lg mb-2">店家資訊</h3>
                <p className="text-gray-300 text-sm mb-4">台北市信義區快樂路 123 號</p>
                <div className="flex flex-col gap-2 text-sm text-gray-400">
                  <p>營業時間：10:00 - 22:00</p>
                  <p>外送專線：(02) 2345-6789</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'list' && (
          <OrderList scriptUrl={gasUrl} />
        )}

        {activeTab === 'setup' && (
          <SetupGuide onUrlSave={handleUrlSave} currentUrl={gasUrl} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-8 mt-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} BobaOrder System. Built with React & Google Apps Script.
        </div>
      </footer>
    </div>
  );
}