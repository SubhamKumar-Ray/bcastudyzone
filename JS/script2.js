// =========================================================================
// 🏛️ VBU BULLETIN BOARD AUTO-DATE FORMATTER
// =========================================================================
document.addEventListener("DOMContentLoaded", function () {
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    document.querySelectorAll("#noticeList li[data-date]").forEach(item => {
        const raw = item.getAttribute("data-date");
        const parts = raw ? raw.split("-") : [];
        if (parts.length === 3) {
            const mIdx = parseInt(parts[1], 10) - 1;
            const dayStr = parts[2].padStart(2, "0").slice(-2);
            const dayEl = item.querySelector(".vbu-day");
            const monEl = item.querySelector(".vbu-month");
            if (dayEl) dayEl.innerText = dayStr;
            if (monEl && months[mIdx]) monEl.innerText = months[mIdx];
        }
    });
});

// =========================================================================
// 🛠️ CUSTOM SECTION & SEMESTER LOCKS (PRO EDITION)
// =========================================================================
const FIREBASE_CUSTOM_LOCKS_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/customSectionLocks.json";
const LOCAL_CUSTOM_LOCKS_KEY = "bsz_custom_section_locks_v3";

const BSZ_LOCK_KEYS = [
    { key: "all_notes", group: "notes", label: "All Notes (Sem 1–6)" },
    { key: "all_pyq", group: "pyq", label: "All PYQ (Sem 1–6)" },
    { key: "all_syllabus", group: "syllabus", label: "All Syllabus (Sem 1–6)" },
    { key: "notes_sem1", group: "notes", label: "Notes - Sem 1" },
    { key: "notes_sem2", group: "notes", label: "Notes - Sem 2" },
    { key: "notes_sem3", group: "notes", label: "Notes - Sem 3" },
    { key: "notes_sem4", group: "notes", label: "Notes - Sem 4" },
    { key: "notes_sem5", group: "notes", label: "Notes - Sem 5" },
    { key: "notes_sem6", group: "notes", label: "Notes - Sem 6" },
    { key: "pyq_sem1", group: "pyq", label: "PYQ - Sem 1" },
    { key: "pyq_sem2", group: "pyq", label: "PYQ - Sem 2" },
    { key: "pyq_sem3", group: "pyq", label: "PYQ - Sem 3" },
    { key: "pyq_sem4", group: "pyq", label: "PYQ - Sem 4" },
    { key: "pyq_sem5", group: "pyq", label: "PYQ - Sem 5" },
    { key: "pyq_sem6", group: "pyq", label: "PYQ - Sem 6" },
    { key: "syllabus_sem1", group: "syllabus", label: "Syllabus - Sem 1" },
    { key: "syllabus_sem2", group: "syllabus", label: "Syllabus - Sem 2" },
    { key: "syllabus_sem3", group: "syllabus", label: "Syllabus - Sem 3" },
    { key: "syllabus_sem4", group: "syllabus", label: "Syllabus - Sem 4" },
    { key: "syllabus_sem5", group: "syllabus", label: "Syllabus - Sem 5" },
    { key: "syllabus_sem6", group: "syllabus", label: "Syllabus - Sem 6" }
];

window.BSZ_CUSTOM_LOCKS_STATE = {
    locks: {},
    messages: {}
};

let BSZ_ADMIN_LOCK_FILTER = "all";
let BSZ_LAST_LOCKED_CONTEXT = { label: "", sem: null };

function buildAutoProfessionalMessage(targetLabel) {
    const cleanLabel = (targetLabel || "Study Section").trim();
    return (
        `🔄 ${cleanLabel} में सामग्री अपडेट और डेटाबेस सिंक्रोनाइज़ेशन का कार्य चल रहा है; यह सेक्शन शीघ्र ही उपलब्ध होगा।\n\n` +
        `🔄 Content updates and database synchronization are currently in progress for ${cleanLabel}; regular access will resume shortly.`
    );
}

function buildStudentUrgentRequestMessage(targetLabel) {
    const cleanLabel = (targetLabel || "this section").trim();
    return (
        `Hello Sir, "${cleanLabel}" is currently showing Under Maintenance and I urgently need access to this section. Please assist when possible.\n\n` +
        `नमस्ते सर, "${cleanLabel}" अभी Under Maintenance दिखा रहा है और मुझे इस सेक्शन की तुरंत आवश्यकता है। कृपया यथासंभव सहायता करें।`
    );
}

function readLocalLocksBackup() {
    try {
        const raw = localStorage.getItem(LOCAL_CUSTOM_LOCKS_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
            return {
                locks: (parsed.locks && typeof parsed.locks === "object") ? parsed.locks : {},
                messages: (parsed.messages && typeof parsed.messages === "object") ? parsed.messages : {}
            };
        }
    } catch (e) {}
    return null;
}

function writeLocalLocksBackup(stateObj) {
    try {
        localStorage.setItem(LOCAL_CUSTOM_LOCKS_KEY, JSON.stringify({
            locks: stateObj.locks || {},
            messages: stateObj.messages || {}
        }));
    } catch (e) {}
}

(function hydrateLocksImmediately() {
    const backup = readLocalLocksBackup();
    if (backup) {
        window.BSZ_CUSTOM_LOCKS_STATE.locks = backup.locks;
        window.BSZ_CUSTOM_LOCKS_STATE.messages = backup.messages;
    }
})();

function isSpecificTargetLocked(category, semNum) {
    const locks = window.BSZ_CUSTOM_LOCKS_STATE.locks || {};
    const semKey = semNum ? `${category}_sem${semNum}` : "";
    const allKey = `all_${category}`;
    return Boolean(locks[allKey] === true || (semKey && locks[semKey] === true));
}

function getLockMessageForTarget(category, semNum, fallbackLabel) {
    const msgs = window.BSZ_CUSTOM_LOCKS_STATE.messages || {};
    const locks = window.BSZ_CUSTOM_LOCKS_STATE.locks || {};
    const semKey = semNum ? `${category}_sem${semNum}` : "";
    const allKey = `all_${category}`;

    if (semKey && locks[semKey] && typeof msgs[semKey] === "string" && msgs[semKey].trim() !== "") {
        return msgs[semKey].trim();
    }
    if (locks[allKey] && typeof msgs[allKey] === "string" && msgs[allKey].trim() !== "") {
        return msgs[allKey].trim();
    }
    if (semKey && typeof msgs[semKey] === "string" && msgs[semKey].trim() !== "") {
        return msgs[semKey].trim();
    }
    if (typeof msgs[allKey] === "string" && msgs[allKey].trim() !== "") {
        return msgs[allKey].trim();
    }
    return buildAutoProfessionalMessage(fallbackLabel);
}

function refreshDashboardLockBadges() {
    document.querySelectorAll(".bsz-locked-card-pill").forEach(el => el.remove());

    document.querySelectorAll(".dashboard-display-grid .sem-display-card").forEach(card => {
        const semNum = parseInt(card.getAttribute("data-sem"), 10) || null;
        if (!semNum) return;

        if (card.querySelector(".btn-green") && isSpecificTargetLocked("syllabus", semNum)) {
            card.insertAdjacentHTML("beforeend", `<span class="bsz-locked-card-pill">🚧 Under Maintenance</span>`);
        }
        if (card.querySelector(".btn-red") && isSpecificTargetLocked("pyq", semNum)) {
            card.insertAdjacentHTML("beforeend", `<span class="bsz-locked-card-pill">🚧 Under Maintenance</span>`);
        }
        if (card.querySelector(".btn-blue") && isSpecificTargetLocked("notes", semNum)) {
            card.insertAdjacentHTML("beforeend", `<span class="bsz-locked-card-pill">🚧 Under Maintenance</span>`);
        }
    });
}

function captureCurrentAdminFormInputs() {
    const locks = {};
    const messages = {};

    BSZ_LOCK_KEYS.forEach(item => {
        const chk = document.getElementById(`bszLockChk_${item.key}`);
        const inp = document.getElementById(`bszLockMsg_${item.key}`);
        const isChecked = chk ? Boolean(chk.checked) : false;

        locks[item.key] = isChecked;
        messages[item.key] = isChecked && inp ? inp.value : "";
    });

    return { locks, messages };
}

window.filterAdminLockCards = function (filterType, btnEl) {
    BSZ_ADMIN_LOCK_FILTER = filterType || "all";

    document.querySelectorAll(".bsz-admin-filter-chip").forEach(chip => {
        chip.classList.remove("active");
    });
    if (btnEl) btnEl.classList.add("active");

    BSZ_LOCK_KEYS.forEach(item => {
        const card = document.getElementById(`bszLockCard_${item.key}`);
        const chk = document.getElementById(`bszLockChk_${item.key}`);
        if (!card) return;

        const isChecked = chk ? chk.checked : false;
        let show = true;
        if (BSZ_ADMIN_LOCK_FILTER === "locked") {
            show = isChecked;
        } else if (BSZ_ADMIN_LOCK_FILTER !== "all") {
            show = item.group === BSZ_ADMIN_LOCK_FILTER;
        }
        card.style.display = show ? "block" : "none";
    });
};

function updateAdminActiveLockCounter() {
    const countPill = document.getElementById("bszActiveLockCountPill");
    if (!countPill) return;
    const locks = window.BSZ_CUSTOM_LOCKS_STATE.locks || {};
    const activeCount = BSZ_LOCK_KEYS.filter(item => locks[item.key] === true).length;
    countPill.innerText = `${activeCount} Active`;
}

function ensureAdminLockControlsInjected() {
    const adminModal = document.getElementById("adminAdControlModal");
    if (!adminModal || document.getElementById("bszAdminLockPanel")) return;

    const scrollBox =
        document.getElementById("erpLocksHost") ||
        document.querySelector("#erp-tab-locks .erp-card") ||
        document.getElementById("erp-tab-locks");
    if (!scrollBox) return;

    const itemsHtml = BSZ_LOCK_KEYS.map(item => `
        <div id="bszLockCard_${item.key}" class="bsz-admin-lock-card">
            <label class="bsz-admin-lock-top">
                <input type="checkbox" id="bszLockChk_${item.key}" style="accent-color:#ff3838; transform:scale(1.15); cursor:pointer;">
                <span>${item.label}</span>
            </label>
            <input type="text" id="bszLockMsg_${item.key}" class="bsz-admin-lock-msg-input" placeholder="Optional custom message (blank = Hindi + English auto)">
        </div>
    `).join("");

    const panelHtml = `
        <div id="bszAdminLockPanel" class="bsz-admin-lock-panel">
            <div class="bsz-admin-lock-header-row">
                <h4>🛠️ Section Locks (Sem 1–6)</h4>
                <span id="bszActiveLockCountPill" class="bsz-admin-lock-count-pill">0 Active</span>
            </div>
            <div class="bsz-admin-lock-filters">
                <button type="button" class="bsz-admin-filter-chip active" onclick="filterAdminLockCards('all', this)">All</button>
                <button type="button" class="bsz-admin-filter-chip" onclick="filterAdminLockCards('locked', this)">Locked Only</button>
                <button type="button" class="bsz-admin-filter-chip" onclick="filterAdminLockCards('notes', this)">Notes</button>
                <button type="button" class="bsz-admin-filter-chip" onclick="filterAdminLockCards('pyq', this)">PYQ</button>
                <button type="button" class="bsz-admin-filter-chip" onclick="filterAdminLockCards('syllabus', this)">Syllabus</button>
            </div>
            <div class="bsz-admin-lock-list">
                ${itemsHtml}
            </div>
            <div class="bsz-admin-lock-btn-row">
                <button type="button" class="bsz-admin-lock-save-btn" onclick="saveCustomLocksFromAdmin()">
                    💾 Save Locks
                </button>
                <button type="button" class="bsz-admin-lock-clear-btn" onclick="clearAllCustomLocks()">
                    🔓 Unlock All
                </button>
            </div>
            <p id="bszLockSaveStatus" style="color:#00ff88; font-size:1.05rem; margin:6px 0 0 0; text-align:center;"></p>
        </div>
    `;

    const pwBtn = scrollBox.querySelector('button[onclick*="changeAdminPasswordOnline"]');
    if (pwBtn) {
        pwBtn.insertAdjacentHTML("beforebegin", panelHtml);
    } else {
        scrollBox.insertAdjacentHTML("afterbegin", panelHtml);
    }

    BSZ_LOCK_KEYS.forEach(item => {
        const chk = document.getElementById(`bszLockChk_${item.key}`);
        const inp = document.getElementById(`bszLockMsg_${item.key}`);
        const card = document.getElementById(`bszLockCard_${item.key}`);

        if (chk) {
            chk.addEventListener("change", () => {
                const checkedNow = Boolean(chk.checked);
                window.BSZ_CUSTOM_LOCKS_STATE.locks[item.key] = checkedNow;
                if (card) card.classList.toggle("is-locked", checkedNow);
                if (!checkedNow) {
                    window.BSZ_CUSTOM_LOCKS_STATE.messages[item.key] = "";
                    if (inp) inp.value = "";
                }
                writeLocalLocksBackup(window.BSZ_CUSTOM_LOCKS_STATE);
                updateAdminActiveLockCounter();
            });
        }

        if (inp) {
            inp.addEventListener("input", () => {
                window.BSZ_CUSTOM_LOCKS_STATE.messages[item.key] = inp.value;
                writeLocalLocksBackup(window.BSZ_CUSTOM_LOCKS_STATE);
            });
        }
    });

    syncAdminLockPanelUI();
}

function syncAdminLockPanelUI() {
    ensureAdminLockControlsInjected();

    BSZ_LOCK_KEYS.forEach(item => {
        const chk = document.getElementById(`bszLockChk_${item.key}`);
        const inp = document.getElementById(`bszLockMsg_${item.key}`);
        const card = document.getElementById(`bszLockCard_${item.key}`);
        const isLocked = Boolean(window.BSZ_CUSTOM_LOCKS_STATE.locks && window.BSZ_CUSTOM_LOCKS_STATE.locks[item.key] === true);

        if (chk) chk.checked = isLocked;
        if (card) card.classList.toggle("is-locked", isLocked);
        if (inp && document.activeElement !== inp) {
            inp.value = isLocked
                ? ((window.BSZ_CUSTOM_LOCKS_STATE.messages && window.BSZ_CUSTOM_LOCKS_STATE.messages[item.key]) || "")
                : "";
        }
    });

    updateAdminActiveLockCounter();
    refreshDashboardLockBadges();
}

window.fetchCustomLocksFromFirebase = async function () {
    const localSnapshot = readLocalLocksBackup();
    const hasLocal = Boolean(
        localSnapshot &&
        (Object.keys(localSnapshot.locks || {}).length > 0 || Object.keys(localSnapshot.messages || {}).length > 0)
    );

    try {
        const res = await fetch(FIREBASE_CUSTOM_LOCKS_URL, { cache: "no-store" });
        const data = await res.json();

        if (data && typeof data === "object") {
            window.BSZ_CUSTOM_LOCKS_STATE.locks = (data.locks && typeof data.locks === "object") ? data.locks : {};
            window.BSZ_CUSTOM_LOCKS_STATE.messages = (data.messages && typeof data.messages === "object") ? data.messages : {};
            writeLocalLocksBackup(window.BSZ_CUSTOM_LOCKS_STATE);
        } else if (hasLocal) {
            window.BSZ_CUSTOM_LOCKS_STATE.locks = localSnapshot.locks;
            window.BSZ_CUSTOM_LOCKS_STATE.messages = localSnapshot.messages;
        }
    } catch (e) {
        if (hasLocal) {
            window.BSZ_CUSTOM_LOCKS_STATE.locks = localSnapshot.locks;
            window.BSZ_CUSTOM_LOCKS_STATE.messages = localSnapshot.messages;
        }
    }
    syncAdminLockPanelUI();
};

window.saveCustomLocksFromAdmin = async function () {
    ensureAdminLockControlsInjected();

    const captured = captureCurrentAdminFormInputs();
    window.BSZ_CUSTOM_LOCKS_STATE.locks = captured.locks;
    window.BSZ_CUSTOM_LOCKS_STATE.messages = captured.messages;
    writeLocalLocksBackup(window.BSZ_CUSTOM_LOCKS_STATE);
    syncAdminLockPanelUI();

    const statusEl = document.getElementById("bszLockSaveStatus");
    if (statusEl) {
        statusEl.style.color = "#00ff88";
        statusEl.innerText = "⏳ Saving...";
    }

    try {
        await fetch(FIREBASE_CUSTOM_LOCKS_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                locks: captured.locks,
                messages: captured.messages,
                updatedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
            })
        });

        if (statusEl) {
            statusEl.style.color = "#00ff88";
            statusEl.innerText = "✅ Locks saved!";
            setTimeout(() => { if (statusEl) statusEl.innerText = ""; }, 2000);
        }
    } catch (e) {
        if (statusEl) {
            statusEl.style.color = "#ffd700";
            statusEl.innerText = "✅ Saved locally";
            setTimeout(() => { if (statusEl) statusEl.innerText = ""; }, 2000);
        }
    }
};

window.clearAllCustomLocks = async function () {
    ensureAdminLockControlsInjected();

    const emptyLocks = {};
    const emptyMessages = {};
    BSZ_LOCK_KEYS.forEach(item => {
        emptyLocks[item.key] = false;
        emptyMessages[item.key] = "";
    });

    window.BSZ_CUSTOM_LOCKS_STATE.locks = emptyLocks;
    window.BSZ_CUSTOM_LOCKS_STATE.messages = emptyMessages;
    writeLocalLocksBackup(window.BSZ_CUSTOM_LOCKS_STATE);
    syncAdminLockPanelUI();

    const statusEl = document.getElementById("bszLockSaveStatus");
    if (statusEl) {
        statusEl.style.color = "#00ff88";
        statusEl.innerText = "🔓 All locks & messages cleared!";
        setTimeout(() => { if (statusEl) statusEl.innerText = ""; }, 2000);
    }

    try {
        await fetch(FIREBASE_CUSTOM_LOCKS_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                locks: emptyLocks,
                messages: emptyMessages,
                updatedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
            })
        });
    } catch (e) {}
};

function ensureMaintenanceModalExists() {
    if (document.getElementById("bszMaintenanceModal")) return;

    const modalHtml = `
        <div id="bszMaintenanceModal" class="bsz-maint-overlay" onclick="closeBszMaintenanceModal()">
            <div class="bsz-maint-card" onclick="event.stopPropagation()">
                <div class="bsz-maint-header">
                    <div>
                        <h2 class="bsz-maint-big-title">🚧 Under Maintenance</h2>
                        <span id="bszMaintTargetSub" class="bsz-maint-target-sub"></span>
                    </div>
                    <button type="button" class="bsz-maint-close" onclick="closeBszMaintenanceModal()">&times;</button>
                </div>

                <div class="bsz-maint-body">
                    <h3 class="bsz-maint-status-heading">⚠️ सेवा अस्थायी रूप से बंद • Service Temporarily Unavailable</h3>
                    <div id="bszMaintCustomText" class="bsz-maint-note-box"></div>
                    <div class="bsz-maint-safe-strip">
                        ✅ वेबसाइट के बाकी सभी सेक्शन और आपका खाता सुरक्षित हैं • Rest of the portal and your account remain safe &amp; active.
                    </div>
                    <div class="bsz-maint-support-hint">
                        💬 <strong>सहायता / Support:</strong> कोई अनुभाग न खुले तो तुरंत <strong>Feedback &amp; Support</strong> में संदेश भेजें • If any section does not open, send a message via <strong>Feedback &amp; Support</strong>.
                    </div>
                </div>

                <div class="bsz-maint-actions">
                    <button type="button" class="bsz-maint-btn-support" onclick="goToFeedbackSupportFromMaint()">
                        <i class="fas fa-paper-plane"></i> Feedback &amp; Support • संदेश भेजें
                    </button>
                    <button type="button" class="bsz-maint-btn-close" onclick="closeBszMaintenanceModal()">
                        Close • बंद करें
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHtml);
}

window.openUnderMaintenanceModal = function (targetLabel, customMessage, semNum) {
    ensureMaintenanceModalExists();

    const subEl = document.getElementById("bszMaintTargetSub");
    const noteEl = document.getElementById("bszMaintCustomText");
    const modalEl = document.getElementById("bszMaintenanceModal");

    const cleanLabel = (targetLabel || "BCA Study Zone").trim();
    const finalMsg = (customMessage && customMessage.trim() !== "")
        ? customMessage.trim()
        : buildAutoProfessionalMessage(cleanLabel);

    BSZ_LAST_LOCKED_CONTEXT = { label: cleanLabel, sem: semNum || null };

    if (subEl) subEl.innerText = `📌 ${cleanLabel}`;
    if (noteEl) noteEl.innerText = finalMsg;

    if (modalEl) {
        modalEl.style.display = "flex";
        document.body.style.overflow = "hidden";
    }
};

window.closeBszMaintenanceModal = function () {
    const modalEl = document.getElementById("bszMaintenanceModal");
    if (modalEl) modalEl.style.display = "none";
    document.body.style.overflow = "auto";
};

window.goToFeedbackSupportFromMaint = function () {
    window.closeBszMaintenanceModal();
    const target = document.getElementById("about-contact");
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });

        const nameInput = target.querySelector('input[name="NAME"]');
        const collegeSelect = target.querySelector('select[name="COLLEGE"]');
        const semSelect = target.querySelector('select[name="SEMESTER"]');
        const mobileInput = target.querySelector('input[name="mobile"]');
        const msgArea = target.querySelector('textarea[name="MESSAGE"]');

        const savedName = localStorage.getItem("student_tracked_name") || "";
        const savedCollege = localStorage.getItem("student_tracked_college") || "";
        const savedSem = BSZ_LAST_LOCKED_CONTEXT.sem
            ? `Semester ${BSZ_LAST_LOCKED_CONTEXT.sem}`
            : (localStorage.getItem("student_tracked_sem") || "");
        const savedMobile = localStorage.getItem("student_tracked_mobile") || "";

        if (nameInput && !nameInput.value && savedName) nameInput.value = savedName;
        if (collegeSelect && savedCollege) collegeSelect.value = savedCollege;
        if (semSelect && savedSem) semSelect.value = savedSem;
        if (mobileInput && !mobileInput.value && savedMobile) mobileInput.value = savedMobile;

        if (msgArea && BSZ_LAST_LOCKED_CONTEXT.label && !msgArea.value.trim()) {
            const draftMsg = buildStudentUrgentRequestMessage(BSZ_LAST_LOCKED_CONTEXT.label);
            msgArea.value = draftMsg;
            try {
                localStorage.setItem("form_msg_draft", draftMsg);
            } catch (e) {}
        }

        if (msgArea) {
            setTimeout(() => msgArea.focus(), 500);
        }
    } else {
        window.location.hash = "#about-contact";
    }
};

function parseSemFromHref(href) {
    const match = (href || "").match(/sem([1-6])/i);
    return match ? parseInt(match[1], 10) : null;
}

function detectCategoryFromHref(href) {
    const clean = (href || "").trim();
    if (clean.startsWith("Syllabus/") || /syllabus/i.test(clean)) return "syllabus";
    if (clean.startsWith("Notes/") || /notes/i.test(clean)) return "notes";
    if (clean.startsWith("PYQ/") || /pyq/i.test(clean)) return "pyq";
    return null;
}

(function guardStudyPopups() {
    const origPyq = window.openPyqPopup;
    window.openPyqPopup = function (sem) {
        if (isSpecificTargetLocked("pyq", sem)) {
            const label = sem ? `PYQ - Semester ${sem}` : "PYQ (Semester 1–6)";
            window.openUnderMaintenanceModal(label, getLockMessageForTarget("pyq", sem, label), sem);
            return;
        }
        if (typeof origPyq === "function") return origPyq.apply(this, arguments);
    };

    const origNotes = window.openNotesPopup;
    window.openNotesPopup = function (sem) {
        if (isSpecificTargetLocked("notes", sem)) {
            const label = sem ? `Notes - Semester ${sem}` : "Notes (Semester 1–6)";
            window.openUnderMaintenanceModal(label, getLockMessageForTarget("notes", sem, label), sem);
            return;
        }
        if (typeof origNotes === "function") return origNotes.apply(this, arguments);
    };
})();

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        window.closeBszMaintenanceModal();
    }
});

document.addEventListener("DOMContentLoaded", function () {
    ensureAdminLockControlsInjected();
    refreshDashboardLockBadges();
    window.fetchCustomLocksFromFirebase();

    const origOpenAdmin = window.openAdminControlPanel;
    if (typeof origOpenAdmin === "function") {
        window.openAdminControlPanel = function () {
            const res = origOpenAdmin.apply(this, arguments);
            ensureAdminLockControlsInjected();
            window.fetchCustomLocksFromFirebase();
            return res;
        };
    }
});

document.addEventListener("click", function (e) {
    if (e.target.closest('[data-tab="locks"]')) {
        setTimeout(() => {
            ensureAdminLockControlsInjected();
            syncAdminLockPanelUI();
        }, 60);
    }
});

setInterval(function () {
    window.fetchCustomLocksFromFirebase();
}, 15000);


// =========================================================================
// 💳 PER-NOTE ₹15 UPI + REQUIRED SCREENSHOT + UTR UNLOCK ENGINE
// =========================================================================

const FIREBASE_PAYMENT_CONFIG_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/paymentConfig.json";
const BSZ_OFFER_SEEN_KEY = "bsz_seen_offer_version";

const BSZ_UPI_CONFIG = {
    mrp: 100,
    amount: 49,
    upiId: "subham-ray01@ptyes",
    payeeName: "BCA Study Zone",
    offerTitle: "Flash Offer on BCA Notes!",
    offerAlertEnabled: true,
    offerVersion: 1,
    botToken: "9052097399:AAF0c_wvwk4tVamCNo3EYEiSel3EP3cfUgA",
    chatId: "1814896362"
};

function getDiscountPercent(mrp, price) {
    const m = Number(mrp) || 0;
    const p = Number(price) || 0;
    if (m <= p || m <= 0) return 0;
    return Math.round(((m - p) / m) * 100);
}

function buildUpiIntentUrl(noteTitle) {
    const note = noteTitle || "BCA Note Unlock";
    return `upi://pay?pa=${encodeURIComponent(BSZ_UPI_CONFIG.upiId)}&pn=${encodeURIComponent(BSZ_UPI_CONFIG.payeeName)}&am=${BSZ_UPI_CONFIG.amount}&cu=INR&tn=${encodeURIComponent(note)}`;
}

function buildAutoQrImageUrl(upiString) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(upiString)}`;
}

window.dismissBszFlashOffer = function () {
    const modal = document.getElementById("bszFlashOfferModal");
    if (modal) modal.style.display = "none";
    try {
        localStorage.setItem(BSZ_OFFER_SEEN_KEY, String(BSZ_UPI_CONFIG.offerVersion || 1));
    } catch (e) {}
};

function maybeShowFlashOfferModal() {
    const modal = document.getElementById("bszFlashOfferModal");
    if (!modal || !BSZ_UPI_CONFIG.offerAlertEnabled) return;

    const discountPct = getDiscountPercent(BSZ_UPI_CONFIG.mrp, BSZ_UPI_CONFIG.amount);
    if (discountPct <= 0) return;

    const currentVer = String(BSZ_UPI_CONFIG.offerVersion || 1);
    const seenVer = localStorage.getItem(BSZ_OFFER_SEEN_KEY) || "";
    if (seenVer === currentVer) return;

    const mainPage = document.getElementById("mainPage");
    if (mainPage && mainPage.style.display === "none") return;

    const titleEl = document.getElementById("bszOfferModalTitle");
    const descEl = document.getElementById("bszOfferModalDesc");
    const badgeEl = document.getElementById("bszOfferBadge");
    const newEl = document.getElementById("bszOfferNewPrice");
    const oldEl = document.getElementById("bszOfferOldPrice");

    if (titleEl) titleEl.innerText = BSZ_UPI_CONFIG.offerTitle || "Special Notes Offer!";
    if (descEl) descEl.innerText = `Limited-time discount on paid VBU BCA notes. Unlock now at ₹${BSZ_UPI_CONFIG.amount} instead of ₹${BSZ_UPI_CONFIG.mrp}.`;
    if (badgeEl) badgeEl.innerText = `${discountPct}% OFF`;
    if (newEl) newEl.innerText = `₹${BSZ_UPI_CONFIG.amount}`;
    if (oldEl) oldEl.innerText = `₹${BSZ_UPI_CONFIG.mrp}`;

    modal.style.display = "flex";
}

window.fetchPaymentConfigFromFirebase = async function () {
    try {
        const res = await fetch(FIREBASE_PAYMENT_CONFIG_URL, { cache: "no-store" });
        const data = await res.json();
        if (data && typeof data === "object") {
            if (data.upiId) BSZ_UPI_CONFIG.upiId = String(data.upiId).trim();
            if (data.payeeName) BSZ_UPI_CONFIG.payeeName = String(data.payeeName).trim();
            if (Number(data.mrp) > 0) BSZ_UPI_CONFIG.mrp = Number(data.mrp);
            if (Number(data.amount) > 0) BSZ_UPI_CONFIG.amount = Number(data.amount);
            if (typeof data.offerTitle === "string" && data.offerTitle.trim()) {
                BSZ_UPI_CONFIG.offerTitle = data.offerTitle.trim();
            }
            if (typeof data.offerAlertEnabled === "boolean") {
                BSZ_UPI_CONFIG.offerAlertEnabled = data.offerAlertEnabled;
            }
            if (Number(data.offerVersion) > 0) {
                BSZ_UPI_CONFIG.offerVersion = Number(data.offerVersion);
            }
        }
    } catch (e) {}

    const upiEl = document.getElementById("erpPayUpiId");
    const nameEl = document.getElementById("erpPayName");
    const mrpEl = document.getElementById("erpPayMrp");
    const amtEl = document.getElementById("erpPayAmount");
    const offerTitleEl = document.getElementById("erpPayOfferTitle");
    const offerChkEl = document.getElementById("erpPayOfferAlertEnabled");

    if (upiEl) upiEl.value = BSZ_UPI_CONFIG.upiId;
    if (nameEl) nameEl.value = BSZ_UPI_CONFIG.payeeName;
    if (mrpEl) mrpEl.value = BSZ_UPI_CONFIG.mrp;
    if (amtEl) amtEl.value = BSZ_UPI_CONFIG.amount;
    if (offerTitleEl) offerTitleEl.value = BSZ_UPI_CONFIG.offerTitle;
    if (offerChkEl) offerChkEl.checked = Boolean(BSZ_UPI_CONFIG.offerAlertEnabled);

    window.updateErpPaymentLivePreview();
    maybeShowFlashOfferModal();
};

window.updateErpPaymentLivePreview = function () {
    const upi = (document.getElementById("erpPayUpiId")?.value || BSZ_UPI_CONFIG.upiId).trim();
    const name = (document.getElementById("erpPayName")?.value || BSZ_UPI_CONFIG.payeeName).trim();
    const mrp = Number(document.getElementById("erpPayMrp")?.value || BSZ_UPI_CONFIG.mrp);
    const amt = Number(document.getElementById("erpPayAmount")?.value || BSZ_UPI_CONFIG.amount);
    const off = getDiscountPercent(mrp, amt);

    const discEl = document.getElementById("erpPayPreviewDiscount");
    const mrpPrev = document.getElementById("erpPayPreviewMrp");
    const amtPrev = document.getElementById("erpPayPreviewAmount");
    const qrPrev = document.getElementById("erpPayPreviewQr");
    const upiPrev = document.getElementById("erpPayPreviewUpi");

    if (discEl) {
        discEl.style.display = off > 0 ? "inline-block" : "none";
        discEl.innerText = `${off}% OFF`;
    }
    if (mrpPrev) {
        mrpPrev.style.display = off > 0 ? "inline" : "none";
        mrpPrev.innerText = `₹${mrp}`;
    }
    if (amtPrev) amtPrev.innerText = `₹${amt}`;
    if (upiPrev) upiPrev.innerText = upi;
    if (qrPrev && upi && amt > 0) {
        const upiStr = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(name)}&am=${amt}&cu=INR&tn=${encodeURIComponent("BCA Study Zone")}`;
        qrPrev.src = buildAutoQrImageUrl(upiStr);
    }
};

window.savePaymentConfigFromAdmin = async function () {
    const upiId = (document.getElementById("erpPayUpiId")?.value || "").trim();
    const payeeName = (document.getElementById("erpPayName")?.value || "").trim() || "BCA Study Zone";
    const mrp = Number(document.getElementById("erpPayMrp")?.value || 0);
    const amount = Number(document.getElementById("erpPayAmount")?.value || 0);
    const offerTitle = (document.getElementById("erpPayOfferTitle")?.value || "").trim() || `Flash Offer: Notes at ₹${amount}!`;
    const offerAlertEnabled = Boolean(document.getElementById("erpPayOfferAlertEnabled")?.checked);
    const statusEl = document.getElementById("erpPaySaveStatus");

    if (!upiId || !upiId.includes("@")) {
        alert("⚠️ Sahi UPI ID dalein (e.g. name@ybl ya name@ptyes)");
        return;
    }
    if (amount <= 0 || mrp <= 0 || amount > mrp) {
        alert("⚠️ MRP aur Offer Price sahi dalein (Offer Price MRP se kam ya barabar hona chahiye).");
        return;
    }

    const priceChanged = amount !== Number(BSZ_UPI_CONFIG.amount) || mrp !== Number(BSZ_UPI_CONFIG.mrp);
    const nextVersion = priceChanged
        ? (Number(BSZ_UPI_CONFIG.offerVersion || 1) + 1)
        : Number(BSZ_UPI_CONFIG.offerVersion || 1);

    const payload = {
        upiId,
        payeeName,
        mrp,
        amount,
        offerTitle,
        offerAlertEnabled,
        offerVersion: nextVersion,
        updatedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    };

    try {
        await fetch(FIREBASE_PAYMENT_CONFIG_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        Object.assign(BSZ_UPI_CONFIG, payload);
        window.updateErpPaymentLivePreview();
        if (statusEl) {
            statusEl.style.color = "#059669";
            statusEl.innerText = `✅ Saved! Live ₹${amount} (${getDiscountPercent(mrp, amount)}% OFF) & QR updated.`;
        }
    } catch (e) {
        if (statusEl) {
            statusEl.style.color = "#dc2626";
            statusEl.innerText = "❌ Save failed! Internet check karein.";
        }
    }
};

document.addEventListener("DOMContentLoaded", function () {
    window.fetchPaymentConfigFromFirebase();
});


/*const BSZ_PAID_NOTES_MAP = {
    "Notes/sem1/F1001.html": { sem: 1, title: "Business Communication (F1001)" },
    "Notes/sem1/C1005.html": { sem: 1, title: "Programming in C (C1005)" },
    "Notes/sem2/C2003.html": { sem: 2, title: "Database Management System (C2003)" },
    "Notes/sem2/C2004.html": { sem: 2, title: "OOP Using C++ (C2004)" },
    "Notes/sem3/C3001.html": { sem: 3, title: "Data Structure Using C (C3001)" },
    "Notes/sem3/C3002.html": { sem: 3, title: "Java Programming (C3002)" },
    "Notes/sem5/C5001.html": { sem: 5, title: "Internet Concept & Web Design(C5001)" }
};*/

const BSZ_PAID_NOTES_MAP = {
    // Existing Notes (unchanged)
    "Notes/sem1/F1001.html": { sem: 1, title: "Business Communication (F1001)" },
    "Notes/sem1/C1005.html": { sem: 1, title: "Programming in C (C1005)" },
    "Notes/sem2/C2003.html": { sem: 2, title: "Database Management System (C2003)" },
    "Notes/sem2/C2004.html": { sem: 2, title: "OOP Using C++ (C2004)" },
    "Notes/sem3/C3001.html": { sem: 3, title: "Data Structure Using C (C3001)" },
    "Notes/sem3/C3002.html": { sem: 3, title: "Java Programming (C3002)" },
    "Notes/sem5/C5001.html": { sem: 5, title: "Internet Concept & Web Design(C5001)" },

    // Solved PYQ PDFs (Paid UPI + Admin Approval)
    "PYQ/sem1/solved/2016_19.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2016-2019)" },
    "PYQ/sem1/solved/2017_20.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2017-2020)" },
    "PYQ/sem1/solved/2019_22.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2019-2022)" },
    "PYQ/sem1/solved/2021_24.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2021-2024)" },
    "PYQ/sem1/solved/2022_25.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2022-2025)" },
    "PYQ/sem1/solved/2023_26.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2023-2026)" },
    "PYQ/sem1/solved/2024_27.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2024-2027)" },
    "PYQ/sem1/solved/2025_28.html": { sem: 1, title: "Sem 1 Solved PYQ PDF (2025-2028)" },

    "PYQ/sem2/solved/2016_19.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2016-2019)" },
    "PYQ/sem2/solved/2017_20.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2017-2020)" },
    "PYQ/sem2/solved/2018_21.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2018-2021)" },
    "PYQ/sem2/solved/2020_23.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2020-2023)" },
    "PYQ/sem2/solved/2021_24.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2021-2024)" },
    "PYQ/sem2/solved/2022_25.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2022-2025)" },
    "PYQ/sem2/solved/2023_26.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2023-2026)" },
    "PYQ/sem2/solved/2024_27.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2024-2027)" },
    "PYQ/sem2/solved/2025_28.html": { sem: 2, title: "Sem 2 Solved PYQ PDF (2025-2028)" },

    "PYQ/sem3/solved/2015_18.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2015-2018)" },
    "PYQ/sem3/solved/2016_19.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2016-2019)" },
    "PYQ/sem3/solved/2017_20.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2017-2020)" },
    "PYQ/sem3/solved/2020_23.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2020-2023)" },
    "PYQ/sem3/solved/2021_24.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2021-2024)" },
    "PYQ/sem3/solved/2022_25.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2022-2025)" },
    "PYQ/sem3/solved/2023_26.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2023-2026)" },
    "PYQ/sem3/solved/2024_27.html": { sem: 3, title: "Sem 3 Solved PYQ PDF (2024-2027)" },

    "PYQ/sem4/solved/2015_18.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2015-2018)" },
    "PYQ/sem4/solved/2016_19.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2016-2019)" },
    "PYQ/sem4/solved/2017_20.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2017-2020)" },
    "PYQ/sem4/solved/2018_21.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2018-2021)" },
    "PYQ/sem4/solved/2019_22.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2019-2022)" },
    "PYQ/sem4/solved/2020_23.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2020-2023)" },
    "PYQ/sem4/solved/2021_24.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2021-2024)" },
    "PYQ/sem4/solved/2022_25.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2022-2025)" },
    "PYQ/sem4/solved/2023_26.html": { sem: 4, title: "Sem 4 Solved PYQ PDF (2023-2026)" },

    "PYQ/sem5/solved/2016_19.html": { sem: 5, title: "Sem 5 Solved PYQ PDF (2016-2019)" },
    "PYQ/sem5/solved/2019_22.html": { sem: 5, title: "Sem 5 Solved PYQ PDF (2019-2022)" },
    "PYQ/sem5/solved/2020_23.html": { sem: 5, title: "Sem 5 Solved PYQ PDF (2020-2023)" },
    "PYQ/sem5/solved/2021_24.html": { sem: 5, title: "Sem 5 Solved PYQ PDF (2021-2024)" },
    "PYQ/sem5/solved/2022_25.html": { sem: 5, title: "Sem 5 Solved PYQ PDF (2022-2025)" },
    "PYQ/sem5/solved/2023_26.html": { sem: 5, title: "Sem 5 Solved PYQ PDF (2023-2026)" },

    "PYQ/sem6/solved/2015_18.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2015-2018)" },
    "PYQ/sem6/solved/2016_19.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2016-2019)" },
    "PYQ/sem6/solved/2017_20.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2017-2020)" },
    "PYQ/sem6/solved/2018_21.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2018-2021)" },
    "PYQ/sem6/solved/2019_22.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2019-2022)" },
    "PYQ/sem6/solved/2020_23.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2020-2023)" },
    "PYQ/sem6/solved/2021_24.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2021-2024)" },
    "PYQ/sem6/solved/2022_25.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2022-2025)" },
    "PYQ/sem6/solved/2023_26.html": { sem: 6, title: "Sem 6 Solved PYQ PDF (2023-2026)" }
};

const FIREBASE_DB_ROOT = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app";
const FIREBASE_NOTE_ENTITLEMENTS_URL = `${FIREBASE_DB_ROOT}/noteEntitlements`;
const FIREBASE_USED_UTRS_URL = `${FIREBASE_DB_ROOT}/usedUtrs`;
const BSZ_OWNER_WHATSAPP = "916207554483";

window._bszApprovalFilter = "pending_review";
window._bszApprovalCache = [];

function normalizeNotePath(href) {
    return (href || "").trim().replace(/^\.?\//, "");
}

function getNoteKey(href) {
    return normalizeNotePath(href).toLowerCase().replace(/[^a-z0-9]+/g, "_");
}

function isValidUtrReference(utr) {
    return /^[A-Za-z0-9]{10,35}$/.test((utr || "").trim());
}

function normalizeStrict(str) {
    return (str || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function normalizeFuzzyOcr(str) {
    return normalizeStrict(str).replace(/O/g, "0").replace(/[IL]/g, "1");
}

async function getFileSha256(file) {
    const buf = await file.arrayBuffer();
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
}
function showInPopupAlert(titleText, detailText) {
    const box = document.getElementById("bsz-ocr-alert-box");
    if (!box) return;
    box.innerHTML = `
        <div style="display:flex;align-items:flex-start;gap:10px;">
            <span style="font-size:1.35rem;line-height:1.1;color:#fecaca;">⛔</span>
            <div style="min-width:0;">
                <div style="font-weight:800;color:#ffffff;font-size:1.05rem;letter-spacing:0.2px;margin-bottom:2px;">${titleText}</div>
                <div style="font-weight:600;color:#fee2e2;font-size:0.95rem;line-height:1.4;">${detailText}</div>
            </div>
        </div>
    `;
    box.style.display = "block";
    box.style.background = "#7f1d1d";
    box.style.border = "1.5px solid #ef4444";
    box.style.borderLeft = "5px solid #fca5a5";
    box.style.borderRadius = "10px";
    box.style.padding = "10px 12px";
    box.style.boxShadow = "0 6px 16px rgba(127,29,29,0.28)";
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
                const fullScale = img.width < 1100 ? 2 : 1;
                const fullCanvas = document.createElement("canvas");
                fullCanvas.width = Math.min(img.width * fullScale, 2400);
                fullCanvas.height = Math.min(img.height * fullScale, 3200);
                fullCanvas.getContext("2d").drawImage(img, 0, 0, fullCanvas.width, fullCanvas.height);
                canvases.push(fullCanvas);

                if (img.height > 400) {
                    const cropY = Math.floor(img.height * 0.45);
                    const cropH = img.height - cropY;
                    const botScale = img.width < 1200 ? 2 : 1.5;
                    const botCanvas = document.createElement("canvas");
                    botCanvas.width = Math.min(img.width * botScale, 2400);
                    botCanvas.height = Math.min(cropH * botScale, 2200);
                    botCanvas.getContext("2d").drawImage(img, 0, cropY, img.width, cropH, 0, 0, botCanvas.width, botCanvas.height);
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

async function verifyUtrPresentInScreenshot(file, expectedUtr) {
    const ready = await loadTesseractIfNeeded();
    if (!ready || typeof Tesseract === "undefined" || typeof Tesseract.recognize !== "function") {
        return { ok: true, manualAuditNeeded: true };
    }
    const strictExpected = normalizeStrict(expectedUtr);
    const fuzzyExpected = normalizeFuzzyOcr(expectedUtr);
    const canvases = await buildOcrCanvases(file);

    let combinedStrict = "";
    let combinedFuzzy = "";

    for (let i = 0; i < canvases.length; i++) {
        const res = await Tesseract.recognize(canvases[i], "eng");
        const txt = (res && res.data && res.data.text) ? res.data.text : "";
        combinedStrict += " " + normalizeStrict(txt);
        combinedFuzzy += " " + normalizeFuzzyOcr(txt);

        if (
            (strictExpected && normalizeStrict(txt).includes(strictExpected)) ||
            (fuzzyExpected && normalizeFuzzyOcr(txt).includes(fuzzyExpected))
        ) {
            return { ok: true, manualAuditNeeded: false };
        }
    }

    if (combinedFuzzy.replace(/\s+/g, "").length < 6) {
        return {
            ok: false,
            title: "UTR Not Readable • UTR स्पष्ट नहीं है",
            error: "UTR / Transaction ID is not clearly visible. • साफ स्क्रीनशॉट अपलोड करें।"
        };
    }

    if (
        (strictExpected && combinedStrict.includes(strictExpected)) ||
        (fuzzyExpected && combinedFuzzy.includes(fuzzyExpected))
    ) {
        return { ok: true, manualAuditNeeded: false };
    }

    return {
        ok: false,
        title: "UTR Mismatch • UTR मेल नहीं खा रहा",
        error: `UTR "${expectedUtr}" screenshot me nahi mila.`
    };
}

async function fetchSubjectEntitlement(uid, notePath) {
    if (!uid) return null;
    const key = getNoteKey(notePath);
    const res = await fetch(`${FIREBASE_NOTE_ENTITLEMENTS_URL}/${encodeURIComponent(uid)}/${key}.json`, { cache: "no-store" });
    return await res.json();
}

async function checkGlobalUtrAndHash(utr, fileHash) {
    const [utrRes, hashRes] = await Promise.all([
        fetch(`${FIREBASE_USED_UTRS_URL}/byUtr/${encodeURIComponent(utr)}.json`, { cache: "no-store" }),
        fetch(`${FIREBASE_USED_UTRS_URL}/byHash/${encodeURIComponent(fileHash)}.json`, { cache: "no-store" })
    ]);
    const [utrData, hashData] = await Promise.all([utrRes.json(), hashRes.json()]);
    if (utrData) return { ok: false, reason: "Yeh UTR pehle kisi submission me use ho chuka hai." };
    if (hashData) return { ok: false, reason: "Yeh screenshot pehle upload ho chuka hai (duplicate/edited proof)." };
    return { ok: true };
}

function buildOwnerWhatsAppReviewUrl(studentInfo, notePath, meta) {
    const msg =
        `🔔 *BCA STUDY ZONE — NOTE APPROVAL ALERT*\n` +
        `Student: ${studentInfo.name} (${studentInfo.portalId})\n` +
        `UID: ${studentInfo.uid}\n` +
        `Mobile: ${studentInfo.mobile}\n` +
        `College: ${studentInfo.college}\n` +
        `Semester: ${studentInfo.semester}\n` +
        `Subject: ${meta.title}\n` +
        `File: ${notePath}\n` +
        `Amount: ₹${BSZ_UPI_CONFIG.amount}\n` +
        `UTR: ${meta.utr}\n` +
        `Status: PENDING_REVIEW (Admin Panel se Approve/Ban karein)`;
    return `https://wa.me/${BSZ_OWNER_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

function sendUtrAndScreenshotToTelegram(notePath, meta, screenshotFile, manualAuditNeeded) {
    if (!BSZ_UPI_CONFIG.botToken || !BSZ_UPI_CONFIG.chatId) return;

    const studentUid = localStorage.getItem("student_portal_uid") || "N/A";
    const studentPortalId = localStorage.getItem("student_portal_student_id") || (studentUid !== "N/A" ? `BSZ-${studentUid.slice(-6)}` : "N/A");
    const studentName = localStorage.getItem("student_tracked_name") || "Student";
    const studentCollege = localStorage.getItem("student_tracked_college") || "N/A";
    const studentSem = localStorage.getItem("student_tracked_sem") || `Semester ${meta.sem}`;
    const studentSession = localStorage.getItem("student_tracked_session") || "N/A";
    const studentMobileRaw = (localStorage.getItem("student_tracked_mobile") || "").trim();
    const studentMobile = studentMobileRaw ? `+91${studentMobileRaw}` : "N/A";
    const timeNow = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const verifyStatusText = manualAuditNeeded ? "OCR Fallback" : "UTR Matched";

    const caption =
        `⏳ *PENDING APPROVAL — NOTE PAYMENT PROOF* ⏳\n\n` +
        `🪪 *Portal ID:* \`${studentPortalId}\`\n` +
        `🆔 *Firebase UID:* \`${studentUid}\`\n` +
        `👤 *Name:* ${studentName}\n` +
        `📱 *Mobile:* \`${studentMobile}\`\n` +
        `🏫 *College:* ${studentCollege}\n` +
        `📚 *Semester:* ${studentSem} | 📅 ${studentSession}\n` +
        `📘 *Note:* ${meta.title}\n` +
        `📄 *File:* \`${notePath}\`\n` +
        `💰 *Amount:* ₹${BSZ_UPI_CONFIG.amount} | UPI: \`${BSZ_UPI_CONFIG.upiId}\`\n` +
        `🧾 *UTR:* \`${meta.utr}\` (${verifyStatusText})\n` +
        `🕒 *Time:* ${timeNow}\n` +
        `🔒 *Access:* HOLD (Admin Panel se Approve/Ban karein)`;

    if (screenshotFile) {
        const formData = new FormData();
        formData.append("chat_id", BSZ_UPI_CONFIG.chatId);
        formData.append("photo", screenshotFile);
        formData.append("caption", caption);
        formData.append("parse_mode", "Markdown");
        fetch(`https://api.telegram.org/bot${BSZ_UPI_CONFIG.botToken}/sendPhoto`, { method: "POST", body: formData }).catch(() => {});
    } else {
        fetch(`https://api.telegram.org/bot${BSZ_UPI_CONFIG.botToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: BSZ_UPI_CONFIG.chatId, text: caption, parse_mode: "Markdown" })
        }).catch(() => {});
    }
}

async function submitProofForSubjectReview(notePath, meta, utr, fileObj, manualAuditNeeded) {
    const uid = localStorage.getItem("student_portal_uid") || "";
    if (!uid) {
        return { ok: false, reason: "Student login/UID missing. Pehle portal verify karein." };
    }

    const key = getNoteKey(notePath);
    const fileHash = await getFileSha256(fileObj);
    const check = await checkGlobalUtrAndHash(utr, fileHash);
    if (!check.ok) return check;

    const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const studentInfo = {
        uid,
        portalId: localStorage.getItem("student_portal_student_id") || `BSZ-${uid.slice(-6)}`,
        name: localStorage.getItem("student_tracked_name") || "Student",
        mobile: localStorage.getItem("student_tracked_mobile") || "N/A",
        college: localStorage.getItem("student_tracked_college") || "N/A",
        semester: localStorage.getItem("student_tracked_sem") || `Semester ${meta.sem}`
    };

    const record = {
        uid,
        portalStudentId: studentInfo.portalId,
        studentName: studentInfo.name,
        mobile: studentInfo.mobile,
        collegeName: studentInfo.college,
        currentSemester: studentInfo.semester,
        notePath,
        noteTitle: meta.title,
        utr,
        fileHash,
        amount: BSZ_UPI_CONFIG.amount,
        status: "pending_review", // approved | banned_for_note | pending_review
        banReason: "",
        submittedAt: nowStr
    };

    await Promise.all([
        fetch(`${FIREBASE_NOTE_ENTITLEMENTS_URL}/${encodeURIComponent(uid)}/${key}.json`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(record)
        }),
        fetch(`${FIREBASE_USED_UTRS_URL}/byUtr/${encodeURIComponent(utr)}.json`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ uid, notePath, submittedAt: nowStr })
        }),
        fetch(`${FIREBASE_USED_UTRS_URL}/byHash/${encodeURIComponent(fileHash)}.json`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ uid, notePath, utr, submittedAt: nowStr })
        })
    ]);

    sendUtrAndScreenshotToTelegram(notePath, { ...meta, utr }, fileObj, manualAuditNeeded);
    return { ok: true, waUrl: buildOwnerWhatsAppReviewUrl(studentInfo, notePath, { ...meta, utr }) };
}

window._bszLiveDecisionShowing = false;
window._bszSeenDecisionStamp = localStorage.getItem("bsz_seen_decision_stamp") || "";

function openStudyTargetDirectly(notePath, noteTitle) {
    const meta = BSZ_PAID_NOTES_MAP[notePath] || { title: noteTitle || "Study Notes" };
    if (typeof window.openBszResourceReader === "function") {
        window.openBszResourceReader(notePath, meta.title);
    } else {
        window.location.href = notePath;
    }
}

window.showTargetedDecisionAlert = function (uid, noteKey, item) {
    if (!item || typeof Swal === "undefined" || window._bszLiveDecisionShowing) return;

    const stamp = `${noteKey}_${item.status}_${item.updatedAt || ""}`;
    if (stamp === window._bszSeenDecisionStamp) return;

    window._bszLiveDecisionShowing = true;
    const notePath = item.notePath || "";
    const noteTitle = item.noteTitle || notePath;
    const portalId = localStorage.getItem("student_portal_student_id") || (uid ? `BSZ-${uid.slice(-6)}` : "N/A");
    const studentName = localStorage.getItem("student_tracked_name") || "Student";

    const markSeen = () => {
        window._bszSeenDecisionStamp = stamp;
        localStorage.setItem("bsz_seen_decision_stamp", stamp);
        fetch(`${FIREBASE_NOTE_ENTITLEMENTS_URL}/${encodeURIComponent(uid)}/${noteKey}.json`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ notifySeen: true })
        }).catch(() => {});
    };

    if (item.status === "approved") {
        Swal.fire({
            width: "min(92vw, 490px)",
            icon: "success",
            title: '<span style="color:#059669;font-weight:900;">Payment Approved • स्वीकृत</span>',
            html: `
                <div style="text-align:left;background:#f0fdf4;border:1.5px solid #86efac;border-left:5px solid #059669;border-radius:12px;padding:14px;color:#064e3b;font-size:1.15rem;line-height:1.65;">
                    <div style="font-weight:800;font-size:1.25rem;margin-bottom:6px;">
                        आपका <b>${noteTitle}</b> approve कर दिया गया है — अब आप notes पढ़ सकते हैं।
                    </div>
                    <div><b>Subject:</b> ${noteTitle}</div>
                    <div><b>UTR:</b> <code>${item.utr || "-"}</code></div>
                    <div><b>Updated:</b> ${item.updatedAt || "-"}</div>
                </div>
            `,
            showCancelButton: true,
            confirmButtonText: "Open Notes Now →",
            cancelButtonText: "OK",
            confirmButtonColor: "#059669",
            cancelButtonColor: "#475569"
        }).then((res) => {
            markSeen();
            window._bszLiveDecisionShowing = false;
            if (res.isConfirmed && notePath) {
                openStudyTargetDirectly(notePath, noteTitle);
            }
        });
        return;
    }

    if (item.status === "banned_for_note") {
        const reason = item.banReason || "Fake/unverified payment proof";
        const appealMsg =
            `Hello Sir, mera subject "${noteTitle}" (${notePath}) ban hua tha. Reason: ${reason}. ` +
            `Student: ${studentName} (${portalId}, UID: ${uid}). Main naya payment proof submit kar raha hoon.`;
        const appealUrl = `https://wa.me/${BSZ_OWNER_WHATSAPP}?text=${encodeURIComponent(appealMsg)}`;

        Swal.fire({
            width: "min(92vw, 500px)",
            icon: "error",
            title: '<span style="color:#dc2626;font-weight:900;">Subject Access Banned • प्रतिबंधित</span>',
            html: `
                <div style="text-align:left;background:#fef2f2;border:1.5px solid #fca5a5;border-left:5px solid #dc2626;border-radius:12px;padding:14px;color:#7f1d1d;font-size:1.15rem;line-height:1.65;">
                    <div style="font-weight:800;font-size:1.22rem;margin-bottom:6px;">
                        आपका <b>${noteTitle}</b> access ban कर दिया गया है।
                    </div>
                    <div><b>Reason / कारण:</b> <span style="color:#991b1b;font-weight:800;">${reason}</span></div>
                    <div><b>UTR:</b> <code>${item.utr || "-"}</code></div>
                    <div style="margin-top:8px;font-size:1.05rem;color:#475569;">
                        Dobara access ke liye <b>naya UTR aur naya screenshot</b> ke saath payment submit karein.
                    </div>
                </div>
                <a href="${appealUrl}" target="_blank" style="display:inline-block;margin-top:10px;padding:8px 14px;background:#16a34a;color:#fff;border-radius:8px;text-decoration:none;font-weight:700;">
                    Appeal on WhatsApp
                </a>
            `,
            showCancelButton: true,
            confirmButtonText: "Pay & Re-submit Proof",
            cancelButtonText: "Close",
            confirmButtonColor: "#1e2a78",
            cancelButtonColor: "#64748b"
        }).then((res) => {
            markSeen();
            window._bszLiveDecisionShowing = false;
            if (res.isConfirmed && notePath) {
                openUpiPaymentPopup(notePath, BSZ_PAID_NOTES_MAP[notePath] || { sem: 1, title: noteTitle });
            }
        });
        return;
    }

    window._bszLiveDecisionShowing = false;
};

window.pollMySubjectDecisions = async function () {
    const uid = localStorage.getItem("student_portal_uid") || "";
    if (!uid || window._bszLiveDecisionShowing) return;

    try {
        const res = await fetch(`${FIREBASE_NOTE_ENTITLEMENTS_URL}/${encodeURIComponent(uid)}.json`, { cache: "no-store" });
        const map = await res.json();
        if (!map || typeof map !== "object") return;

        for (const noteKey of Object.keys(map)) {
            const item = map[noteKey];
            if (!item) continue;
            if ((item.status === "approved" || item.status === "banned_for_note") && item.notifySeen === false) {
                window.showTargetedDecisionAlert(uid, noteKey, item);
                break;
            }
        }
    } catch (e) {}
};

setInterval(() => {
    window.pollMySubjectDecisions();
}, 4000);

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => window.pollMySubjectDecisions(), 1200);
});

window.setStudentSubjectAccess = async function (targetUid, notePath, newStatus, banReason = "") {
    const key = getNoteKey(notePath);
    const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    await fetch(`${FIREBASE_NOTE_ENTITLEMENTS_URL}/${encodeURIComponent(targetUid)}/${key}.json`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            status: newStatus,
            banReason: newStatus === "banned_for_note" ? (banReason || "Fake/unverified payment proof") : "",
            updatedAt: nowStr,
            notifySeen: false
        })
    });
};

window.setApprovalFilterTab = function (tabStatus) {
    window._bszApprovalFilter = tabStatus;
    window.openSubjectReviewPanel();
};

window.showApprovedStudentDetails = function (idx) {
    const item = window._bszApprovalCache[idx];
    if (!item || typeof Swal === "undefined") return;
    Swal.fire({
        width: "min(92vw, 460px)",
        title: '<span style="color:#10b981;font-weight:800;">Approved Student Details</span>',
        html: `
            <div style="text-align:left;font-size:1.15rem;line-height:1.7;color:#e2e8f0;background:#0f172a;padding:14px;border-radius:12px;border:1px solid #334155;">
                <div><b>Name:</b> ${item.studentName || "-"}</div>
                <div><b>Portal ID:</b> ${item.portalStudentId || "-"}</div>
                <div><b>Firebase UID:</b> <code>${item.uid || "-"}</code></div>
                <div><b>Mobile:</b> ${item.mobile || "-"}</div>
                <div><b>College:</b> ${item.collegeName || "-"}</div>
                <div><b>Semester:</b> ${item.currentSemester || "-"}</div>
                <div><b>Subject:</b> ${item.noteTitle || item.notePath}</div>
                <div><b>UTR:</b> <code>${item.utr || "-"}</code></div>
                <div><b>Amount:</b> ₹${item.amount || "-"}</div>
                <div><b>Status:</b> <span style="color:#34d399;font-weight:800;">${(item.status || "").toUpperCase()}</span></div>
                ${item.banReason ? `<div><b>Ban Reason:</b> <span style="color:#fca5a5;">${item.banReason}</span></div>` : ""}
                <div><b>Updated:</b> ${item.updatedAt || item.submittedAt || "-"}</div>
            </div>
        `,
        confirmButtonText: "Back to Approvals",
        confirmButtonColor: "#1e2a78",
        background: "#1e293b",
        color: "#ffffff"
    }).then(() => window.openSubjectReviewPanel());
};

window.banSubjectWithReasonPrompt = async function (uid, notePath, noteTitle) {
    if (typeof Swal === "undefined") return;
    const { value: reason } = await Swal.fire({
        title: '<span style="color:#f87171;font-weight:800;">Ban Subject Reason</span>',
        html: `<div style="text-align:left;font-size:1.1rem;color:#cbd5e1;margin-bottom:8px;">Subject: <b>${noteTitle || notePath}</b></div>`,
        input: "text",
        inputPlaceholder: "e.g. Fake/edited screenshot, UTR mismatch, wrong amount",
        inputValue: "Fake/edited payment screenshot",
        showCancelButton: true,
        confirmButtonText: "Confirm Ban",
        confirmButtonColor: "#dc2626",
        background: "#1e293b",
        color: "#ffffff",
        preConfirm: (val) => {
            const clean = (val || "").trim();
            if (!clean) {
                Swal.showValidationMessage("Ban reason likhna zaroori hai.");
                return false;
            }
            return clean;
        }
    });
    if (!reason) return;
    await window.setStudentSubjectAccess(uid, notePath, "banned_for_note", reason);
    window.openSubjectReviewPanel();
};

window.openSubjectReviewPanel = async function () {
    if (typeof Swal === "undefined") return;
    const res = await fetch(`${FIREBASE_NOTE_ENTITLEMENTS_URL}.json`, { cache: "no-store" });
    const allUsers = (await res.json()) || {};
    const allItems = [];

    Object.keys(allUsers).forEach((uid) => {
        const notesObj = allUsers[uid] || {};
        Object.keys(notesObj).forEach((noteKey) => {
            const item = notesObj[noteKey];
            if (!item || !item.notePath) return;
            allItems.push({ uid, noteKey, ...item });
        });
    });

    const activeFilter = window._bszApprovalFilter || "pending_review";
    const filtered = allItems.filter((it) => (it.status || "pending_review") === activeFilter);
    window._bszApprovalCache = filtered;

    const counts = {
        pending_review: allItems.filter(i => (i.status || "pending_review") === "pending_review").length,
        approved: allItems.filter(i => i.status === "approved").length,
        banned_for_note: allItems.filter(i => i.status === "banned_for_note").length
    };

    const tabStyle = (key, color) =>
        `padding:7px 12px;border-radius:8px;border:1.5px solid ${activeFilter === key ? color : "#475569"};background:${activeFilter === key ? color : "#0f172a"};color:#fff;font-weight:800;font-size:1.05rem;cursor:pointer;`;

    const cardsHtml = filtered.map((item, idx) => {
        const status = item.status || "pending_review";
        const badge = status === "approved"
            ? `<span style="background:#065f46;color:#6ee7b7;padding:2px 8px;border-radius:999px;font-weight:800;">APPROVED</span>`
            : status === "banned_for_note"
                ? `<span style="background:#7f1d1d;color:#fecaca;padding:2px 8px;border-radius:999px;font-weight:800;">BANNED</span>`
                : `<span style="background:#78350f;color:#fde68a;padding:2px 8px;border-radius:999px;font-weight:800;">PENDING</span>`;

        let actionButtons = "";
        if (status === "approved") {
            actionButtons = `
                <button type="button" onclick="showApprovedStudentDetails(${idx})" style="padding:7px 12px;background:#059669;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:800;">Approved ✓ (Details)</button>
                <button type="button" onclick="banSubjectWithReasonPrompt('${item.uid}','${item.notePath}','${(item.noteTitle || "").replace(/'/g, "")}')" style="padding:7px 12px;background:#dc2626;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;">Ban Subject</button>
            `;
        } else if (status === "banned_for_note") {
            actionButtons = `
                <button type="button" onclick="setStudentSubjectAccess('${item.uid}','${item.notePath}','approved','').then(()=>openSubjectReviewPanel())" style="padding:7px 12px;background:#059669;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:800;">Approve Now</button>
                <button type="button" onclick="showApprovedStudentDetails(${idx})" style="padding:7px 12px;background:#334155;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;">Details</button>
            `;
        } else {
            actionButtons = `
                <button type="button" onclick="setStudentSubjectAccess('${item.uid}','${item.notePath}','approved','').then(()=>openSubjectReviewPanel())" style="padding:7px 12px;background:#16a34a;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:800;">Approve</button>
                <button type="button" onclick="banSubjectWithReasonPrompt('${item.uid}','${item.notePath}','${(item.noteTitle || "").replace(/'/g, "")}')" style="padding:7px 12px;background:#dc2626;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;">Ban Subject</button>
            `;
        }

        return `
            <div style="background:#0f172a;border:1px solid #334155;border-radius:12px;padding:12px;margin-bottom:10px;text-align:left;font-size:1.12rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="color:#38bdf8;font-size:1.2rem;">${item.studentName || "Student"} (${item.portalStudentId || item.uid})</strong>
                    ${badge}
                </div>
                <div style="color:#e2e8f0;margin-top:4px;"><b>${item.noteTitle || item.notePath}</b> • UTR: <code>${item.utr || "-"}</code> • ₹${item.amount || "-"}</div>
                ${item.banReason ? `<div style="color:#fca5a5;margin-top:4px;font-weight:600;">Reason: ${item.banReason}</div>` : ""}
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">${actionButtons}</div>
            </div>
        `;
    }).join("");

    Swal.fire({
        width: "min(94vw, 650px)",
        title: '<span style="color:#38bdf8;font-weight:800;">Subject Payment Approvals</span>',
        html: `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <button type="button" onclick="setApprovalFilterTab('pending_review')" style="${tabStyle("pending_review", "#d97706")}">Pending (${counts.pending_review})</button>
                <button type="button" onclick="setApprovalFilterTab('approved')" style="${tabStyle("approved", "#059669")}">Approved (${counts.approved})</button>
                <button type="button" onclick="setApprovalFilterTab('banned_for_note')" style="${tabStyle("banned_for_note", "#dc2626")}">Banned (${counts.banned_for_note})</button>
            </div>
            <div style="max-height:58vh;overflow-y:auto;">${cardsHtml || "<p style='color:#94a3b8;'>Is tab me koi record nahi hai.</p>"}</div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        background: "#1e293b",
        color: "#ffffff"
    });
};

async function openUpiPaymentPopup(notePath, meta) {
    if (typeof window.fetchPaymentConfigFromFirebase === "function") {
        await window.fetchPaymentConfigFromFirebase();
    }

    const mrp = Number(BSZ_UPI_CONFIG.mrp || BSZ_UPI_CONFIG.amount);
    const amount = Number(BSZ_UPI_CONFIG.amount || 49);
    const discountPct = getDiscountPercent(mrp, amount);
    const upiIntentUrl = buildUpiIntentUrl(meta.title);
    const dynamicQrUrl = buildAutoQrImageUrl(upiIntentUrl);

    if (typeof Swal === "undefined") {
        alert("Browser does not support SweetAlert2.");
        return;
    }

    Swal.fire({
        padding: "0",
        showCloseButton: false,
        showCancelButton: true,
        confirmButtonText: "Submit for Approval",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#1e2a78",
        cancelButtonColor: "#64748b",
        background: "#ffffff",
        color: "#0f172a",
        customClass: { popup: "bsz-pay-swal-popup", actions: "bsz-pay-swal-actions" },
        html: `
            <div style="font-family:'Poppins',sans-serif; text-align:left; color:#0f172a;">
                <div style="background:linear-gradient(135deg,#1e2a78,#2563eb); color:#fff; padding:11px 16px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                    <div>
                        <strong style="color:#fff; font-size:1.45rem; font-weight:800;">Submit Payment Proof</strong>
                        ${discountPct > 0 ? `<b style="background:#ef4444; color:#fff; font-size:1.05rem; padding:2px 8px; border-radius:999px; margin-left:6px;">${discountPct}% OFF</b>` : ""}
                        <div style="font-size:1.15rem; color:#dbeafe;">${meta.title}</div>
                    </div>
                    <button type="button" onclick="Swal.close()" style="width:30px;height:30px;border-radius:50%;border:1.5px solid #fff;background:rgba(15,23,42,0.35);color:#fff;font-size:18px;font-weight:800;cursor:pointer;">&times;</button>
                </div>
                <div style="padding:12px 16px;">
                    <div class="bsz-pay-grid">
                        <div style="text-align:center; background:#f8fafc; border:1px solid #cbd5e1; border-radius:12px; padding:10px;">
                            <img src="${dynamicQrUrl}" alt="Auto UPI QR" style="width:136px;height:136px;border-radius:8px;border:1.5px solid #1e2a78;background:#fff;padding:4px;margin:0 auto;display:block;">
                            <div style="margin-top:7px;font-size:1.05rem;font-weight:700;">Scan QR Only • Admin Approval Required</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;justify-content:space-between;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 12px;">
                                <div style="font-size:1.75rem;font-weight:900;color:#059669;">₹${amount}</div>
                                <div style="text-align:right;font-size:1.1rem;">${BSZ_UPI_CONFIG.upiId}</div>
                            </div>
                            <input type="text" id="bsz-utr-input" autocomplete="off" placeholder="12-digit UTR / Ref ID" style="width:100%;padding:8px 10px;border-radius:8px;border:1.5px solid #cbd5e1;box-sizing:border-box;">
                            <input type="file" id="bsz-payment-screenshot" accept="image/*" style="width:100%;padding:6px 8px;border-radius:8px;border:1.5px solid #cbd5e1;background:#f8fafc;box-sizing:border-box;">
                            <div id="bsz-ocr-alert-box" style="display:none;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        didOpen: () => {
            document.getElementById("bsz-utr-input")?.addEventListener("input", clearInPopupAlert);
            document.getElementById("bsz-payment-screenshot")?.addEventListener("change", clearInPopupAlert);
        },
        preConfirm: async () => {
            clearInPopupAlert();
            const utrVal = (document.getElementById("bsz-utr-input")?.value || "").trim().toUpperCase();
            const fileObj = document.getElementById("bsz-payment-screenshot")?.files?.[0] || null;

            if (!isValidUtrReference(utrVal)) {
                showInPopupAlert("Invalid UTR • अमान्य UTR", "10–35 alphanumeric UTR / Ref ID sahi se dalein.");
                return false;
            }
            if (!fileObj || !fileObj.type.startsWith("image/")) {
                showInPopupAlert("Screenshot Required • स्क्रीनशॉट जरूरी", "Valid JPG/PNG payment receipt upload karein.");
                return false;
            }
            if (fileObj.size > 5 * 1024 * 1024) {
                showInPopupAlert("File Too Large • फ़ाइल बड़ी है", "Screenshot size 5 MB se kam rakhein.");
                return false;
            }

            Swal.showLoading();
            try {
                const ocrCheck = await verifyUtrPresentInScreenshot(fileObj, utrVal);
                if (!ocrCheck.ok) {
                    Swal.hideLoading();
                    showInPopupAlert(ocrCheck.title, ocrCheck.error);
                    return false;
                }
                const submitRes = await submitProofForSubjectReview(notePath, meta, utrVal, fileObj, Boolean(ocrCheck.manualAuditNeeded));
                Swal.hideLoading();
                if (!submitRes.ok) {
                    showInPopupAlert("Duplicate / Blocked Proof", submitRes.reason);
                    return false;
                }
                return submitRes;
            } catch (err) {
                Swal.hideLoading();
                showInPopupAlert("Verification Failed", "Network ya OCR error aaya, dobara try karein.");
                return false;
            }
        }
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            Swal.fire({
                icon: "info",
                title: "Proof Submitted — Please Wait (Up to 5 Hours)",
                html: `
                    <p style="font-size:1.15rem;line-height:1.6;">
                        Aapka payment proof <b>Telegram &amp; Admin Review</b> me bhej diya gaya hai.<br>
                        <b>Approval me 5 hours tak lag sakte hain</b> — kripya wait karein. Approve hote hi <b>${meta.title}</b> open ho jayega.
                    </p>
                    <a href="${result.value.waUrl}" target="_blank" style="display:inline-block;margin-top:10px;padding:9px 16px;background:#16a34a;color:#fff;border-radius:8px;text-decoration:none;font-weight:800;">
                        Alert Owner on WhatsApp
                    </a>
                `,
                confirmButtonText: "OK, I Will Wait",
                confirmButtonColor: "#1e2a78"
            });
        }
    });
}

async function handlePaidNoteAccess(cleanPath, meta, openCallback) {
    const uid = localStorage.getItem("student_portal_uid") || "";
    const entitlement = uid ? await fetchSubjectEntitlement(uid, cleanPath) : null;

    if (entitlement && entitlement.status === "banned_for_note") {
        const portalId = localStorage.getItem("student_portal_student_id") || (uid ? `BSZ-${uid.slice(-6)}` : "N/A");
        const appealMsg =
            `Hello Sir, mera subject "${meta.title}" (${cleanPath}) ban hua tha. Reason: ${entitlement.banReason || "N/A"}. ` +
            `Student: ${localStorage.getItem("student_tracked_name") || "Student"} (${portalId}, UID: ${uid}). Main naya payment proof submit kar raha hoon.`;
        const appealUrl = `https://wa.me/${BSZ_OWNER_WHATSAPP}?text=${encodeURIComponent(appealMsg)}`;

        Swal.fire({
            icon: "error",
            title: `Blocked for ${meta.title} • प्रतिबंधित`,
            html: `
                <p style="font-size:1.15rem;line-height:1.55;">
                    Is subject ka access block hai: <b>${entitlement.banReason || "Fake/unverified payment proof"}</b>.<br>
                    Dobara access ke liye <b>naya UTR aur naya screenshot</b> ke saath payment submit karein.
                </p>
                <a href="${appealUrl}" target="_blank" style="display:inline-block;margin-top:8px;padding:7px 14px;background:#16a34a;color:#fff;border-radius:8px;text-decoration:none;font-weight:700;">
                    Appeal on WhatsApp
                </a>
            `,
            showCancelButton: true,
            confirmButtonText: "Pay & Re-submit Proof",
            cancelButtonText: "Close",
            confirmButtonColor: "#1e2a78",
            cancelButtonColor: "#64748b"
        }).then((res) => {
            if (res.isConfirmed) {
                openUpiPaymentPopup(cleanPath, meta);
            }
        });
        return;
    }

    if (entitlement && entitlement.status === "approved") {
        openCallback();
        return;
    }

    if (entitlement && entitlement.status === "pending_review") {
        Swal.fire({
            icon: "info",
            title: "Verification Pending (Up to 5 Hours)",
            html: `<p style="font-size:1.15rem;">UTR <code>${entitlement.utr || "-"}</code> Admin approval ke liye hold par hai. Kripya wait karein, approve hote hi note khul jayega.</p>`,
            confirmButtonColor: "#1e2a78"
        });
        return;
    }

    openUpiPaymentPopup(cleanPath, meta);
}

(function installUnifiedStudyGuards() {
    const origReader = window.openBszResourceReader;
    window.openBszResourceReader = function (url, title) {
        const cat = detectCategoryFromHref(url);
        const semNum = parseSemFromHref(url);
        if (cat && isSpecificTargetLocked(cat, semNum)) {
            const label = title || `${cat.toUpperCase()}${semNum ? ` - Sem ${semNum}` : ""}`;
            window.openUnderMaintenanceModal(label, getLockMessageForTarget(cat, semNum, label), semNum);
            return;
        }

        const cleanUrl = normalizeNotePath(url);
        const meta = BSZ_PAID_NOTES_MAP[cleanUrl];
        if (meta) {
            handlePaidNoteAccess(cleanUrl, meta, function () {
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

    document.addEventListener("click", function (e) {
        const anchor = e.target.closest("a");
        if (!anchor) return;
        if (anchor.classList.contains("swal-share-wa-btn") || anchor.id === "bszReaderExternalLink") return;

        const href = (anchor.getAttribute("href") || "").trim();
        if (!href || href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("tel:") || href.startsWith("mailto:")) {
            return;
        }

        const cat = detectCategoryFromHref(href);
        const semNum = parseSemFromHref(href);
        const labelText = (anchor.innerText || "").replace("✓", "").trim();

        if (cat && isSpecificTargetLocked(cat, semNum)) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            const label = labelText || `${cat.toUpperCase()}${semNum ? ` - Sem ${semNum}` : ""}`;
            window.openUnderMaintenanceModal(label, getLockMessageForTarget(cat, semNum, label), semNum);
            return;
        }

        const cleanHref = normalizeNotePath(href);
        const meta = BSZ_PAID_NOTES_MAP[cleanHref];
        if (meta) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            handlePaidNoteAccess(cleanHref, meta, function () {
                if (typeof window.openBszResourceReader === "function") {
                    window.openBszResourceReader(cleanHref, meta.title);
                } else {
                    window.location.href = cleanHref;
                }
            });
        }
    }, true);
})();

// =========================================================================
// 🚀 MY PROJECTS POPUP & LIVE PREVIEW ENGINE (UPGRADED EDITION)
// =========================================================================
const BSZ_PROJECTS_LIST = [
    {
        id: "medicos",
        icon: "💊",
        name: "Maa Laxmi Medicos",
        badge: "LIVE APP",
        badgeColor: "#00ff88",
        borderColor: "#059669",
        btnClass: "medicos-btn",
        subtitle: "Medical Billing (MLM-001+), A4 Estimate Slip & Monthly Refill Reminder System",
        tags: ["HTML/CSS/JS", "Apps Script", "Google Sheets"],
        liveUrl: "https://subhamkumar-ray.github.io/maalaxmimedicos/",
        overview: "A pharmacy billing & monthly medicine refill reminder web app backed by <b>Google Apps Script</b> and <b>Google Sheets</b>.",
        features: [
            "<b>Smart Bill Numbering:</b> Sequential <code>MLM-001</code> onward bill generation on print/create.",
            "<b>A4 Estimate Slip:</b> Includes Batch, Expiry, Seal Verification & Payment Mode.",
            "<b>Monthly Refill Tracker:</b> Tracks <code>Pending</code>, <code>Sent</code>, and <code>Refilled</code> patient cycles."
        ]
    },
    {
        id: "medassist",
        icon: "🩺",
        name: "MedAssist AI",
        badge: "DEMO PREVIEW",
        badgeColor: "#00f7ff",
        borderColor: "#2563eb",
        btnClass: "ai-btn",
        subtitle: "Smart Prescription Scanner, Symptom Checker & Patient Dashboard",
        tags: ["Django", "Gemini AI", "Bootstrap 5"],
        liveUrl: "",
        overview: "A Django-based smart healthcare assistant with a user dashboard, AI Smart Scanner, Symptom Checker, authentication flow, and Google Gemini integration.",
        features: [
            "<b>AI Smart Scanner:</b> Scans uploaded prescriptions/reports and summarizes key details.",
            "<b>Symptom Checker:</b> Helps users explore symptoms with clear guidance and care tips.",
            "<b>User Dashboard &amp; Auth:</b> Clean dashboard with alerts and structured project flow."
        ],
        demoHtml: `
            <div style="text-align:left; background:#0f172a; border:1px solid #334155; border-radius:12px; padding:14px; color:#f8fafc; font-size:1.2rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:8px; margin-bottom:12px;">
                    <span style="font-weight:800; color:#38bdf8;"><i class="fas fa-heartbeat"></i> MedAssist AI — Interactive Demo</span>
                    <button type="button" onclick="openMyProjectsPopup()" style="background:#1e293b; color:#00f7ff; border:1px solid #00f7ff; font-size:1rem; padding:3px 10px; border-radius:8px; cursor:pointer; font-weight:700;">
                        ← Projects
                    </button>
                </div>
                <label style="display:block; color:#cbd5e1; margin-bottom:5px; font-weight:600;">Choose a Sample Feature to Preview:</label>
                <select id="bszMedAssistDemoSelect" onchange="updateMedAssistDemoPreview()" style="width:100%; padding:9px; border-radius:8px; background:#1e293b; color:#fff; border:1px solid #475569; margin-bottom:10px; font-size:1.15rem;">
                    <option value="fever">🤒 Symptom Checker: Mild Fever &amp; Body Ache</option>
                    <option value="rx">📄 AI Smart Scanner: Sample Prescription Summary</option>
                    <option value="bp">🩺 Health Log: BP Reading Check (138/88 mmHg)</option>
                </select>
                <div id="bszMedAssistDemoResult" style="background:#1e293b; border-left:4px solid #00f7ff; padding:11px; border-radius:8px; line-height:1.55; color:#e2e8f0;">
                    <b>🤖 Symptom Guidance:</b> Stay hydrated, check temperature every 6 hours, and take proper rest. Consult a doctor if fever exceeds 102°F or continues beyond 3 days.
                </div>
                <div style="margin-top:10px; font-size:1.05rem; color:#94a3b8;">
                    * Demo preview for portfolio showcase; not a substitute for medical advice.
                </div>
            </div>
        `
    },
    {
        id: "college_erp",
        icon: "🏫",
        name: "College ERP System",
        badge: "DEMO PREVIEW",
        badgeColor: "#fbbf24",
        borderColor: "#d97706",
        btnClass: "ai-btn",
        subtitle: "Student Dashboard, Attendance Tracker, Marks Overview & Fee Status",
        tags: ["HTML/CSS/JS", "Dashboard UI", "Role Views"],
        liveUrl: "",
        overview: "A college ERP web concept designed for students and faculty to view attendance, academic records, notices, and fee summaries cleanly.",
        features: [
            "<b>Attendance Tracker:</b> Subject-wise attendance percentage and exam eligibility status.",
            "<b>Marks &amp; Academic View:</b> Structured semester/internal summary for quick reference.",
            "<b>Fee &amp; Notice Module:</b> Clear status cards with simple navigation."
        ],
        demoHtml: `
            <div style="text-align:left; background:#0f172a; border:1px solid #334155; border-radius:12px; padding:14px; color:#f8fafc; font-size:1.2rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:8px; margin-bottom:12px;">
                    <span style="font-weight:800; color:#fbbf24;"><i class="fas fa-university"></i> College ERP — Interactive Demo</span>
                    <button type="button" onclick="openMyProjectsPopup()" style="background:#1e293b; color:#fbbf24; border:1px solid #fbbf24; font-size:1rem; padding:3px 10px; border-radius:8px; cursor:pointer; font-weight:700;">
                        ← Projects
                    </button>
                </div>
                <label style="display:block; color:#cbd5e1; margin-bottom:5px; font-weight:600;">Switch ERP Module Preview:</label>
                <select id="bszErpDemoSelect" onchange="updateCollegeErpDemoPreview()" style="width:100%; padding:9px; border-radius:8px; background:#1e293b; color:#fff; border:1px solid #475569; margin-bottom:10px; font-size:1.15rem;">
                    <option value="attendance">📊 Attendance Summary (84% Overall)</option>
                    <option value="marks">📝 Internal &amp; Semester Marks Overview</option>
                    <option value="fees">💳 Academic Fee &amp; Receipt Status</option>
                </select>
                <div id="bszErpDemoResult" style="background:#1e293b; border-left:4px solid #fbbf24; padding:11px; border-radius:8px; line-height:1.55; color:#e2e8f0;">
                    <b>📊 Attendance Overview:</b> Web Design: 88% • DBMS: 82% • Data Structures: 85% • Status: <b>Eligible for Exams</b>.
                </div>
            </div>
        `
    }
];

window.updateMedAssistDemoPreview = function () {
    const sel = document.getElementById("bszMedAssistDemoSelect");
    const box = document.getElementById("bszMedAssistDemoResult");
    if (!sel || !box) return;

    if (sel.value === "fever") {
        box.innerHTML = "<b>🤖 Symptom Guidance:</b> Stay hydrated, check temperature every 6 hours, and take proper rest. Consult a doctor if fever exceeds 102°F or continues beyond 3 days.";
    } else if (sel.value === "rx") {
        box.innerHTML = "<b>📄 OCR Scan Result:</b><br>• <b>Paracetamol 650mg:</b> Fever &amp; pain relief (SOS).<br>• <b>Cetirizine 10mg:</b> Anti-allergic (Once daily at night).";
    } else {
        box.innerHTML = "<b>🩺 BP Insight (138/88 mmHg):</b> Mildly elevated range. Reduce excess salt, re-check after 15 minutes of rest, and share readings with your physician.";
    }
};

window.updateCollegeErpDemoPreview = function () {
    const sel = document.getElementById("bszErpDemoSelect");
    const box = document.getElementById("bszErpDemoResult");
    if (!sel || !box) return;

    if (sel.value === "attendance") {
        box.innerHTML = "<b>📊 Attendance Overview:</b> Web Design: 88% • DBMS: 82% • Data Structures: 85% • Status: <b>Eligible for Exams</b>.";
    } else if (sel.value === "marks") {
        box.innerHTML = "<b>📝 Marks Overview:</b> Mid-Sem &amp; Practical records structured by semester and subject code with instant summary view.";
    } else {
        box.innerHTML = "<b>💳 Fee Status:</b> Semester fee status, due/paid summary, and printable confirmation slip workflow.";
    }
};

window.openMyProjectsPopup = function () {
    if (typeof Swal === "undefined") {
        window.openSingleProjectPreview("medicos");
        return;
    }

    const seenIds = new Set();
    const uniqueProjects = BSZ_PROJECTS_LIST.filter((item) => {
        if (!item || !item.id || seenIds.has(item.id)) return false;
        seenIds.add(item.id);
        return true;
    });

    const cardsHtml = uniqueProjects.map((p) => {
        const tagsHtml = (p.tags || []).map(t => `<span>${t}</span>`).join("");
        return `
            <div class="bsz-proj-popup-item" style="border-left: 5px solid ${p.borderColor};">
                <div class="bsz-proj-popup-head">
                    <span class="bsz-proj-popup-title">${p.icon} ${p.name}</span>
                    <span class="bsz-proj-popup-tag" style="color:${p.badgeColor}; border-color:${p.badgeColor};">${p.badge}</span>
                </div>
                <div class="bsz-proj-popup-sub">${p.subtitle}</div>
                <div class="bsz-proj-popup-tags-row">${tagsHtml}</div>
                <div class="bsz-proj-popup-btns">
                    <button type="button" class="bsz-proj-btn-live ${p.btnClass}" onclick="openSingleProjectPreview('${p.id}')">
                        <i class="fas fa-eye"></i> Live Preview
                    </button>
                    <button type="button" class="bsz-proj-btn-info" onclick="openSingleProjectDetails('${p.id}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        `;
    }).join("");

    Swal.fire({
        width: "min(93vw, 480px)",
        padding: "16px",
        title: '<span style="color:#00f7ff; font-size:1.55rem; font-weight:800;">🚀 My Projects — By Subham Kumar Ray</span>',
        html: `
            <p style="color:#94a3b8; font-size:1.15rem; margin:0 0 12px 0;">
                Total <b>${uniqueProjects.length} Projects</b> — Select any project to explore:
            </p>
            <div class="bsz-proj-popup-list" style="max-height: 62vh; overflow-y: auto; padding-right: 4px;">
                ${cardsHtml}
            </div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        background: "#1e293b",
        color: "#ffffff"
    });
};

window.openSingleProjectPreview = function (id) {
    const proj = BSZ_PROJECTS_LIST.find(item => item.id === id);
    if (!proj) return;

    if (proj.liveUrl && proj.liveUrl.trim() !== "") {
        if (typeof window.openBszResourceReader === "function") {
            window.openBszResourceReader(proj.liveUrl, `${proj.name} — Live Preview`);
            const loader = document.getElementById("bszReaderLoader");
            if (loader) {
                loader.style.display = "block";
                loader.innerHTML = `⏳ Loading ${proj.name}... Agar slow load ho toh upar right-side icon se new tab mein kholein.`;
            }
        } else {
            window.open(proj.liveUrl, "_blank");
        }
        return;
    }

    Swal.fire({
        width: "min(94vw, 520px)",
        title: `<span style="color:#00f7ff; font-size:1.5rem; font-weight:800;">${proj.icon} ${proj.name} — Preview</span>`,
        html: proj.demoHtml || `<p style="color:#cbd5e1; font-size:1.25rem;">${proj.overview}</p>`,
        showCancelButton: true,
        confirmButtonText: "← Back to Projects",
        cancelButtonText: "Close",
        confirmButtonColor: "#1e2a78",
        cancelButtonColor: "#475569",
        background: "#0b1329",
        color: "#ffffff"
    }).then((res) => {
        if (res.isConfirmed) window.openMyProjectsPopup();
    });
};

window.openSingleProjectDetails = function (id) {
    const proj = BSZ_PROJECTS_LIST.find(item => item.id === id);
    if (!proj) return;

    const featuresHtml = (proj.features || []).map((f, i) => `<div>${i + 1}. ${f}</div>`).join("");

    Swal.fire({
        width: "min(94vw, 500px)",
        title: `<span style="color:#ffd700; font-size:1.5rem; font-weight:800;">📐 ${proj.name} — Details</span>`,
        html: `
            <div style="text-align:left; font-size:1.25rem; line-height:1.65; color:#e2e8f0;">
                <p style="margin-bottom:10px;">${proj.overview}</p>
                <div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:12px; margin-bottom:10px;">
                    <div style="color:#ffd700; font-weight:700; margin-bottom:6px;">⚙️ Key Features Built:</div>
                    ${featuresHtml}
                </div>
                <p style="color:#94a3b8; font-size:1.12rem; margin:0;">Tech Stack: ${(proj.tags || []).join(" • ")}</p>
            </div>
        `,
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Live Preview 🚀",
        denyButtonText: "← Back",
        cancelButtonText: "Close",
        confirmButtonColor: "#059669",
        denyButtonColor: "#1e2a78",
        cancelButtonColor: "#475569",
        background: "#0b1329",
        color: "#ffffff"
    }).then((res) => {
        if (res.isConfirmed) window.openSingleProjectPreview(id);
        else if (res.isDenied) window.openMyProjectsPopup();
    });
};


// =========================================================================
// ⭐ LIVE STUDENT RATING ENGINE (BILINGUAL EN + HI, STARTS AT 0.0) + SEO SCHEMA
// =========================================================================
(function bszLiveRatingAndSeoSystem() {
    const FIREBASE_RATINGS_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/websiteRatings";
    const TG_RATING_TOKEN = "8877155299:AAEkOtDEv2jc2A5Elyt7tkHSy1cJEEMKR8s";
    const TG_RATING_CHAT = "@bca_dashboard_subham";

    let currentPickedStars = 0;
    let selectedTagsSet = new Set();

    const STAR_LABELS = {
        1: "1 Star — Needs Improvement • सुधार की आवश्यकता है",
        2: "2 Stars — Fair • सामान्य अनुभव",
        3: "3 Stars — Good Study Portal • अच्छा अध्ययन पोर्टल",
        4: "4 Stars — Very Helpful Notes • अत्यंत उपयोगी नोट्स",
        5: "5 Stars — Best VBU BCA Hub • सर्वश्रेष्ठ VBU BCA पोर्टल 🔥"
    };

    // 1. GOOGLEBOT / SEARCH CRAWLER BYPASS
    function enableSearchEngineCrawlerBypass() {
        const ua = (navigator.userAgent || "").toLowerCase();
        const isBot = /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebot|ia_archiver/i.test(ua);
        if (isBot) {
            const gw = document.getElementById("brand-gateway-screen");
            const ld = document.getElementById("loader");
            const pop = document.getElementById("studentTrackingPopup");
            const main = document.getElementById("mainPage");
            if (gw) gw.style.display = "none";
            if (ld) ld.style.display = "none";
            if (pop) pop.style.display = "none";
            if (main) main.style.display = "block";
        }
    }

    // 2. STAR PICKER CLICK HANDLER
    function initStarPickerEvents() {
        const btns = document.querySelectorAll("#bszStarPicker .bsz-star-btn");
        const labelEl = document.getElementById("bszStarSelectedLabel");
        if (!btns.length) return;

        btns.forEach((btn) => {
            btn.addEventListener("click", () => {
                currentPickedStars = parseInt(btn.getAttribute("data-val"), 10) || 0;
                btns.forEach((b) => {
                    const v = parseInt(b.getAttribute("data-val"), 10);
                    b.classList.toggle("active", v <= currentPickedStars);
                });
                if (labelEl && STAR_LABELS[currentPickedStars]) {
                    labelEl.innerText = STAR_LABELS[currentPickedStars];
                }
            });
        });
    }

    window.toggleBszRatingTag = function (btnEl, tagText) {
        if (!btnEl) return;
        if (selectedTagsSet.has(tagText)) {
            selectedTagsSet.delete(tagText);
            btnEl.classList.remove("selected");
        } else {
            selectedTagsSet.add(tagText);
            btnEl.classList.add("selected");
        }
    };

    // 3. UPDATE GOOGLE JSON-LD SCHEMA (ONLY WHEN >= 1 REAL RATING EXISTS)
    function syncGoogleAggregateRatingSchema(avgValue, totalCount, reviewsArray) {
        const schemaTag = document.getElementById("bsz-seo-rating-schema");
        if (!schemaTag) return;

        const baseSchema = {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "BCA Study Zone",
            "alternateName": ["VBU BCA Study Zone", "Subham BCA Zone"],
            "url": "https://subhamkumar-ray.github.io/bcastudyzone/",
            "logo": "https://subhamkumar-ray.github.io/bcastudyzone/Gallary/logo4.png",
            "description": "BCA Study Zone provides certified Notes, Previous Year Questions (PYQs), Syllabus and study resources for VBU BCA students by Subham Kumar Ray."
        };

        if (totalCount > 0) {
            baseSchema.aggregateRating = {
                "@type": "AggregateRating",
                "ratingValue": avgValue.toFixed(1),
                "bestRating": "5",
                "worstRating": "1",
                "ratingCount": String(totalCount)
            };

            const topReviews = reviewsArray.slice(0, 3).map((r) => ({
                "@type": "Review",
                "author": { "@type": "Person", "name": r.studentName || "VBU BCA Student" },
                "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": String(r.stars),
                    "bestRating": "5"
                },
                "reviewBody": r.comment || "Helpful VBU BCA study notes and PYQs."
            }));

            if (topReviews.length > 0) {
                baseSchema.review = topReviews;
            }
        }

        schemaTag.textContent = JSON.stringify(baseSchema);
    }

    // 4. FETCH ALL RATINGS FROM FIREBASE & CALCULATE LIVE AVERAGE (0.0 IF EMPTY)
    window.loadWebsiteRatingsFromFirebase = async function () {
        try {
            const res = await fetch(`${FIREBASE_RATINGS_URL}.json`, { cache: "no-store" });
            const data = await res.json();

            const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
            let totalStars = 0;
            let totalCount = 0;
            const list = [];

            const myUid = localStorage.getItem("student_portal_uid") || "";

            if (data && typeof data === "object") {
                Object.keys(data).forEach((uidKey) => {
                    const item = data[uidKey];
                    if (item && typeof item === "object" && !item.hidden) {
                        const s = Math.min(5, Math.max(1, parseInt(item.stars, 10) || 0));
                        if (s >= 1 && s <= 5) {
                            counts[s] += 1;
                            totalStars += s;
                            totalCount += 1;
                            list.push({ uid: uidKey, ...item, stars: s });
                        }
                    }
                });
            }

            const avg = totalCount > 0 ? (totalStars / totalCount) : 0;
            const avgText = avg.toFixed(1);

            const bigScoreEl = document.getElementById("bszBigRatingScore");
            const totalTextEl = document.getElementById("bszTotalRatingCount");
            const bigStarsEl = document.getElementById("bszBigRatingStars");
            const heroAvgEl = document.getElementById("bszHeroAvg");
            const heroCountEl = document.getElementById("bszHeroCount");
            const heroStarsEl = document.getElementById("bszHeroStars");

            if (bigScoreEl) bigScoreEl.innerText = avgText;
            if (heroAvgEl) heroAvgEl.innerText = avgText;

            if (totalCount === 0) {
                if (totalTextEl) totalTextEl.innerText = "0 Verified Ratings • अभी तक कोई रेटिंग नहीं";
                if (heroCountEl) heroCountEl.innerText = "(0 Ratings • रेटिंग दें)";
                if (heroStarsEl) heroStarsEl.innerText = "☆☆☆☆☆";
            } else {
                const enWord = totalCount === 1 ? "Verified Rating" : "Verified Ratings";
                if (totalTextEl) totalTextEl.innerText = `Based on ${totalCount} ${enWord} • ${totalCount} सत्यापित रेटिंग`;
                if (heroCountEl) heroCountEl.innerText = `(${totalCount} ${enWord})`;
                const filledCount = Math.round(avg);
                if (heroStarsEl) heroStarsEl.innerText = "★".repeat(filledCount) + "☆".repeat(5 - filledCount);
            }

            if (bigStarsEl) {
                let iconsHtml = "";
                for (let i = 1; i <= 5; i++) {
                    if (avg >= i - 0.2) iconsHtml += '<i class="fas fa-star"></i>';
                    else if (avg >= i - 0.7) iconsHtml += '<i class="fas fa-star-half-alt"></i>';
                    else iconsHtml += '<i class="far fa-star"></i>';
                }
                bigStarsEl.innerHTML = iconsHtml;
            }

            for (let star = 1; star <= 5; star++) {
                const pct = totalCount > 0 ? Math.round((counts[star] / totalCount) * 100) : 0;
                const barEl = document.getElementById(`bszBar${star}`);
                const cntEl = document.getElementById(`bszCount${star}`);
                if (barEl) barEl.style.width = `${pct}%`;
                if (cntEl) cntEl.innerText = String(counts[star]);
            }

            if (myUid && data && data[myUid]) {
                const mine = data[myUid];
                const formTitle = document.getElementById("bszRateFormTitle");
                const subBtn = document.getElementById("bszSubmitRatingBtn");
                if (formTitle) formTitle.innerText = `Your Rating (${mine.stars} ★) • अपनी रेटिंग अपडेट करें`;
                if (subBtn) subBtn.innerText = "Update My Rating • रेटिंग अपडेट करें 🔄";
            }

            list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
            const reviewsListEl = document.getElementById("bszReviewsList");
            if (reviewsListEl) {
                if (list.length === 0) {
                    reviewsListEl.innerHTML = `<div class="bsz-empty-reviews">No ratings submitted yet. Be the first student to review! • अभी तक किसी छात्र ने रेटिंग नहीं दी है, पहले समीक्षक बनें! ⭐</div>`;
                } else {
                    reviewsListEl.innerHTML = list.slice(0, 6).map((rev) => {
                        const starsStr = "★".repeat(rev.stars) + "☆".repeat(5 - rev.stars);
                        const safeName = (rev.studentName || "VBU Student").replace(/</g, "&lt;");
                        const safeCollege = (rev.collegeName || "VBU").replace(/</g, "&lt;");
                        const safeSem = (rev.currentSemester || "").replace(/</g, "&lt;");
                        const safeComment = (rev.comment || "").replace(/</g, "&lt;");
                        const tagsLine = Array.isArray(rev.tags) && rev.tags.length > 0
                            ? `<div style="margin-bottom:5px; font-size:1.05rem; color:#2563eb; font-weight:700;">#${rev.tags.join("  #")}</div>`
                            : "";
                        return `
                            <div class="bsz-review-item">
                                <div class="bsz-rev-top">
                                    <span class="bsz-rev-name">${safeName}</span>
                                    <span class="bsz-rev-stars">${starsStr}</span>
                                </div>
                                <div class="bsz-rev-meta">🏫 ${safeCollege}${safeSem ? " • " + safeSem : ""}</div>
                                ${tagsLine}
                                ${safeComment ? `<p class="bsz-rev-text">"${safeComment}"</p>` : ""}
                            </div>
                        `;
                    }).join("");
                }
            }

            syncGoogleAggregateRatingSchema(avg, totalCount, list);
        } catch (err) {}
    };

    // 5. SUBMIT STUDENT RATING TO FIREBASE + TELEGRAM ALERT
    window.submitStudentWebsiteRating = async function () {
        const uid = localStorage.getItem("student_portal_uid");
        const isVerified = localStorage.getItem("student_verified_profile") === "true";

        if (!isVerified || !uid) {
            if (typeof Swal !== "undefined") {
                Swal.fire({
                    icon: "warning",
                    title: "Verification Required • सत्यापन आवश्यक",
                    html: "<p style='font-size:1.25rem; line-height:1.5;'>Please verify your Student Portal profile before submitting a rating.<br><b>रेटिंग सबमिट करने से पहले कृपया अपना छात्र प्रोफ़ाइल सत्यापित करें।</b></p>",
                    confirmButtonText: "Understood • ठीक है",
                    confirmButtonColor: "#1e2a78"
                });
            } else {
                alert("Verification Required: Please verify your Student Portal profile first. • कृपया पहले अपना छात्र प्रोफ़ाइल सत्यापित करें।");
            }
            return;
        }

        if (currentPickedStars < 1 || currentPickedStars > 5) {
            if (typeof Swal !== "undefined") {
                Swal.fire({
                    icon: "info",
                    title: "Select Star Rating • स्टार चुनें ⭐",
                    html: "<p style='font-size:1.25rem; line-height:1.5;'>Please select a rating between 1 and 5 stars.<br><b>कृपया 1 से 5 स्टार के बीच अपनी रेटिंग चुनें।</b></p>",
                    confirmButtonText: "Select Stars • चुनें",
                    confirmButtonColor: "#f59e0b"
                });
            } else {
                alert("Please select 1 to 5 stars first. • कृपया पहले 1 से 5 स्टार चुनें।");
            }
            return;
        }

        const btn = document.getElementById("bszSubmitRatingBtn");
        const commentEl = document.getElementById("bszRatingComment");
        const commentVal = commentEl ? commentEl.value.trim() : "";

        const studentName = localStorage.getItem("student_tracked_name") || "Student";
        const collegeName = localStorage.getItem("student_tracked_college") || "VBU";
        const currentSemester = localStorage.getItem("student_tracked_sem") || "";
        const portalId = localStorage.getItem("student_portal_student_id") || `BSZ-${uid.slice(-6)}`;
        const timeNow = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

        if (btn) {
            btn.disabled = true;
            btn.innerText = "Submitting Rating • सहेजा जा रहा है... ⏳";
        }

        const payload = {
            portalStudentId: portalId,
            studentName: studentName,
            collegeName: collegeName,
            currentSemester: currentSemester,
            stars: currentPickedStars,
            tags: Array.from(selectedTagsSet),
            comment: commentVal,
            updatedAt: timeNow,
            timestamp: Date.now(),
            hidden: false
        };

        try {
            await fetch(`${FIREBASE_RATINGS_URL}/${uid}.json`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const tgText =
                `⭐ *NEW STUDENT RATING SUBMITTED* ⭐\n\n` +
                `🆔 *Portal ID:* \`${portalId}\`\n` +
                `👤 *Name:* ${studentName}\n` +
                `🏫 *College:* ${collegeName}\n` +
                `📚 *Semester:* ${currentSemester || "N/A"}\n` +
                `🌟 *Rating:* ${"★".repeat(currentPickedStars)} (${currentPickedStars}/5)\n` +
                `🏷️ *Tags:* ${payload.tags.length ? payload.tags.join(", ") : "None"}\n` +
                `💬 *Comment:* ${commentVal || "No written comment"}\n` +
                `🕒 *Time:* ${timeNow}`;

            fetch(`https://api.telegram.org/bot${TG_RATING_TOKEN}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: TG_RATING_CHAT,
                    text: tgText,
                    parse_mode: "Markdown"
                })
            }).catch(() => {});

await window.loadWebsiteRatingsFromFirebase();

            const submittedStarsCount = currentPickedStars;

            // ✅ BINAA REFRESH KIYE FORM RESET (COMMENT, STARS & TAGS CLEAR)
            if (commentEl) commentEl.value = "";

            currentPickedStars = 0;
            document.querySelectorAll("#bszStarPicker .bsz-star-btn").forEach((b) => {
                b.classList.remove("active");
            });

            selectedTagsSet.clear();
            document.querySelectorAll("#bszQuickTags .bsz-qtag").forEach((t) => {
                t.classList.remove("selected");
            });

            const starLabelEl = document.getElementById("bszStarSelectedLabel");
            if (starLabelEl) {
                starLabelEl.innerText = "Select stars to rate • रेटिंग देने के लिए स्टार चुनें";
            }

            if (typeof Swal !== "undefined") {
                Swal.fire({
                    icon: "success",
                    title: `Thank You, ${studentName}! • धन्यवाद! 🎉`,
                    html: `<p style='font-size:1.25rem; line-height:1.5;'>Your <b>${submittedStarsCount}-Star</b> rating has been recorded.<br><b>आपकी ${submittedStarsCount}-स्टार रेटिंग सफलतापूर्वक दर्ज कर ली गई है।</b></p>`,
                    confirmButtonText: "Continue • आगे बढ़ें",
                    confirmButtonColor: "#059669"
                });
            }
        } catch (err) {
            alert("Network Error: Unable to submit rating. Please check your connection. • नेटवर्क त्रुटि: कृपया इंटरनेट कनेक्शन जांचें।");
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerText = "Update My Rating • रेटिंग अपडेट करें 🔄";
            }
        }
    };

    document.addEventListener("DOMContentLoaded", function () {
        enableSearchEngineCrawlerBypass();
        initStarPickerEvents();
        window.loadWebsiteRatingsFromFirebase();
    });
})();



window.openWhatsAppChannelDirect = function (e) {
    const channelUrl = "https://whatsapp.com/channel/0029VbD4PqGFMqrTebV4sZ0E";
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
        e.preventDefault();
        window.location.href = channelUrl;
    }
};	



// =========================================================================
// 📢 UNIFIED POPUP QUEUE MANAGER (OFFICIAL MESSAGE + COACHING AD - NO OVERLAP)
// =========================================================================
(function bszAnnouncementPopupEngine() {
    const FIREBASE_ANNOUNCE_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/announcementPopupConfig.json";
    const FIREBASE_AD_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/coachingAdSettings.json";

    let countdownInterval = null;
    let isTimerFinished = false;
    let bszQueueStarted = false;
    let bszCoachingAdPendingAfterAnnouncement = false;
    let bszCoachingAdShownThisLoad = false;

    const DEFAULT_TITLE = "📢 Portal Update & Your Feedback Matters • महत्वपूर्ण सूचना और आपका सुझाव ✨";

    function formatMMSS(sec) {
        const s = Math.max(0, Math.floor(sec));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    }

    function getDefaultBodyHtml() {
        return `
            <div class="bsz-ann-box-en">
                <strong style="color:#1e2a78; display:block; margin-bottom:4px;">📌 Welcome to BCA Study Zone — VBU Academic Hub</strong>
                On this portal you can access <b>Semester 1–6 Notes</b>, <b>Previous Year Questions (PYQs)</b>, <b>VBU Syllabus</b>, <b>Lab Programs</b>, and <b>Official University Notices</b>.<br><br>
                <b>We are continuously improving this website for you.</b> Currently, PYQs contain question papers only. If you want <b>PYQ with Solved Answers</b>, new subject notes, lab solutions, or any extra feature, please submit your suggestion in <b>Feedback &amp; Support</b>.
            </div>
            <div class="bsz-ann-box-hi">
                <strong style="color:#b45309; display:block; margin-bottom:4px;">📌 आपके सुझाव हमारे लिए महत्वपूर्ण हैं</strong>
                इस वेबसाइट पर <b>सेमेस्टर 1 से 6 के नोट्स</b>, <b>PYQ</b>, <b>सिलेबस</b>, <b>लैब प्रोग्राम्स</b> और <b>VBU की ताज़ा सूचनाएं</b> उपलब्ध हैं। किसी भी समस्या या नए फीचर के लिए नीचे <b>Feedback &amp; Support</b> पर क्लिक करें।
            </div>
        `;
    }

    function ensureAnnouncementModalDom() {
        if (document.getElementById("bszAnnouncementOverlay")) return;

        const html = `
            <div id="bszAnnouncementOverlay" class="bsz-ann-overlay" aria-modal="true" role="dialog">
                <div class="bsz-ann-card">
                    <div class="bsz-ann-header">
                        <div style="flex:1; min-width:0;">
                            <span class="bsz-ann-kicker">Official Portal Message • सूचना</span>
                            <h3 id="bszAnnTitleText" class="bsz-ann-title">${DEFAULT_TITLE}</h3>
                        </div>
                        <span id="bszAnnTimerBadge" class="bsz-ann-timer-badge">01:00</span>
                        <button type="button" id="bszAnnCloseBtn" class="bsz-ann-close-x" onclick="closeBszAnnouncementPopup()" aria-label="Close">&times;</button>
                    </div>
                    <div id="bszAnnBodyContent" class="bsz-ann-body"></div>
                    <div class="bsz-ann-footer">
                        <button type="button" class="bsz-ann-btn-feedback" onclick="goToFeedbackFromAnnouncement()">
                            <i class="fas fa-paper-plane"></i> Feedback &amp; Support • अपना सुझाव भेजें
                        </button>
                        <div id="bszAnnWaitNote" class="bsz-ann-wait-note">
                            Please read this message carefully. Close (×) button will appear after the timer ends.
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML("beforeend", html);
    }

    function startCountdown(seconds) {
        if (countdownInterval) clearInterval(countdownInterval);
        let remaining = Math.max(5, parseInt(seconds, 10) || 60);
        isTimerFinished = false;

        const badge = document.getElementById("bszAnnTimerBadge");
        const closeBtn = document.getElementById("bszAnnCloseBtn");
        const waitNote = document.getElementById("bszAnnWaitNote");

        if (closeBtn) closeBtn.classList.remove("unlocked");
        if (badge) {
            badge.style.display = "inline-block";
            badge.innerText = formatMMSS(remaining);
        }
        if (waitNote) {
            waitNote.innerText = `Close (×) button will appear in ${formatMMSS(remaining)} • कृपया संदेश पढ़ें`;
        }

        countdownInterval = setInterval(() => {
            remaining -= 1;
            if (remaining > 0) {
                if (badge) badge.innerText = formatMMSS(remaining);
                if (waitNote) {
                    waitNote.innerText = `Close (×) button will appear in ${formatMMSS(remaining)} • कृपया संदेश पढ़ें`;
                }
            } else {
                clearInterval(countdownInterval);
                countdownInterval = null;
                isTimerFinished = true;
                if (badge) badge.style.display = "none";
                if (closeBtn) closeBtn.classList.add("unlocked");
                if (waitNote) {
                    waitNote.innerText = "You may now close this message using the × button above.";
                }
            }
        }, 1000);
    }

    function triggerQueuedCoachingAdOnce() {
        if (bszCoachingAdShownThisLoad) return;
        bszCoachingAdShownThisLoad = true;
        bszCoachingAdPendingAfterAnnouncement = false;

        const fn = window.BSZ_COACHING_AD_TRIGGER || window.showCoachingAdPopup;
        if (typeof fn === "function") {
            setTimeout(() => fn(), 450);
        }
    }

    window.openBszAnnouncementPopup = function (cfg) {
        const mainPage = document.getElementById("mainPage");
        if (mainPage && mainPage.style.display === "none") return;

        ensureAnnouncementModalDom();

        const titleEl = document.getElementById("bszAnnTitleText");
        const bodyEl = document.getElementById("bszAnnBodyContent");
        const overlay = document.getElementById("bszAnnouncementOverlay");

        if (titleEl) {
            titleEl.innerText = (cfg && cfg.title && cfg.title.trim()) ? cfg.title.trim() : DEFAULT_TITLE;
        }
        if (bodyEl) {
            if (cfg && cfg.message && cfg.message.trim()) {
                const safeMsg = cfg.message.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
                bodyEl.innerHTML = `<div class="bsz-ann-box-en">${safeMsg}</div>`;
            } else {
                bodyEl.innerHTML = getDefaultBodyHtml();
            }
        }

        if (overlay) {
            overlay.style.display = "flex";
            document.body.style.overflow = "hidden";
            startCountdown((cfg && cfg.timerSeconds) ? cfg.timerSeconds : 60);
        }
    };

    window.closeBszAnnouncementPopup = function () {
        if (!isTimerFinished) return;
        const overlay = document.getElementById("bszAnnouncementOverlay");
        if (overlay) overlay.style.display = "none";
        document.body.style.overflow = "auto";

        // Official Message band hone ke baad agar Ad ON tha, to ab 1 baar Ad dikhao
        if (bszCoachingAdPendingAfterAnnouncement) {
            triggerQueuedCoachingAdOnce();
        }
    };

    window.goToFeedbackFromAnnouncement = function () {
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
        isTimerFinished = true;
        const overlay = document.getElementById("bszAnnouncementOverlay");
        if (overlay) overlay.style.display = "none";
        document.body.style.overflow = "auto";

        const target = document.getElementById("about-contact");
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            const msgArea = target.querySelector('textarea[name="MESSAGE"]');
            if (msgArea) {
                setTimeout(() => msgArea.focus(), 550);
            }
        } else {
            window.location.hash = "#about-contact";
        }
    };

    window.loadAnnouncementPopupConfig = async function () {
        try {
            const res = await fetch(FIREBASE_ANNOUNCE_URL, { cache: "no-store" });
            const data = await res.json();
            const cfg = (data && typeof data === "object")
                ? data
                : { enabled: false, timerSeconds: 60, title: "", message: "" };

            const chk = document.getElementById("erpAnnounceEnabled");
            const tmr = document.getElementById("erpAnnounceTimer");
            const ttl = document.getElementById("erpAnnounceTitle");
            const msg = document.getElementById("erpAnnounceMessage");

            if (chk) chk.checked = Boolean(cfg.enabled);
            if (tmr) tmr.value = cfg.timerSeconds || 60;
            if (ttl) ttl.value = cfg.title || "";
            if (msg) msg.value = cfg.message || "";
            return cfg;
        } catch (e) {
            return { enabled: false, timerSeconds: 60, title: "", message: "" };
        }
    };

    window.saveAnnouncementPopupConfig = async function () {
        const enabled = Boolean(document.getElementById("erpAnnounceEnabled")?.checked);
        const timerSeconds = Math.max(5, Math.min(600, parseInt(document.getElementById("erpAnnounceTimer")?.value, 10) || 60));
        const title = (document.getElementById("erpAnnounceTitle")?.value || "").trim();
        const message = (document.getElementById("erpAnnounceMessage")?.value || "").trim();
        const statusEl = document.getElementById("erpAnnounceSaveStatus");

        if (statusEl) {
            statusEl.style.color = "#1e2a78";
            statusEl.innerText = "⏳ Saving popup settings...";
        }

        try {
            await fetch(FIREBASE_ANNOUNCE_URL, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    enabled,
                    timerSeconds,
                    title,
                    message,
                    updatedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
                })
            });

            if (statusEl) {
                statusEl.style.color = "#059669";
                statusEl.innerText = enabled
                    ? `✅ Popup LIVE! Timer: ${timerSeconds} sec (${formatMMSS(timerSeconds)})`
                    : "🛑 Popup is now OFF for all students.";
            }
        } catch (e) {
            if (statusEl) {
                statusEl.style.color = "#dc2626";
                statusEl.innerText = "❌ Save failed! Internet check karein.";
            }
        }
    };

    async function runSmartPopupQueue() {
        if (bszQueueStarted) return;
        const mainPage = document.getElementById("mainPage");
        if (mainPage && mainPage.style.display === "none") return;

        bszQueueStarted = true;

        const [annCfg, adRes] = await Promise.all([
            window.loadAnnouncementPopupConfig(),
            fetch(FIREBASE_AD_URL, { cache: "no-store" }).then(r => r.json()).catch(() => ({ enabled: true }))
        ]);

        const isAnnOn = Boolean(annCfg && annCfg.enabled === true);
        const isAdOn = !(adRes && adRes.enabled === false);

        if (isAnnOn && isAdOn) {
            // 1st: Official Portal Message, 2nd (close karne ke baad): Coaching Ad (sirf 1 baar)
            bszCoachingAdPendingAfterAnnouncement = true;
            window.openBszAnnouncementPopup(annCfg);
        } else if (isAnnOn) {
            bszCoachingAdPendingAfterAnnouncement = false;
            window.openBszAnnouncementPopup(annCfg);
        } else if (isAdOn) {
            triggerQueuedCoachingAdOnce();
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        window.loadAnnouncementPopupConfig();
        setTimeout(() => {
            runSmartPopupQueue();
        }, 2000);
    });
})();


// =========================================================================
// 🎆 MULTI-EVENT AUTO 3D FESTIVAL & EXAM ENGINE (SHOWS ON EVERY REFRESH)
// =========================================================================
(function bszMultiCelebrationEngine() {
    const FB_CEL_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/celebrationSchedule.json";
    let animFrameId = null;

    // Local memory list of events (Date-wise)
    let celState = {
        enabled: true,
        events: [
            {
                id: "ev_ny_2027",
                date: "2027-01-01",
                theme: "newyear",
                title: "2027",
                subtitle: "Happy New Year 2027!",
                message: "Naya saal aap sabhi BCA students ke liye safalta aur khushiyan lekar aaye!"
            }
        ]
    };

    const THEMES = {
        newyear: {
            badge: "✨ HAPPY NEW YEAR CELEBRATION ✨",
            bg: "radial-gradient(circle at center, #1e1b4b 0%, #020617 100%)",
            titleColor: "#ffd700",
            effect: "fireworks",
            defaultTitle: "2027",
            defaultSub: "Wishing You a Prosperous & Successful New Year!",
            defaultMsg: "नया साल आपके और आपके परिवार के लिए नई उम्मीदें, उत्तम स्वास्थ्य और शैक्षणिक सफलता लेकर आए।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><polygon points="60,8 74,42 110,44 82,68 92,104 60,84 28,104 38,68 10,44 46,42" fill="#ffd700" stroke="#fff" stroke-width="2"/><circle cx="60" cy="60" r="14" fill="#00f7ff"/></svg>`
        },
        exam: {
            badge: "🎓 BEST OF LUCK • EXAM DAY SPECIAL",
            bg: "radial-gradient(circle at center, #0f172a 0%, #030712 100%)",
            titleColor: "#00ff88",
            effect: "fireworks",
            defaultTitle: "C LANGUAGE",
            defaultSub: "Best Wishes for Your Examination Success!",
            defaultMsg: "आपकी मेहनत और तैयारी अवश्य सफल होगी। पूरे आत्मविश्वास के साथ परीक्षा दें, हार्दिक शुभकामनाएँ!",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><rect x="18" y="24" width="84" height="58" rx="8" fill="#1e293b" stroke="#00ff88" stroke-width="4"/><path d="M44 44 L32 53 L44 62 M76 44 L88 53 L76 62 M65 40 L55 66" stroke="#00f7ff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10 88 H110 L102 98 H18 Z" fill="#00ff88"/></svg>`
        },
        diwali: {
            badge: "🪔 SHUBH DEEPAWALI • FESTIVAL OF LIGHTS",
            bg: "radial-gradient(circle at center, #451a03 0%, #090302 100%)",
            titleColor: "#fbbf24",
            effect: "fireworks",
            defaultTitle: "HAPPY DIWALI",
            defaultSub: "Wishing You a Bright & Joyous Deepawali!",
            defaultMsg: "दीपों का यह पावन पर्व आपके जीवन में सुख, शांति, समृद्धि और उज्ज्वल भविष्य का प्रकाश लेकर आए।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><path d="M60 14 C75 36 82 52 60 66 C38 52 45 36 60 14 Z" fill="#fde047" stroke="#f97316" stroke-width="3"/><path d="M18 68 Q60 112 102 68 Q82 78 60 78 Q38 78 18 68 Z" fill="#d97706" stroke="#ffd700" stroke-width="3"/></svg>`
        },
        holi: {
            badge: "🎨 HAPPY HOLI • FESTIVAL OF COLORS",
            bg: "radial-gradient(circle at center, #3b0764 0%, #0f172a 100%)",
            titleColor: "#f472b6",
            effect: "confetti",
            defaultTitle: "HAPPY HOLI",
            defaultSub: "Wishing You a Vibrant & Joyful Holi!",
            defaultMsg: "रंगों का यह त्योहार आपके जीवन में खुशहाली, नई ऊर्जा और सफलता के अनेक रंग भर दे।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><circle cx="46" cy="48" r="24" fill="#ec4899"/><circle cx="76" cy="54" r="22" fill="#06b6d4"/><circle cx="60" cy="76" r="22" fill="#facc15"/><circle cx="60" cy="56" r="14" fill="#22c55e"/></svg>`
        },
        saraswati: {
            badge: "🌼 BASANT PANCHAMI • SARASWATI PUJA",
            bg: "radial-gradient(circle at center, #422006 0%, #1c1917 100%)",
            titleColor: "#fde047",
            effect: "flowers",
            defaultTitle: "SARASWATI PUJA",
            defaultSub: "Warm Wishes on Basant Panchami!",
            defaultMsg: "माँ सरस्वती आप सभी विद्यार्थियों को ज्ञान, विवेक और हर परीक्षा में उत्कृष्ट सफलता का आशीर्वाद प्रदान करें।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><path d="M60 22 C74 42 74 68 60 88 C46 68 46 42 60 22 Z" fill="#f472b6"/><path d="M60 88 C32 82 22 60 24 38 C42 48 54 66 60 88 Z" fill="#fb7185"/><path d="M60 88 C88 82 98 60 96 38 C78 48 66 66 60 88 Z" fill="#fb7185"/><ellipse cx="60" cy="94" rx="40" ry="10" fill="#22c55e"/></svg>`
        },
        independence: {
            badge: "🇮🇳 PROUD TO BE INDIAN • JAI HIND",
            bg: "radial-gradient(circle at center, #0c4a6e 0%, #020617 100%)",
            titleColor: "#ff9933",
            effect: "tricolor",
            defaultTitle: "JAI HIND",
            defaultSub: "Saluting the Spirit of Our Great Nation!",
            defaultMsg: "देश के गौरवशाली भविष्य और आप सभी विद्यार्थियों को इस राष्ट्रीय पर्व की हार्दिक शुभकामनाएँ।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><rect x="16" y="26" width="88" height="22" rx="4" fill="#ff9933"/><rect x="16" y="48" width="88" height="22" fill="#ffffff"/><rect x="16" y="70" width="88" height="22" rx="4" fill="#138808"/><circle cx="60" cy="59" r="9" fill="none" stroke="#000080" stroke-width="2.5"/></svg>`
        },
        eid: {
            badge: "🌙 EID MUBARAK • PEACE & JOY",
            bg: "radial-gradient(circle at center, #064e3b 0%, #020617 100%)",
            titleColor: "#ffd700",
            effect: "fireworks",
            defaultTitle: "EID MUBARAK",
            defaultSub: "Wishing You Peace, Happiness & Prosperity!",
            defaultMsg: "ईद का यह मुबारक अवसर आपके जीवन में खुशियाँ, भाईचारा और कामयाबी लेकर आए।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><path d="M72 22 A36 36 0 1 0 88 86 A28 28 0 1 1 72 22 Z" fill="#ffd700"/><polygon points="84,32 88,42 98,42 90,48 93,58 84,52 75,58 78,48 70,42 80,42" fill="#ffffff"/></svg>`
        },
		chhath: {
            badge: "🌅 CHHATH PUJA • MAHA PARV",
            bg: "radial-gradient(circle at center, #7c2d12 0%, #0c0a09 100%)",
            titleColor: "#fbbf24",
            effect: "flowers",
            defaultTitle: "CHHATH PUJA",
            defaultSub: "Warm Wishes on the Auspicious Occasion of Chhath Puja!",
            defaultMsg: "छठ मैया और सूर्य देव आपके जीवन में सुख, शांति, उत्तम स्वास्थ्य और अपार सफलता प्रदान करें।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120">
                    <circle cx="60" cy="58" r="24" fill="#fbbf24" stroke="#f97316" stroke-width="4"/>
                    <path d="M12 78 Q60 66 108 78 L108 98 L12 98 Z" fill="#0284c7" opacity="0.85"/>
                  </svg>`
        },
		durgapuja: {
            badge: "🔱 SHUBH DURGA PUJA • JAI MATA DI",
            bg: "radial-gradient(circle at center, #7f1d1d 0%, #1c0505 100%)",
            titleColor: "#ffd700",
            effect: "flowers",
            defaultTitle: "DURGA PUJA",
            defaultSub: "Wishing You Strength, Peace & Divine Blessings!",
            defaultMsg: "माँ दुर्गा की असीम कृपा से आपके जीवन में सुख, समृद्धि, उत्तम स्वास्थ्य और हर कार्य में सफलता प्राप्त हो।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120">
                    <path d="M60 12 L60 106" stroke="#ffd700" stroke-width="6" stroke-linecap="round"/>
                    <path d="M36 28 Q36 62 60 62 Q84 62 84 28" fill="none" stroke="#ffd700" stroke-width="6" stroke-linecap="round"/>
                    <polygon points="60,6 52,22 68,22" fill="#ffd700"/>
                    <circle cx="60" cy="40" r="7" fill="#ff3838"/>
                  </svg>`
        },
        makarsankranti: {
            badge: "🪁 HAPPY MAKAR SANKRANTI • UTTARAYAN",
            bg: "radial-gradient(circle at center, #0c4a6e 0%, #020617 100%)",
            titleColor: "#fde047",
            effect: "confetti",
            defaultTitle: "MAKAR SANKRANTI",
            defaultSub: "Warm Wishes for New Beginnings & Endless Growth!",
            defaultMsg: "मकर संक्रांति का यह पावन पर्व आपके जीवन में नई ऊर्जा, उत्साह, खुशियाँ और प्रगति की ऊँची उड़ान लेकर आए।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120">
                    <polygon points="60,12 100,52 60,92 20,52" fill="#f97316" stroke="#fde047" stroke-width="4"/>
                    <line x1="60" y1="12" x2="60" y2="92" stroke="#ffffff" stroke-width="2.5"/>
                    <path d="M20 52 Q60 36 100 52" fill="none" stroke="#ffffff" stroke-width="2.5"/>
                    <polygon points="60,92 50,108 70,108" fill="#ec4899"/>
                  </svg>`
        },
        teachersday: {
            badge: "📚 HAPPY TEACHERS' DAY • GRATITUDE & RESPECT",
            bg: "radial-gradient(circle at center, #1e1b4b 0%, #0f172a 100%)",
            titleColor: "#38bdf8",
            effect: "fireworks",
            defaultTitle: "TEACHERS' DAY",
            defaultSub: "Honoring the Mentors Who Shape Our Future!",
            defaultMsg: "शिक्षक दिवस के इस पावन अवसर पर सभी आदरणीय गुरुजनों को सादर नमन, जिनके मार्गदर्शन से हमारा भविष्य उज्ज्वल बनता है।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120">
                    <path d="M18 36 Q38 28 60 38 Q82 28 102 36 L102 86 Q82 76 60 86 Q38 76 18 86 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
                    <line x1="60" y1="38" x2="60" y2="86" stroke="#ffd700" stroke-width="3.5"/>
                    <circle cx="60" cy="22" r="8" fill="#ffd700"/>
                  </svg>`
        },
        rakshabandhan: {
            badge: "🧵 HAPPY RAKSHABANDHAN • BOND OF LOVE",
            bg: "radial-gradient(circle at center, #4a044e 0%, #0f172a 100%)",
            titleColor: "#f472b6",
            effect: "confetti",
            defaultTitle: "RAKSHABANDHAN",
            defaultSub: "Celebrating the Eternal Bond of Love & Trust!",
            defaultMsg: "रक्षाबंधन का यह पवित्र पर्व भाई-बहन के अटूट प्रेम, विश्वास और जीवन भर साथ निभाने की खुशियाँ लेकर आए।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120">
                    <line x1="10" y1="60" x2="110" y2="60" stroke="#ffd700" stroke-width="7" stroke-linecap="round"/>
                    <circle cx="60" cy="60" r="24" fill="#ec4899" stroke="#ffd700" stroke-width="4"/>
                    <circle cx="60" cy="60" r="12" fill="#fde047" stroke="#ffffff" stroke-width="2"/>
                    <circle cx="60" cy="60" r="5" fill="#dc2626"/>
                  </svg>`
        },
        christmas: {
            badge: "🎄 MERRY CHRISTMAS & JOY",
            bg: "radial-gradient(circle at center, #7f1d1d 0%, #020617 100%)",
            titleColor: "#4ade80",
            effect: "snow",
            defaultTitle: "MERRY CHRISTMAS",
            defaultSub: "Warm Greetings & Season's Best Wishes!",
            defaultMsg: "क्रिसमस का यह पावन पर्व आपके जीवन में आनंद, प्रेम और नई सफलताएँ लेकर आए।",
            svg: `<svg viewBox="0 0 120 120" width="120" height="120"><polygon points="60,18 28,62 92,62" fill="#16a34a"/><polygon points="60,42 22,90 98,90" fill="#15803d"/><rect x="52" y="90" width="16" height="16" fill="#78350f"/><circle cx="60" cy="18" r="6" fill="#ffd700"/></svg>`
        }
    };

    function getTodayISO() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }

    function startCanvasEffect(effectType) {
        const canvas = document.getElementById("bszCelebrationCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        let colors = ["#ffd700", "#ff3838", "#00f7ff", "#00ff88", "#ff00aa", "#ff9f1a", "#ffffff"];
        if (effectType === "tricolor") colors = ["#ff9933", "#ffffff", "#138808"];
        if (effectType === "snow") colors = ["#ffffff", "#e0f2fe", "#bae6fd"];
        if (effectType === "flowers") colors = ["#f59e0b", "#fde047", "#fb7185", "#fb923c"];

        function spawnFirework() {
            const x = Math.random() * canvas.width;
            const y = Math.random() * (canvas.height * 0.55) + 40;
            const color = colors[Math.floor(Math.random() * colors.length)];
            for (let i = 0; i < 42; i++) {
                const angle = (Math.PI * 2 * i) / 42;
                const speed = Math.random() * 4.5 + 1.5;
                particles.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    color,
                    size: Math.random() * 3 + 1.5,
                    gravity: 0.06
                });
            }
        }

        function spawnFalling() {
            particles.push({
                x: Math.random() * canvas.width,
                y: -20,
                vx: (Math.random() - 0.5) * 2,
                vy: effectType === "snow" ? Math.random() * 2 + 1 : Math.random() * 3 + 1.8,
                alpha: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: effectType === "flowers" ? Math.random() * 7 + 5 : Math.random() * 5 + 3.5,
                rot: Math.random() * Math.PI
            });
        }

        let tick = 0;
        function animate() {
            tick++;
            if (effectType === "fireworks") {
                ctx.fillStyle = "rgba(2, 6, 23, 0.22)";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                if (tick % 30 === 0 || tick === 1) spawnFirework();
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                if (tick % 3 === 0) spawnFalling();
            }

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                if (effectType === "fireworks") {
                    p.vy += p.gravity;
                    p.alpha -= 0.015;
                } else if (p.y > canvas.height + 20) {
                    p.alpha = 0;
                }
                if (p.alpha <= 0) { particles.splice(i, 1); continue; }

                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                if (effectType === "flowers") ctx.ellipse(p.x, p.y, p.size, p.size * 0.55, p.rot || 0, 0, Math.PI * 2);
                else if (effectType === "confetti" || effectType === "tricolor") ctx.rect(p.x, p.y, p.size, p.size * 0.55);
                else ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
            animFrameId = requestAnimationFrame(animate);
        }
        animate();
    }

    window.applyCelebrationThemePreset = function () {
        const key = document.getElementById("erpCelTheme")?.value || "newyear";
        const t = THEMES[key] || THEMES.newyear;
        const titleEl = document.getElementById("erpCelTitle");
        const subEl = document.getElementById("erpCelSubtitle");
        const msgEl = document.getElementById("erpCelMessage");
        if (titleEl) titleEl.value = t.defaultTitle;
        if (subEl) subEl.value = t.defaultSub;
        if (msgEl) msgEl.value = t.defaultMsg;
    };

    window.closeBszCelebration = function () {
        const overlay = document.getElementById("bszCelebrationOverlay");
        if (overlay) overlay.style.display = "none";
        if (animFrameId) { cancelAnimationFrame(animFrameId); animFrameId = null; }
    };

    window.showBszCelebration = function (ev) {
        const overlay = document.getElementById("bszCelebrationOverlay");
        if (!overlay || !ev) return;

        const theme = THEMES[ev.theme] || THEMES.newyear;
        const studentName = localStorage.getItem("student_tracked_name") || "Student";

        overlay.style.background = theme.bg;
        document.getElementById("bszCelAutoArt").innerHTML = theme.svg;
        document.getElementById("bszCelBadge").innerText = theme.badge;

        const titleEl = document.getElementById("bszCelTitle");
        titleEl.innerText = ev.title || theme.defaultTitle;
        titleEl.style.color = theme.titleColor;

        document.getElementById("bszCelSubtitle").innerText = `${ev.subtitle || theme.defaultSub}${studentName !== "Student" ? " — " + studentName : ""}`;
        document.getElementById("bszCelMessage").innerText = ev.message || theme.defaultMsg;

        overlay.style.display = "flex";
        startCanvasEffect(theme.effect);

        // 8 second baad auto-close (student chahe to Skip button se pehle band kare)
        setTimeout(() => {
            if (overlay.style.display === "flex") window.closeBszCelebration();
        }, 8000);
    };

    // Admin list render helper
    function renderEventsListUI() {
        const box = document.getElementById("erpCelEventsList");
        if (!box) return;

        const list = Array.isArray(celState.events) ? celState.events : [];
        if (list.length === 0) {
            box.innerHTML = `<p style="color:#64748b; margin:0;">Abhi koi festival ya exam date add nahi hai.</p>`;
            return;
        }

        // Date ke hisab se sort karo
        list.sort((a, b) => (a.date || "").localeCompare(b.date || ""));

        box.innerHTML = list.map((ev, idx) => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; background:#fff; border:1px solid #cbd5e1; border-left:4px solid #1e2a78; border-radius:8px; padding:8px 10px;">
                <div style="text-align:left; min-width:0;">
                    <strong style="color:#0f172a;">📅 ${ev.date} — ${ev.title}</strong>
                    <div style="font-size:1rem; color:#475569;">${ev.theme.toUpperCase()} • ${ev.subtitle || ""}</div>
                </div>
                <div style="display:flex; gap:5px; flex-shrink:0;">
                    <button type="button" onclick="previewSavedCelebration(${idx})" style="background:#f59e0b; color:#000; border:none; border-radius:6px; padding:4px 8px; font-weight:700; cursor:pointer;" title="Test Live">👁️</button>
                    <button type="button" onclick="deleteCelebrationEvent(${idx})" style="background:#ef4444; color:#fff; border:none; border-radius:6px; padding:4px 8px; font-weight:700; cursor:pointer;" title="Delete">🗑️</button>
                </div>
            </div>
        `).join("");
    }

    window.addCelebrationEventToList = function () {
        const dateVal = document.getElementById("erpCelEventDate")?.value || "";
        const themeVal = document.getElementById("erpCelTheme")?.value || "newyear";
        const titleVal = (document.getElementById("erpCelTitle")?.value || "").trim();
        const subVal = (document.getElementById("erpCelSubtitle")?.value || "").trim();
        const msgVal = (document.getElementById("erpCelMessage")?.value || "").trim();

        if (!dateVal || !titleVal) {
            alert("⚠️ Date aur 3D Big Text (jaise 2027 ya C LANGUAGE) dono bharna zaroori hai!");
            return;
        }

        if (!Array.isArray(celState.events)) celState.events = [];
        celState.events.push({
            id: "ev_" + Date.now(),
            date: dateVal,
            theme: themeVal,
            title: titleVal,
            subtitle: subVal,
            message: msgVal
        });

        renderEventsListUI();
        const st = document.getElementById("erpCelSaveStatus");
        if (st) {
            st.style.color = "#1e2a78";
            st.innerText = "➕ List me add ho gaya! Ab neeche 'Save All Changes Live' dabayein.";
        }
    };

    window.deleteCelebrationEvent = function (idx) {
        if (!Array.isArray(celState.events)) return;
        celState.events.splice(idx, 1);
        renderEventsListUI();
    };

    window.previewSavedCelebration = function (idx) {
        const ev = celState.events && celState.events[idx];
        if (ev) window.showBszCelebration(ev);
    };

    window.previewCurrentCelebrationForm = function () {
        window.showBszCelebration({
            theme: document.getElementById("erpCelTheme")?.value || "newyear",
            title: (document.getElementById("erpCelTitle")?.value || "2027").trim(),
            subtitle: (document.getElementById("erpCelSubtitle")?.value || "Happy New Year!").trim(),
            message: (document.getElementById("erpCelMessage")?.value || "Testing 3D Celebration!").trim()
        });
    };

    window.saveCelebrationScheduleToFirebase = async function () {
        celState.enabled = Boolean(document.getElementById("erpCelEnabled")?.checked);
        const st = document.getElementById("erpCelSaveStatus");

        try {
            await fetch(FB_CEL_URL, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(celState)
            });
            if (st) {
                st.style.color = "#059669";
                st.innerText = celState.enabled
                    ? "✅ Pura Schedule SAVE & LIVE ho gaya! (Har refresh par dikhega)"
                    : "🛑 System OFF kar diya gaya.";
            }
        } catch (e) {
            if (st) {
                st.style.color = "#dc2626";
                st.innerText = "❌ Save failed! Internet check karein.";
            }
        }
    };

    async function loadAndTriggerCelebration() {
        try {
            const res = await fetch(FB_CEL_URL, { cache: "no-store" });
            const data = await res.json();
            if (data && typeof data === "object") {
                celState = {
                    enabled: Boolean(data.enabled),
                    events: Array.isArray(data.events) ? data.events : []
                };
            }
        } catch (e) {}

        // Admin panel me UI sync karo
        const chk = document.getElementById("erpCelEnabled");
        if (chk) chk.checked = Boolean(celState.enabled);
        renderEventsListUI();

        // Aaj ki date check karo (NO sessionStorage — har refresh par dikhega!)
        if (!celState.enabled) return;
        const today = getTodayISO();
        const todaysEvent = (celState.events || []).find(ev => ev.date === today);

        if (todaysEvent) {
            window.showBszCelebration(todaysEvent);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(loadAndTriggerCelebration, 1000);
    });
})();


// =========================================================================
// 🔊 AUTO FIREWORK SOUND ENGINE (NO MP3 NEEDED) + LIVE COUNTDOWN TIMER
// =========================================================================
window.BSZ_CEL_SOUND_ENABLED = true;
let bszAudioCtx = null;

function getAudioContext() {
    if (!bszAudioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) bszAudioCtx = new AudioCtx();
    }
    if (bszAudioCtx && bszAudioCtx.state === "suspended") {
        bszAudioCtx.resume().catch(() => {});
    }
    return bszAudioCtx;
}

// Crisp Patakha / Firework Burst Sound Generator
window.playBszFireworkSound = function () {
    if (!window.BSZ_CEL_SOUND_ENABLED) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
        const bufferSize = ctx.sampleRate * 0.28;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.06));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 900 + Math.random() * 700;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
    } catch (e) {}
};

// Mute / Unmute Toggle
window.toggleBszCelSound = function () {
    window.BSZ_CEL_SOUND_ENABLED = !window.BSZ_CEL_SOUND_ENABLED;
    const btn = document.getElementById("bszCelSoundBtn");
    if (btn) {
        btn.innerText = window.BSZ_CEL_SOUND_ENABLED ? "🔊 Sound ON" : "🔇 Sound OFF";
        btn.style.background = window.BSZ_CEL_SOUND_ENABLED
            ? "rgba(255,255,255,0.15)"
            : "rgba(239,68,68,0.4)";
    }
    if (window.BSZ_CEL_SOUND_ENABLED) {
        window.playBszFireworkSound();
    }
};

// Celebration open hone par apne aap halka patakha sound bajao
(function hookSoundToCelebration() {
    let soundInterval = null;
    const origShow = window.showBszCelebration;
    const origClose = window.closeBszCelebration;

    if (typeof origShow === "function") {
        window.showBszCelebration = function () {
            const res = origShow.apply(this, arguments);
            window.playBszFireworkSound();
            if (soundInterval) clearInterval(soundInterval);
            soundInterval = setInterval(() => {
                const ov = document.getElementById("bszCelebrationOverlay");
                if (ov && ov.style.display === "flex") {
                    window.playBszFireworkSound();
                } else {
                    clearInterval(soundInterval);
                    soundInterval = null;
                }
            }, 1300);
            return res;
        };
    }

    if (typeof origClose === "function") {
        window.closeBszCelebration = function () {
            if (soundInterval) {
                clearInterval(soundInterval);
                soundInterval = null;
            }
            return origClose.apply(this, arguments);
        };
    }
})();

// ⏳ Live Countdown Timer (Firebase Schedule se Agle Event ko auto-detect karega)
(function startBszLiveCountdown() {
    const FB_CEL_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/celebrationSchedule.json";
    let countdownTimerId = null;

    function pad(n) {
        return String(Math.max(0, Math.floor(n))).padStart(2, "0");
    }

    async function initCountdown() {
        const bar = document.getElementById("bszLiveCountdownBar");
        const labelEl = document.getElementById("bszCdLabel");
        const timerEl = document.getElementById("bszCdTimer");
        if (!bar || !labelEl || !timerEl) return;

        let events = [];
        try {
            const res = await fetch(FB_CEL_URL, { cache: "no-store" });
            const data = await res.json();
            if (data && data.enabled === false) {
                bar.style.display = "none";
                return;
            }
            if (data && Array.isArray(data.events)) events = data.events;
        } catch (e) {}

        // Default agar Firebase me abhi koi event save na ho (New Year 2027)
        if (events.length === 0) {
            events = [{ date: "2027-01-01", title: "NEW YEAR 2027" }];
        }

        const now = new Date();
        // Aane wala sabse kareebi event dhundho
        const upcoming = events
            .map(ev => ({
                ...ev,
                targetMs: new Date(`${ev.date}T00:00:00`).getTime()
            }))
            .filter(ev => !isNaN(ev.targetMs) && ev.targetMs > now.getTime())
            .sort((a, b) => a.targetMs - b.targetMs)[0];

        if (!upcoming) {
            bar.style.display = "none";
            return;
        }

        bar.style.display = "block";
        labelEl.innerText = `⏳ ${upcoming.title} starts in:`;

        function tick() {
            const diff = upcoming.targetMs - Date.now();
            if (diff <= 0) {
                timerEl.innerText = "🎉 CELEBRATION LIVE!";
                clearInterval(countdownTimerId);
                return;
            }
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hrs = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            const secs = Math.floor((diff / 1000) % 60);

            timerEl.innerText = days > 0
                ? `${days}d ${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`
                : `${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
        }

        tick();
        if (countdownTimerId) clearInterval(countdownTimerId);
        countdownTimerId = setInterval(tick, 1000);
    }

    document.addEventListener("DOMContentLoaded", initCountdown);
})();
