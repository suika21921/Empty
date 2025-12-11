import React, { useEffect, useState } from 'react';
import { fetchOrders } from '../services/api';
import { OrderHistoryItem } from '../types';
import { Loader2, RefreshCw, AlertTriangle, Search } from 'lucide-react';

interface OrderListProps {
  scriptUrl: string;
}

const OrderList: React.FC<OrderListProps> = ({ scriptUrl }) => {
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchOrders(scriptUrl);
      setOrders(data);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [scriptUrl]);

  if (loading && orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-sm border h-96">
        <Loader2 className="w-10 h-10 animate-spin text-orange-500 mb-4" />
        <p className="text-gray-500">正在讀取訂單資料...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gray-900 p-6 text-white flex justify-between items-center">
        <div>
           <h2 className="text-xl font-bold flex items-center gap-2">
            訂單列表 ({orders.length})
          </h2>
          <p className="text-gray-400 text-sm mt-1">
             {scriptUrl ? '資料來源: Google Sheets' : '演示模式 (Demo Mode)'}
          </p>
        </div>
        <button 
          onClick={loadOrders}
          className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          title="重新整理"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-sm uppercase tracking-wider">
              <th className="p-4 font-medium">時間</th>
              <th className="p-4 font-medium">姓名</th>
              <th className="p-4 font-medium">飲品</th>
              <th className="p-4 font-medium">客製化</th>
              <th className="p-4 font-medium">備註</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length > 0 ? (
              orders.map((order, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                    {new Date(order.time).toLocaleString('zh-TW', { month: '2-digit', day: '2-digit', hour: '2-digit', minute:'2-digit' })}
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{order.name}</div>
                    <div className="text-xs text-gray-400">{order.phone}</div>
                  </td>
                  <td className="p-4 font-medium text-gray-800">{order.drink}</td>
                  <td className="p-4 text-sm text-gray-600">
                    <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs mr-1">{order.ice}</span>
                    <span className="inline-block px-2 py-0.5 bg-orange-50 text-orange-600 rounded text-xs">{order.sugar}</span>
                  </td>
                  <td className="p-4 text-sm text-gray-500 max-w-xs truncate" title={order.notes}>
                    {order.notes || '-'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-12 text-center text-gray-500">
                  <div className="flex flex-col items-center gap-3">
                    <Search className="w-10 h-10 text-gray-300" />
                    <p>目前沒有訂單資料</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {!scriptUrl && (
        <div className="bg-amber-50 p-4 text-amber-800 text-sm flex items-center gap-2 border-t border-amber-100">
          <AlertTriangle size={16} />
          這是演示資料。若要查看真實訂單，請先完成「後端設定」。
        </div>
      )}
    </div>
  );
};

export default OrderList;