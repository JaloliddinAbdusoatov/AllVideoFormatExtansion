// Har bir tab (oyna) uchun linklarni alohida saqlaymiz
let capturedLinks = {};

chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const url = details.url.toLowerCase();
    
    // M3u8 va avval sanab o'tilgan barcha video formatlar ro'yxati
    const videoExtensions = [
      '.m3u8', 
      '.mp4', 
      '.avi', 
      '.mkv', 
      '.mov', 
      '.wmv', 
      '.webm', 
      '.flv', 
      '.mpeg', 
      '.mpg', 
      '.3gp', 
      '.m4v', 
      '.ts'
    ];
    
    // URL ichida formatlardan biri borligini yoki fayl turi media ekanligini tekshirish
    const isVideo = videoExtensions.some(ext => url.includes(ext)) || details.type === 'media';

    if (isVideo) {
      if (!capturedLinks[details.tabId]) {
        capturedLinks[details.tabId] = new Set();
      }
      // Set orqali takroriy linklarni oldini olamiz
      capturedLinks[details.tabId].add(details.url);
    }
  },
  { urls: ["<all_urls>"] }
);

// Tab yopilganda uning linklarini xotiradan tozalash
chrome.tabs.onRemoved.addListener((tabId) => {
  delete capturedLinks[tabId];
});

// Popup (oynacha)dan kelgan so'rovga javob qaytarish
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getLinks") {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      const currentTabId = tabs[0].id;
      const links = capturedLinks[currentTabId] ? Array.from(capturedLinks[currentTabId]) : [];
      sendResponse({ links: links });
    });
    return true; // Asinxron javob qaytarishni ta'minlaydi
  }
});