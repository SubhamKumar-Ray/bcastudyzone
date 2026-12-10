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




// =========================================================================
// 💳 PER-NOTE ₹15 UPI + REQUIRED SCREENSHOT + UTR UNLOCK ENGINE
// =========================================================================

const BSZ_UPI_CONFIG = {
    amount: 15,
    upiId: "sshubhamkumarray542-2@okaxis",
    payeeName: "BCA Study Zone",
    qrImagePath: "Gallary/qr1.jpeg",
    botToken: "9052097399:AAF0c_wvwk4tVamCNo3EYEiSel3EP3cfUgA",
    chatId: "1814896362"
};

const BSZ_PAID_NOTES_MAP = {
	"Notes/sem1/F1001.html": { sem: 1, title: "Business Communication (F1001)" },
    "Notes/sem1/C1005.html": { sem: 1, title: "Programming in C (C1005)" },
    "Notes/sem2/C2003.html": { sem: 2, title: "Database Management System (C2003)" },
    "Notes/sem2/C2004.html": { sem: 2, title: "OOP Using C++ (C2004)" },
    "Notes/sem3/C3001.html": { sem: 3, title: "Data Structure Using C (C3001)" },
    "Notes/sem3/C3002.html": { sem: 3, title: "Java Programming (C3002)" },
    "Notes/sem5/C5001.html": { sem: 5, title: "Internet Concept & Web Design(C5001)" }
};

const BSZ_REVOKE_FLAG_KEY = "bsz_paid_note_unlock_revoked";

function normalizeNotePath(href) {
    return (href || "").trim().replace(/^\.?\//, "");
}

function getPaidNoteStorageKey(href) {
    const cleanPath = normalizeNotePath(href).toLowerCase().replace(/[^a-z0-9]+/g, "_");
    return `paid_note_${cleanPath}`;
}

window.revokeAllPaidNoteUnlocks = function () {
    try {
        localStorage.setItem(BSZ_REVOKE_FLAG_KEY, "true");
        Object.keys(localStorage).forEach((key) => {
            if (key.startsWith("paid_note_")) {
                localStorage.removeItem(key);
            }
        });
    } catch (e) {}
};

function isPaidNoteRevoked() {
    try {
        return localStorage.getItem(BSZ_REVOKE_FLAG_KEY) === "true";
    } catch (e) {
        return false;
    }
}

function isNoteUnlocked(href) {
    const cleanPath = normalizeNotePath(href);
    if (!cleanPath || !BSZ_PAID_NOTES_MAP[cleanPath]) return true;
    if (isPaidNoteRevoked()) return false;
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
        <div style="display:flex; align-items:flex-start; gap:8px;">
            <span style="font-size:1.1rem; line-height:1.2;">⚠️</span>
            <div>
                <div style="font-weight:700; color:#fecaca; font-size:0.95rem; margin-bottom:2px;">${titleText}</div>
                <div style="color:#fee2e2; font-size:0.88rem; line-height:1.4;">${detailText}</div>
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

                const fullScale = img.width < 1100 ? 2 : 1;
                const fullCanvas = document.createElement("canvas");
                fullCanvas.width = Math.min(img.width * fullScale, 2400);
                fullCanvas.height = Math.min(img.height * fullScale, 3200);
                const fctx = fullCanvas.getContext("2d");
                fctx.drawImage(img, 0, 0, fullCanvas.width, fullCanvas.height);
                canvases.push(fullCanvas);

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

async function verifyUtrPresentInScreenshot(file, expectedUtr) {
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

    if (!combinedFuzzy.replace(/\s+/g, "") || combinedFuzzy.replace(/\s+/g, "").length < 6) {
        return {
            ok: false,
            title: "UTR Not Readable • UTR स्पष्ट नहीं है",
            error: "UTR / Transaction ID is not clearly visible in the receipt. • रसीद में UTR या ट्रांज़ैक्शन आईडी स्पष्ट नहीं दिख रही है, कृपया साफ स्क्रीनशॉट अपलोड करें।"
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
        error: `UTR "${expectedUtr}" was not found in the uploaded image. • अपलोड किए गए स्क्रीनशॉट में "${expectedUtr}" UTR नहीं मिला है।`
    };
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
    const storageKey = getPaidNoteStorageKey(notePath);
    const verifyStatusText = manualAuditNeeded
        ? "OCR Fallback (Manual Statement Check Needed)"
        : "UTR Matched in Screenshot";

    const caption =
        `💳 *₹15 SINGLE NOTE PAYMENT PROOF SUBMITTED* 💳\n\n` +
        `🪪 *Portal ID:* \`${studentPortalId}\`\n` +
        `🆔 *Firebase UID:* \`${studentUid}\`\n` +
        `👤 *Name:* ${studentName}\n` +
        `📱 *Mobile:* \`${studentMobile}\`\n` +
        `🏫 *College:* ${studentCollege}\n` +
        `📚 *Semester:* ${studentSem}\n` +
        `📅 *Session:* ${studentSession}\n` +
        `📘 *Note:* ${meta.title} (Sem ${meta.sem})\n` +
        `📄 *File:* \`${notePath}\`\n` +
        `💰 *Amount:* ₹${BSZ_UPI_CONFIG.amount}\n` +
        `📥 *Payee UPI:* \`${BSZ_UPI_CONFIG.upiId}\`\n` +
        `🧾 *UTR / Txn ID:* \`${meta.utr}\` (${verifyStatusText})\n` +
        `🔑 *Unlocked Key:* \`${storageKey}=true\`\n` +
        `🕒 *Time:* ${timeNow}\n` +
        `💻 *Device:* ${navigator.platform}\n` +
        `⚠️ *Action:* Verify UTR in statement; ban Firebase UID if fake.`;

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
        width: "min(93vw, 430px)",
        padding: "15px",
        title: `<span style="color:#00f7ff; font-size:1.22rem; font-weight:800;">₹${BSZ_UPI_CONFIG.amount} Note Unlock • नोट अनलॉक</span>`,
        html: `
            <div style="text-align:left; font-size:0.92rem; line-height:1.45; color:#e2e8f0;">
                <div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:9px 12px; margin-bottom:10px;">
                    <div style="margin-bottom:3px;"><b>Selected Note • चयनित नोट:</b> ${meta.title}</div>
                    <div style="margin-bottom:3px;">
                        <b>Amount • शुल्क:</b> <span style="color:#00ff88; font-weight:800;">₹${BSZ_UPI_CONFIG.amount}</span>
                        <span style="color:#cbd5e1; font-weight:600;">(केवल इसी नोट के लिए)</span>
                    </div>
                    <div><b>UPI ID:</b> <code style="color:#ffd700; font-size:0.88rem;">${BSZ_UPI_CONFIG.upiId}</code></div>
                </div>

                <div style="text-align:center; margin-bottom:10px;">
                    <img src="${BSZ_UPI_CONFIG.qrImagePath}" alt="UPI QR Code" style="max-width:195px; width:100%; border-radius:10px; border:2px solid #00f7ff; background:#fff; padding:5px; display:block; margin:0 auto;">
                    <div style="margin-top:6px; font-size:0.88rem; color:#f8fafc; font-weight:600; line-height:1.4;">
                        Scan QR to pay ₹${BSZ_UPI_CONFIG.amount} • QR स्कैन करके ₹${BSZ_UPI_CONFIG.amount} भेजें
                    </div>
                </div>

                <div style="text-align:center; margin-bottom:10px;">
                    <a href="${upiIntentUrl}" style="display:inline-block; padding:6px 14px; background:#16a34a; color:#fff; border-radius:8px; text-decoration:none; font-size:0.88rem; font-weight:700;">
                        Pay ₹${BSZ_UPI_CONFIG.amount} via UPI App • UPI ऐप से भुगतान करें
                    </a>
                </div>

                <label style="display:block; margin-bottom:4px; color:#cbd5e1; font-size:0.88rem; font-weight:600;">UTR / Transaction ID (Required • अनिवार्य):</label>
                <input type="text" id="bsz-utr-input" autocomplete="off" placeholder="Enter 12-digit UTR / Ref ID • UTR दर्ज करें" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:0.94rem; box-sizing:border-box; margin-bottom:9px;">

                <label style="display:block; margin-bottom:4px; color:#cbd5e1; font-size:0.88rem; font-weight:600;">Payment Screenshot (Required • अनिवार्य):</label>
                <input type="file" id="bsz-payment-screenshot" accept="image/*" style="width:100%; padding:6px 8px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#cbd5e1; font-size:0.86rem; box-sizing:border-box;">

                <div id="bsz-ocr-alert-box" style="display:none; margin-top:8px; padding:8px 10px; border-radius:8px; background:rgba(220,38,38,0.18); border:1px solid #f87171;"></div>

                <p style="margin:9px 0 0 0; font-size:0.84rem; color:#fbbf24; line-height:1.4;">
                    ⚠️ Entered UTR must be clearly visible in the screenshot. Fake payment proof may result in account suspension. • स्क्रीनशॉट में वही UTR स्पष्ट दिखना चाहिए; गलत या नकली प्रमाण देने पर खाता ब्लॉक किया जा सकता है।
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
        confirmButtonText: "Verify & Unlock • अनलॉक करें",
        cancelButtonText: "Cancel • रद्द करें",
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
                showInPopupAlert("Invalid UTR Format • अमान्य UTR", "Enter a valid UTR / Transaction ID (10–35 alphanumeric characters). • कृपया सही UTR / ट्रांज़ैक्शन आईडी दर्ज करें (10–35 अक्षर या अंक)।");
                Swal.showValidationMessage("Enter a valid UTR / Transaction ID. • सही UTR दर्ज करें।");
                return false;
            }
            if (getUsedUtrList().includes(utrVal)) {
                showInPopupAlert("Duplicate UTR • डुप्लिकेट UTR", "This UTR ID has already been submitted. • यह UTR आईडी पहले ही सबमिट की जा चुकी है।");
                Swal.showValidationMessage("This UTR ID has already been used. • यह UTR पहले उपयोग हो चुका है।");
                return false;
            }
            if (!fileObj) {
                showInPopupAlert("Screenshot Required • स्क्रीनशॉट अनिवार्य", "Please upload a payment receipt screenshot. • कृपया भुगतान का स्क्रीनशॉट अपलोड करें।");
                Swal.showValidationMessage("Payment screenshot is required. • स्क्रीनशॉट अपलोड करना अनिवार्य है।");
                return false;
            }
            if (!fileObj.type.startsWith("image/")) {
                showInPopupAlert("Invalid File Type • अमान्य फ़ाइल", "Please upload a valid image file (JPG or PNG). • कृपया केवल JPG या PNG इमेज फ़ाइल अपलोड करें।");
                Swal.showValidationMessage("Only image files (JPG/PNG) are allowed. • केवल इमेज फ़ाइल स्वीकार्य है।");
                return false;
            }
            if (fileObj.size > 5 * 1024 * 1024) {
                showInPopupAlert("File Too Large • फ़ाइल बड़ी है", "Screenshot size must be under 5 MB. • स्क्रीनशॉट का आकार 5 MB से कम होना चाहिए।");
                Swal.showValidationMessage("Screenshot must be smaller than 5 MB. • आकार 5 MB से कम रखें।");
                return false;
            }

            Swal.showLoading();
            try {
                const ocrCheck = await verifyUtrPresentInScreenshot(fileObj, utrVal);
                Swal.hideLoading();

                if (!ocrCheck.ok) {
                    showInPopupAlert(ocrCheck.title || "UTR Not Found • UTR नहीं मिला", ocrCheck.error);
                    Swal.showValidationMessage(ocrCheck.error);
                    return false;
                }
                return { utr: utrVal, file: fileObj, manualAuditNeeded: Boolean(ocrCheck.manualAuditNeeded) };
            } catch (err) {
                Swal.hideLoading();
                const fallbackMsg = "Unable to scan screenshot. Please upload a clearer payment receipt and try again. • स्क्रीनशॉट स्कैन करने में समस्या आई, कृपया स्पष्ट रसीद के साथ पुनः प्रयास करें।";
                showInPopupAlert("Scan Failed • स्कैन विफल", fallbackMsg);
                Swal.showValidationMessage(fallbackMsg);
                return false;
            }
        }
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            saveUsedUtr(result.value.utr);
            localStorage.removeItem(BSZ_REVOKE_FLAG_KEY);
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

(function syncPaidNoteRevokeOnBan() {
    const uid = localStorage.getItem("student_portal_uid");
    if (!uid) return;

    fetch(`https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activePortalUsers/${uid}.json`, { cache: "no-store" })
        .then((res) => res.json())
        .then((rec) => {
            if (rec && (rec.status === "banned" || rec.paidNotesRevoked === true)) {
                window.revokeAllPaidNoteUnlocks();
            }
        })
        .catch(() => {});
})();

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
