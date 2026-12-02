// =========================================================================
// 🏛️ VBU BULLETIN BOARD AUTO-DATE FORMATTER & SMOOTH PAUSE
// =========================================================================
document.addEventListener("DOMContentLoaded", function() {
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
// 🏛️ VBU BULLETIN BOARD AUTO-DATE FORMATTER & SMOOTH PAUSE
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

function speakEnglishIndian() {
    window.speechSynthesis.cancel();
    return;
}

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

    const scrollBox = adminModal.querySelector('div[style*="overflow-y: auto"]');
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

(function guardResourceReader() {
    const origReader = window.openBszResourceReader;
    window.openBszResourceReader = function (url, title) {
        const cat = detectCategoryFromHref(url);
        const semNum = parseSemFromHref(url);
        if (cat && isSpecificTargetLocked(cat, semNum)) {
            const label = title || `${cat.toUpperCase()}${semNum ? ` - Sem ${semNum}` : ""}`;
            window.openUnderMaintenanceModal(label, getLockMessageForTarget(cat, semNum, label), semNum);
            return;
        }
        if (typeof origReader === "function") return origReader.apply(this, arguments);
    };
})();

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

    const cat = detectCategoryFromHref(href);
    const semNum = parseSemFromHref(href);
    const labelText = (anchor.innerText || "").replace("✓", "").trim();

    if (cat && isSpecificTargetLocked(cat, semNum)) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const label = labelText || `${cat.toUpperCase()}${semNum ? ` - Sem ${semNum}` : ""}`;
        window.openUnderMaintenanceModal(label, getLockMessageForTarget(cat, semNum, label), semNum);
    }
}, true);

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

setInterval(function () {
    window.fetchCustomLocksFromFirebase();
}, 15000);
