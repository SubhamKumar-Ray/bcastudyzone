// ==================== IMAGE SLIDER MEMBER FUNCTION ====================
const slides = document.querySelectorAll('.team-member');
let current = 0;

function showNextMember() {
    if (slides.length > 0) {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
    }
}

if (slides.length > 0) {
    setInterval(showNextMember, 3000);
}

// ==================== 3D PROFESSIONAL SWEETALERT POPUP STYLES ====================
const bszStudyPopupStyle = document.createElement('style');
bszStudyPopupStyle.id = 'bsz-study-popup-style';
bszStudyPopupStyle.innerHTML = `
    .bsz-study-popup {
        position: relative !important;
        border-radius: 22px !important;
        padding: 0 !important;
        overflow: hidden !important;
        border: 1px solid rgba(255, 255, 255, 0.7) !important;
        box-shadow:
            0 30px 70px rgba(15, 23, 42, 0.35),
            0 12px 24px rgba(15, 23, 42, 0.18),
            inset 0 1px 0 rgba(255, 255, 255, 0.9) !important;
        transform-style: preserve-3d;
        animation: bsz3dPopIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes bsz3dPopIn {
        from { opacity: 0; transform: perspective(900px) rotateX(10deg) translateY(18px) scale(0.95); }
        to   { opacity: 1; transform: perspective(900px) rotateX(0deg) translateY(0) scale(1); }
    }

    .bsz-study-popup .swal2-html-container {
        margin: 0 !important;
        padding: 0 !important;
        overflow: visible !important;
    }

    .bsz-popup-banner {
        position: relative;
        padding: 18px 58px 16px 22px;
        text-align: left;
        color: #ffffff;
        border-bottom: 4px solid #f59e0b;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.35);
        overflow: hidden;
    }
    .bsz-popup-banner::before {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 48%;
        background: linear-gradient(180deg, rgba(255,255,255,0.18), transparent);
        pointer-events: none;
    }
    .bsz-popup-banner.pyq-theme {
        background: linear-gradient(135deg, #7f1d1d 0%, #dc2626 55%, #1e2a78 100%);
    }
    .bsz-popup-banner.notes-theme {
        background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%);
    }

    .bsz-popup-close-btn {
        position: absolute !important;
        top: 12px !important;
        right: 12px !important;
        width: 38px !important;
        height: 38px !important;
        border-radius: 50% !important;
        background: #dc2626 !important;
        color: #ffffff !important;
        border: 2px solid #ffffff !important;
        font-size: 23px !important;
        line-height: 1 !important;
        font-weight: 800 !important;
        cursor: pointer !important;
        z-index: 9999 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45) !important;
        pointer-events: auto !important;
        transition: transform 0.15s ease, background 0.15s ease !important;
    }
    .bsz-popup-close-btn:hover {
        background: #ffffff !important;
        color: #dc2626 !important;
        transform: scale(1.08) !important;
    }

    .bsz-popup-kicker {
        position: relative;
        display: inline-block;
        font-size: 10.5px;
        font-weight: 800;
        letter-spacing: 0.9px;
        text-transform: uppercase;
        padding: 4px 11px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.35);
        border: 1px solid rgba(253, 224, 71, 0.5);
        color: #fde047;
        margin-bottom: 7px;
    }
    .bsz-popup-heading {
        position: relative;
        margin: 0;
        font-size: 20px;
        font-weight: 800;
        color: #ffffff;
        line-height: 1.25;
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
    }
    .bsz-popup-sub {
        position: relative;
        margin: 4px 0 0 0;
        font-size: 12px;
        color: #e2e8f0;
        font-weight: 500;
    }

    .bsz-popup-scroll {
        max-height: 380px;
        overflow-y: auto;
        padding: 16px 16px 20px 16px;
        background: linear-gradient(180deg, #e2e8f0 0%, #f1f5f9 100%);
        box-shadow: inset 0 6px 14px rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: column;
        gap: 11px;
    }
    .bsz-popup-scroll::-webkit-scrollbar { width: 6px; }
    .bsz-popup-scroll::-webkit-scrollbar-thumb { background: #64748b; border-radius: 999px; }

    .swal-link-container {
        display: flex !important;
        align-items: center !important;
        gap: 10px !important;
        width: 100% !important;
        margin: 0 !important;
        box-sizing: border-box !important;
    }

    .swal-link-btn {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        flex: 1 !important;
        min-height: 48px !important;
        padding: 11px 15px !important;
        font-size: 13.5px !important;
        font-weight: 700 !important;
        border-radius: 13px !important;
        text-decoration: none !important;
        box-sizing: border-box !important;
        text-align: left !important;
        line-height: 1.35 !important;
        position: relative !important;
        transition: transform 0.16s ease, box-shadow 0.16s ease !important;
    }

    .swal-pyq-active {
        background: linear-gradient(180deg, #ffffff 0%, #fef2f2 100%) !important;
        color: #0f172a !important;
        border: 1px solid #fecaca !important;
        border-left: 5px solid #dc2626 !important;
        box-shadow: 0 5px 0 #fca5a5, 0 8px 16px rgba(185, 28, 28, 0.14), inset 0 1px 0 #ffffff !important;
        cursor: pointer !important;
    }
    .swal-pyq-active:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 7px 0 #f87171, 0 12px 22px rgba(185, 28, 28, 0.2), inset 0 1px 0 #ffffff !important;
    }
    .swal-pyq-active::after {
        content: "OPEN →" !important;
        background: linear-gradient(135deg, #dc2626, #991b1b) !important;
        color: #ffffff !important;
        font-size: 10px !important;
        font-weight: 800 !important;
        padding: 4px 10px !important;
        border-radius: 999px !important;
        margin-left: 10px !important;
        white-space: nowrap !important;
    }

    .swal-notes-active {
        background: linear-gradient(180deg, #ffffff 0%, #eff6ff 100%) !important;
        color: #0f172a !important;
        border: 1px solid #bfdbfe !important;
        border-left: 5px solid #1d4ed8 !important;
        box-shadow: 0 5px 0 #93c5fd, 0 8px 16px rgba(30, 58, 138, 0.14), inset 0 1px 0 #ffffff !important;
        cursor: pointer !important;
    }
    .swal-notes-active:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 7px 0 #60a5fa, 0 12px 22px rgba(30, 58, 138, 0.2), inset 0 1px 0 #ffffff !important;
    }
    .swal-notes-active::after {
        content: "READ →" !important;
        background: linear-gradient(135deg, #2563eb, #1e2a78) !important;
        color: #ffffff !important;
        font-size: 10px !important;
        font-weight: 800 !important;
        padding: 4px 10px !important;
        border-radius: 999px !important;
        margin-left: 10px !important;
        white-space: nowrap !important;
    }

    .swal-share-wa-btn {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        width: 48px !important;
        height: 48px !important;
        flex-shrink: 0 !important;
        background: linear-gradient(180deg, #22c55e 0%, #15803d 100%) !important;
        color: #ffffff !important;
        border: 1px solid #16a34a !important;
        font-size: 20px !important;
        border-radius: 13px !important;
        cursor: pointer !important;
        text-decoration: none !important;
        box-sizing: border-box !important;
        box-shadow: 0 5px 0 #14532d, 0 8px 14px rgba(21, 128, 61, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.4) !important;
    }

    .swal-res-na {
        background: linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%) !important;
        color: #64748b !important;
        pointer-events: none !important;
        border: 1px solid #cbd5e1 !important;
        box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.12) !important;
    }
    .swal-res-na::after {
        content: "N/A" !important;
        background: #fee2e2 !important;
        color: #b91c1c !important;
        font-size: 10px !important;
        font-weight: 800 !important;
        padding: 3px 9px !important;
        border-radius: 999px !important;
        margin-left: 10px !important;
    }

    .swal-res-cs {
        background: linear-gradient(180deg, #fef3c7 0%, #fde68a 100%) !important;
        color: #92400e !important;
        pointer-events: none !important;
        border: 1px solid #fcd34d !important;
        box-shadow: inset 0 2px 4px rgba(146, 64, 14, 0.12) !important;
    }
    .swal-res-cs::after {
        content: "SOON" !important;
        background: #b45309 !important;
        color: #ffffff !important;
        font-size: 10px !important;
        font-weight: 800 !important;
        padding: 3px 9px !important;
        border-radius: 999px !important;
        margin-left: 10px !important;
    }

    body.dark-mode .bsz-study-popup { border-color: rgba(56, 189, 248, 0.28) !important; }
    body.dark-mode .bsz-popup-scroll { background: linear-gradient(180deg, #0b1120 0%, #0f172a 100%); }
    body.dark-mode .swal-pyq-active {
        background: linear-gradient(180deg, #1e293b 0%, #172032 100%) !important;
        color: #f8fafc !important;
        border-color: #334155 !important;
        border-left-color: #ef4444 !important;
        box-shadow: 0 5px 0 #7f1d1d, 0 8px 18px rgba(0, 0, 0, 0.45) !important;
    }
    body.dark-mode .swal-notes-active {
        background: linear-gradient(180deg, #1e293b 0%, #172032 100%) !important;
        color: #f8fafc !important;
        border-color: #334155 !important;
        border-left-color: #3b82f6 !important;
        box-shadow: 0 5px 0 #1e3a8a, 0 8px 18px rgba(0, 0, 0, 0.45) !important;
    }
`;
if (!document.getElementById('bsz-study-popup-style')) {
    document.head.appendChild(bszStudyPopupStyle);
}

// Guaranteed close helper (capture-safe)
window.closeBszStudyPopup = function () {
    if (typeof Swal !== 'undefined') {
        Swal.close();
    }
    const container = document.querySelector('.swal2-container');
    if (container && container.querySelector('.bsz-study-popup')) {
        container.remove();
        document.body.classList.remove('swal2-shown', 'swal2-height-auto');
    }
};

function bindPopupCloseFallback(popup) {
    if (!popup) return;
    const closeBtn = popup.querySelector('.bsz-popup-close-btn');
    if (closeBtn && !closeBtn.dataset.bszBound) {
        closeBtn.dataset.bszBound = '1';
        const handler = function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            window.closeBszStudyPopup();
        };
        closeBtn.addEventListener('pointerdown', handler, true);
        closeBtn.addEventListener('click', handler, true);
    }
}


/*
// ⚡ CORE ENGINE FUNCTION: GENERATE SHARE LINK MATRIX
function getWaShareLink(resourceTitle, fileUrl) {
    const siteUrl = "https://subhamkumar-ray.github.io/bcastudyzone/";
    const textMessage = `📚 *BCA Study Zone Resource Share* 📚\n\nHey! I found the official resource *${resourceTitle}* on BCA Study Zone. You can directly view and access it here:\n👉 ${siteUrl}${fileUrl}\n\nPrepared by Subham Kumar Ray.`;
    return `https://wa.me/?text=${encodeURIComponent(textMessage)}`;
}

function buildStudyPopupHeader(themeClass, kicker, heading, sub) {
    return `
        <div class="bsz-popup-banner ${themeClass}">
            <button type="button" class="bsz-popup-close-btn" aria-label="Close popup" onclick="window.closeBszStudyPopup()">&times;</button>
            <span class="bsz-popup-kicker">${kicker}</span>
            <h3 class="bsz-popup-heading">${heading}</h3>
            <p class="bsz-popup-sub">${sub}</p>
        </div>
    `;
}

// ==================== MASTER PYQ POPUP ENGINE ====================
function openPyqPopup(sem) {
    let pyqItems = "";

    if (sem === 1) {
        pyqItems = `
            <div class="swal-link-container">
				<a href="PYQ/sem1/2016_19.html" target="_blank" class="swal-link-btn swal-pyq-active">2016-2019</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2016-2019)', 'PYQ/sem1/2016_19.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2017_20.html" target="_blank" class="swal-link-btn swal-pyq-active">2017-2020</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2017-2020)', 'PYQ/sem1/2017_20.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a class="swal-link-btn swal-res-na">2018-2021</a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2019_22.html" target="_blank" class="swal-link-btn swal-pyq-active">2019-2022</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2019-2022)', 'PYQ/sem1/2019_22.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a class="swal-link-btn swal-res-na">2020-2023</a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2021_24.html" target="_blank" class="swal-link-btn swal-pyq-active">2021-2024</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2021-2024)', 'PYQ/sem1/2021_24.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2022_25.html" target="_blank" class="swal-link-btn swal-pyq-active">2022-2025</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2022-2025)', 'PYQ/sem1/2022_25.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2023_26.html" target="_blank" class="swal-link-btn swal-pyq-active">2023-2026</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2023-2026)', 'PYQ/sem1/2023_26.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2024_27.html" target="_blank" class="swal-link-btn swal-pyq-active">2024-2027</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2024-2027)', 'PYQ/sem1/2024_27.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="PYQ/sem1/2025_28.html" target="_blank" class="swal-link-btn swal-pyq-active">2025-2028</a>
				<a href="${getWaShareLink('Semester 1 PYQ (2025-2028)', 'PYQ/sem1/2025_28.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a class="swal-link-btn swal-res-cs">2026-2029</a>
			</div>
        `;
    } else if (sem === 2) {
        pyqItems = `
            <div class="swal-link-container"><a href="PYQ/sem2/2016_19.html" target="_blank" class="swal-link-btn swal-pyq-active">2016-2019</a><a href="${getWaShareLink('Semester 2 PYQ (2016-2019)', 'PYQ/sem2/2016_19.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2017_20.html" target="_blank" class="swal-link-btn swal-pyq-active">2017-2020</a><a href="${getWaShareLink('Semester 2 PYQ (2017-2020)', 'PYQ/sem2/2017_20.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2018_21.html" target="_blank" class="swal-link-btn swal-pyq-active">2018-2021</a><a href="${getWaShareLink('Semester 2 PYQ (2018-2021)', 'PYQ/sem2/2018_21.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-na">2019-2022</a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2020_23.html" target="_blank" class="swal-link-btn swal-pyq-active">2020-2023</a><a href="${getWaShareLink('Semester 2 PYQ (2020-2023)', 'PYQ/sem2/2020_23.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2021_24.html" target="_blank" class="swal-link-btn swal-pyq-active">2021-2024</a><a href="${getWaShareLink('Semester 2 PYQ (2021-2024)', 'PYQ/sem2/2021_24.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2022_25.html" target="_blank" class="swal-link-btn swal-pyq-active">2022-2025</a><a href="${getWaShareLink('Semester 2 PYQ (2022-2025)', 'PYQ/sem2/2022_25.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2023_26.html" target="_blank" class="swal-link-btn swal-pyq-active">2023-2026</a><a href="${getWaShareLink('Semester 2 PYQ (2023-2026)', 'PYQ/sem2/2023_26.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2024_27.html" target="_blank" class="swal-link-btn swal-pyq-active">2024-2027</a><a href="${getWaShareLink('Semester 2 PYQ (2024-2027)', 'PYQ/sem2/2024_27.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem2/2025_28.html" target="_blank" class="swal-link-btn swal-pyq-active">2025-2028</a><a href="${getWaShareLink('Semester 2 PYQ (2025-2028)', 'PYQ/sem2/2025_28.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-cs">2026-2029</a></div>
        `;
    } else if (sem === 3) {
        pyqItems = `
            <div class="swal-link-container"><a href="PYQ/sem3/2015_18.html" target="_blank" class="swal-link-btn swal-pyq-active">2015-2018</a><a href="${getWaShareLink('Semester 3 PYQ (2015-2018)', 'PYQ/sem3/2015_18.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2016_19.html" target="_blank" class="swal-link-btn swal-pyq-active">2016-2019</a><a href="${getWaShareLink('Semester 3 PYQ (2016-2019)', 'PYQ/sem3/2016_19.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2017_20.html" target="_blank" class="swal-link-btn swal-pyq-active">2017-2020</a><a href="${getWaShareLink('Semester 3 PYQ (2017-2020)', 'PYQ/sem3/2017_20.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-na">2018-2021</a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-na">2019-2022</a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2020_23.html" target="_blank" class="swal-link-btn swal-pyq-active">2020-2023</a><a href="${getWaShareLink('Semester 3 PYQ (2020-2023)', 'PYQ/sem3/2020_23.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2021_24.html" target="_blank" class="swal-link-btn swal-pyq-active">2021-2024</a><a href="${getWaShareLink('Semester 3 PYQ (2021-2024)', 'PYQ/sem3/2021_24.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2022_25.html" target="_blank" class="swal-link-btn swal-pyq-active">2022-2025</a><a href="${getWaShareLink('Semester 3 PYQ (2022-2025)', 'PYQ/sem3/2022_25.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2023_26.html" target="_blank" class="swal-link-btn swal-pyq-active">2023-2026</a><a href="${getWaShareLink('Semester 3 PYQ (2023-2026)', 'PYQ/sem3/2023_26.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem3/2024_27.html" target="_blank" class="swal-link-btn swal-pyq-active">2024-2027</a><a href="${getWaShareLink('Semester 3 PYQ (2024-2027)', 'PYQ/sem3/2024_27.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-cs">2025-2028</a></div>
        `;
    } else if (sem === 4) {
        pyqItems = `
            <div class="swal-link-container"><a href="PYQ/sem4/2015_18.html" target="_blank" class="swal-link-btn swal-pyq-active">2015-2018</a><a href="${getWaShareLink('Semester 4 PYQ (2015-2018)', 'PYQ/sem4/2015_18.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2016_19.html" target="_blank" class="swal-link-btn swal-pyq-active">2016-2019</a><a href="${getWaShareLink('Semester 4 PYQ (2016-2019)', 'PYQ/sem4/2016_19.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2017_20.html" target="_blank" class="swal-link-btn swal-pyq-active">2017-2020</a><a href="${getWaShareLink('Semester 4 PYQ (2017-2020)', 'PYQ/sem4/2017_20.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2018_21.html" target="_blank" class="swal-link-btn swal-pyq-active">2018-2021</a><a href="${getWaShareLink('Semester 4 PYQ (2018-2021)', 'PYQ/sem4/2018_21.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2019_22.html" target="_blank" class="swal-link-btn swal-pyq-active">2019-2022</a><a href="${getWaShareLink('Semester 4 PYQ (2019-2022)', 'PYQ/sem4/2019_22.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2020_23.html" target="_blank" class="swal-link-btn swal-pyq-active">2020-2023</a><a href="${getWaShareLink('Semester 4 PYQ (2020-2023)', 'PYQ/sem4/2020_23.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2021_24.html" target="_blank" class="swal-link-btn swal-pyq-active">2021-2024</a><a href="${getWaShareLink('Semester 4 PYQ (2021-2024)', 'PYQ/sem4/2021_24.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2022_25.html" target="_blank" class="swal-link-btn swal-pyq-active">2022-2025</a><a href="${getWaShareLink('Semester 4 PYQ (2022-2025)', 'PYQ/sem4/2022_25.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem4/2023_26.html" target="_blank" class="swal-link-btn swal-pyq-active">2023-2026</a><a href="${getWaShareLink('Semester 4 PYQ (2023-2026)', 'PYQ/sem4/2023_26.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-cs">2024-2027</a></div>
        `;
    } else if (sem === 5) {
        pyqItems = `
            <div class="swal-link-container"><a href="PYQ/sem5/2016_19.html" target="_blank" class="swal-link-btn swal-pyq-active">2016-2019</a><a href="${getWaShareLink('Semester 5 PYQ (2016-2019)', 'PYQ/sem5/2016_19.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-na">2017-2020</a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-na">2018-2021</a></div>
            <div class="swal-link-container"><a href="PYQ/sem5/2019_22.html" target="_blank" class="swal-link-btn swal-pyq-active">2019-2022</a><a href="${getWaShareLink('Semester 5 PYQ (2019-2022)', 'PYQ/sem5/2019_22.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem5/2020_23.html" target="_blank" class="swal-link-btn swal-pyq-active">2020-2023</a><a href="${getWaShareLink('Semester 5 PYQ (2020-2023)', 'PYQ/sem5/2020_23.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem5/2021_24.html" target="_blank" class="swal-link-btn swal-pyq-active">2021-2024</a><a href="${getWaShareLink('Semester 5 PYQ (2021-2024)', 'PYQ/sem5/2021_24.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem5/2022_25.html" target="_blank" class="swal-link-btn swal-pyq-active">2022-2025</a><a href="${getWaShareLink('Semester 5 PYQ (2022-2025)', 'PYQ/sem5/2022_25.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem5/2023_26.html" target="_blank" class="swal-link-btn swal-pyq-active">2023-2026</a><a href="${getWaShareLink('Semester 5 PYQ (2023-2026)', 'PYQ/sem5/2023_26.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-cs">2024-2027</a></div>
        `;
    } else if (sem === 6) {
        pyqItems = `
            <div class="swal-link-container"><a href="PYQ/sem6/2015_18.html" target="_blank" class="swal-link-btn swal-pyq-active">2015-2018</a><a href="${getWaShareLink('Semester 6 PYQ (2015-2018)', 'PYQ/sem6/2015_18.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2016_19.html" target="_blank" class="swal-link-btn swal-pyq-active">2016-2019</a><a href="${getWaShareLink('Semester 6 PYQ (2016-2019)', 'PYQ/sem6/2016_19.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2017_20.html" target="_blank" class="swal-link-btn swal-pyq-active">2017-2020</a><a href="${getWaShareLink('Semester 6 PYQ (2017-2020)', 'PYQ/sem6/2017_20.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2018_21.html" target="_blank" class="swal-link-btn swal-pyq-active">2018-2021</a><a href="${getWaShareLink('Semester 6 PYQ (2018-2021)', 'PYQ/sem6/2018_21.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2019_22.html" target="_blank" class="swal-link-btn swal-pyq-active">2019-2022</a><a href="${getWaShareLink('Semester 6 PYQ (2019-2022)', 'PYQ/sem6/2019_22.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2020_23.html" target="_blank" class="swal-link-btn swal-pyq-active">2020-2023</a><a href="${getWaShareLink('Semester 6 PYQ (2020-2023)', 'PYQ/sem6/2020_23.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2021_24.html" target="_blank" class="swal-link-btn swal-pyq-active">2021-2024</a><a href="${getWaShareLink('Semester 6 PYQ (2021-2024)', 'PYQ/sem6/2021_24.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2022_25.html" target="_blank" class="swal-link-btn swal-pyq-active">2022-2025</a><a href="${getWaShareLink('Semester 6 PYQ (2022-2025)', 'PYQ/sem6/2022_25.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="PYQ/sem6/2023_26.html" target="_blank" class="swal-link-btn swal-pyq-active">2023-2026</a><a href="${getWaShareLink('Semester 6 PYQ (2023-2026)', 'PYQ/sem6/2023_26.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-cs">2024-2027</a></div>
        `;
    }

    const isDark = document.body.classList.contains('dark-mode');
    Swal.fire({
        width: 'min(94vw, 490px)',
        customClass: { popup: 'bsz-study-popup' },
        html: `
            ${buildStudyPopupHeader(
                'pyq-theme',
                'VBU Exam Archive',
                `Semester ${sem} PYQ Papers`,
                'Session-wise question papers • WhatsApp share enabled'
            )}
            <div class="bsz-popup-scroll">${pyqItems}</div>
        `,
        didOpen: (popup) => bindPopupCloseFallback(popup),
        showConfirmButton: false,
        showCloseButton: false,
        allowEscapeKey: true,
        allowOutsideClick: true,
        background: isDark ? '#0f172a' : '#f8fafc',
        color: isDark ? '#f8fafc' : '#0f172a'
    });
}
*/


// ⚡ CORE ENGINE FUNCTION: GENERATE SHARE LINK MATRIX
function getWaShareLink(resourceTitle, fileUrl) {
    const siteUrl = "https://subhamkumar-ray.github.io/bcastudyzone/";
    const textMessage = `📚 *BCA Study Zone Resource Share* 📚\n\nHey! I found the official resource *${resourceTitle}* on BCA Study Zone. You can directly view and access it here:\n👉 ${siteUrl}${fileUrl}\n\nPrepared by Subham Kumar Ray.`;
    return `https://wa.me/?text=${encodeURIComponent(textMessage)}`;
}

function buildStudyPopupHeader(themeClass, kicker, heading, sub) {
    return `
        <div class="bsz-popup-banner ${themeClass}">
            <button type="button" class="bsz-popup-close-btn" aria-label="Close popup" onclick="window.closeBszStudyPopup()">&times;</button>
            <span class="bsz-popup-kicker">${kicker}</span>
            <h3 class="bsz-popup-heading">${heading}</h3>
            <p class="bsz-popup-sub">${sub}</p>
        </div>
    `;
}

// ==================== MASTER PYQ POPUP ENGINE ====================
function openPyqPopup(sem) {
    const pyqSessions = {
        1: [
            { 
				label: '2016 - 2019', 
				unsolved: 'PYQ/sem1/2016_19.html', 
				//solved: 'PYQ/sem1/solved/2016_19.pdf' //paid 
				solved: ''  //soon
			},
            { 
				label: '2017 - 2020', 
				unsolved: 'PYQ/sem1/2017_20.html', 
				solved: '' 
			},
            { 
				label: '2018 - 2021', 
				state: 'na' 
			},
            { 
				label: '2019 - 2022', 
				unsolved: 'PYQ/sem1/2019_22.html', 
				solved: '' 
			},
            { label: '2020 - 2023', state: 'na' },
            { label: '2021 - 2024', unsolved: 'PYQ/sem1/2021_24.html', solved: '' },
            { label: '2022 - 2025', unsolved: 'PYQ/sem1/2022_25.html', solved: '' },
            { label: '2023 - 2026', unsolved: 'PYQ/sem1/2023_26.html', solved: 'PYQ/sem1/solved/2023_26.html' },
            { label: '2024 - 2027', unsolved: 'PYQ/sem1/2024_27.html', solved: 'PYQ/sem1/solved/2024_27.html' },
            { label: '2025 - 2028', unsolved: 'PYQ/sem1/2025_28.html', solved: '' },
            { label: '2026 - 2029', state: 'soon' }
        ],
        2: [
            { label: '2016 - 2019', unsolved: 'PYQ/sem2/2016_19.html', solved: '' },
            { label: '2017 - 2020', unsolved: 'PYQ/sem2/2017_20.html', solved: '' },
            { label: '2018 - 2021', unsolved: 'PYQ/sem2/2018_21.html', solved: '' },
            { label: '2019 - 2022', state: 'na' },
            { label: '2020 - 2023', unsolved: 'PYQ/sem2/2020_23.html', solved: '' },
            { label: '2021 - 2024', unsolved: 'PYQ/sem2/2021_24.html', solved: '' },
            { label: '2022 - 2025', unsolved: 'PYQ/sem2/2022_25.html', solved: '' },
            { label: '2023 - 2026', unsolved: 'PYQ/sem2/2023_26.html', solved: '' },
            { label: '2024 - 2027', unsolved: 'PYQ/sem2/2024_27.html', solved: '' },
            { label: '2025 - 2028', unsolved: 'PYQ/sem2/2025_28.html', solved: '' },
            { label: '2026 - 2029', state: 'soon' }
        ],
        3: [
            { label: '2015 - 2018', unsolved: 'PYQ/sem3/2015_18.html', solved: '' },
            { label: '2016 - 2019', unsolved: 'PYQ/sem3/2016_19.html', solved: '' },
            { label: '2017 - 2020', unsolved: 'PYQ/sem3/2017_20.html', solved: '' },
            { label: '2018 - 2021', state: 'na' },
            { label: '2019 - 2022', state: 'na' },
            { label: '2020 - 2023', unsolved: 'PYQ/sem3/2020_23.html', solved: '' },
            { label: '2021 - 2024', unsolved: 'PYQ/sem3/2021_24.html', solved: '' },
            { label: '2022 - 2025', unsolved: 'PYQ/sem3/2022_25.html', solved: '' },
            { label: '2023 - 2026', unsolved: 'PYQ/sem3/2023_26.html', solved: '' },
            { label: '2024 - 2027', unsolved: 'PYQ/sem3/2024_27.html', solved: '' },
            { label: '2025 - 2028', state: 'soon' }
        ],
        4: [
            { label: '2015 - 2018', unsolved: 'PYQ/sem4/2015_18.html', solved: '' },
            { label: '2016 - 2019', unsolved: 'PYQ/sem4/2016_19.html', solved: '' },
            { label: '2017 - 2020', unsolved: 'PYQ/sem4/2017_20.html', solved: '' },
            { label: '2018 - 2021', unsolved: 'PYQ/sem4/2018_21.html', solved: '' },
            { label: '2019 - 2022', unsolved: 'PYQ/sem4/2019_22.html', solved: '' },
            { label: '2020 - 2023', unsolved: 'PYQ/sem4/2020_23.html', solved: '' },
            { label: '2021 - 2024', unsolved: 'PYQ/sem4/2021_24.html', solved: '' },
            { label: '2022 - 2025', unsolved: 'PYQ/sem4/2022_25.html', solved: '' },
            { label: '2023 - 2026', unsolved: 'PYQ/sem4/2023_26.html', solved: '' },
            { label: '2024 - 2027', state: 'soon' }
        ],
        5: [
            { label: '2016 - 2019', unsolved: 'PYQ/sem5/2016_19.html', solved: '' },
            { label: '2017 - 2020', state: 'na' },
            { label: '2018 - 2021', state: 'na' },
            { label: '2019 - 2022', unsolved: 'PYQ/sem5/2019_22.html', solved: '' },
            { label: '2020 - 2023', unsolved: 'PYQ/sem5/2020_23.html', solved: '' },
            { label: '2021 - 2024', unsolved: 'PYQ/sem5/2021_24.html', solved: '' },
            { label: '2022 - 2025', unsolved: 'PYQ/sem5/2022_25.html', solved: '' },
            { label: '2023 - 2026', unsolved: 'PYQ/sem5/2023_26.html', solved: '' },
            { label: '2024 - 2027', state: 'soon' }
        ],
        6: [
            { label: '2015 - 2018', unsolved: 'PYQ/sem6/2015_18.html', solved: '' },
            { label: '2016 - 2019', unsolved: 'PYQ/sem6/2016_19.html', solved: '' },
            { label: '2017 - 2020', unsolved: 'PYQ/sem6/2017_20.html', solved: '' },
            { label: '2018 - 2021', unsolved: 'PYQ/sem6/2018_21.html', solved: '' },
            { label: '2019 - 2022', unsolved: 'PYQ/sem6/2019_22.html', solved: '' },
            { label: '2020 - 2023', unsolved: 'PYQ/sem6/2020_23.html', solved: '' },
            { label: '2021 - 2024', unsolved: 'PYQ/sem6/2021_24.html', solved: '' },
            { label: '2022 - 2025', unsolved: 'PYQ/sem6/2022_25.html', solved: '' },
            { label: '2023 - 2026', unsolved: 'PYQ/sem6/2023_26.html', solved: '' },
            { label: '2024 - 2027', state: 'soon' }
        ]
    };

    const pyqItems = (pyqSessions[sem] || []).map(item => {
        if (item.state === 'na') {
            return `
                <div class="bsz-pyq-row-3d">
                    <span class="bsz-pyq-3d-btn bsz-pyq-3d-na">
                        <span>${item.label}</span>
                        <span class="bsz-pyq-na-pill">N/A</span>
                    </span>
                </div>
            `;
        }
        if (item.state === 'soon') {
            return `
                <div class="bsz-pyq-row-3d">
                    <span class="bsz-pyq-3d-btn bsz-pyq-3d-na">
                        <span>${item.label}</span>
                        <span class="bsz-pyq-na-pill" style="background:#fef3c7;color:#92400e;">SOON</span>
                    </span>
                </div>
            `;
        }

        const solvedBtn = item.solved
            ? `<a href="${item.solved}" target="_blank" class="bsz-pyq-3d-btn bsz-pyq-3d-solved">Solved Paper ${item.label}</a>`
            : `<span class="bsz-pyq-3d-btn bsz-pyq-3d-soon">SOON</span>`;

        return `
            <div class="bsz-pyq-row-3d">
                <div class="bsz-pyq-actions-3d">
                    <a href="${item.unsolved}" target="_blank" class="bsz-pyq-3d-btn bsz-pyq-3d-unsolved">Unsolved Paper ${item.label}</a>
                    ${solvedBtn}
                </div>
            </div>
        `;
    }).join('');

    const isDark = document.body.classList.contains('dark-mode');
    Swal.fire({
        width: 'min(95vw, 560px)',
        customClass: { popup: 'bsz-study-popup' },
        html: `
            ${buildStudyPopupHeader(
                'pyq-theme',
                'VBU Exam Archive',
                `Semester ${sem} PYQ Papers`,
                'Unsolved Paper (Free) & Solved Paper (Paid UPI)'
            )}
            <div class="bsz-popup-scroll">${pyqItems}</div>
        `,
        didOpen: (popup) => bindPopupCloseFallback(popup),
        showConfirmButton: false,
        showCloseButton: false,
        allowEscapeKey: true,
        allowOutsideClick: true,
        background: isDark ? '#0f172a' : '#f8fafc',
        color: isDark ? '#f8fafc' : '#0f172a'
    });
}


// ==================== MASTER NOTES POPUP ENGINE ====================
function openNotesPopup(sem) {
    let notesHtml = "";

    if (sem === 1) {
        notesHtml = `
            <div class="swal-link-container">
				<a href="Notes/sem1/F1001.html" target="_blank" class="swal-link-btn swal-notes-active">Business Communications (F1001)</a>
				<a href="${getWaShareLink('Business Communications Notes (F1001)', 'Notes/sem1/F1001.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem1/F1002.html" target="_blank" class="swal-link-btn swal-notes-active">Basic Mathematics-I (F1002)</a>
				<a href="${getWaShareLink('Basic Mathematics-I Notes (F1002)', 'Notes/sem1/F1002.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem1/F1003.html" target="_blank" class="swal-link-btn swal-notes-active">Business Practices And Managament (F1003)</a>
				<a href="${getWaShareLink('Business Practices and Management Notes (F1003)', 'Notes/sem1/F1003.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem1/C1004.html" target="_blank" class="swal-link-btn swal-notes-active">Introduction to Computer Science (C1004)</a>
				<a href="${getWaShareLink('Introduction to Computer Science Notes (C1004)', 'Notes/sem1/C1004.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem1/C1005.html" target="_blank" class="swal-link-btn swal-notes-active">Problem Solving and Programming in C (C1005)</a>
				<a href="${getWaShareLink('Problem Solving and C Programming Notes (C1005)', 'Notes/sem1/C1005.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
           <!-- <div class="swal-link-container"><a class="swal-link-btn swal-res-na">PC Software Lab (P1006)</a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-na">C Programming Lab (P1007)</a></div>
            <div class="swal-link-container"><a class="swal-link-btn swal-res-cs">Communication Skill Lab (P1008)</a></div>-->
        `;
    } else if (sem === 2) {
        notesHtml = `
            <div class="swal-link-container">
				<a href="Notes/sem2/F2001.html" target="_blank" class="swal-link-btn swal-notes-active">Basic Mathematics-II (F2001)</a>
				<a href="${getWaShareLink('Basic Mathematics-II Notes (F2001)', 'Notes/sem2/F2001.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem2/F2002.html" target="_blank" class="swal-link-btn swal-notes-active">Environmental Science (F2002)</a>
				<a href="${getWaShareLink('Environmental Science Notes (F2002)', 'Notes/sem2/F2002.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem2/C2003.html" target="_blank" class="swal-link-btn swal-notes-active">Database Management System (C2003)</a>
				<a href="${getWaShareLink('Database Management System Notes (C2003)', 'Notes/sem2/C2003.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem2/C2004.html" target="_blank" class="swal-link-btn swal-notes-active">Object Oriented Programming Ussing C++ (C2004)</a>
				<a href="${getWaShareLink('Object Oriented Programming C++ Notes (C2004)', 'Notes/sem2/C2004.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem2/C2005.html" target="_blank" class="swal-link-btn swal-notes-active">Logic Design (C2005)</a>
				<a href="${getWaShareLink('Logic Design Notes (C2005)', 'Notes/sem2/C2005.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
        `;
    } else if (sem === 3) {
        notesHtml = `
            <div class="swal-link-container">
				<a href="Notes/sem3/C3001.html" target="_blank" class="swal-link-btn swal-notes-active">Data Structure using C (C3001)</a>
				<a href="${getWaShareLink('Data Structure using C Notes (C3001)', 'Notes/sem3/C3001.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container">
				<a href="Notes/sem3/C3002.html" target="_blank" class="swal-link-btn swal-notes-active">Java Programming (C3002)</a>
				<a href="${getWaShareLink('Java Programming Notes (C3002)', 'Notes/sem3/C3002.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a>
			</div>
            <div class="swal-link-container"><a href="Notes/sem3/C3003.html" target="_blank" class="swal-link-btn swal-notes-active">Computer Architecture (C3003)</a><a href="${getWaShareLink('Computer Architecture Notes (C3003)', 'Notes/sem3/C3003.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem3/C3004.html" target="_blank" class="swal-link-btn swal-notes-active">System Analysis & Design (C3004)</a><a href="${getWaShareLink('System Analysis and Design Notes (C3004)', 'Notes/sem3/C3004.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem3/C3005.html" target="_blank" class="swal-link-btn swal-notes-active">Probability & Statistics (C3005)</a><a href="${getWaShareLink('Probability and Statistics Notes (C3005)', 'Notes/sem3/C3005.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
        `;
    } else if (sem === 4) {
        notesHtml = `
            <div class="swal-link-container"><a href="Notes/sem4/C4001.html" target="_blank" class="swal-link-btn swal-notes-active">Multimedia (C4001)</a><a href="${getWaShareLink('Multimedia Notes (C4001)', 'Notes/sem4/C4001.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem4/C4002.html" target="_blank" class="swal-link-btn swal-notes-active">Operating System (C4002)</a><a href="${getWaShareLink('Operating System Notes (C4002)', 'Notes/sem4/C4002.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem4/C4003.html" target="_blank" class="swal-link-btn swal-notes-active">HTML (C4003)</a><a href="${getWaShareLink('HTML Core Subject Notes (C4003)', 'Notes/sem4/C4003.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem4/C4004.html" target="_blank" class="swal-link-btn swal-notes-active">Visual Programming (C4004)</a><a href="${getWaShareLink('Visual Programming Notes (C4004)', 'Notes/sem4/C4004.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem4/C4005.html" target="_blank" class="swal-link-btn swal-notes-active">Computer Networks (C4005)</a><a href="${getWaShareLink('Computer Networks Notes (C4005)', 'Notes/sem4/C4005.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
        `;
    } else if (sem === 5) {
        notesHtml = `
            <div class="swal-link-container"><a href="Notes/sem5/C5001.html" target="_blank" class="swal-link-btn swal-notes-active">Internet Concept & Web Design (C5001)</a><a href="${getWaShareLink('Internet Concept & Web Design Notes (C5001)', 'Notes/sem5/C5001.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem5/C5002.html" target="_blank" class="swal-link-btn swal-notes-active">Design & Analysis of Algorithms (C5002)</a><a href="${getWaShareLink('Design and Analysis of Algorithms Notes (C5002)', 'Notes/sem5/C5002.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem5/C5003.html" target="_blank" class="swal-link-btn swal-notes-active">Linux Programming (C5003)</a><a href="${getWaShareLink('Linux Programming Notes (C5003)', 'Notes/sem5/C5003.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem5/C5004.html" target="_blank" class="swal-link-btn swal-notes-active">Computer Oriented Numerical Methods (C5004)</a><a href="${getWaShareLink('Computer Oriented Numerical Methods Notes (C5004)', 'Notes/sem5/C5004.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem5/E5007.html" target="_blank" class="swal-link-btn swal-notes-active">(Elective -1) E-Commerce (E5007)</a><a href="${getWaShareLink('E-Commerce Subject Notes (E5007)', 'Notes/sem5/E5007.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
        `;
    } else if (sem === 6) {
        notesHtml = `
            <div class="swal-link-container"><a href="Notes/sem6/C6001.html" target="_blank" class="swal-link-btn swal-notes-active">Optimization Techniques (C6001)</a><a href="${getWaShareLink('Optimization Techniques Notes (C6001)', 'Notes/sem6/C6001.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem6/C6002.html" target="_blank" class="swal-link-btn swal-notes-active">Principle of Management (C6002)</a><a href="${getWaShareLink('Principle of Management Notes (C6002)', 'Notes/sem6/C6002.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem6/C6003.html" target="_blank" class="swal-link-btn swal-notes-active">Accounting & Financial Management (C6003)</a><a href="${getWaShareLink('Accounting and Financial Management Notes (C6003)', 'Notes/sem6/C6003.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem6/C6004.html" target="_blank" class="swal-link-btn swal-notes-active">Network Security (C6004)</a><a href="${getWaShareLink('Network Security Notes (C6004)', 'Notes/sem6/C6004.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
            <div class="swal-link-container"><a href="Notes/sem6/E6007.html" target="_blank" class="swal-link-btn swal-notes-active">(Elective -2) Management Information System (E6007)</a><a href="${getWaShareLink('Management Information System Notes (E6007)', 'Notes/sem6/E6007.html')}" target="_blank" class="swal-share-wa-btn"><i class="fab fa-whatsapp"></i></a></div>
        `;
    }

    const isDark = document.body.classList.contains('dark-mode');
    Swal.fire({
        width: 'min(94vw, 510px)',
        customClass: { popup: 'bsz-study-popup' },
        html: `
            ${buildStudyPopupHeader(
                'notes-theme',
                'VBU Study Material',
                `Semester ${sem} Notes`,
                'Subject-wise master notes • WhatsApp share enabled'
            )}
            <div class="bsz-popup-scroll">${notesHtml}</div>
        `,
        didOpen: (popup) => bindPopupCloseFallback(popup),
        showConfirmButton: false,
        showCloseButton: false,
        allowEscapeKey: true,
        allowOutsideClick: true,
        background: isDark ? '#0f172a' : '#f8fafc',
        color: isDark ? '#f8fafc' : '#0f172a'
    });
}

// Smart Network Connectivity Monitor
window.addEventListener('online', () => {
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Connection Restored',
        text: 'You are back online. All systems synchronized.',
        showConfirmButton: false,
        timer: 3000
    });
});

window.addEventListener('offline', () => {
    Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'error',
        title: 'Connection Interrupted',
        text: 'Network offline. Please verify your internet settings.',
        showConfirmButton: false
    });
});


// =========================================================================
// 🧠 SYNC NETWORK MATRIX PROTOCOL: MASTER LOGIC SEQUENCE ENGINE
// =========================================================================

// RUNS THE 1% TO 100% MULTICOLOR GRAVITY MATRIX
function executeDynamicGatewayLoader() {
    let loaderNode = document.getElementById("loader");
    let mainPageNode = document.getElementById("mainPage");
    let counterNode = document.getElementById("count");
    let canvas = document.getElementById("loader-particle-canvas");

    if (!loaderNode || !mainPageNode || !canvas) return;

    if (document.getElementById("noticePopup")) {
        document.getElementById("noticePopup").style.display = "none";
    }

    loaderNode.style.display = "flex";
    loaderNode.style.opacity = "1";
    mainPageNode.style.display = "none";

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    let currentPercent = 1;
    const bubbleColors = ["#ff3838", "#ffd700", "#00ff88", "#ffffff"];

    const targetX = canvas.width / 2;
    const targetY = canvas.height / 2 - 18;

    class LoadingParticle {
        constructor() {
            let angle = Math.random() * Math.PI * 2;
            let distance = Math.random() * (canvas.width * 0.4) + 220; 
            this.x = targetX + Math.cos(angle) * distance;
            this.y = targetY + Math.sin(angle) * distance;
            
            this.size = Math.random() * 3 + 2;
            this.color = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];
            this.speed = Math.random() * 0.035 + 0.012;
            this.angle = angle;
        }
        update() {
            let dx = targetX - this.x;
            let dy = targetY - this.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist > 65) { 
                let factor = (currentPercent / 100) * this.speed * 2.5;
                this.x += dx * factor;
                this.y += dy * factor;
            } else {
                let angle = Math.random() * Math.PI * 2;
                let distance = Math.random() * 120 + canvas.width * 0.4;
                this.x = targetX + Math.cos(angle) * distance;
                this.y = targetY + Math.sin(angle) * distance;
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 6;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    for (let i = 0; i < 75; i++) {
        particlesArray.push(new LoadingParticle());
    }

    function animateLoader() {
        if (currentPercent > 100) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateLoader);
    }
    animateLoader();

    let gatewayLoaderInterval = setInterval(() => {
        if (counterNode) counterNode.innerText = currentPercent + "%";
        currentPercent++;

        if (currentPercent > 100) {
            clearInterval(gatewayLoaderInterval);
            
            loaderNode.style.transition = "opacity 0.4s ease";
            loaderNode.style.opacity = "0";
            
            setTimeout(() => {
                loaderNode.style.display = "none";
                if (typeof initIdentityTrackingVerification === "function") {
                    initIdentityTrackingVerification();
                }
            }, 400);
        }
    }, 32);
}

// ⚡ SECURE ANTI-FLICKER HANDSHAKE: GATEWAY SYNC AUTO-CONTROLLER
document.addEventListener("DOMContentLoaded", () => {
    const gatewayScreen = document.getElementById("brand-gateway-screen");
    const loaderNode = document.getElementById("loader");
    const mainPageNode = document.getElementById("mainPage");

    if (loaderNode) loaderNode.style.display = "none";

    if (localStorage.getItem("student_verified_profile") === "true" && localStorage.getItem("student_portal_uid")) {
        if (gatewayScreen) gatewayScreen.style.display = "none";
        if (mainPageNode) mainPageNode.style.display = "block";
        
        if (typeof initIdentityTrackingVerification === "function") {
            initIdentityTrackingVerification();
        }
    } else {
        if (gatewayScreen) {
            gatewayScreen.style.display = "flex";
            gatewayScreen.style.opacity = "1";
        }
        if (mainPageNode) mainPageNode.style.display = "none";
    }
});

// =========================================================================
// 🧠 DASHBOARD CORE FLOW INTERACTIVE FILTER ENGINE
// =========================================================================

function filterSemesterDashboard(selectedSem) {
    const tabs = document.querySelectorAll('.sem-tab-btn');
    tabs.forEach((tab, index) => {
        if (index === (selectedSem - 1)) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    const cards = document.querySelectorAll('.sem-display-card');
    cards.forEach(card => {
        card.classList.remove('show-card');
        
        setTimeout(() => {
            if (parseInt(card.getAttribute('data-sem')) === selectedSem) {
                card.classList.add('show-card');
            }
        }, 150);
    });
}

// =========================================================================
// 🚀 DYNAMIC COACHING & PROMOTIONAL ADS DATA MATRIX
// =========================================================================

const coachingAdsList = [
   /* {
        id: "bca_memories_poster",
        badge: "❤️ BCA MEMORIES • BATCH 2023-2026",
        badgeStyle: "badge-red",
        poster: "Gallary/poster2.jpeg",
        buttons: [
            {
                type: "call",
                text: "Call Subham",
                icon: "fas fa-phone-alt",
                link: "tel:6207554483",
                style: "background: linear-gradient(135deg, #2563eb, #1d4ed8);"
            },
            {
                type: "whatsapp",
                text: "Share Memories",
                icon: "fab fa-whatsapp",
                link: "https://wa.me/916207554483?text=" + encodeURIComponent("Hello Subham! I saw the BCA batch memory poster (2023-26) on BCA Study Zone. Great memories! ❤️"),
                style: "background: linear-gradient(135deg, #25d366, #128c7e);"
            }
        ]
    },
    {
        id: "study_zone_promo",
        badge: "📚 OFFICIAL BCA STUDY PORTAL",
        badgeStyle: "badge-blue",
        poster: "Gallary/Poster.png",
        buttons: [
            {
                type: "link",
                text: "Explore Notes",
                icon: "fas fa-book-open",
                link: "#footer",
                style: "background: linear-gradient(135deg, #0284c7, #0369a1);"
            },
            {
                type: "whatsapp",
                text: "Get Study Help",
                icon: "fab fa-whatsapp",
                link: "https://wa.me/916207554483?text=" + encodeURIComponent("Hello Subham Sir, I want complete notes and PYQ study resources for BCA."),
                style: "background: linear-gradient(135deg, #25d366, #128c7e);"
            }
        ]
    },
    {
        id: "bca_farewell_celebration",
        badge: "🎓 BCA FAREWELL • 2023-2026",
        badgeStyle: "badge-gold",
        poster: "Gallary/poster1.jpeg"
    },*/
    {
        id: "randhir_coaching",
        badge: "🎓 SPECIAL BCA COACHING ADMISSION OPEN",
        badgeStyle: "badge-purple",
        poster: "Gallary/randhir_sir_coaching2.png",
        buttons: [
            {
                type: "call",
                text: "Call Randhir Sir",
                icon: "fas fa-phone-alt",
                link: "tel:7004700161",
                style: "background: linear-gradient(135deg, #2563eb, #1d4ed8);"
            },
            {
                type: "whatsapp",
                text: "WhatsApp",
                icon: "fab fa-whatsapp",
                link: "https://wa.me/917004700161?text=" + encodeURIComponent("Hello Randhir Sir, I saw your coaching poster on BCA Study Zone. I would like to enquire about BCA Coaching classes and admission details."),
                style: "background: linear-gradient(135deg, #25d366, #128c7e);"
            }
        ]
    },
   /* {
        id: "randhir_coaching_2",
        badge: "🎓 SPECIAL BCA COACHING ADMISSION OPEN",
        badgeStyle: "badge-purple",
        poster: "Gallary/randhir_sir_coaching3.png",
        buttons: [
            {
                type: "call",
                text: "Call Randhir Sir",
                icon: "fas fa-phone-alt",
                link: "tel:7004700161",
                style: "background: linear-gradient(135deg, #2563eb, #1d4ed8);"
            },
            {
                type: "whatsapp",
                text: "WhatsApp",
                icon: "fab fa-whatsapp",
                link: "https://wa.me/917004700161?text=" + encodeURIComponent("Hello Randhir Sir, I saw your coaching poster on BCA Study Zone. I would like to enquire about BCA Coaching classes and admission details."),
                style: "background: linear-gradient(135deg, #25d366, #128c7e);"
            }
        ]
    },*/
	{
        id: "bsz_pro_academic_banner",
        badge: "VERIFIED VBU ACADEMIC RESOURCE",
        badgeStyle: "badge-blue",
        poster: "Gallary/Poster3.png"
    }
];

const FIREBASE_AD_SETTINGS_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/coachingAdSettings.json";


function showCoachingAdPopup() {
    fetch(FIREBASE_AD_SETTINGS_URL)
        .then(response => response.json())
        .then(data => {
            if (data && data.enabled === false) {
                return;
            }

            const coachingModal = document.getElementById("coachingAdModal");
            const badgeElem = document.getElementById("dynamicAdBadge");
            const posterElem = document.getElementById("coachingDynamicPoster");
            const actionGrid = document.getElementById("dynamicActionGrid");

            if (!coachingModal || !posterElem || coachingAdsList.length === 0) return;

            const randomIndex = Math.floor(Math.random() * coachingAdsList.length);
            const ad = coachingAdsList[randomIndex];

            if (badgeElem) {
                badgeElem.innerText = ad.badge || "FEATURED PROMOTION";
                badgeElem.className = "coaching-ad-badge " + (ad.badgeStyle || "badge-gold");
            }

            posterElem.src = ad.poster;

            if (actionGrid) {
                actionGrid.innerHTML = "";
                if (Array.isArray(ad.buttons)) {
                    ad.buttons.forEach(btn => {
                        const btnAnchor = document.createElement("a");
                        btnAnchor.href = btn.link;
                        btnAnchor.className = "coaching-btn";
                        btnAnchor.style.cssText = btn.style;
                        if (btn.link.startsWith("http")) {
                            btnAnchor.target = "_blank";
                        }
                        btnAnchor.innerHTML = `<i class="${btn.icon}"></i> ${btn.text}`;
                        actionGrid.appendChild(btnAnchor);
                    });
                }
            }

            coachingModal.style.display = "flex";
        })
        .catch(() => {});
}

function closeCoachingAd() {
    const coachingModal = document.getElementById("coachingAdModal");
    if (coachingModal) {
        coachingModal.style.display = "none";
    }
}

// =========================================================================
// 🔐 SECURE FIREBASE EMAIL/PASSWORD ADMIN LOGIN
// =========================================================================
const BSZ_FIREBASE_WEB_API_KEY = "AIzaSyDRTSLdyL1B3WAuTmJpnFYWOwG9JRs7Xeg";

function openAdminControlPanel() {
    // Agar admin pehle se is session mein logged in hai to seedha ERP kholo
    if (sessionStorage.getItem("bsz_admin_id_token")) {
        const adminModal = document.getElementById("adminAdControlModal");
        if (adminModal) {
            fetchAdminAdStatusFromFirebase();
            adminModal.style.display = "flex";
            if (typeof window.loadLiveStudentsList === "function") {
                window.loadLiveStudentsList();
            }
        }
        return;
    }

    // Warna Email/Password Login Modal dikhao
    const loginModal = document.getElementById("erpAdminLoginModal");
    const errBox = document.getElementById("erpLoginErrorMsg");
    if (errBox) errBox.style.display = "none";
    if (loginModal) {
        loginModal.style.display = "flex";
        setTimeout(() => document.getElementById("erpLoginEmail")?.focus(), 100);
    }
}

function closeErpAdminLoginModal() {
    const loginModal = document.getElementById("erpAdminLoginModal");
    if (loginModal) loginModal.style.display = "none";
}

function toggleErpPasswordEye() {
    const passInput = document.getElementById("erpLoginPassword");
    const eyeIcon = document.getElementById("erpPassEyeIcon");
    if (!passInput || !eyeIcon) return;

    if (passInput.type === "password") {
        passInput.type = "text";
        eyeIcon.className = "fas fa-eye-slash";
    } else {
        passInput.type = "password";
        eyeIcon.className = "fas fa-eye";
    }
}

async function submitErpAdminLogin(event) {
    event.preventDefault();

    const email = (document.getElementById("erpLoginEmail")?.value || "").trim();
    const password = document.getElementById("erpLoginPassword")?.value || "";
    const btn = document.getElementById("erpLoginSubmitBtn");
    const errBox = document.getElementById("erpLoginErrorMsg");

    if (errBox) errBox.style.display = "none";
    if (btn) {
        btn.disabled = true;
        btn.innerText = "Verifying...";
    }

    try {
        const authUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${BSZ_FIREBASE_WEB_API_KEY}`;
        const res = await fetch(authUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: email,
                password: password,
                returnSecureToken: true
            })
        });

        const data = await res.json();

        if (!res.ok || !data.idToken) {
            throw new Error("Invalid email or password.");
        }

        // Login successful — token sirf current tab session mein save hoga
        sessionStorage.setItem("bsz_admin_id_token", data.idToken);
        sessionStorage.setItem("bsz_admin_email", data.email);

        closeErpAdminLoginModal();
        document.getElementById("erpLoginPassword").value = "";

        const adminModal = document.getElementById("adminAdControlModal");
        if (adminModal) {
            fetchAdminAdStatusFromFirebase();
            adminModal.style.display = "flex";
            if (typeof window.loadLiveStudentsList === "function") {
                window.loadLiveStudentsList();
            }
        }
    } catch (err) {
        if (errBox) {
            errBox.innerText = "❌ Galat Email ya Password! Dobara check karein.";
            errBox.style.display = "block";
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerText = "Secure Login →";
        }
    }
}

// Optional: ERP Close karte waqt Logout karne ke liye
function logoutErpAdmin() {
    sessionStorage.removeItem("bsz_admin_id_token");
    sessionStorage.removeItem("bsz_admin_email");
    closeAdminControlPanel();
}

function closeAdminControlPanel() {
    const adminModal = document.getElementById("adminAdControlModal");
    if (adminModal) {
        adminModal.style.display = "none";
    }
}

// =========================================================================
// 🔑 FIREBASE EMAIL ADMIN PASSWORD CHANGE (DIRECT FROM ERP)
// =========================================================================
async function changeAdminPasswordOnline() {
    const idToken = sessionStorage.getItem("bsz_admin_id_token");
    const adminEmail = sessionStorage.getItem("bsz_admin_email") || "Admin";

    if (!idToken) {
        alert("⚠️ Pehle ERP Admin me login karein!");
        return;
    }

    const newPassword = prompt(`🔑 Change Password for: ${adminEmail}\n\nNaya Password likhein (Kam se kam 6 characters):`);
    if (newPassword === null) return;

    if (newPassword.trim().length < 6) {
        alert("❌ Firebase ke liye password kam se kam 6 characters ka hona chahiye!");
        return;
    }

    try {
        const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${BSZ_FIREBASE_WEB_API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                idToken: idToken,
                password: newPassword.trim(),
                returnSecureToken: true
            })
        });

        const data = await res.json();

        if (!res.ok) {
            if (data.error && data.error.message === "CREDENTIAL_TOO_OLD_LOGIN_AGAIN") {
                alert("⚠️ Security ke liye ek baar Logout karke dobara Login karein, phir password change karein.");
                logoutErpAdmin();
                return;
            }
            throw new Error(data.error?.message || "Password update failed");
        }

        // Naya token save karo taaki session chalta rahe
        sessionStorage.setItem("bsz_admin_id_token", data.idToken);
        alert("🎉 Password Successfully Change ho gaya!\n\nAgli baar login karte waqt naya password use karein.");
    } catch (err) {
        alert("❌ Error: Password change nahi ho saka. Internet check karein ya dobara login karein.");
    }
}

// =========================================================================
// 📧 FORGOT PASSWORD (EMAIL PAR RESET LINK BHEJNE KE LIYE)
// =========================================================================
async function sendErpPasswordResetEmail() {
    const email = (document.getElementById("erpLoginEmail")?.value || "").trim()
        || prompt("📧 Apna registered Admin Email likhein jisme reset link bhejna hai:");

    if (!email) return;

    try {
        const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${BSZ_FIREBASE_WEB_API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                requestType: "PASSWORD_RESET",
                email: email.trim()
            })
        });

        if (!res.ok) throw new Error("Failed");
        alert(`✅ Password reset link bhej diya gaya hai!\n\nApna Email inbox (${email.trim()}) aur Spam folder check karein.`);
    } catch (err) {
        alert("❌ Email sahi se dalein ya internet connection check karein.");
    }
}

function fetchAdminAdStatusFromFirebase() {
    const btn = document.getElementById("toggleAdStatusBtn");
    if(btn) btn.innerText = "⏳ Checking Cloud Server Status...";

    fetch(FIREBASE_AD_SETTINGS_URL)
        .then(res => res.json())
        .then(data => {
            const isEnabled = (data && data.enabled !== undefined) ? data.enabled : true;
            updateAdminPanelUI(isEnabled);
        })
        .catch(() => updateAdminPanelUI(true));
}

function updateAdminPanelUI(isEnabled) {
    const btn = document.getElementById("toggleAdStatusBtn");
    const msg = document.getElementById("adminStatusMsg");
    if (!btn || !msg) return;

    if (isEnabled) {
        btn.innerText = "🟢 GLOBAL AD STATUS: ACTIVE (Click to Turn OFF)";
        btn.style.background = "#00c853";
        btn.style.color = "#ffffff";
        msg.innerText = "Ad is currently SHOWING to ALL users globally.";
        msg.style.color = "#00ff88";
    } else {
        btn.innerText = "🔴 GLOBAL AD STATUS: DISABLED (Click to Turn ON)";
        btn.style.background = "#ff3838";
        btn.style.color = "#ffffff";
        msg.innerText = "Ad is currently HIDDEN from ALL users globally.";
        msg.style.color = "#ff4d4d";
    }
}

function toggleAdStatusFromAdmin() {
    const btn = document.getElementById("toggleAdStatusBtn");
    if(btn) btn.innerText = "⏳ Updating Server Settings...";

    fetch(FIREBASE_AD_SETTINGS_URL)
        .then(res => res.json())
        .then(data => {
            const currentStatus = (data && data.enabled !== undefined) ? data.enabled : true;
            const newStatus = !currentStatus;

            fetch(FIREBASE_AD_SETTINGS_URL, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    enabled: newStatus,
                    updatedBy: "Subham Kumar Ray",
                    lastUpdated: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
                })
            })
            .then(() => {
                updateAdminPanelUI(newStatus);
                alert(newStatus ? "✅ Coaching Ad is now LIVE for ALL students!" : "🛑 Coaching Ad is now DISABLED for ALL students!");
            });
        });
}

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeCoachingAd();
        closeAdminControlPanel();
    }
});

// Ab Ad ko direct timer se nahi, balki script2.js ke Popup Queue Manager se chalayenge
window.BSZ_COACHING_AD_TRIGGER = showCoachingAdPopup;
// =========================================================================
// 🚀 MASTER PRODUCTION ENGINE: GATEWAY, VALIDATION & ADMIN DIRECTORY
// =========================================================================

const FIREBASE_USERS_NODE_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activePortalUsers";
const FIREBASE_SEM_CONFIG_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activeSemestersConfig.json";

let globalStudentsCache = [];
let activeSemestersMap = {
    "Semester 1": true,
    "Semester 2": true,
    "Semester 3": true,
    "Semester 4": true,
    "Semester 5": true,
    "Semester 6": true
};

function validateStudentName(nameInput) {
    if (!nameInput) return { isValid: false, reason: "Full Name is required." };
    
    const cleanName = nameInput.trim();
    const parts = cleanName.split(/\s+/).filter(p => p.length > 0);

    if (parts.length < 2) {
        return { 
            isValid: false, 
            reason: "Single Name Provided: Both First Name and Last Name are mandatory (e.g., Subham Kumar Ray)." 
        };
    }

    const alphaPattern = /^[a-zA-Z\s]+$/;
    if (!alphaPattern.test(cleanName)) {
        return { 
            isValid: false, 
            reason: "Invalid Characters: Name must contain English alphabets only (No numbers or special symbols)." 
        };
    }

    for (let p of parts) {
        if (p.length < 2) {
            return { 
                isValid: false, 
                reason: "Short Name Segment: Each part of the name must contain at least 2 letters." 
            };
        }
    }

    const lowerName = cleanName.toLowerCase();
    const junkWords = ["test", "admin", "fake", "user", "abc", "xyz", "asdf", "qwerty", "student", "unknown", "none", "null"];
    for (let word of junkWords) {
        if (lowerName.includes(word)) {
            return { 
                isValid: false, 
                reason: `Fake Name Keyword Detected: Word '${word}' is not permitted.` 
            };
        }
    }

    const repeatPattern = /(.)\1{3,}/i;
    if (repeatPattern.test(cleanName.replace(/\s/g, ''))) {
        return { 
            isValid: false, 
            reason: "Spam Pattern Detected: Repeated character sequence in name." 
        };
    }

    return { isValid: true, reason: "" };
}

window.fetchActiveSemestersConfig = function() {
    fetch(FIREBASE_SEM_CONFIG_URL)
        .then(res => res.json())
        .then(data => {
            if (data && typeof data === 'object') {
                activeSemestersMap = data;
            }
            window.syncSemesterDropdownsUI();
        })
        .catch(() => {});
};

window.syncSemesterDropdownsUI = function() {
    const semDropdowns = [
        document.getElementById("track-student-sem"),
        document.getElementById("bannedUpdateSem"),
        document.getElementById("adminSemFilter")
    ];

    semDropdowns.forEach(dropdown => {
        if (!dropdown) return;
        
        for (let i = 1; i <= 6; i++) {
            const chk = document.getElementById(`adminSemCheck${i}`);
            if (chk) {
                chk.checked = activeSemestersMap[`Semester ${i}`] !== false;
            }
        }

        if (dropdown.id !== "adminSemFilter") {
            Array.from(dropdown.options).forEach(option => {
                if (option.value && option.value.startsWith("Semester")) {
                    const isActive = activeSemestersMap[option.value] !== false;
                    option.disabled = !isActive;
                    if (!isActive) {
                        if (!option.text.includes("(Inactive)")) {
                            option.text = `${option.value} (Inactive / Disabled)`;
                        }
                    } else {
                        option.text = option.value;
                    }
                }
            });
        }
    });
};

window.saveActiveSemestersConfig = function() {
    const newConfig = {};
    for (let i = 1; i <= 6; i++) {
        const chk = document.getElementById(`adminSemCheck${i}`);
        newConfig[`Semester ${i}`] = chk ? chk.checked : true;
    }

    activeSemestersMap = newConfig;
    window.syncSemesterDropdownsUI();

    const statusElem = document.getElementById("semSaveStatus");
    if (statusElem) statusElem.innerText = "⏳ Saving settings...";

    fetch(FIREBASE_SEM_CONFIG_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig)
    })
    .then(() => {
        if (statusElem) statusElem.innerText = "✅ Saved successfully!";
        setTimeout(() => { if (statusElem) statusElem.innerText = ""; }, 2000);
    });
};

window.startPortalHandshakeSequence = function() {
    const gatewayScreen = document.getElementById("brand-gateway-screen");
    const loaderNode = document.getElementById("loader");

    if (!gatewayScreen) return;

    localStorage.removeItem("portal_already_entered");

    gatewayScreen.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    gatewayScreen.style.opacity = "0";
    gatewayScreen.style.transform = "scale(1.03)";

    setTimeout(() => {
        gatewayScreen.style.display = "none";
        
        if (typeof executeDynamicGatewayLoader === "function") {
            executeDynamicGatewayLoader();
        } else if (loaderNode) {
            loaderNode.style.display = "none";
            if (typeof window.initIdentityTrackingVerification === "function") {
                window.initIdentityTrackingVerification();
            }
        } else if (typeof window.initIdentityTrackingVerification === "function") {
            window.initIdentityTrackingVerification();
        }
    }, 400);
};

window.proceedToVoicePopupHandover = function() {
    const voicePopup = document.getElementById("voicePopup");
    const mainPage = document.getElementById("mainPage");

    if (voicePopup) voicePopup.style.display = "none";
    if (mainPage) mainPage.style.display = "block";

    if (typeof triggerVbuNoticePopupMetrics === "function") {
        triggerVbuNoticePopupMetrics();
    }
};

window.verifyStudentAccessStatus = function() {
    const studentUID = localStorage.getItem("student_portal_uid");
    if (!studentUID) return;

    fetch(`${FIREBASE_USERS_NODE_URL}.json`)
        .then(res => res.json())
        .then(allData => {
            if (!allData) return;

            const userData = allData[studentUID];
            const banScreen = document.getElementById("bannedAccessScreen");
            const gateway = document.getElementById("brand-gateway-screen");
            const mainPage = document.getElementById("mainPage");

            if (userData && userData.status === "banned") {
                const allKeys = Object.keys(allData).sort();
                const queuePosition = allKeys.indexOf(studentUID) + 1;

                const uidElem = document.getElementById("banDisplayUid");
                const queueElem = document.getElementById("banDisplayQueue");
                const nameElem = document.getElementById("banDisplayName");
                const collegeElem = document.getElementById("banDisplayCollege");
                const semElem = document.getElementById("banDisplaySem");
                const reasonElem = document.getElementById("displayBanReasonText");

                if (uidElem) uidElem.innerText = studentUID;
                if (queueElem) queueElem.innerText = `#${queuePosition} of ${allKeys.length}`;
                if (nameElem) nameElem.innerText = userData.studentName || "-";
                if (collegeElem) collegeElem.innerText = userData.collegeName || "-";
                if (semElem) semElem.innerText = userData.currentSemester || "-";
                if (reasonElem) reasonElem.innerText = userData.banReason || "Incorrect identity submission or policy violation.";

                if (typeof window.updateWhatsAppAppealLink === "function") {
                    window.updateWhatsAppAppealLink(userData, studentUID, queuePosition);
                }

                if (banScreen) banScreen.style.display = "flex";
                document.body.style.overflow = "hidden";
                if (gateway) gateway.style.display = "none";
                if (mainPage) mainPage.style.display = "none";
            } else {
                if (banScreen) banScreen.style.display = "none";
                document.body.style.overflow = "auto";
                if (mainPage && localStorage.getItem("student_verified_profile") === "true") {
                    mainPage.style.display = "block";
                }
            }
        })
        .catch(() => {});
};

window.openAdminUserMatrixDirectly = function() {
    if (typeof closeAdminControlPanel === "function") closeAdminControlPanel();
    openAdminUserMatrix();
};

window.openAdminUserMatrix = function() {
    const userModal = document.getElementById("adminUserMatrixModal");
    if (userModal) userModal.style.display = "flex";
    if (typeof window.loadLiveStudentsList === "function") {
        window.loadLiveStudentsList();
    }
};

window.closeAdminUserMatrix = function() {
    const userModal = document.getElementById("adminUserMatrixModal");
    if (userModal) userModal.style.display = "none";
};

// ✅ Reusable helper: Kisi ek session ke sabhi students ko 001, 002, 003... shift karne ke liye
window.reindexSingleSession = async function(sessionStr, allDataOverride = null) {
    const cleanSess = (typeof window.normalizeSessionYear === "function")
        ? window.normalizeSessionYear(sessionStr)
        : String(sessionStr || "").trim();
    if (!cleanSess) return 0;

    const yyzz = (typeof window.getSessionShortCode === "function")
        ? window.getSessionShortCode(cleanSess)
        : "";
    if (!yyzz) return 0;

    const prefix = `BCA-${yyzz}-`;
    let allData = allDataOverride;
    if (!allData) {
        const allRes = await fetch(`${FIREBASE_USERS_NODE_URL}.json`, { cache: "no-store" });
        allData = await allRes.json();
    }
    if (!allData || typeof allData !== "object") return 0;

    const sameSessionStudents = [];
    Object.keys(allData).forEach(uid => {
        const rec = allData[uid];
        if (!rec || typeof rec !== "object") return;

        const recSess = (typeof window.normalizeSessionYear === "function")
            ? window.normalizeSessionYear(rec.sessionYear)
            : String(rec.sessionYear || "").trim();
        const recId = String(rec.portalStudentId || "").trim();

        // Sirf usi valid session ke students ko lo (corrupt/empty session ko mat chhedo)
        if (recSess === cleanSess || (!recSess && recId.startsWith(prefix))) {
            const parsedNum = parseInt(recId.replace(prefix, ""), 10);
            sameSessionStudents.push({
                uid: uid,
                oldId: recId,
                num: (!isNaN(parsedNum) && parsedNum > 0) ? parsedNum : 999999,
                ts: Number(rec.timestamp || uid || 0),
                idVersion: Number(rec.idVersion || 1)
            });
        }
    });

    sameSessionStudents.sort((a, b) => (a.num - b.num) || (a.ts - b.ts));

    const updates = [];
    const nowReadable = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    sameSessionStudents.forEach((student, idx) => {
        const newId = `${prefix}${String(idx + 1).padStart(3, "0")}`;
        if (student.oldId !== newId) {
            updates.push(
                fetch(`${FIREBASE_USERS_NODE_URL}/${student.uid}.json`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        portalStudentId: newId,
                        idVersion: student.idVersion + 1,
                        idChangedAt: nowReadable
                    })
                })
            );
        }
    });

    await Promise.all(updates);

    // Purane temporary locks clear karo
    await fetch(`https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/portalIdLocks/${yyzz}.json`, {
        method: "DELETE"
    }).catch(() => {});

    return updates.length;
};

window.deleteUserPermanently = async function(targetUID, studentName) {
    if (!confirm(`🚨 PERMANENT DELETE WARNING!\n\nKya aap Student "${studentName}" (UID: ${targetUID}) ko Database se permanently delete karna chahte hain?\n\nIske baad sirf is student ke valid session ke ID numbers upar shift honge.`)) {
        return;
    }

    try {
        const allRes = await fetch(`${FIREBASE_USERS_NODE_URL}.json`, { cache: "no-store" });
        const allData = await allRes.json();

        const targetUser = allData && allData[targetUID] ? allData[targetUID] : null;
        if (!targetUser) {
            alert("❌ Student record database me nahi mila.");
            return;
        }

        const targetSession = (typeof window.normalizeSessionYear === "function")
            ? window.normalizeSessionYear(targetUser.sessionYear)
            : String(targetUser.sessionYear || "").trim();

        // 1. Pehle Firebase se student DELETE karo
        await fetch(`${FIREBASE_USERS_NODE_URL}/${targetUID}.json`, {
            method: "DELETE"
        });

        // 2. Deleted record hata kar usi session ko re-index karo
        delete allData[targetUID];
        let shiftedCount = 0;
        if (targetSession) {
            shiftedCount = await window.reindexSingleSession(targetSession, allData);
        }

        alert(
            targetSession
                ? `🗑️ Student "${studentName}" delete ho gaya!\n✅ Session ${targetSession} ke ${shiftedCount} ID numbers auto-shift ho gaye.`
                : `🗑️ Student "${studentName}" delete ho gaya!\nℹ️ Is record ka session invalid/missing tha, isliye kisi aur session ko shift nahi kiya gaya.`
        );
        if (typeof window.loadLiveStudentsList === "function") window.loadLiveStudentsList();
        window.verifyStudentAccessStatus();
    } catch (err) {
        alert("❌ Network Error! Unable to delete or re-index records.");
    }
};


window.clearLocalTestingSession = function() {
    localStorage.clear();
    location.reload();
};

document.addEventListener("DOMContentLoaded", function() {
    const enterBtn = document.querySelector("#brand-gateway-screen button");
    if (enterBtn) {
        enterBtn.onclick = function(e) {
            e.preventDefault();
            window.startPortalHandshakeSequence();
        };
    }
    
    window.fetchActiveSemestersConfig();
    window.verifyStudentAccessStatus();
});

setInterval(window.verifyStudentAccessStatus, 1500);

// =========================================================================
// 🚀 SMART FEATURE 1: BROKEN LINK / 404 REAL-TIME ERROR DETECTOR
// =========================================================================

const TELEGRAM_ALERT_TOKEN = '8877155299:AAEkOtDEv2jc2A5Elyt7tkHSy1cJEEMKR8s';
const TELEGRAM_ALERT_CHAT_ID = '@bca_dashboard_subham';

async function handleResourceLinkClick(event, resourceTitle, targetUrl) {
    if (!targetUrl || targetUrl.trim() === "" || targetUrl === "#") return;

    if (targetUrl.startsWith("http") && !targetUrl.includes("github.io/bcastudyzone")) {
        return;
    }

    try {
        const response = await fetch(targetUrl, { method: 'HEAD' });
        
        if (response.status === 404 || response.status >= 500) {
            event.preventDefault();
            
            const studentName = localStorage.getItem("student_tracked_name") || "Guest / Unverified Student";
            const studentCollege = localStorage.getItem("student_tracked_college") || "Unknown College";
            const studentSem = localStorage.getItem("student_tracked_sem") || "Unknown Sem";
            const formattedTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

            Swal.fire({
                title: 'Resource Updating',
                text: 'This study resource is currently being updated by Subham Sir. Please check back in a few minutes.',
                icon: 'info',
                confirmButtonColor: '#009dff',
                confirmButtonText: 'Understood'
            });

            const errorAlertMessage = `⚠️ *BROKEN LINK / 404 ERROR DETECTED* ⚠️\n\n` +
                                     `👤 *Student Name:* ${studentName}\n` +
                                     `🏫 *College:* ${studentCollege}\n` +
                                     `📚 *Semester:* ${studentSem}\n\n` +
                                     `📖 *Resource Title:* ${resourceTitle}\n` +
                                     `🔗 *Broken URL:* \`${targetUrl}\`\n` +
                                     `❌ *Error Code:* HTTP ${response.status} Not Found\n` +
                                     `🕒 *Time:* ${formattedTime}\n` +
                                     `📱 *Device:* ${navigator.platform}`;

            fetch(`https://api.telegram.org/bot${TELEGRAM_ALERT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TELEGRAM_ALERT_CHAT_ID,
                    text: errorAlertMessage,
                    parse_mode: 'Markdown'
                })
            }).catch(() => {});
        }
    } catch (err) {}
}

document.addEventListener("click", function(e) {
    const targetAnchor = e.target.closest("a.swal-link-btn");
    if (targetAnchor && targetAnchor.getAttribute("href")) {
        const url = targetAnchor.getAttribute("href");
        const title = targetAnchor.innerText.replace("✓", "").trim();
        
        trackDailyAnalyticsEvent(url.includes("PYQ") ? "pyq_views" : "notes_views", title);
        handleResourceLinkClick(e, title, url);
    }
});

// =========================================================================
// 📊 SMART FEATURE 2: 24-HOUR AUTOMATED DAILY REPORT ENGINE (1 REPORT / DAY)
// =========================================================================

const FIREBASE_ANALYTICS_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/dailyAnalytics";
const FIREBASE_REPORTS_SENT_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/dailyReportsSent";

let isDailyReportSending = false;

function getFormattedDateKey(d) {
    const target = d || new Date();
    return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`;
}

function trackDailyAnalyticsEvent(eventType, itemName) {
    const todayKey = getFormattedDateKey();
    const cleanItemKey = itemName ? itemName.replace(/[\.\#\$\[\]\/]/g, "_") : "general";

    fetch(`${FIREBASE_ANALYTICS_URL}/${todayKey}/${eventType}/${cleanItemKey}.json`)
        .then(res => res.json())
        .then(currentCount => {
            const newCount = (currentCount || 0) + 1;
            fetch(`${FIREBASE_ANALYTICS_URL}/${todayKey}/${eventType}/${cleanItemKey}.json`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newCount)
            });
        })
        .catch(() => {});
}

async function processMidnightDailyAnalyticsReport() {
    if (isDailyReportSending) return;

    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = getFormattedDateKey(yesterday);

    if (localStorage.getItem("bca_last_sent_report_date") === yesterdayKey) {
        return;
    }

    isDailyReportSending = true;

    try {
        const lockRes = await fetch(`${FIREBASE_REPORTS_SENT_URL}/${yesterdayKey}.json`, {
            cache: "no-store"
        });
        const lockData = await lockRes.json();

        if (lockData && lockData.sent === true) {
            localStorage.setItem("bca_last_sent_report_date", yesterdayKey);
            return;
        }

        const dataRes = await fetch(`${FIREBASE_ANALYTICS_URL}/${yesterdayKey}.json`, {
            cache: "no-store"
        });
        const data = await dataRes.json();

        if (!data) {
            await fetch(`${FIREBASE_REPORTS_SENT_URL}/${yesterdayKey}.json`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sent: true,
                    noActivity: true,
                    checkedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
                })
            });
            localStorage.setItem("bca_last_sent_report_date", yesterdayKey);
            return;
        }

        let totalNotesViews = 0;
        let topNoteName = "None";
        let topNoteCount = 0;

        if (data.notes_views) {
            for (let note in data.notes_views) {
                const count = data.notes_views[note];
                totalNotesViews += count;
                if (count > topNoteCount) {
                    topNoteCount = count;
                    topNoteName = note;
                }
            }
        }

        let totalPyqViews = 0;
        if (data.pyq_views) {
            for (let pyq in data.pyq_views) {
                totalPyqViews += data.pyq_views[pyq];
            }
        }

        const dailySummaryTelegramText =
            `📊 *BCA STUDY ZONE - 24 HOURS DAILY REPORT* 📊\n\n` +
            `📅 *Report Date:* ${yesterdayKey}\n` +
            `⏱️ *Time Window:* Full 24 Hours (12:00 AM to 11:59 PM)\n\n` +
            `📘 *Total Notes Opened:* ${totalNotesViews}\n` +
            `🔥 *Most Read Note:* ${topNoteName} (${topNoteCount} views)\n` +
            `📄 *Total PYQs Accessed:* ${totalPyqViews}\n\n` +
            `✅ *System Status:* All Cloud Database Matrix Synced Successfully.`;

        const tgRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_ALERT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: TELEGRAM_ALERT_CHAT_ID,
                text: dailySummaryTelegramText,
                parse_mode: 'Markdown'
            })
        });

        if (tgRes.ok) {
            await fetch(`${FIREBASE_REPORTS_SENT_URL}/${yesterdayKey}.json`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sent: true,
                    sentAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
                    notesOpened: totalNotesViews,
                    pyqsAccessed: totalPyqViews
                })
            });
            localStorage.setItem("bca_last_sent_report_date", yesterdayKey);
        }
    } catch (err) {
    } finally {
        isDailyReportSending = false;
    }
}

setInterval(processMidnightDailyAnalyticsReport, 60000);
document.addEventListener("DOMContentLoaded", processMidnightDailyAnalyticsReport);

// =========================================================================
// 💻 MULTI-PART CODING LAB VAULT (AUTOMATIC LIST & DOWNLOAD ENGINE)
// =========================================================================

const programmingPdfVault = {
    c: {
        name: "C Language Master Code",
        icon: "fab fa-cuttlefish",
        themeClass: "vault-theme-c",
        files: [
            {
                title: "Part 1: Basic Level to High Level code With Output (Q1 - Q79)",
                path: "Program/c_part1.pdf"
            },
            {
                title: "Part 2: Basic Level to High Level code With Output (Q80 - Q125)",
                path: "Program/c_part2.pdf"
            },
            {
                title: "Part 3: Basic Level to High Level code With Output (Q125 - Q200)",
                path: ""
            },
            {
                title: "Part 4: Basic Level to High Level code With Output (Q200 - Q280)",
                path: ""
            }
        ],
        desc: "इन PDFs में VBU BCA सेमेस्टर के सभी 300+ महत्वपूर्ण लैब प्रोग्राम्स टॉपिक-वाइज और आउटपुट के साथ दिए गए हैं।"
    },
    cpp: {
        name: "C++ & OOP Lab Codes",
        icon: "fas fa-code",
        themeClass: "vault-theme-cpp",
        files: [],
        desc: "Class, Object, Inheritance, Polymorphism aur Operator Overloading ke complete mix lab practical codes."
    },
    ds: {
        name: "Data Structures in C",
        icon: "fas fa-project-diagram",
        themeClass: "vault-theme-ds",
        files: [],
        desc: "Stack, Queue, Linked List, Tree Traversal aur All Searching/Sorting Algorithms ke complete solutions."
    },
    java: {
        name: "Java Master Programming",
        icon: "fab fa-java",
        themeClass: "vault-theme-java",
        files: [],
        desc: "Core Java OOPs, Multithreading, Exception Handling, Applet aur Swing UI practical programs."
    },
    web: {
        name: "Web Design (HTML/CSS/JS)",
        icon: "fab fa-html5",
        themeClass: "vault-theme-web",
        files: [],
        desc: "Complete HTML5 Semantic Layouts, CSS3 Styling aur JavaScript Form Validation Projects."
    },
    python: {
        name: "Python & Linux Shell",
        icon: "fab fa-python",
        themeClass: "vault-theme-python",
        files: [],
        desc: "Python Core Programming Data Structures aur Linux Bash Shell Scripting ke ready-to-run lab codes."
    }
};

function openCodingVaultModal() {
    let listHtml = "";

    for (let key in programmingPdfVault) {
        let item = programmingPdfVault[key];
        let hasFiles = item.files && item.files.length > 0;

        let badgeContent = hasFiles 
            ? `<span class="vault-badge-status badge-active"><i class="fas fa-check-circle"></i> AVAILABLE</span>`
            : `<span class="vault-badge-status badge-pending"><i class="fas fa-hourglass-half"></i> SOON</span>`;

        listHtml += `
            <div onclick="openLanguagePdfList('${key}')" class="vault-program-item ${item.themeClass}">
                <div class="vault-item-left">
                    <div class="vault-icon-circle">
                        <i class="${item.icon}"></i>
                    </div>
                    <span class="vault-title-text">${item.name}</span>
                </div>
                ${badgeContent}
            </div>
        `;
    }

    Swal.fire({
        title: '<span style="font-size:1.55rem; font-weight:800; color:#ffffff !important;">💻 Programming Lab Vault</span>',
        html: `
            <p style="font-size: 1.15rem; color: #94a3b8; margin: 0 0 14px 0; font-weight: 500;">
                Subject select karein aur complete topic-wise mix code file prapt karein 📥
            </p>
            <div class="vault-cards-container">
                ${listHtml}
            </div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        width: '460px',
        padding: '16px',
        background: '#1e293b',
        color: '#ffffff'
    });
}

function openLanguagePdfList(langKey) {
    let data = programmingPdfVault[langKey];
    if (!data) return;

    let hasAnyFile = data.files && data.files.length > 0;
    let contentHtml = "";

    if (hasAnyFile) {
        let pdfLinksHtml = "";
        
        data.files.forEach((pdf) => {
            const isReady = pdf.path && pdf.path.trim() !== "";

            if (isReady) {
                pdfLinksHtml += `
                    <div class="swal-link-container" style="margin-bottom: 10px;">
                        <a href="${pdf.path}" target="_blank" class="vault-clean-download-btn">
                            <span class="vault-btn-title"><i class="fas fa-file-pdf"></i> ${pdf.title}</span>
                            <span class="vault-btn-icon"><i class="fas fa-download"></i></span>
                        </a>
                        <a href="${getWaShareLink(pdf.title, pdf.path)}" target="_blank" class="swal-share-wa-btn" title="Share on WhatsApp">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                `;
            } else {
                pdfLinksHtml += `
                    <div class="swal-link-container" style="margin-bottom: 10px;">
                        <div class="vault-clean-cs-btn">
                            <span class="vault-btn-title" style="color: #94a3b8 !important;">
                                <i class="fas fa-clock" style="margin-right: 6px; color: #ffd700;"></i> ${pdf.title}
                            </span>
                            <span class="vault-cs-badge">COMING SOON</span>
                        </div>
                    </div>
                `;
            }
        });

        contentHtml = `
            <div style="max-height: 270px; overflow-y: auto; padding-right: 4px; margin-top: 8px;">
                ${pdfLinksHtml}
            </div>
            
            <div style="background: rgba(0, 255, 136, 0.08); border: 1px dashed #00ff88; padding: 12px; border-radius: 12px; margin-top: 14px; text-align: center;">
                <p style="font-size: 1.25rem; color: #00ff88; font-weight: 700; margin: 0 0 5px 0;">
                    🎉 ${data.name} Lab Files
                </p>
                <p style="font-size: 1.1rem; color: #cbd5e1; margin: 0; line-height: 1.5;">
                    ${data.desc}
                </p>
            </div>
        `;
    } else {
        contentHtml = `
            <div class="swal-link-container" style="margin-top: 10px;">
                <div class="vault-clean-cs-btn" style="width:100%; justify-content:center; padding:14px;">
                    <i class="fas fa-clock" style="margin-right: 8px; color: #ffd700;"></i> ${data.name} Complete File (Coming Soon)
                </div>
            </div>
        `;
    }

    Swal.fire({
        title: `<span style="font-size:1.55rem; font-weight:800; color:#ffffff !important;">📘 ${data.name}</span>`,
        html: `
            <div style="padding: 2px 0;">
                ${contentHtml}
            </div>
            <div style="margin-top: 18px; text-align: center;">
                <button onclick="openCodingVaultModal()" class="vault-back-btn">
                    <i class="fas fa-arrow-left"></i> Back to Languages
                </button>
            </div>
        `,
        showConfirmButton: false,
        showCloseButton: true,
        width: '480px',
        padding: '18px',
        background: '#0f172a',
        color: '#ffffff'
    });
}

// =========================================================================
// 🔍 PORTAL ID (BCA-XXXX-XXX) & SESSION LOOKUP IN ADMIN STUDENT DIRECTORY
// =========================================================================
window.loadLiveStudentsList = function() {
    const container = document.getElementById("adminStudentCardsContainer");
    const countSpan = document.getElementById("totalStudentsCount");
    const searchInput = document.getElementById("adminStudentSearch");
    if (searchInput) {
        searchInput.placeholder = "🔍 Search Name or ID (e.g. BCA-2629-001)...";
    }
    if (!container) return;

    container.innerHTML = `<p style="color: #00f7ff; font-size: 1.3rem;">⏳ Fetching live student records...</p>`;

    fetch(`${FIREBASE_USERS_NODE_URL}.json`)
        .then(res => res.json())
        .then(data => {
            if (!data || Object.keys(data).length === 0) {
                container.innerHTML = `<p style="color: #94a3b8; font-size: 1.3rem;">No registered students found in database.</p>`;
                if (countSpan) countSpan.innerText = "0";
                return;
            }

            const sortedKeys = Object.keys(data).sort();
            globalStudentsCache = [];

            sortedKeys.forEach((uid, index) => {
                const record = data[uid];
                if (record && typeof record === "object") {
                    const sess = record.sessionYear || "";
                    const code = (typeof getSessionShortCode === "function") ? getSessionShortCode(sess) : "2629";
                    const computedId = record.portalStudentId || `BCA-${code}-${String(index + 1).padStart(3, "0")}`;

                    globalStudentsCache.push({
                        uid: uid,
                        portalStudentId: computedId,
                        sessionYear: sess || "N/A",
                        mobileNumber: record.mobileNumber || "N/A",
                        photoData: record.photoData || "",
                        queuePos: index + 1,
                        studentName: record.studentName || record.NAME || "Registered Student",
                        collegeName: record.collegeName || record.COLLEGE || "N/A",
                        currentSemester: record.currentSemester || record.SEMESTER || "N/A",
                        originalName: record.originalName || record.studentName || "N/A",
                        originalCollege: record.originalCollege || record.collegeName || "N/A",
                        originalSem: record.originalSem || record.currentSemester || "N/A",
                        isProfileUpdated: record.isProfileUpdated || false,
                        entryTime: record.entryTime || "N/A",
                        status: record.status || "active",
                        banReason: record.banReason || ""
                    });
                }
            });

            if (countSpan) countSpan.innerText = globalStudentsCache.length.toString();
            renderSessionStudentCards(globalStudentsCache);
        })
        .catch(() => {
            container.innerHTML = `<p style="color: #ff3838; font-size: 1.3rem;">❌ Failed to load directory. Check connection.</p>`;
        });
};

// =========================================================================
// 🏢 PROFESSIONAL ERP ADMIN LOGIC (SESSION TABS + DETAIL + XEROX + PRINT)
// =========================================================================
let ERP_SELECTED_SESSION = "ALL";
let ERP_CURRENT_FILTERED_LIST = [];

window.switchErpTab = function(tabName, btnEl) {
    document.querySelectorAll(".erp-nav-btn").forEach(b => b.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");

    document.querySelectorAll(".erp-tab-pane").forEach(p => p.classList.remove("active"));
    const target = document.getElementById(`erp-tab-${tabName}`);
    if (target) target.classList.add("active");

    const titles = {
        students: ["Students Directory", "Session-by-session student management, details & print"],
        sessions: ["Sessions & Semesters", "Add/toggle academic sessions and active semesters"],
        locks:    ["Section Locks", "Lock or unlock Notes, PYQ & Syllabus semester-wise"],
        settings: ["Ads & Security", "Global coaching ad toggle & owner password settings"]
    };
    const t = titles[tabName] || titles.students;
    const h = document.getElementById("erpPageTitle");
    const s = document.getElementById("erpPageSubtitle");
    if (h) h.innerText = t[0];
    if (s) s.innerText = t[1];

    if (tabName === "students" && typeof window.loadLiveStudentsList === "function") {
        window.loadLiveStudentsList();
    }
    if (tabName === "sessions" && typeof window.fetchActiveSessionsConfig === "function") {
        window.fetchActiveSessionsConfig();
    }
    if (tabName === "locks" && typeof window.fetchCustomLocksFromFirebase === "function") {
        window.fetchCustomLocksFromFirebase();
    }
};

window.selectErpSession = function(sessionKey, btnEl) {
    ERP_SELECTED_SESSION = sessionKey || "ALL";
    document.querySelectorAll("#erpSessionTabs .erp-pill").forEach(p => p.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    window.filterStudentUserMatrix();
};

function buildErpSessionPills() {
    const host = document.getElementById("erpSessionTabs");
    if (!host) return;

    const sessionSet = new Set();
    globalStudentsCache.forEach(st => {
        if (st.sessionYear && st.sessionYear !== "N/A") {
            sessionSet.add(st.sessionYear);
        }
    });

    const sortedSessions = Array.from(sessionSet).sort();
    let html = `<button type="button" class="erp-pill ${ERP_SELECTED_SESSION === 'ALL' ? 'active' : ''}" onclick="selectErpSession('ALL', this)">All Sessions (${globalStudentsCache.length})</button>`;

    sortedSessions.forEach(sess => {
        const count = globalStudentsCache.filter(st => st.sessionYear === sess).length;
        html += `<button type="button" class="erp-pill ${ERP_SELECTED_SESSION === sess ? 'active' : ''}" onclick="selectErpSession('${sess}', this)">${sess} (${count})</button>`;
    });

    host.innerHTML = html;
}

function updateErpKpis(list) {
    const totalEl = document.getElementById("erpKpiTotal");
    const activeEl = document.getElementById("erpKpiActive");
    const bannedEl = document.getElementById("erpKpiBanned");
    const fixEl = document.getElementById("erpKpiFix");

    const total = list.length;
    const banned = list.filter(s => s.status === "banned").length;
    const active = total - banned;
    const needsFix = list.filter(s => !s.sessionYear || s.sessionYear === "N/A").length;

    if (totalEl) totalEl.innerText = total;
    if (activeEl) activeEl.innerText = active;
    if (bannedEl) bannedEl.innerText = banned;
    if (fixEl) fixEl.innerText = needsFix;
}

function renderSessionStudentCards(studentsList) {
    const tbody = document.getElementById("adminStudentCardsContainer");
    if (!tbody) return;

    ERP_CURRENT_FILTERED_LIST = studentsList || [];
    buildErpSessionPills();
    updateErpKpis(ERP_CURRENT_FILTERED_LIST);

    if (!studentsList || studentsList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="erp-empty">Is session/filter me koi student nahi mila.</td></tr>`;
        return;
    }

    tbody.innerHTML = studentsList.slice().reverse().map(student => {
        const isBanned = student.status === "banned";
        const avatar = student.photoData
            ? `<img src="${student.photoData}" class="erp-avatar" alt="Photo">`
            : `<div class="erp-avatar-fallback">${(student.studentName || "S").charAt(0).toUpperCase()}</div>`;

        const statusHtml = isBanned
            ? `<span class="erp-status-pill erp-status-banned">Banned</span>`
            : `<span class="erp-status-pill erp-status-active">Active</span>`;

        const fixHtml = (!student.sessionYear || student.sessionYear === "N/A")
            ? `<span class="erp-status-pill erp-status-fix">Fix</span>`
            : "";

        return `
            <tr onclick="openStudentDetailModal('${student.uid}')">
                <td>
                    <div class="erp-student-cell">
                        ${avatar}
                        <div>
                            <strong style="display:block; color:#0f172a;">${student.studentName}</strong>
                            <span style="font-size:1.05rem; color:#64748b;">${student.mobileNumber !== "N/A" ? "+91 " + student.mobileNumber : "No mobile"}</span>
                        </div>
                    </div>
                </td>
                <td><span class="erp-id-badge">${student.portalStudentId}</span></td>
                <td><strong>${student.sessionYear}</strong></td>
                <td>
                    <div style="font-weight:600;">${student.currentSemester}</div>
                    <div style="font-size:1.05rem; color:#64748b;">${student.collegeName}</div>
                </td>
                <td>${statusHtml}${fixHtml}</td>
                <td style="text-align:right; white-space:nowrap;" onclick="event.stopPropagation()">
                    <button type="button" class="erp-row-btn" title="View Details" onclick="openStudentDetailModal('${student.uid}')">👁️</button>
                    <button type="button" class="erp-row-btn" title="Xerox / Print Slip" onclick="printSingleStudentXerox('${student.uid}')">🖨️</button>
                    <button type="button" class="erp-row-btn" title="${isBanned ? 'Unblock' : 'Ban'}" onclick="toggleUserBanStatus('${student.uid}', '${isBanned ? 'active' : 'banned'}')">${isBanned ? '🟢' : '🚫'}</button>
                    <button type="button" class="erp-row-btn" title="Delete" onclick="deleteUserPermanently('${student.uid}', '${student.studentName.replace(/'/g, "\\'")}')">🗑️</button>
                </td>
            </tr>
        `;
    }).join("");
}

window.filterStudentUserMatrix = function() {
    const query = (document.getElementById("adminStudentSearch")?.value || "").toLowerCase().trim();
    const selectedCollege = document.getElementById("adminCollegeFilter")?.value || "";
    const selectedSem = document.getElementById("adminSemFilter")?.value || "";
    const selectedStatus = document.getElementById("adminStatusFilter")?.value || "";

    const filtered = globalStudentsCache.filter(student => {
        const matchesSession = ERP_SELECTED_SESSION === "ALL" || student.sessionYear === ERP_SELECTED_SESSION;
        const matchesText =
            (student.studentName || "").toLowerCase().includes(query) ||
            (student.portalStudentId || "").toLowerCase().includes(query) ||
            (student.uid || "").toLowerCase().includes(query) ||
            (student.mobileNumber || "").toLowerCase().includes(query);
        const matchesCollege = !selectedCollege || student.collegeName === selectedCollege;
        const matchesSem = !selectedSem || student.currentSemester === selectedSem;
        const matchesStatus = !selectedStatus || student.status === selectedStatus;

        return matchesSession && matchesText && matchesCollege && matchesSem && matchesStatus;
    });

    const countSpan = document.getElementById("totalStudentsCount");
    if (countSpan) countSpan.innerText = filtered.length.toString();
    renderSessionStudentCards(filtered);
};


// 👤 OPEN FULL STUDENT DETAIL MODAL
window.openStudentDetailModal = function(uid) {
    const targetUid = String(uid || "").trim();
    const st = globalStudentsCache.find(x => String(x.uid).trim() === targetUid);
    if (!st) return;

    const modal = document.getElementById("erpStudentDetailModal");
    const body = document.getElementById("erpStudentDetailBody");
    const actions = document.getElementById("erpStudentDetailActions");
    if (!modal || !body || !actions) return;

    const photoHtml = st.photoData
        ? `<img src="${st.photoData}" class="erp-detail-photo" alt="Photo">`
        : `<div class="erp-detail-photo" style="display:flex;align-items:center;justify-content:center;background:#e0e7ff;color:#1e2a78;font-size:2.4rem;font-weight:800;">${(st.studentName || "S").charAt(0)}</div>`;

    const isBanned = st.status === "banned";

    body.innerHTML = `
        <div class="erp-detail-profile">
            ${photoHtml}
            <div>
                <h4 style="margin:0 0 4px 0; font-size:1.7rem; color:#0f172a;">${st.studentName}</h4>
                <div class="erp-id-badge" style="display:inline-block; margin-bottom:6px;">${st.portalStudentId}</div>
                <div>
                    <span class="erp-status-pill ${isBanned ? 'erp-status-banned' : 'erp-status-active'}">
                        ${isBanned ? 'BANNED 🚫' : 'ACTIVE 🟢'}
                    </span>
                </div>
            </div>
        </div>
        <div class="erp-detail-grid">
            <div class="erp-detail-item"><span>Session</span><strong>${st.sessionYear}</strong></div>
            <div class="erp-detail-item"><span>Semester</span><strong>${st.currentSemester}</strong></div>
            <div class="erp-detail-item"><span>Mobile Number</span><strong>${st.mobileNumber !== "N/A" ? "+91 " + st.mobileNumber : "N/A"}</strong></div>
            <div class="erp-detail-item"><span>Joined Date</span><strong>${st.entryTime}</strong></div>
            <div class="erp-detail-item" style="grid-column:1 / -1;"><span>College</span><strong>${st.collegeName}</strong></div>
            <div class="erp-detail-item" style="grid-column:1 / -1;"><span>Firebase UID</span><strong>${st.uid}</strong></div>
            ${isBanned ? `<div class="erp-detail-item" style="grid-column:1 / -1; background:#fef2f2; border-color:#fecaca;"><span>Ban Reason</span><strong style="color:#b91c1c;">${st.banReason || "Policy Violation"}</strong></div>` : ""}
        </div>
    `;

    actions.innerHTML = `
        <button type="button" class="erp-btn erp-btn-warning" onclick="openAdminEditStudentModal('${st.uid}')">
            ✏️ Edit Student
        </button>
        <button type="button" class="erp-btn erp-btn-outline" onclick="printSingleStudentXerox('${st.uid}')">
            🖨️ Print Slip
        </button>
        <button type="button" class="erp-btn ${isBanned ? 'erp-btn-success' : 'erp-btn-danger'}" onclick="closeStudentDetailModal(); toggleUserBanStatus('${st.uid}', '${isBanned ? 'active' : 'banned'}')">
            ${isBanned ? '🟢 Unblock' : '🚫 Ban'}
        </button>
    `;

    modal.style.display = "flex";
};

// ✏️ 1. SINGLE STUDENT EDIT (ADMIN SE POORA RECORD BADLENA)
window.openAdminEditStudentModal = function(uid) {
    const targetUid = String(uid || "").trim();
    const st = globalStudentsCache.find(x => String(x.uid).trim() === targetUid);
    if (!st || typeof Swal === "undefined") return;

    const sessions = Object.keys(window.BSZ_SESSIONS_CONFIG || {
        "2023-2026": false, "2024-2027": true, "2025-2028": true, "2026-2029": true
    }).sort();

    Swal.fire({
        title: `Edit Student — ${st.portalStudentId}`,
        html: `
            <div style="text-align:left; display:flex; flex-direction:column; gap:8px; font-size:1.15rem;">
                <label>Full Name</label>
                <input id="adm-edit-name" class="swal2-input" style="margin:0; width:100%;">
                <label>Mobile (10-digit)</label>
                <input id="adm-edit-mobile" class="swal2-input" style="margin:0; width:100%;">
                <label>Session</label>
                <select id="adm-edit-session" class="swal2-select" style="margin:0; width:100%;"></select>
                <label>Semester</label>
                <select id="adm-edit-sem" class="swal2-select" style="margin:0; width:100%;"></select>
                <label>College</label>
                <input id="adm-edit-college" class="swal2-input" style="margin:0; width:100%;">
                <label>Student ko dikhne wala Note (Optional)</label>
                <input id="adm-edit-note" class="swal2-input" style="margin:0; width:100%;" placeholder="e.g. Promoted to Semester 4 by Admin">
            </div>
        `,
        didOpen: () => {
            const popup = Swal.getPopup();
            popup.querySelector("#adm-edit-name").value = st.studentName || "";
            popup.querySelector("#adm-edit-mobile").value = st.mobileNumber === "N/A" ? "" : (st.mobileNumber || "");
            popup.querySelector("#adm-edit-college").value = st.collegeName || "";

            const sessSel = popup.querySelector("#adm-edit-session");
            sessSel.innerHTML = sessions.map(s => `<option value="${s}">${s}</option>`).join("");
            if (sessions.includes(st.sessionYear)) sessSel.value = st.sessionYear;

            const semSel = popup.querySelector("#adm-edit-sem");
            semSel.innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<option value="Semester ${n}">Semester ${n}</option>`).join("");
            semSel.value = st.currentSemester || "Semester 1";
        },
        showCancelButton: true,
        confirmButtonText: "Save & Notify Student",
        preConfirm: () => {
            const popup = Swal.getPopup();
            return {
                studentName: popup.querySelector("#adm-edit-name").value.trim(),
                mobileNumber: popup.querySelector("#adm-edit-mobile").value.trim(),
                sessionYear: popup.querySelector("#adm-edit-session").value,
                currentSemester: popup.querySelector("#adm-edit-sem").value,
                collegeName: popup.querySelector("#adm-edit-college").value.trim(),
                adminNote: popup.querySelector("#adm-edit-note").value.trim()
            };
        }
    }).then(async (res) => {
        if (!res.isConfirmed || !res.value) return;
        const v = res.value;

        const changes = [];
        if (v.studentName && v.studentName !== st.studentName) changes.push(`Name: ${st.studentName} ➔ ${v.studentName}`);
        if (v.mobileNumber !== (st.mobileNumber === "N/A" ? "" : st.mobileNumber)) changes.push(`Mobile: ${st.mobileNumber} ➔ ${v.mobileNumber || "N/A"}`);
        if (v.sessionYear !== st.sessionYear) changes.push(`Session: ${st.sessionYear} ➔ ${v.sessionYear}`);
        if (v.currentSemester !== st.currentSemester) changes.push(`Semester: ${st.currentSemester} ➔ ${v.currentSemester}`);
        if (v.collegeName && v.collegeName !== st.collegeName) changes.push(`College: ${st.collegeName} ➔ ${v.collegeName}`);

        const summary = changes.length ? changes.join(" | ") : (v.adminNote || "Profile updated by Admin");
        const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

        await fetch(`${FIREBASE_USERS_NODE_URL}/${encodeURIComponent(targetUid)}.json`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                studentName: v.studentName || st.studentName,
                mobileNumber: v.mobileNumber || "",
                sessionYear: v.sessionYear,
                currentSemester: v.currentSemester,
                collegeName: v.collegeName || st.collegeName,
                adminChangeNotice: {
                    summary: v.adminNote ? `${summary} (${v.adminNote})` : summary,
                    changes,
                    updatedAt: nowStr,
                    seen: false
                }
            })
        });

        if (v.sessionYear !== st.sessionYear && typeof window.reindexSingleSession === "function") {
            await window.reindexSingleSession(st.sessionYear);
            await window.reindexSingleSession(v.sessionYear);
        }

        await Swal.fire("Updated", `${st.portalStudentId} (${v.studentName || st.studentName}) ka record update ho gaya.`, "success");
        if (typeof window.loadLiveStudentsList === "function") {
            window.loadLiveStudentsList();
        }
        if (typeof window.openStudentDetailModal === "function") {
            setTimeout(() => window.openStudentDetailModal(targetUid), 200);
        }
    });
};

async function getActiveSessionsForBulkModal() {
    let cfg = window.BSZ_SESSIONS_CONFIG;
    if (typeof window.fetchActiveSessionsConfig === "function") {
        try {
            await window.fetchActiveSessionsConfig();
            cfg = window.BSZ_SESSIONS_CONFIG;
        } catch (e) {}
    }
    const source = (cfg && typeof cfg === "object")
        ? cfg
        : { "2023-2026": false, "2024-2027": true, "2025-2028": true, "2026-2029": true };

    return Object.keys(source)
        .filter(sess => source[sess] === true)
        .sort();
}

// 📦 2. BULK SESSION PROMOTE / UPDATE (SIRF ACTIVE/ON SESSIONS + LIVE SYNC)
window.openBulkSessionPromoteModal = async function() {
    if (typeof Swal === "undefined") return;

    const sessions = await getActiveSessionsForBulkModal();
    if (!sessions.length) {
        Swal.fire("Info", "Koi active session ON nahi hai. Pehle Sessions tab me session ON karein.", "info");
        return;
    }

    const defaultSess = sessions.includes(ERP_SELECTED_SESSION)
        ? ERP_SELECTED_SESSION
        : sessions[0];

    Swal.fire({
        title: "Bulk Session Semester Update",
        html: `
            <div style="text-align:left; display:flex; flex-direction:column; gap:8px; font-size:1.15rem;">
                <label>Target Session (Active Only)</label>
                <select id="bulk-sess" class="swal2-select" style="margin:0; width:100%;">
                    ${sessions.map(s => `<option value="${s}" ${s === defaultSess ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <label>Sirf Is Semester Walo Ko (Optional)</label>
                <select id="bulk-from-sem" class="swal2-select" style="margin:0; width:100%;">
                    <option value="">Any Semester</option>
                    ${[1, 2, 3, 4, 5, 6].map(n => `<option value="Semester ${n}">Semester ${n}</option>`).join("")}
                </select>
                <label>Naya Semester Set Karein</label>
                <select id="bulk-to-sem" class="swal2-select" style="margin:0; width:100%;">
                    ${[1, 2, 3, 4, 5, 6].map(n => `<option value="Semester ${n}" ${n === 4 ? "selected" : ""}>Semester ${n}</option>`).join("")}
                </select>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: "Update Session Students",
        preConfirm: () => ({
            sess: document.getElementById("bulk-sess").value,
            fromSem: document.getElementById("bulk-from-sem").value,
            toSem: document.getElementById("bulk-to-sem").value
        })
    }).then(async (res) => {
        if (!res.isConfirmed || !res.value) return;
        const { sess, fromSem, toSem } = res.value;
        const targets = globalStudentsCache.filter(st =>
            st.sessionYear === sess && (!fromSem || st.currentSemester === fromSem)
        );
        if (!targets.length) {
            Swal.fire("Info", "Is session/semester me koi student nahi mila.", "info");
            return;
        }

        const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
        await Promise.all(targets.map(st =>
            fetch(`${FIREBASE_USERS_NODE_URL}/${st.uid}.json`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    currentSemester: toSem,
                    adminChangeNotice: {
                        summary: `Semester: ${st.currentSemester} ➔ ${toSem} (Session ${sess})`,
                        changes: [`Semester: ${st.currentSemester} ➔ ${toSem}`],
                        updatedAt: nowStr,
                        seen: false
                    }
                })
            })
        ));

        Swal.fire("Done", `${targets.length} students ka semester ${toSem} kar diya gaya.`, "success");
        window.loadLiveStudentsList();
    });
};



window.closeStudentDetailModal = function() {
    const modal = document.getElementById("erpStudentDetailModal");
    if (modal) modal.style.display = "none";
};

// 🖨️ SINGLE STUDENT XEROX / A4 PROFILE SLIP
window.printSingleStudentXerox = function(uid) {
    const st = globalStudentsCache.find(x => x.uid === uid);
    if (!st) return;

    const qrData = encodeURIComponent(`BCA STUDY ZONE\nID: ${st.portalStudentId}\nName: ${st.studentName}\nSession: ${st.sessionYear}\nCollege: ${st.collegeName}`);
    const win = window.open("", "_blank", "width=800,height=650");
    win.document.write(`
        <html>
        <head>
            <title>Student Slip - ${st.portalStudentId}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 24px; color: #0f172a; }
                .slip { border: 2px solid #1e2a78; border-radius: 10px; padding: 20px; max-width: 700px; margin: auto; }
                .head { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #1e2a78; padding-bottom: 12px; margin-bottom: 16px; }
                .head h2 { margin: 0; color: #1e2a78; }
                .top { display: flex; gap: 18px; align-items: flex-start; }
                .photo { width: 110px; height: 132px; object-fit: cover; border: 2px solid #334155; border-radius: 6px; }
                table { width: 100%; border-collapse: collapse; margin-top: 14px; }
                td { border: 1px solid #cbd5e1; padding: 8px 10px; font-size: 14px; }
                td.lbl { font-weight: bold; background: #f1f5f9; width: 32%; }
                .foot { margin-top: 22px; display: flex; justify-content: space-between; font-size: 12px; color: #475569; }
                @media print { button { display: none; } }
            </style>
        </head>
        <body>
            <div class="slip">
                <div class="head">
                    <div>
                        <h2>BCA STUDY ZONE — STUDENT XEROX SLIP</h2>
                        <div>VBU Academic Hub • Official Portal Record</div>
                    </div>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=85x85&data=${qrData}" alt="QR">
                </div>
                <div class="top">
                    ${st.photoData ? `<img src="${st.photoData}" class="photo">` : `<div class="photo" style="display:flex;align-items:center;justify-content:center;font-size:36px;background:#e2e8f0;">${st.studentName.charAt(0)}</div>`}
                    <div>
                        <h3 style="margin:0 0 6px 0; font-size:20px;">${st.studentName}</h3>
                        <p style="margin:3px 0;"><strong>Portal ID:</strong> ${st.portalStudentId}</p>
                        <p style="margin:3px 0;"><strong>Session:</strong> ${st.sessionYear}</p>
                        <p style="margin:3px 0;"><strong>Status:</strong> ${st.status.toUpperCase()}</p>
                    </div>
                </div>
                <table>
                    <tr><td class="lbl">College Name</td><td>${st.collegeName}</td></tr>
                    <tr><td class="lbl">Current Semester</td><td>${st.currentSemester}</td></tr>
                    <tr><td class="lbl">Mobile Number</td><td>${st.mobileNumber !== "N/A" ? "+91 " + st.mobileNumber : "N/A"}</td></tr>
                    <tr><td class="lbl">Joined Date</td><td>${st.entryTime}</td></tr>
                    <tr><td class="lbl">Portal UID</td><td>${st.uid}</td></tr>
                </table>
                <div class="foot">
                    <span>Printed: ${new Date().toLocaleString("en-IN")}</span>
                    <span>Authorized by: Subham Kumar Ray</span>
                </div>
            </div>
            <div style="text-align:center; margin-top:16px;">
                <button onclick="window.print()" style="padding:10px 20px; font-size:15px; cursor:pointer;">🖨️ Print / Save PDF</button>
            </div>
        </body>
        </html>
    `);
    win.document.close();
};

// 🖨️ FULL SESSION LIST PRINT (XEROX READY A4 TABLE)
window.printCurrentSessionList = function() {
    const list = ERP_CURRENT_FILTERED_LIST || [];
    if (list.length === 0) {
        alert("Print karne ke liye koi student nahi hai.");
        return;
    }

    const sessionLabel = ERP_SELECTED_SESSION === "ALL" ? "All Sessions" : `Session ${ERP_SELECTED_SESSION}`;
    const rowsHtml = list.map((s, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${s.portalStudentId}</td>
            <td>${s.studentName}</td>
            <td>${s.sessionYear}</td>
            <td>${s.currentSemester}</td>
            <td>${s.collegeName}</td>
            <td>${s.mobileNumber !== "N/A" ? "+91 " + s.mobileNumber : "-"}</td>
            <td>${s.status.toUpperCase()}</td>
        </tr>
    `).join("");

    const win = window.open("", "_blank", "width=1050,height=700");
    win.document.write(`
        <html>
        <head>
            <title>Students List - ${sessionLabel}</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 18px; color: #0f172a; }
                h2 { margin: 0 0 4px 0; color: #1e2a78; }
                table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 12px; }
                th, td { border: 1px solid #94a3b8; padding: 6px 8px; text-align: left; }
                th { background: #1e2a78; color: #fff; }
                tr:nth-child(even) { background: #f8fafc; }
                @media print { button { display: none; } }
            </style>
        </head>
        <body>
            <h2>BCA Study Zone — Registered Students Directory (${sessionLabel})</h2>
            <div>Total Students: <strong>${list.length}</strong> | Printed: ${new Date().toLocaleString("en-IN")}</div>
            <table>
                <thead>
                    <tr>
                        <th>#</th><th>Portal ID</th><th>Student Name</th><th>Session</th>
                        <th>Semester</th><th>College</th><th>Mobile</th><th>Status</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
            <div style="text-align:center; margin-top:16px;">
                <button onclick="window.print()" style="padding:10px 20px; font-size:14px; cursor:pointer;">🖨️ Print / Save PDF</button>
            </div>
        </body>
        </html>
    `);
    win.document.close();
};

// 📊 EXPORT CURRENT SESSION TO CSV (EXCEL)
window.exportCurrentSessionCSV = function() {
    const list = ERP_CURRENT_FILTERED_LIST || [];
    if (list.length === 0) {
        alert("Export karne ke liye koi student nahi hai.");
        return;
    }

    const headers = ["Portal ID", "Name", "Session", "Semester", "College", "Mobile", "Status", "Joined Date"];
    const rows = list.map(s => [
        s.portalStudentId,
        `"${(s.studentName || "").replace(/"/g, '""')}"`,
        s.sessionYear,
        s.currentSemester,
        `"${(s.collegeName || "").replace(/"/g, '""')}"`,
        s.mobileNumber,
        s.status,
        `"${s.entryTime}"`
    ].join(","));

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BCA_Students_${ERP_SELECTED_SESSION}.csv`;
    a.click();
    URL.revokeObjectURL(url);
};

// =========================================================================
// 🛠️ 1-CLICK FIX ALL SESSION IDs (SAFE NORMALIZE + REINDEX PER SESSION)
// =========================================================================
window.fixAllSessionStudentIds = async function() {
    if (!confirm("🛠️ Saare valid sessions ki IDs bina kisi ko delete kiye line se (001, 002, 003...) set karein? (Invalid/missing session wale records safe rahenge)")) {
        return;
    }

    try {
        const res = await fetch(`${FIREBASE_USERS_NODE_URL}.json`, { cache: "no-store" });
        const allData = await res.json();

        if (!allData || typeof allData !== "object") {
            alert("❌ Database me koi student record nahi mila.");
            return;
        }

        const validSessions = new Set();
        let skippedInvalidCount = 0;

        Object.keys(allData).forEach(uid => {
            const rec = allData[uid];
            if (!rec || typeof rec !== "object") return;

            const cleanSess = (typeof window.normalizeSessionYear === "function")
                ? window.normalizeSessionYear(rec.sessionYear)
                : String(rec.sessionYear || "").trim();

            if (cleanSess) {
                validSessions.add(cleanSess);
            } else {
                skippedInvalidCount++;
            }
        });

        const summaryLines = [];
        for (const sess of Array.from(validSessions).sort()) {
            const changedCount = (typeof window.reindexSingleSession === "function")
                ? await window.reindexSingleSession(sess, allData)
                : 0;
            summaryLines.push(`• Session ${sess}: ${changedCount} IDs updated`);
        }

        const skippedNote = skippedInvalidCount > 0
            ? `\n⚠️ ${skippedInvalidCount} records ka session missing/invalid tha (unhe safe chhod diya gaya — "Needs Session Fix" dekhein).`
            : "";

        alert(`✅ Sabhi valid sessions ki IDs sync ho gayi!\n\n${summaryLines.join("\n") || "Koi update zaroori nahi tha."}${skippedNote}`);

        if (typeof window.loadLiveStudentsList === "function") window.loadLiveStudentsList();
        if (typeof window.verifyStudentAccessStatus === "function") window.verifyStudentAccessStatus();
    } catch (err) {
        alert("❌ Network Error! IDs fix nahi ho sakin.");
    }
};


// =========================================================================
// 📅 DYNAMIC ACADEMIC SESSIONS CONTROL ENGINE (FIREBASE + ADMIN PANEL)
// =========================================================================
const FIREBASE_SESSIONS_CONFIG_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activeSessionsConfig.json";

window.BSZ_SESSIONS_CONFIG = {
    "2023-2026": false,
    "2024-2027": true,
    "2025-2028": true,
    "2026-2029": true
};

// Firebase se latest sessions list lao
window.fetchActiveSessionsConfig = async function() {
    try {
        const res = await fetch(FIREBASE_SESSIONS_CONFIG_URL, { cache: "no-store" });
        const data = await res.json();
        if (data && typeof data === "object" && Object.keys(data).length > 0) {
            window.BSZ_SESSIONS_CONFIG = data;
        }
    } catch (e) {}
    window.syncAllSessionDropdownsUI();
    window.renderAdminSessionsControlUI();
};

// Saare dropdowns (Registration, Banned Update, Edit Profile) ko auto-update karo
window.syncAllSessionDropdownsUI = function() {
    const dropdownIds = [
        "track-student-session",
        "bannedUpdateSession",
        "edit-swal-session"
    ];

    const sessionKeys = Object.keys(window.BSZ_SESSIONS_CONFIG).sort();

    dropdownIds.forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;

        const currentVal = sel.value;
        const isTrack = (id === "track-student-session");

        let html = `<option value="" disabled selected>Select Session</option>`;
        sessionKeys.forEach(sess => {
            if (window.BSZ_SESSIONS_CONFIG[sess] === true) {
                const label = isTrack ? `Session ${sess}` : sess;
                html += `<option value="${sess}">${label}</option>`;
            }
        });

        sel.innerHTML = html;

        // Agar purani selected value abhi bhi ON hai to wahi selected rakho
        if (currentVal && window.BSZ_SESSIONS_CONFIG[currentVal] === true) {
            sel.value = currentVal;
        }
    });
};

// Admin Panel ke andar Checkboxes + Delete button render karo
window.renderAdminSessionsControlUI = function() {
    const container = document.getElementById("adminSessionsListContainer");
    if (!container) return;

    const sessionKeys = Object.keys(window.BSZ_SESSIONS_CONFIG).sort();
    if (sessionKeys.length === 0) {
        container.innerHTML = `<p style="color:#94a3b8; font-size:1.05rem;">No sessions added yet.</p>`;
        return;
    }

    container.innerHTML = sessionKeys.map(sess => {
        const isOn = window.BSZ_SESSIONS_CONFIG[sess] === true;
        return `
            <div style="display:flex; align-items:center; justify-content:space-between; background:rgba(15,23,42,0.75); border:1px solid ${isOn ? '#00ff88' : '#475569'}; border-radius:8px; padding:6px 10px;">
                <label style="color:#fff; font-size:1.1rem; font-weight:600; cursor:pointer; display:flex; align-items:center; gap:8px; margin:0;">
                    <input type="checkbox" ${isOn ? "checked" : ""} onchange="toggleSessionStatusFromAdmin('${sess}', this.checked)" style="accent-color:#00ff88; transform:scale(1.2); cursor:pointer;">
                    <span>${sess}</span>
                    <span style="font-size:0.9rem; color:${isOn ? '#00ff88' : '#f87171'};">(${isOn ? 'ON' : 'OFF'})</span>
                </label>
                <button type="button" onclick="deleteSessionFromAdmin('${sess}')" title="Delete Session" style="background:rgba(239,68,68,0.18); color:#f87171; border:1px solid #ef4444; border-radius:6px; padding:3px 8px; font-size:0.95rem; font-weight:700; cursor:pointer;">
                    🗑️
                </button>
            </div>
        `;
    }).join("");
};

// Firebase me save karne ka helper
async function saveSessionsConfigToFirebase(msgText) {
    const statusEl = document.getElementById("sessionSaveStatus");
    if (statusEl) {
        statusEl.style.color = "#00f7ff";
        statusEl.innerText = "⏳ Saving...";
    }

    try {
        await fetch(FIREBASE_SESSIONS_CONFIG_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(window.BSZ_SESSIONS_CONFIG)
        });
        window.syncAllSessionDropdownsUI();
        window.renderAdminSessionsControlUI();

        if (statusEl) {
            statusEl.style.color = "#00ff88";
            statusEl.innerText = msgText || "✅ Saved!";
            setTimeout(() => { if (statusEl) statusEl.innerText = ""; }, 2000);
        }
    } catch (e) {
        if (statusEl) {
            statusEl.style.color = "#f87171";
            statusEl.innerText = "❌ Network error!";
        }
    }
}

// ON / OFF Toggle
window.toggleSessionStatusFromAdmin = function(sess, isChecked) {
    window.BSZ_SESSIONS_CONFIG[sess] = Boolean(isChecked);
    saveSessionsConfigToFirebase(`✅ ${sess} is now ${isChecked ? 'ON' : 'OFF'}!`);
};

// Naya Session Add karna (e.g. 2027-2030)
window.addNewSessionFromAdmin = function() {
    const inp = document.getElementById("adminNewSessionInput");
    if (!inp) return;
    const val = inp.value.trim();

    if (!/^\d{4}-\d{4}$/.test(val)) {
        alert("⚠️ Sahi format me likhein! Example: 2027-2030");
        inp.focus();
        return;
    }

    if (window.BSZ_SESSIONS_CONFIG[val] !== undefined) {
        alert(`⚠️ Session ${val} pehle se maujood hai!`);
        return;
    }

    window.BSZ_SESSIONS_CONFIG[val] = true;
    inp.value = "";
    saveSessionsConfigToFirebase(`✅ New Session ${val} added & ON!`);
};

// Session Delete karna
window.deleteSessionFromAdmin = function(sess) {
    if (!confirm(`🗑️ Kya aap Session "${sess}" ko list se hatana chahte hain?\n(Purane students ka data safe rahega.)`)) {
        return;
    }
    delete window.BSZ_SESSIONS_CONFIG[sess];
    saveSessionsConfigToFirebase(`🗑️ ${sess} removed!`);
};

// Page load par sirf ek baar sync karein (NO INFINITE LOOP)
document.addEventListener("DOMContentLoaded", function() {
    window.fetchActiveSessionsConfig();
});
