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