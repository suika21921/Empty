import { OrderFormState, SubmitResponse, MenuItem, OrderHistoryItem } from '../types';
export const scriptUrl = "https://script.google.com/macros/s/AKfycbyhHJVwGE-Lou-qj9nHTG7lvK1QicH8nJZVDsfOI0zhh1_aaFaxgOcpqQOPZq47442s/exec";

export const submitOrderToGAS = async (
  formData: OrderFormState, 
  selectedDrink: MenuItem, 
  scriptUrl: string
): Promise<SubmitResponse> => {
  
  // If no URL is provided, simulate a successful submission for demo purposes
  if (!scriptUrl) {
    console.warn("No Script URL provided. Running in Demo Mode.");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Fake network delay
    return { success: true, message: '這是演示模式（資料未儲存）。請在「後端設定」輸入您的 GAS 網址以啟用真實功能。' };
  }

  const payload = {
    ...formData,
    drinkName: `${selectedDrink.name} ($${selectedDrink.price})`,
    timestamp: new Date().toISOString()
  };

  try {
    // We use 'no-cors' mode because GAS Web Apps do not support standard CORS preflight easily without complex setup.
    // 'no-cors' means we can send data, but we cannot read the response body.
    // We assume success if no network error occurs.
    await fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return { success: true, message: '訂單已成功送出！請檢查您的 Email 確認信。' };
  } catch (error) {
    console.error("Submission Error:", error);
    return { success: false, message: '連線發生錯誤，請檢查網路或 Script 網址。' };
  }
};

export const fetchOrders = async (scriptUrl: string): Promise<OrderHistoryItem[]> => {
  if (!scriptUrl) {
    // Return dummy data for demo mode
    return [
      { time: '2023/10/25 14:30:00', name: '測試員', phone: '0912-345-678', email: 'test@example.com', drink: '經典珍珠奶茶 ($60)', ice: '少冰', sugar: '半糖', notes: '這是演示資料' },
      { time: '2023/10/25 14:25:00', name: '陳小美', phone: '0988-888-888', email: 'may@example.com', drink: '茉香綠茶 ($35)', ice: '正常冰', sugar: '微糖', notes: '' },
    ];
  }

  try {
    const response = await fetch(scriptUrl);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch Orders Error:", error);
    return [];
  }
};