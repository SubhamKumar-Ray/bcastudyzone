// =========================================================================
// 💳 BCA STUDY ZONE — UPI QR + 12-DIGIT UTR + AUTO-UNLOCK ENGINE (JS/payment.js)
// =========================================================================

const BSZ_PAYMENT_CONFIG = {
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbycE0yWUoJOAVFh5IIep98wPjmviJq258qUccDErPIoXxVUsAqBNbujuJz6ZbaR8eEMEw/exec",
  SECRET_KEY: "BSZ_PAY_SECURE_2026",
  FIREBASE_BASE_URL: "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app",
  FIREBASE_USERS_URL: "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activePortalUsers",
  FIREBASE_ORDERS_URL: "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/paymentOrders",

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

window.BSZ_UNLOCKED_NOTES_CACHE = {};
let bszPaymentPollTimer = null;
let bszLastUnlockedSyncAt = 0;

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

window.syncStudentUnlockedNotes = async function (forceSync = false) {
  const uid = localStorage.getItem("student_portal_uid");
  if (!uid) return {};

  const now = Date.now();
  if (!forceSync && now - bszLastUnlockedSyncAt < 60000 && Object.keys(window.BSZ_UNLOCKED_NOTES_CACHE).length > 0) {
    return window.BSZ_UNLOCKED_NOTES_CACHE;
  }

  try {
    const res = await fetch(`${BSZ_PAYMENT_CONFIG.FIREBASE_USERS_URL}/${uid}/unlockedNotes.json`);
    const data = await res.json();
    bszLastUnlockedSyncAt = Date.now();
    window.BSZ_UNLOCKED_NOTES_CACHE = (data && typeof data === "object") ? data : {};
    return window.BSZ_UNLOCKED_NOTES_CACHE;
  } catch (e) {
    return window.BSZ_UNLOCKED_NOTES_CACHE;
  }
};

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

async function handlePaidResourceAccess(targetUrl, cleanTitle) {
  const price = getPaidItemPrice(targetUrl);
  if (price <= 0) {
    openUnlockedTargetDirectly(targetUrl, cleanTitle);
    return;
  }

  const itemKey = getNoteItemKeyFromUrl(targetUrl);
  hideReaderOverlayIfOpen();

  const uid = localStorage.getItem("student_portal_uid");
  const isVerified = localStorage.getItem("student_verified_profile") === "true";

  if (!isVerified || !uid) {
    Swal.fire({
      icon: "warning",
      title: "Student Verification Required",
      text: "Paid notes unlock karne ke liye pehle apna Student Portal registration complete karein.",
      confirmButtonColor: "#009dff",
      background: "#0b1329",
      color: "#ffffff"
    });
    return;
  }

  if (window.BSZ_UNLOCKED_NOTES_CACHE[itemKey] === true) {
    openUnlockedTargetDirectly(targetUrl, cleanTitle);
    return;
  }

  const unlockedMap = await window.syncStudentUnlockedNotes(false);
  if (unlockedMap[itemKey] === true) {
    openUnlockedTargetDirectly(targetUrl, cleanTitle);
    return;
  }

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
          if (window.BSZ_UNLOCKED_NOTES_CACHE[itemKey] !== true) {
            handlePaidResourceAccess(url, title || itemKey);
            return;
          }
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

function compressPaymentScreenshot(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 540;
        const scale = img.width > maxW ? (maxW / img.width) : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.58));
      };
      img.onerror = () => resolve(ev.target.result);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function startPaymentUnlockPolling(item, orderId, statusBox) {
  if (bszPaymentPollTimer) {
    clearInterval(bszPaymentPollTimer);
    bszPaymentPollTimer = null;
  }

  bszPaymentPollTimer = setInterval(async () => {
    try {
      const uRes = await fetch(`${BSZ_PAYMENT_CONFIG.FIREBASE_USERS_URL}/${item.uid}/unlockedNotes/${item.itemKey}.json`);
      const isUnlockedNow = await uRes.json();

      if (isUnlockedNow === true) {
        clearInterval(bszPaymentPollTimer);
        bszPaymentPollTimer = null;
        window.BSZ_UNLOCKED_NOTES_CACHE[item.itemKey] = true;
        Swal.close();
        openUnlockedTargetDirectly(item.targetUrl, item.title);
        return;
      }

      if (orderId) {
        const oRes = await fetch(`${BSZ_PAYMENT_CONFIG.FIREBASE_ORDERS_URL}/${orderId}/status.json`);
        const orderStatus = await oRes.json();
        if (orderStatus === "rejected") {
          clearInterval(bszPaymentPollTimer);
          bszPaymentPollTimer = null;
          if (statusBox) {
            statusBox.style.borderColor = "#ff3838";
            statusBox.style.color = "#ff6b6b";
            statusBox.innerHTML = "❌ <b>Payment Rejected!</b> Galat UTR ya screenshot ke karan payment reject ho gaya hai.";
          }
        }
      }
    } catch (pollErr) {}
  }, 7000);
}

function openBszUpiPaymentModal(item) {
  if (bszPaymentPollTimer) {
    clearInterval(bszPaymentPollTimer);
    bszPaymentPollTimer = null;
  }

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
          Submit Payment &amp; Auto-Unlock 🚀
        </button>

        <div id="bsz-pay-status-box" style="display:none; margin-top:10px; padding:10px; border-radius:8px; background:rgba(255,215,0,0.12); border:1px solid #ffd700; color:#ffd700; font-size:1.15rem; font-weight:600;"></div>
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
      const statusBox = document.getElementById("bsz-pay-status-box");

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
          submitBtn.innerText = "⏳ Sending to Admin Telegram...";

          const screenshotBase64 = await compressPaymentScreenshot(file);
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 20000);

          const payload = {
            action: "submit_payment",
            secret: BSZ_PAYMENT_CONFIG.SECRET_KEY,
            uid: item.uid,
            portalId: localStorage.getItem("student_portal_student_id") || ("BSZ-" + item.uid.slice(-6)),
            studentName: localStorage.getItem("student_tracked_name") || "Student",
            college: localStorage.getItem("student_tracked_college") || "N/A",
            semester: localStorage.getItem("student_tracked_sem") || "N/A",
            mobile: localStorage.getItem("student_tracked_mobile") || "N/A",
            noteKey: item.itemKey,
            noteTitle: item.title,
            amount: item.price,
            utr: utr,
            screenshotBase64: screenshotBase64
          };

          try {
            const res = await fetch(BSZ_PAYMENT_CONFIG.APPS_SCRIPT_URL, {
              method: "POST",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify(payload),
              signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (!res.ok) {
              throw new Error("HTTP Status " + res.status);
            }

            const rawText = await res.text();
            const result = JSON.parse(rawText);

            if (!result.ok) {
              submitBtn.disabled = false;
              submitBtn.innerText = "Submit Payment & Auto-Unlock 🚀";
              alert("❌ " + (result.error || "Submission failed."));
              return;
            }

            if (result.alreadyUnlocked) {
              window.BSZ_UNLOCKED_NOTES_CACHE[item.itemKey] = true;
              Swal.close();
              openUnlockedTargetDirectly(item.targetUrl, item.title);
              return;
            }

            submitBtn.style.display = "none";
            statusBox.style.display = "block";
            statusBox.innerHTML =
              `⏳ <b>Payment Submitted! Waiting for Admin Approval...</b><br>` +
              `<span style="color:#cbd5e1; font-size:1.05rem;">Jaise hi Admin Telegram se Approve karenge, aapka PDF apne aap khul jayega. Is window ko band na karein.</span>`;

            startPaymentUnlockPolling(item, result.orderId, statusBox);

          } catch (netErr) {
            clearTimeout(timeoutId);

            try {
              const uCheckRes = await fetch(`${BSZ_PAYMENT_CONFIG.FIREBASE_BASE_URL}/usedUtrs/${utr}.json`);
              const uCheckData = await uCheckRes.json();

              if (uCheckData && uCheckData.orderId) {
                submitBtn.style.display = "none";
                statusBox.style.display = "block";
                statusBox.innerHTML =
                  `⏳ <b>Payment Submitted! Waiting for Admin Approval...</b><br>` +
                  `<span style="color:#cbd5e1; font-size:1.05rem;">Telegram par request bhej di gayi hai. Approve hote hi PDF khul jayega.</span>`;
                startPaymentUnlockPolling(item, uCheckData.orderId, statusBox);
                return;
              }
            } catch (fbErr) {}

            submitBtn.disabled = false;
            submitBtn.innerText = "Submit Payment & Auto-Unlock 🚀";
            const reasonText = (netErr && netErr.name === "AbortError")
              ? "Server response me der ho rahi hai (timeout). Kripya thodi der baad dobara try karein."
              : ("Webhook/Server se response nahi mila: " + (netErr && netErr.message ? netErr.message : String(netErr)));
            alert("⚠️ " + reasonText);
          }
        });
      }
    },
    willClose: () => {
      if (bszPaymentPollTimer) {
        clearInterval(bszPaymentPollTimer);
        bszPaymentPollTimer = null;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  if (localStorage.getItem("student_portal_uid")) {
    window.syncStudentUnlockedNotes(false);
  }
});
