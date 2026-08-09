# Video Link Extractor (All Video Format Sniffer)

A lightweight and powerful **Chrome Extension (Manifest V3)** that automatically detects and captures video stream links and video media requests (`.m3u8`, `.mp4`, `.mkv`, `.ts`, etc.) played on any webpage.

---

## 🌟 Features / Xususiyatlari

- **Multi-Format Support**: Detects standard video formats (`.mp4`, `.webm`, `.mkv`, etc.) as well as HLS streaming playlists (`.m3u8`) and transport stream chunks (`.ts`).
- **Real-Time Request Interception**: Captures media network requests as soon as playback starts.
- **Tab-Isolated Link Tracking**: Keeps track of detected links per active browser tab independently.
- **Auto Memory Cleanup**: Automatically frees memory when a tab is closed.
- **One-Click Copy**: Built-in popup interface allows quick copying of detected links to the clipboard.
- **Manifest V3 Compliant**: Built using the latest Chrome Extension standards for optimal security and performance.

---

## 📹 Supported Video Formats / Qo'llab-quvvatlanadigan Formatlar

The extension monitors both network content types (`media`) and specific video file extensions:

| Type | File Extensions |
| :--- | :--- |
| **Streaming / HLS** | `.m3u8`, `.ts` |
| **Standard Video** | `.mp4`, `.webm`, `.m4v`, `.mkv`, `.avi`, `.mov`, `.wmv` |
| **Legacy & Other** | `.flv`, `.mpeg`, `.mpg`, `.3gp` |

---

## 🚀 Installation Guide / O'rnatish Qo'llanmasi

Since this extension is in developer source format, follow these simple steps to load it into Google Chrome or any Chromium-based browser (Brave, Edge, Opera):

1. **Clone or Download the Repository**:
   ```bash
   git clone https://github.com/your-username/allvideoformat.git
   ```
   *(Or download and extract the source ZIP file).*

2. **Open Chrome Extensions Page**:
   - Open Google Chrome.
   - Navigate to `chrome://extensions/` in the address bar.

3. **Enable Developer Mode**:
   - Toggle on **Developer mode** in the top right corner of the extension page.

4. **Load Unpacked Extension**:
   - Click the **"Load unpacked"** (*"Tashqi kengaytmani yuklash"*) button in the top left.
   - Select the project folder containing `manifest.json`.

5. **Pin Extension**:
   - Click the puzzle icon in the Chrome toolbar and pin **Video Link Extractor**.

---

## 💡 How to Use / Foydalanish Uslubi

1. Open any webpage containing a video player (e.g., streaming sites, news sites, video platforms).
2. **Press Play** on the video player so network media requests begin loading.
3. Click the **Video Link Extractor** icon in your browser extension toolbar.
4. View the list of captured video links for the current tab.
5. Click **"Nusxa olish"** (*Copy*) to copy the direct media URL to your clipboard.

---

## 📁 Project Structure / Loyiha Tuzilishi

```
allvideoformat/
├── manifest.json      # Chrome Extension configuration (Manifest V3)
├── background.js      # Background Service Worker for listening to web requests
├── popup.html         # User Interface markup for extension popup
├── popup.js           # Interactive script for copying and displaying links
└── README.md          # Project documentation
```

---

## 🛠 Tech Stack & Architecture

- **Manifest Version**: 3
- **Background Worker**: `chrome.webRequest.onBeforeRequest` listener filtering media URLs.
- **Communication**: Chrome extension messaging (`chrome.runtime.sendMessage` & `chrome.runtime.onMessage`).
- **Permissions**:
  - `webRequest`: Needed to inspect network request URLs.
  - `activeTab` / `tabs`: Needed to filter links per specific active browser tab.
  - `<all_urls>` host permissions: Needed to detect videos on any site.

---

## 📝 Uzbekcha Izoh / Note in Uzbek

Ushbu kengaytma m3u8 va turli xil video formatidagi tarmoq so'rovlarini (network requests) ushlab beradi. Video linklarini ko'rish uchun sahifada videoni "Play" tugmasi orqali ijro etish talab etiladi.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
