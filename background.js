chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
      id: "readQRCode",
      title: "QRコードを読み取る",
      contexts: ["image"]
    });
  });

  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "readQRCode" && info.srcUrl) {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["jsQR.js"]
      }, () => {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ["decode.js"]
        }, () => {
          chrome.tabs.sendMessage(tab.id, {
            type: "decodeQR",
            url: info.srcUrl
          });
        });
      });
    }
  });
