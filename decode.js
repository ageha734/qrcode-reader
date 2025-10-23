chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "decodeQR") {
    decodeQRCodeFromUrl(request.url, sendResponse);
  }
  return true;
});

/**
 * @param {string} url
 * @param {function} sendResponse
 */
function decodeQRCodeFromUrl(url, sendResponse) {
  const img = new Image();
  img.crossOrigin = "Anonymous";

  img.onload = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = img.width;
    canvas.height = img.height;

    ctx.drawImage(img, 0, 0, img.width, img.height);

    const imageData = ctx.getImageData(0, 0, img.width, img.height);

    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code) {
      alert("QRコードの内容:\n\n" + code.data);
      sendResponse({ status: "success", data: code.data });
    } else {
      alert("QRコードを検出できませんでした。");
      sendResponse({ status: "error", message: "QR not found" });
    }
  };

  img.onerror = () => {
    alert("画像の読み込みに失敗しました。\n(CORSポリシーなどによりブロックされた可能性があります)");
    sendResponse({ status: "error", message: "Image load failed" });
  };

  img.src = url;
}
