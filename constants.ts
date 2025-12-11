import { MenuItem, IceLevel, SugarLevel } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'd1',
    name: '經典珍珠奶茶',
    price: 60,
    category: '奶茶系列',
    image: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: 'd2',
    name: '茉香綠茶',
    price: 35,
    category: '純茶系列',
    image: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: 'd3',
    name: '四季春青茶',
    price: 35,
    category: '純茶系列',
    image: 'https://picsum.photos/200/200?random=3'
  },
  {
    id: 'd4',
    name: '百香雙響炮',
    price: 55,
    category: '水果特調',
    image: 'https://picsum.photos/200/200?random=4'
  },
  {
    id: 'd5',
    name: '鐵觀音拿鐵',
    price: 65,
    category: '鮮奶系列',
    image: 'https://picsum.photos/200/200?random=5'
  },
  {
    id: 'd6',
    name: '黑糖珍珠鮮奶',
    price: 70,
    category: '鮮奶系列',
    image: 'https://picsum.photos/200/200?random=6'
  }
];

export const ICE_OPTIONS = Object.values(IceLevel);
export const SUGAR_OPTIONS = Object.values(SugarLevel);

// Default GAS script for display purposes
export const GAS_SCRIPT_TEMPLATE = `function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheetName = 'Orders';
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName(sheetName);

    if (!sheet) {
      sheet = doc.insertSheet(sheetName);
      sheet.appendRow(['時間', '姓名', '電話', 'Email', '飲品', '冰塊', '甜度', '備註']);
    }

    var data = JSON.parse(e.postData.contents);
    
    // 1. Save to Google Sheet
    sheet.appendRow([
      new Date().toLocaleString(),
      data.name,
      data.phone,
      data.email,
      data.drinkName,
      data.ice,
      data.sugar,
      data.notes
    ]);

    // 2. Send Email
    var subject = "【訂單確認】您的飲料訂單已收到！";
    var body = "親愛的 " + data.name + " 您好：\\n\\n" +
               "我們已收到您的訂單，內容如下：\\n" +
               "--------------------------------\\n" +
               "飲品：" + data.drinkName + "\\n" +
               "甜度冰塊：" + data.sugar + " / " + data.ice + "\\n" +
               "備註：" + data.notes + "\\n" +
               "--------------------------------\\n\\n" +
               "謝謝您的光臨！";
               
    GmailApp.sendEmail(data.email, subject, body);

    return ContentService.createTextOutput(JSON.stringify({result: 'success'}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (e) {
    return ContentService.createTextOutput(JSON.stringify({result: 'error', error: e}))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  // This function allows the frontend to retrieve the order list
  var sheetName = 'Orders';
  var doc = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = doc.getSheetByName(sheetName);
  
  if (!sheet) {
    return ContentService.createTextOutput(JSON.stringify([]))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  var rows = sheet.getDataRange().getValues();
  if (rows.length < 2) {
     return ContentService.createTextOutput(JSON.stringify([]))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Convert rows (arrays) to objects using the first row as headers
  // Headers: ['時間', '姓名', '電話', 'Email', '飲品', '冰塊', '甜度', '備註']
  var data = rows.slice(1).map(function(row) {
    return {
      time: row[0],
      name: row[1],
      phone: row[2],
      email: row[3],
      drink: row[4],
      ice: row[5],
      sugar: row[6],
      notes: row[7]
    };
  }).reverse(); // Show newest first
  
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}`;