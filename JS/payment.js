// =========================================================================
// 💳 BCA STUDY ZONE — SIMPLE UPI QR + TELEGRAM ALERT + DIRECT PDF OPEN
// =========================================================================

const BSZ_PAYMENT_CONFIG = {
  BOT_TOKEN: "9052097399:AAE7ddq9DKmU9AmB_-3CTLa1XlwrnkLhD_Q",
  ADMIN_CHAT_ID: "1814896362",

  OWNER_UPI_ID: "sshubhamkumarray542-3@oksbi",
  QR_IMAGE_PATH: "Gallary/qr.jpeg",
  DEFAULT_PRICE: 15,

  // "SELECTED" = sirf PAID_ITEMS wale paid | "ALL_NOTES" = Notes/ folder ke sabhi items paid
  PAID_MODE: "SELECTED",
  PAID_ITEMS: {
    "C1005": 15,
    "C2003": 15,
    "C2004": 15,
    "C3001": 15,
    "C3002": 15
  }
};

function getNoteItemKeyFromUrl(url) {
  if (!url) return "";
  const cleanUrl = url.split("?")[0].split("#")[0];
  const fileName = cleanUrl.substring(cleanUrl.lastIndexOf("/") + 1);
  return fileName.replace(/\.(html|pdf)$/i, "").replace(/[\.\#\$\[\]\/]/g, "_");
}

function getPaidItemPrice(url) {
  if (!url) return 0;
  const itemKey = getNoteItemKeyFromUrl(url);
  const cleanUrl = url.split("?")[0].split("#")[0];

  if (BSZ_PAYMENT_CONFIG.PAID_MODE === "ALL_NOTES" && cleanUrl.startsWith("Notes/")) {
    return BSZ_PAYMENT_CONFIG.PAID_ITEMS[itemKey] || BSZ_PAYMENT_CONFIG.DEFAULT_PRICE;
  }

  if (BSZ_PAYMENT_CONFIG.PAID_ITEMS[itemKey]) {
    return BSZ_PAYMENT_CONFIG.PAID_ITEMS[itemKey];
  }
  return 0;
}

function hideReaderOverlayIfOpen() {
  const overlay = document.getElementById("bszResourceReaderOverlay");
  const frame = document.getElementById("bszResourceReaderFrame");
  if (overlay) overlay.style.display = "none";
  if (frame) frame.src = "";
}

function openUnlockedTargetDirectly(targetUrl, title) {
  if (typeof window.__bszRawOpenResourceReader === "function") {
    window.__bszRawOpenResourceReader(targetUrl, title);
  } else if (typeof window.openBszResourceReader === "function") {
    window.openBszResourceReader(targetUrl, title);
  } else {
    window.open(targetUrl, "_blank");
  }
}

function handlePaidResourceAccess(targetUrl, cleanTitle) {
  const price = getPaidItemPrice(targetUrl);
  if (price <= 0) {
    openUnlockedTargetDirectly(targetUrl, cleanTitle);
    return;
  }

  const itemKey = getNoteItemKeyFromUrl(targetUrl);
  hideReaderOverlayIfOpen();

  const uid = localStorage.getItem("student_portal_uid") || ("GUEST-" + Date.now().toString().slice(-6));
  openBszUpiPaymentModal({
    uid: uid,
    itemKey: itemKey,
    title: cleanTitle,
    price: price,
    targetUrl: targetUrl
  });
}

(function guardReaderForPaidItems() {
  const attachGuard = () => {
    if (typeof window.openBszResourceReader === "function" && !window.__bszRawOpenResourceReader) {
      window.__bszRawOpenResourceReader = window.openBszResourceReader;
      window.openBszResourceReader = function (url, title) {
        if (getPaidItemPrice(url) > 0) {
          const itemKey = getNoteItemKeyFromUrl(url);
          handlePaidResourceAccess(url, title || itemKey);
          return;
        }
        return window.__bszRawOpenResourceReader.apply(this, arguments);
      };
    }
  };
  attachGuard();
  document.addEventListener("DOMContentLoaded", attachGuard);
})();

document.addEventListener("click", function (e) {
  const anchor = e.target.closest("a");
  if (!anchor) return;

  if (anchor.classList.contains("swal-share-wa-btn") || anchor.id === "bszReaderExternalLink") {
    return;
  }

  const href = (anchor.getAttribute("href") || "").trim();
  if (!href || href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return;
  }

  const price = getPaidItemPrice(href);
  if (price <= 0) return;

  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

  const itemKey = getNoteItemKeyFromUrl(href);
  const cleanTitle = anchor.innerText.replace("✓", "").replace(/₹\d+/g, "").trim() || itemKey;
  handlePaidResourceAccess(href, cleanTitle);
}, true);

function compressScreenshotBlob(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 640;
        const scale = img.width > maxW ? (maxW / img.width) : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => resolve(blob || file), "image/jpeg", 0.7);
      };
      img.onerror = () => resolve(file);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function sendPaymentAlertToTelegram(captionText, file) {
  const baseApi = `https://api.telegram.org/bot${BSZ_PAYMENT_CONFIG.BOT_TOKEN}`;
  const compressedBlob = await compressScreenshotBlob(file);

  try {
    const formData = new FormData();
    formData.append("chat_id", BSZ_PAYMENT_CONFIG.ADMIN_CHAT_ID);
    formData.append("caption", captionText);
    formData.append("photo", compressedBlob, "payment_proof.jpg");

    const pRes = await fetch(`${baseApi}/sendPhoto`, {
      method: "POST",
      body: formData
    });
    const pJson = await pRes.json();
    if (pJson && pJson.ok) return true;
  } catch (e) {}

  const mRes = await fetch(`${baseApi}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: BSZ_PAYMENT_CONFIG.ADMIN_CHAT_ID,
      text: captionText
    })
  });
  const mJson = await mRes.json();
  return Boolean(mJson && mJson.ok);
}

function openBszUpiPaymentModal(item) {
  hideReaderOverlayIfOpen();

  Swal.fire({
    title: `<span style="color:#00f7ff; font-size:1.55rem; font-weight:800;">🔓 Unlock Study Material (₹${item.price})</span>`,
    html: `
      <div style="text-align:center; font-family:'Poppins',sans-serif;">
        <div style="background:rgba(0,247,255,0.1); border:1px solid #00f7ff; border-radius:10px; padding:8px 10px; margin-bottom:10px;">
          <div style="color:#ffffff; font-size:1.25rem; font-weight:700;">📘 ${item.title}</div>
          <div style="color:#00ff88; font-size:1.35rem; font-weight:800; margin-top:2px;">Payable Amount: ₹${item.price} Only</div>
        </div>

        <div style="background:#ffffff; padding:10px; border-radius:12px; display:inline-block; border:3px solid #ffd700; margin-bottom:8px;">
          <img src="${BSZ_PAYMENT_CONFIG.QR_IMAGE_PATH}" alt="UPI QR Code" style="width:165px; height:165px; object-fit:contain; display:block;">
        </div>

        <div style="display:flex; align-items:center; justify-content:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
          <span style="background:#1e293b; color:#ffd700; padding:6px 10px; border-radius:6px; font-size:1.12rem; font-weight:700; border:1px solid #334155;">
            UPI: ${BSZ_PAYMENT_CONFIG.OWNER_UPI_ID}
          </span>
          <button type="button" onclick="navigator.clipboard.writeText('${BSZ_PAYMENT_CONFIG.OWNER_UPI_ID}'); this.innerText='Copied ✓';" style="padding:6px 10px; background:#009dff; color:#fff; border:none; border-radius:6px; font-size:1.1rem; font-weight:700; cursor:pointer;">
            Copy UPI
          </button>
        </div>

        <div style="text-align:left; margin-bottom:8px;">
          <label style="color:#cbd5e1; font-size:1.1rem; font-weight:600; display:block; margin-bottom:3px;">
            1. Enter 12-Digit UPI UTR / Reference No.:
          </label>
          <input type="text" id="bsz-pay-utr" maxlength="12" inputmode="numeric" placeholder="e.g. 612345678901" style="width:100%; padding:10px; border-radius:8px; border:1.5px solid #334155; background:#0f172a; color:#fff; font-size:1.3rem; font-weight:700; letter-spacing:1px; box-sizing:border-box;">
        </div>

        <div style="text-align:left; margin-bottom:10px;">
          <label style="color:#cbd5e1; font-size:1.1rem; font-weight:600; display:block; margin-bottom:3px;">
            2. Upload Payment Screenshot:
          </label>
          <input type="file" id="bsz-pay-screenshot" accept="image/*" style="width:100%; padding:7px; border-radius:8px; border:1px dashed #00f7ff; background:#0f172a; color:#cbd5e1; font-size:1.1rem; box-sizing:border-box;">
        </div>

        <button type="button" id="bsz-pay-submit-btn" style="width:100%; padding:11px; border:none; border-radius:8px; background:linear-gradient(135deg,#00f7ff,#10b981); color:#000; font-size:1.25rem; font-weight:800; cursor:pointer;">
          Submit Payment &amp; Open PDF 🚀
        </button>
      </div>
    `,
    showConfirmButton: false,
    showCloseButton: true,
    width: "440px",
    background: "#0b1329",
    color: "#ffffff",
    didOpen: () => {
      const submitBtn = document.getElementById("bsz-pay-submit-btn");
      const utrInput = document.getElementById("bsz-pay-utr");
      const fileInput = document.getElementById("bsz-pay-screenshot");

      if (utrInput) {
        utrInput.addEventListener("input", () => {
          utrInput.value = utrInput.value.replace(/\D/g, "").slice(0, 12);
        });
      }

      if (submitBtn) {
        submitBtn.addEventListener("click", async () => {
          const utr = (utrInput.value || "").trim();
          const file = fileInput.files && fileInput.files[0];

          if (utr.length !== 12) {
            alert("⚠️ Kripya 12-digit ka sahi UPI UTR / Reference Number dalein!");
            utrInput.focus();
            return;
          }
          if (!file) {
            alert("⚠️ Kripya payment ka screenshot upload karein!");
            return;
          }

          submitBtn.disabled = true;
          submitBtn.innerText = "⏳ Sending to Telegram...";

          const studentName = localStorage.getItem("student_tracked_name") || "Student";
          const portalId = localStorage.getItem("student_portal_student_id") || item.uid;
          const semester = localStorage.getItem("student_tracked_sem") || "N/A";
          const mobile = localStorage.getItem("student_tracked_mobile") || "N/A";
          const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

          const captionText =
            `💳 NEW NOTES PAYMENT\n\n` +
            `👤 Student: ${studentName} (${portalId})\n` +
            `📚 Semester: ${semester} | 📱 +91${mobile}\n` +
            `📘 Note: ${item.title} (${item.itemKey})\n` +
            `💵 Amount: ₹${item.price}\n` +
            `🔢 UTR: ${utr}\n` +
            `🕒 Time: ${nowStr}`;

          try {
            await sendPaymentAlertToTelegram(captionText, file);
            Swal.close();
            openUnlockedTargetDirectly(item.targetUrl, item.title);
          } catch (err) {
            submitBtn.disabled = false;
            submitBtn.innerText = "Submit Payment & Open PDF 🚀";
            alert("⚠️ Telegram par message bhejne mein dikkat aayi: " + (err && err.message ? err.message : String(err)));
          }
        });
      }
    }
  });
}
