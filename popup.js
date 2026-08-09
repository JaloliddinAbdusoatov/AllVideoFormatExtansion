document.addEventListener('DOMContentLoaded', () => {
  chrome.runtime.sendMessage({ action: "getLinks" }, (response) => {
    const list = document.getElementById('linkList');
    list.innerHTML = '';

    if (response && response.links && response.links.length > 0) {
      response.links.forEach(link => {
        const li = document.createElement('li');
        
        const linkDiv = document.createElement('div');
        linkDiv.className = 'link-text';
        // Link juda uzun bo'lsa qisqartirib ko'rsatamiz
        linkDiv.textContent = link.length > 80 ? link.substring(0, 80) + '...' : link;
        
        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Nusxa olish';
        copyBtn.onclick = () => {
          navigator.clipboard.writeText(link).then(() => {
            copyBtn.textContent = 'Olindi! ✔';
            copyBtn.style.background = '#007bff';
            setTimeout(() => {
              copyBtn.textContent = 'Nusxa olish';
              copyBtn.style.background = '#28a745';
            }, 2000);
          });
        };
        
        li.appendChild(linkDiv);
        li.appendChild(copyBtn);
        list.appendChild(li);
      });
    } else {
      list.innerHTML = '<div class="empty-msg">Bu sahifada hali video linklar topilmadi.<br><br><b>Eslatma:</b> Kengaytma ishlashi uchun sahifadagi videoni "Play" tugmasi orqali ishga tushiring!</div>';
    }
  });
});