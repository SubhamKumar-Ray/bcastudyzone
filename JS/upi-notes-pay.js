// =========================================================================
// 💳 PER-NOTE ₹15 UPI + REQUIRED SCREENSHOT + UTR UNLOCK ENGINE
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
    return /^[A-Za-z0-9]{10,22}$/.test(clean);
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

function sendUtrAndScreenshotToTelegram(notePath, meta, screenshotFile) {
    if (!BSZ_UPI_CONFIG.botToken || !BSZ_UPI_CONFIG.chatId) return;

    const studentUid = localStorage.getItem("student_portal_uid") || "N/A";
    const studentName = localStorage.getItem("student_tracked_name") || "Student";
    const studentCollege = localStorage.getItem("student_tracked_college") || "N/A";
    const studentSem = localStorage.getItem("student_tracked_sem") || `Semester ${meta.sem}`;
    const timeNow = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const storageKey = getPaidNoteStorageKey(notePath);

    const caption =
        `💳 *₹15 SINGLE NOTE PAYMENT + SCREENSHOT SUBMITTED* 💳\n\n` +
        `🆔 *UID:* \`${studentUid}\`\n` +
        `👤 *Student:* ${studentName}\n` +
        `🏫 *College:* ${studentCollege}\n` +
        `📚 *Profile Sem:* ${studentSem}\n` +
        `📘 *Note:* ${meta.title} (Sem ${meta.sem})\n` +
        `📄 *File:* \`${notePath}\`\n` +
        `💰 *Amount:* ₹${BSZ_UPI_CONFIG.amount}\n` +
        `📥 *Payee UPI:* \`${BSZ_UPI_CONFIG.upiId}\`\n` +
        `🧾 *UTR / Ref ID:* \`${meta.utr}\`\n` +
        `🔑 *Unlocked Key:* \`${storageKey}=true\`\n` +
        `🕒 *Time:* ${timeNow}\n` +
        `⚠️ *Action:* Verify screenshot & UTR in UPI history; ban UID if fake.`;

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
                <p style="margin:0 0 6px 0;"><b>Amount:</b> <span style="color:#00ff88; font-weight:800;">₹${BSZ_UPI_CONFIG.amount}</span> (Sirf is note ke liye)</p>
                <p style="margin:0 0 10px 0;"><b>UPI ID:</b> <code style="color:#ffd700;">${BSZ_UPI_CONFIG.upiId}</code></p>
                <div style="text-align:center; margin-bottom:10px;">
                    <img src="${BSZ_UPI_CONFIG.qrImagePath}" alt="UPI QR Code" style="max-width:165px; width:100%; border-radius:10px; border:2px solid #00f7ff; background:#fff; padding:4px;">
                </div>
                <div style="text-align:center; margin-bottom:12px;">
                    <a href="${upiIntentUrl}" style="display:inline-block; padding:8px 14px; background:#16a34a; color:#fff; border-radius:8px; text-decoration:none; font-weight:700;">
                        Pay ₹${BSZ_UPI_CONFIG.amount} via UPI App
                    </a>
                </div>

                <label style="display:block; margin-bottom:5px; color:#cbd5e1; font-weight:600;">UTR / Transaction ID (Required):</label>
                <input type="text" id="bsz-utr-input" autocomplete="off" placeholder="Payment ke baad mila UTR / Ref ID likhein" style="width:100%; padding:10px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.15rem; box-sizing:border-box; margin-bottom:10px;">

                <label style="display:block; margin-bottom:5px; color:#cbd5e1; font-weight:600;">Payment Screenshot (Required):</label>
                <input type="file" id="bsz-payment-screenshot" accept="image/*" style="width:100%; padding:8px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#cbd5e1; font-size:1.05rem; box-sizing:border-box;">

                <p style="margin:8px 0 0 0; font-size:1.05rem; color:#fbbf24;">
                    ⚠️ Is payment se sirf yahi note unlock hoga. Fake UTR ya fake screenshot par account block ho sakta hai.
                </p>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: "Submit Proof & Unlock Note",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#0284c7",
        cancelButtonColor: "#475569",
        background: "#1e293b",
        color: "#ffffff",
        preConfirm: () => {
            const inputEl = document.getElementById("bsz-utr-input");
            const fileEl = document.getElementById("bsz-payment-screenshot");
            const utrVal = inputEl ? inputEl.value.trim().toUpperCase() : "";
            const fileObj = fileEl && fileEl.files && fileEl.files[0] ? fileEl.files[0] : null;

            if (!isValidUtrReference(utrVal)) {
                Swal.showValidationMessage("Sahi UTR / Transaction ID darj karein (10-22 letters/digits).");
                return false;
            }
            if (getUsedUtrList().includes(utrVal)) {
                Swal.showValidationMessage("Yeh UTR ID pehle hi submit ho chuki hai.");
                return false;
            }
            if (!fileObj) {
                Swal.showValidationMessage("Payment screenshot upload karna zaroori hai.");
                return false;
            }
            if (!fileObj.type.startsWith("image/")) {
                Swal.showValidationMessage("Sirf image file (JPG/PNG) upload karein.");
                return false;
            }
            if (fileObj.size > 5 * 1024 * 1024) {
                Swal.showValidationMessage("Screenshot 5 MB se chhota hona chahiye.");
                return false;
            }

            return { utr: utrVal, file: fileObj };
        }
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            saveUsedUtr(result.value.utr);
            localStorage.setItem(getPaidNoteStorageKey(notePath), "true");
            sendUtrAndScreenshotToTelegram(notePath, { ...meta, utr: result.value.utr }, result.value.file);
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