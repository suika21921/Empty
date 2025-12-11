import React, { useState } from 'react';
import { MENU_ITEMS, ICE_OPTIONS, SUGAR_OPTIONS } from '../constants';
import { OrderFormState, IceLevel, SugarLevel } from '../types';
import { submitOrderToGAS } from '../services/api';
import { CheckCircle2, Loader2, Coffee, User, Phone, Mail, FileText, AlertCircle } from 'lucide-react';

interface OrderFormProps {
  scriptUrl: string;
}

const OrderForm: React.FC<OrderFormProps> = ({ scriptUrl }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');
  
  const [form, setForm] = useState<OrderFormState>({
    name: '',
    phone: '',
    email: '',
    drinkId: MENU_ITEMS[0].id,
    ice: IceLevel.NORMAL,
    sugar: SugarLevel.NORMAL,
    notes: ''
  });

  const selectedDrink = MENU_ITEMS.find(d => d.id === form.drinkId) || MENU_ITEMS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      alert("請填寫所有必填欄位");
      return;
    }

    setStatus('submitting');
    
    const result = await submitOrderToGAS(form, selectedDrink, scriptUrl);
    
    if (result.success) {
      setStatus('success');
      setResponseMsg(result.message);
      // Reset form partially
      setForm(prev => ({ ...prev, notes: '', drinkId: MENU_ITEMS[0].id }));
    } else {
      setStatus('error');
      setResponseMsg(result.message);
    }
  };

  const handleChange = (field: keyof OrderFormState, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl border border-green-100 min-h-[400px]">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">訂購成功！</h2>
        <p className="text-gray-600 text-center max-w-xs mb-8">{responseMsg}</p>
        <button 
          onClick={() => setStatus('idle')}
          className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-medium transition-colors shadow-lg shadow-green-200"
        >
          再訂一杯
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-400 to-amber-500 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Coffee className="w-6 h-6" />
          填寫訂單
        </h2>
        <p className="opacity-90 text-sm mt-1">
          {scriptUrl ? '已連線至 Google Sheets' : '目前為演示模式 (Demo Mode)'}
        </p>
      </div>

      <div className="p-6 space-y-8">
        {/* Contact Info */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-l-4 border-orange-400 pl-3">
            訂購人資訊
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                <User size={14} /> 姓名
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                placeholder="王小明"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                <Phone size={14} /> 電話
              </label>
              <input
                type="tel"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                placeholder="0912-345-678"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                <Mail size={14} /> Email (接收訂單確認信)
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition-all"
                placeholder="example@gmail.com"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Drink Selection */}
        <section>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 border-l-4 border-orange-400 pl-3">
            選擇飲品
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {MENU_ITEMS.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleChange('drinkId', item.id)}
                className={`
                  cursor-pointer p-3 rounded-xl border transition-all flex items-center gap-3
                  ${form.drinkId === item.id 
                    ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200' 
                    : 'border-gray-100 hover:border-orange-200 hover:bg-gray-50'}
                `}
              >
                <div className="w-12 h-12 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-800">{item.name}</div>
                  <div className="text-sm text-gray-500">${item.price}</div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                  ${form.drinkId === item.id ? 'border-orange-500' : 'border-gray-300'}`}>
                  {form.drinkId === item.id && <div className="w-2.5 h-2.5 bg-orange-500 rounded-full" />}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customization */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">甜度</label>
            <div className="flex flex-wrap gap-2">
              {SUGAR_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChange('sugar', opt)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border
                    ${form.sugar === opt 
                      ? 'bg-orange-500 text-white border-orange-500' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">冰塊</label>
            <div className="flex flex-wrap gap-2">
              {ICE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChange('ice', opt)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border
                    ${form.ice === opt 
                      ? 'bg-blue-500 text-white border-blue-500' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Notes */}
        <section>
          <label className="text-sm font-medium text-gray-600 flex items-center gap-1 mb-2">
            <FileText size={14} /> 備註 (選填)
          </label>
          <textarea
            rows={2}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition-all resize-none"
            placeholder="例如：要加珍珠、袋子..."
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />
        </section>

        {/* Error Message */}
        {status === 'error' && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm">{responseMsg}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              處理中...
            </>
          ) : (
            `送出訂單 ($${selectedDrink.price})`
          )}
        </button>
      </div>
    </form>
  );
};

export default OrderForm;