import React, { useState } from 'react';
import { GAS_SCRIPT_TEMPLATE } from '../constants';
import { Copy, Check, ExternalLink } from 'lucide-react';

interface SetupGuideProps {
  onUrlSave: (url: string) => void;
  currentUrl: string;
}

const SetupGuide: React.FC<SetupGuideProps> = ({ onUrlSave, currentUrl }) => {
  const [copied, setCopied] = useState(false);
  const [inputUrl, setInputUrl] = useState(currentUrl);

  const handleCopy = () => {
    navigator.clipboard.writeText(GAS_SCRIPT_TEMPLATE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onUrlSave(inputUrl);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">後端設定教學 (Google Sheets + GAS)</h2>
      
      <div className="space-y-8">
        {/* Step 1 */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xl">1</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2">建立 Google Sheet</h3>
            <p className="text-gray-600 mb-2">
              前往 <a href="https://sheets.new" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">Google Sheets <ExternalLink size={14}/></a> 建立一個新的試算表。
            </p>
            <p className="text-gray-500 text-sm">試算表名稱可以隨意取（例如：飲料訂單）。</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xl">2</div>
          <div className="flex-1 w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-2">貼上後端程式碼</h3>
            <p className="text-gray-600 mb-4">
              在試算表中，點選 <strong>擴充功能 (Extensions)</strong> &gt; <strong>Apps Script</strong>。刪除所有原有程式碼，並貼上以下代碼：
            </p>
            <div className="relative group">
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono h-64 border border-gray-700">
                {GAS_SCRIPT_TEMPLATE}
              </pre>
              <button 
                onClick={handleCopy}
                className="absolute top-2 right-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 backdrop-blur text-white text-xs rounded-md border border-white/20 flex items-center gap-2 transition-all"
              >
                {copied ? <><Check size={14}/> 已複製</> : <><Copy size={14}/> 複製代碼</>}
              </button>
            </div>
            <div className="mt-2 text-sm text-gray-500 bg-gray-50 p-3 rounded border">
              這段程式碼會自動建立名為 "Orders" 的工作表，並負責寫入資料與寄送 Email。
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xl">3</div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2">部署為 Web App</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-1">
              <li>點擊 Apps Script 右上角的 <strong>部署 (Deploy)</strong> &gt; <strong>新增部署 (New deployment)</strong>。</li>
              <li>點選齒輪圖示，選擇 <strong>網頁應用程式 (Web app)</strong>。</li>
              <li><strong>執行身分 (Execute as)</strong>：選擇「我 (Me)」。</li>
              <li><strong>誰可以存取 (Who has access)</strong>：選擇 <span className="text-red-600 font-bold">「所有人 (Anyone)」</span> (這很重要！)。</li>
              <li>點擊部署，並授權存取 Google Sheet 和 Gmail。</li>
              <li>複製產生的 <strong>網頁應用程式網址 (Web app URL)</strong>。</li>
            </ul>
          </div>
        </div>

        {/* Connect */}
        <div className="bg-orange-50 p-6 rounded-xl border border-orange-200 mt-4">
          <h3 className="text-lg font-bold text-gray-800 mb-3">最後一步：連接前端</h3>
          <p className="text-sm text-gray-600 mb-3">將您剛剛複製的 Web App URL 貼在下方，即可啟用真實資料傳輸。</p>
          <div className="flex gap-3">
            <input 
              type="text" 
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="https://script.google.com/macros/s/......./exec"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
            />
            <button 
              onClick={handleSave}
              className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium"
            >
              儲存設定
            </button>
          </div>
          {currentUrl && (
            <p className="mt-2 text-green-600 text-sm flex items-center gap-1">
              <Check size={14} /> 目前已連線
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default SetupGuide;