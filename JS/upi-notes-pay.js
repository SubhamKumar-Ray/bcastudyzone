// =========================================================================
// 💳 PER-NOTE ₹15 UPI + REQUIRED SCREENSHOT + UTR & ₹15 AMOUNT CHECK
// =========================================================================

const BSZ_UPI_CONFIG = {
    amount: 15,
    upiId: "sshubhamkumarray542-3@oksbi",
    payeeName: "BCA Study Zone",
    qrImagePath: "Gallary/qr.jpeg",
    botToken: "9052097399:AAE7ddq9DKmU9AmB_-3CTLa1XlwrnkLhD_Q",
    chatId: "1814896362"
};

const BSZ_PAID_NOTES_MAP = {
    "Notes/sem1/C1005.html": { sem: 1, title: "Programming in C (C1005)" },
    "Notes/sem2/C2003.html": { sem: 2, title: "Database Management System (C2003)" },
    "Notes/sem2/C2004.html": { sem: 2, title: "OOP Using C++ (C2004)" },
    "Notes/sem3/C3001.html": { sem: 3, title: "Data Structure Using C (C3001)" },
    "Notes/sem3/C3002.html": { sem: 3, title: "Java Programming (C3002)" },
    "Notes/sem5/C5001.html": { sem: 5, title: "Internet Concept & Web Design(C5001)" }
};

function normalizeNotePath(href) {
    return (href || "").trim().replace(/^\.?\//, "");
}

function getPaidNoteStorageKey(href) {
    const cleanPath = normalizeNotePath(href).toLowerCase().replace(/[^a-z0-9]+/g, "_");
    return `paid_note_${cleanPath}`;
}

function isNoteUnlocked(href) {
    const cleanPath = normalizeNotePath(href);
    if (!cleanPath || !BSZ_PAID_NOTES_MAP[cleanPath]) return true;
    return localStorage.getItem(getPaidNoteStorageKey(cleanPath)) === "true";
}

function isValidUtrReference(utr) {
    const clean = (utr || "").trim();
    return /^[A-Za-z0-9]{10,35}$/.test(clean);
}

function getUsedUtrList() {
    try {
        const raw = localStorage.getItem("bsz_submitted_utrs");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveUsedUtr(utr) {
    const list = getUsedUtrList();
    const upper = utr.toUpperCase();
    if (!list.includes(upper)) {
        list.push(upper);
        localStorage.setItem("bsz_submitted_utrs", JSON.stringify(list));
    }
}

function normalizeStrict(str) {
    return (str || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function normalizeFuzzyOcr(str) {
    return normalizeStrict(str)
        .replace(/O/g, "0")
        .replace(/[IL]/g, "1");
}

function showInPopupAlert(titleText, detailText) {
    const box = document.getElementById("bsz-ocr-alert-box");
    if (!box) return;
    box.innerHTML = `
        <div style="display:flex; align-items:flex-start; gap:10px;">
            <span style="font-size:1.3rem; line-height:1.2;">⚠️</span>
            <div>
                <div style="font-weight:800; color:#fecaca; font-size:1.12rem; margin-bottom:2px;">${titleText}</div>
                <div style="color:#fee2e2; font-size:1.05rem; line-height:1.45;">${detailText}</div>
            </div>
        </div>
    `;
    box.style.display = "block";
}

function clearInPopupAlert() {
    const box = document.getElementById("bsz-ocr-alert-box");
    if (box) {
        box.style.display = "none";
        box.innerHTML = "";
    }
}

function loadTesseractIfNeeded() {
    if (typeof Tesseract !== "undefined" && typeof Tesseract.recognize === "function") {
        return Promise.resolve(true);
    }

    return new Promise((resolve) => {
        const existing = document.querySelector('script[src*="tesseract.min.js"]');
        if (existing) {
            existing.addEventListener("load", () => resolve(typeof Tesseract !== "undefined"), { once: true });
            existing.addEventListener("error", () => resolve(false), { once: true });
            setTimeout(() => resolve(typeof Tesseract !== "undefined"), 5000);
            return;
        }

        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        script.async = true;
        script.onload = () => resolve(typeof Tesseract !== "undefined");
        script.onerror = () => resolve(false);
        document.head.appendChild(script);
        setTimeout(() => resolve(typeof Tesseract !== "undefined"), 6000);
    });
}

function buildOcrCanvases(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function (ev) {
            const img = new Image();
            img.onload = function () {
                const canvases = [];

                // 1. Full receipt canvas
                const fullScale = img.width < 1100 ? 2 : 1;
                const fullCanvas = document.createElement("canvas");
                fullCanvas.width = Math.min(img.width * fullScale, 2400);
                fullCanvas.height = Math.min(img.height * fullScale, 3200);
                const fctx = fullCanvas.getContext("2d");
                fctx.drawImage(img, 0, 0, fullCanvas.width, fullCanvas.height);
                canvases.push(fullCanvas);

                // 2. Top-to-mid area (where main payment amount like ₹15 is usually shown)
                if (img.height > 300) {
                    const topH = Math.floor(img.height * 0.45);
                    const topScale = img.width < 1100 ? 2 : 1.5;
                    const topCanvas = document.createElement("canvas");
                    topCanvas.width = Math.min(img.width * topScale, 2400);
                    topCanvas.height = Math.min(topH * topScale, 2000);
                    const tctx = topCanvas.getContext("2d");
                    tctx.drawImage(img, 0, 0, img.width, topH, 0, 0, topCanvas.width, topCanvas.height);
                    canvases.push(topCanvas);
                }

                // 3. Bottom half (where UTR / Txn IDs are usually shown)
                if (img.height > 400) {
                    const cropY = Math.floor(img.height * 0.45);
                    const cropH = img.height - cropY;
                    const botScale = img.width < 1200 ? 2 : 1.5;
                    const botCanvas = document.createElement("canvas");
                    botCanvas.width = Math.min(img.width * botScale, 2400);
                    botCanvas.height = Math.min(cropH * botScale, 2200);
                    const bctx = botCanvas.getContext("2d");
                    bctx.drawImage(img, 0, cropY, img.width, cropH, 0, 0, botCanvas.width, botCanvas.height);
                    canvases.push(botCanvas);
                }

                resolve(canvases);
            };
            img.onerror = reject;
            img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Extract currency-tagged amounts like ₹1, ₹15.00, Rs 15, INR 15 from OCR text
function extractExplicitAmounts(rawText) {
    const text = (rawText || "").replace(/,/g, "");
    const amounts = [];

    // Matches ₹ 15, ₹15.00, Rs. 15, INR 15
    const currencyRegex = /(?:₹|RS\.?|INR)\s*([0-9]+(?:\.[0-9]{1,2})?)/gi;
    let match;
    while ((match = currencyRegex.exec(text)) !== null) {
        const val = parseFloat(match[1]);
        if (!isNaN(val) && val > 0 && val < 100000) {
            amounts.push(val);
        }
    }

    // Also handle cases where '₹' was misread as '2' or '7' right before a standalone small amount like "1\nNotes:" or "15\nNotes:"
    const beforeNotesRegex = /\b([0-9]{1,4}(?:\.[0-9]{1,2})?)\s*(?:\n|\r)?\s*Notes\b/gi;
    while ((match = beforeNotesRegex.exec(text)) !== null) {
        const val = parseFloat(match[1]);
        if (!isNaN(val) && val > 0 && val < 100000) {
            amounts.push(val);
        }
    }

    return amounts;
}

async function verifyUtrAndAmountInScreenshot(file, expectedUtr, requiredAmount) {
    const ready = await loadTesseractIfNeeded();
    if (!ready || typeof Tesseract === "undefined" || typeof Tesseract.recognize !== "function") {
        return {
            ok: true,
            manualAuditNeeded: true
        };
    }

    const strictExpected = normalizeStrict(expectedUtr);
    const fuzzyExpected = normalizeFuzzyOcr(expectedUtr);
    const canvases = await buildOcrCanvases(file);

    let combinedRawText = "";
    let combinedStrict = "";
    let combinedFuzzy = "";
    let utrFound = false;

    for (let i = 0; i < canvases.length; i++) {
        const res = await Tesseract.recognize(canvases[i], "eng");
        const txt = (res && res.data && res.data.text) ? res.data.text : "";
        combinedRawText += "\n" + txt;
        combinedStrict += " " + normalizeStrict(txt);
        combinedFuzzy += " " + normalizeFuzzyOcr(txt);

        if (
            (strictExpected && normalizeStrict(txt).includes(strictExpected)) ||
            (fuzzyExpected && normalizeFuzzyOcr(txt).includes(fuzzyExpected))
        ) {
            utrFound = true;
        }
    }

    if (!combinedFuzzy.replace(/\s+/g, "") || combinedFuzzy.replace(/\s+/g, "").length < 6) {
        return {
            ok: false,
            title: "UTR Not Readable in Screenshot",
            error: "Uploaded photo mein UTR/Transaction ID clear nahi dikh rahi. Kripya payment receipt ka saaf screenshot lagayein."
        };
    }

    if (
        !utrFound &&
        !(strictExpected && combinedStrict.includes(strictExpected)) &&
        !(fuzzyExpected && combinedFuzzy.includes(fuzzyExpected))
    ) {
        return {
            ok: false,
            title: "UTR Mismatch Detected",
            error: `Photo mein UTR "${expectedUtr}" nahi mila. Jo UTR aapne likha hai, wahi screenshot mein dikhna chahiye.`
        };
    }

    // Check minimum ₹15 payment amount
    const detectedAmounts = extractExplicitAmounts(combinedRawText);
    if (detectedAmounts.length > 0) {
        // Check if any detected currency amount is at least requiredAmount
        const hasRequiredOrHigher = detectedAmounts.some((amt) => amt >= requiredAmount);
        if (!hasRequiredOrHigher) {
            const lowestAmt = Math.min(...detectedAmounts);
            return {
                ok: false,
                title: "Insufficient Payment Amount",
                error: `Screenshot mein ₹${lowestAmt} ka payment dikh raha hai, jo ₹${requiredAmount} se kam hai. Kam se kam ₹${requiredAmount} ka payment karke screenshot lagayein.`
            };
        }
    } else {
        // If no clear currency amount could be parsed, block so low payments like ₹1 don't slip through unchecked
        return {
            ok: false,
            title: "₹15 Amount Not Clearly Visible",
            error: `Screenshot mein ₹${requiredAmount} ki amount clear nahi dikh rahi. Kripya ₹${requiredAmount} payment ka saaf screenshot upload karein.`
        };
    }

    return { ok: true, manualAuditNeeded: false };
}

function sendUtrAndScreenshotToTelegram(notePath, meta, screenshotFile, manualAuditNeeded) {
    if (!BSZ_UPI_CONFIG.botToken || !BSZ_UPI_CONFIG.chatId) return;

    const studentUid = localStorage.getItem("student_portal_uid") || "N/A";
    const studentName = localStorage.getItem("student_tracked_name") || "Student";
    const studentCollege = localStorage.getItem("student_tracked_college") || "N/A";
    const studentSem = localStorage.getItem("student_tracked_sem") || `Semester ${meta.sem}`;
    const timeNow = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const storageKey = getPaidNoteStorageKey(notePath);
    const verifyStatusText = manualAuditNeeded
        ? "OCR Fallback (Manual Statement Check Needed)"
        : "UTR & >=₹15 Verified in Screenshot";

    const caption =
        `💳 *₹15 SINGLE NOTE PAYMENT PROOF SUBMITTED* 💳\n\n` +
        `🆔 *UID:* \`${studentUid}\`\n` +
        `👤 *Student:* ${studentName}\n` +
        `🏫 *College:* ${studentCollege}\n` +
        `📚 *Profile Sem:* ${studentSem}\n` +
        `📘 *Note:* ${meta.title} (Sem ${meta.sem})\n` +
        `📄 *File:* \`${notePath}\`\n` +
        `💰 *Required Amount:* ₹${BSZ_UPI_CONFIG.amount}\n` +
        `📥 *Payee UPI:* \`${BSZ_UPI_CONFIG.upiId}\`\n` +
        `🧾 *UTR / Txn ID:* \`${meta.utr}\` (${verifyStatusText})\n` +
        `🔑 *Unlocked Key:* \`${storageKey}=true\`\n` +
        `🕒 *Time:* ${timeNow}\n` +
        `⚠️ *Action:* Cross-check UPI history; ban UID if fake.`;

    if (screenshotFile) {
        const formData = new FormData();
        formData.append("chat_id", BSZ_UPI_CONFIG.chatId);
        formData.append("photo", screenshotFile);
        formData.append("caption", caption);
        formData.append("parse_mode", "Markdown");

        fetch(`https://api.telegram.org/bot${BSZ_UPI_CONFIG.botToken}/sendPhoto`, {
            method: "POST",
            body: formData
        }).catch(() => {});
    } else {
        fetch(`https://api.telegram.org/bot${BSZ_UPI_CONFIG.botToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: BSZ_UPI_CONFIG.chatId,
                text: caption,
                parse_mode: "Markdown"
            })
        }).catch(() => {});
    }
}

function openUpiPaymentPopup(notePath, meta, onUnlockSuccess) {
    const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(BSZ_UPI_CONFIG.upiId)}&pn=${encodeURIComponent(BSZ_UPI_CONFIG.payeeName)}&am=${BSZ_UPI_CONFIG.amount}&cu=INR&tn=${encodeURIComponent(meta.title)}`;

    if (typeof Swal === "undefined") {
        alert("Please open this portal in a browser supporting SweetAlert2 to upload payment screenshot.");
        return;
    }

    Swal.fire({
        title: `<span style="color:#00f7ff; font-size:1.5rem; font-weight:800;">₹${BSZ_UPI_CONFIG.amount} Note Unlock</span>`,
        html: `
            <div style="text-align:left; font-size:1.15rem; line-height:1.5; color:#e2e8f0;">
                <p style="margin:0 0 6px 0;"><b>Selected Note:</b> ${meta.title}</p>
                <p style="margin:0 0 6px 0;"><b>Minimum Amount:</b> <span style="color:#00ff88; font-weight:800;">₹${BSZ_UPI_CONFIG.amount}</span> (Sirf is note ke liye)</p>
                <p style="margin:0 0 10px 0;"><b>UPI ID:</b> <code style="color:#ffd700;">${BSZ_UPI_CONFIG.upiId}</code></p>
                <div style="text-align:center; margin-bottom:10px;">
                    <img src="${BSZ_UPI_CONFIG.qrImagePath}" alt="UPI QR Code" style="max-width:165px; width:100%; border-radius:10px; border:2px solid #00f7ff; background:#fff; padding:4px;">
                </div>
                <div style="text-align:center; margin-bottom:12px;">
                    <a href="${upiIntentUrl}" style="display:inline-block; padding:8px 14px; background:#16a34a; color:#fff; border-radius:8px; text-decoration:none; font-weight:700;">
                        Pay ₹${BSZ_UPI_CONFIG.amount} via UPI App
                    </a>
                </div>

                <label style="display:block; margin-bottom:5px; color:#cbd5e1; font-weight:600;">UTR / UPI Transaction ID (Required):</label>
                <input type="text" id="bsz-utr-input" autocomplete="off" placeholder="Payment ke baad mila UTR / Ref ID likhein" style="width:100%; padding:10px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.15rem; box-sizing:border-box; margin-bottom:10px;">

                <label style="display:block; margin-bottom:5px; color:#cbd5e1; font-weight:600;">Payment Screenshot (Required):</label>
                <input type="file" id="bsz-payment-screenshot" accept="image/*" style="width:100%; padding:8px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#cbd5e1; font-size:1.05rem; box-sizing:border-box;">

                <div id="bsz-ocr-alert-box" style="display:none; margin-top:10px; padding:10px 12px; border-radius:10px; background:rgba(220,38,38,0.18); border:1px solid #f87171;"></div>

                <p style="margin:8px 0 0 0; font-size:1.05rem; color:#fbbf24;">
                    ⚠️ Screenshot mein ₹${BSZ_UPI_CONFIG.amount} (ya usse zyada) ka payment aur wahi UTR/Txn ID saaf dikhna chahiye.
                </p>
            </div>
        `,
        didOpen: () => {
            const utrInput = document.getElementById("bsz-utr-input");
            const fileInput = document.getElementById("bsz-payment-screenshot");
            if (utrInput) utrInput.addEventListener("input", clearInPopupAlert);
            if (fileInput) fileInput.addEventListener("change", clearInPopupAlert);
        },
        showCancelButton: true,
        confirmButtonText: "Verify UTR & ₹15 Unlock",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#0284c7",
        cancelButtonColor: "#475569",
        background: "#1e293b",
        color: "#ffffff",
        preConfirm: async () => {
            clearInPopupAlert();

            const inputEl = document.getElementById("bsz-utr-input");
            const fileEl = document.getElementById("bsz-payment-screenshot");
            const utrVal = inputEl ? inputEl.value.trim().toUpperCase() : "";
            const fileObj = fileEl && fileEl.files && fileEl.files[0] ? fileEl.files[0] : null;

            if (!isValidUtrReference(utrVal)) {
                showInPopupAlert("Invalid UTR Format", "Sahi UTR / Transaction ID darj karein (10-35 letters/digits).");
                Swal.showValidationMessage("Sahi UTR / Transaction ID darj karein.");
                return false;
            }
            if (getUsedUtrList().includes(utrVal)) {
                showInPopupAlert("Duplicate UTR ID", "Yeh UTR ID pehle hi submit ki ja chuki hai.");
                Swal.showValidationMessage("Yeh UTR ID pehle hi submit ho chuki hai.");
                return false;
            }
            if (!fileObj) {
                showInPopupAlert("Screenshot Required", "Payment proof ka screenshot upload karna zaroori hai.");
                Swal.showValidationMessage("Payment screenshot upload karna zaroori hai.");
                return false;
            }
            if (!fileObj.type.startsWith("image/")) {
                showInPopupAlert("Invalid File Type", "Sirf image file (JPG/PNG) upload karein.");
                Swal.showValidationMessage("Sirf image file (JPG/PNG) upload karein.");
                return false;
            }
            if (fileObj.size > 5 * 1024 * 1024) {
                showInPopupAlert("File Size Exceeded", "Screenshot 5 MB se chhota hona chahiye.");
                Swal.showValidationMessage("Screenshot 5 MB se chhota hona chahiye.");
                return false;
            }

            Swal.showLoading();
            try {
                const checkRes = await verifyUtrAndAmountInScreenshot(fileObj, utrVal, BSZ_UPI_CONFIG.amount);
                Swal.hideLoading();

                if (!checkRes.ok) {
                    showInPopupAlert(checkRes.title || "Verification Failed", checkRes.error);
                    Swal.showValidationMessage(checkRes.error);
                    return false;
                }
                return { utr: utrVal, file: fileObj, manualAuditNeeded: Boolean(checkRes.manualAuditNeeded) };
            } catch (err) {
                Swal.hideLoading();
                const fallbackMsg = "Screenshot scan karne mein problem aayi. Clear receipt image ke saath dobara try karein.";
                showInPopupAlert("Scan Failed", fallbackMsg);
                Swal.showValidationMessage(fallbackMsg);
                return false;
            }
        }
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            saveUsedUtr(result.value.utr);
            localStorage.setItem(getPaidNoteStorageKey(notePath), "true");
            sendUtrAndScreenshotToTelegram(
                notePath,
                { ...meta, utr: result.value.utr },
                result.value.file,
                result.value.manualAuditNeeded
            );
            if (typeof onUnlockSuccess === "function") {
                onUnlockSuccess();
            }
        }
    });
}

(function guardReaderForPaidNotes() {
    const origReader = window.openBszResourceReader;
    window.openBszResourceReader = function (url, title) {
        const cleanUrl = normalizeNotePath(url);
        const meta = BSZ_PAID_NOTES_MAP[cleanUrl];
        if (meta && !isNoteUnlocked(cleanUrl)) {
            openUpiPaymentPopup(cleanUrl, meta, function () {
                if (typeof origReader === "function") {
                    origReader.call(window, cleanUrl, title || meta.title);
                }
            });
            return;
        }
        if (typeof origReader === "function") {
            return origReader.apply(this, arguments);
        }
    };
})();

document.addEventListener("click", function (e) {
    const anchor = e.target.closest("a");
    if (!anchor) return;
    if (anchor.classList.contains("swal-share-wa-btn")) return;

    const cleanHref = normalizeNotePath(anchor.getAttribute("href"));
    const meta = BSZ_PAID_NOTES_MAP[cleanHref];
    if (!meta) return;

    if (!isNoteUnlocked(cleanHref)) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        openUpiPaymentPopup(cleanHref, meta, function () {
            if (typeof window.openBszResourceReader === "function") {
                window.openBszResourceReader(cleanHref, meta.title);
            } else {
                window.location.href = cleanHref;
            }
        });
    }
}, true);
