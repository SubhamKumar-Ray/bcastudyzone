

// -------------------------------------------------------------------------
// 1. HEADER & MODAL UI RENDERER (SHOWS CROPPED PHOTO OR FIRST LETTER)
// -------------------------------------------------------------------------
function updateStudentHeaderProfile() {
    const isVerified = localStorage.getItem("student_verified_profile") === "true";
    const name = localStorage.getItem("student_tracked_name") || "Student";
    const college = localStorage.getItem("student_tracked_college") || "Annada College, Hazaribag";
    const sem = localStorage.getItem("student_tracked_sem") || "Semester 1";
    const photoData = localStorage.getItem("student_profile_photo_data") || "";
    const firstLetter = name.trim().charAt(0).toUpperCase() || "S";

    const triggerBtn = document.getElementById("customProfileTrigger");
    const modalAvatarBox = document.getElementById("modalAvatarContainer");
    if (!triggerBtn) return;

    if (isVerified) {
        triggerBtn.style.display = "inline-flex";

        if (photoData) {
            triggerBtn.innerHTML = `<img src="${photoData}" alt="Profile">`;
        } else {
            triggerBtn.innerHTML = `<span id="headerAvatarInitial">${firstLetter}</span>`;
        }

        if (modalAvatarBox) {
            if (photoData) {
                modalAvatarBox.innerHTML = `<img src="${photoData}" alt="Profile">`;
            } else {
                modalAvatarBox.innerHTML = `<span id="modalAvatarBig">${firstLetter}</span>`;
            }
        }

        const modalName = document.getElementById("modalStudentName");
        const modalCollege = document.getElementById("modalStudentCollege");
        const modalSem = document.getElementById("modalStudentSem");

        if (modalName) modalName.innerText = name;
        if (modalCollege) modalCollege.innerText = college;
        if (modalSem) modalSem.innerText = sem;
    } else {
        triggerBtn.style.display = "none";
    }
}

// -------------------------------------------------------------------------
// 2. OPEN / CLOSE PROFILE POPUP MODAL
// -------------------------------------------------------------------------
function toggleProfilePopupModal() {
    const modal = document.getElementById("profilePopupModal");
    const overlay = document.getElementById("profileModalOverlay");
    if (!modal) return;

    if (modal.style.display === "flex") {
        closeProfilePopupModal();
    } else {
        modal.style.display = "flex";
        if (overlay) overlay.style.display = "block";
    }
}

function closeProfilePopupModal() {
    const modal = document.getElementById("profilePopupModal");
    const overlay = document.getElementById("profileModalOverlay");
    if (modal) modal.style.display = "none";
    if (overlay) overlay.style.display = "none";
}

// -------------------------------------------------------------------------
// 3. INTERACTIVE HD PASSPORT PHOTO CROPPER (400x480 - LARGE & CLEAR)
// -------------------------------------------------------------------------
window.openBszPhotoCropper = function(file, onCropComplete) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const overlay = document.getElementById("bszPhotoCropperOverlay");
        const targetImg = document.getElementById("bszCropperTargetImg");
        if (!overlay || !targetImg) return;

        bszCropCallback = onCropComplete;
        targetImg.src = e.target.result;
        overlay.style.display = "flex";

        if (bszCropperInstance) {
            bszCropperInstance.destroy();
            bszCropperInstance = null;
        }

        if (typeof Cropper !== "undefined") {
            bszCropperInstance = new Cropper(targetImg, {
                aspectRatio: 5 / 6,
                viewMode: 1,
                dragMode: 'move',
                autoCropArea: 0.90,
                restore: false,
                guides: true,
                center: true,
                highlight: false,
                cropBoxMovable: false,
                cropBoxResizable: false,
                toggleDragModeOnDblclick: false
            });
        }
    };
    reader.readAsDataURL(file);
};

window.bszCropperZoom = function(ratio) {
    if (bszCropperInstance) bszCropperInstance.zoom(ratio);
};

window.bszCropperRotate = function() {
    if (bszCropperInstance) bszCropperInstance.rotate(90);
};

window.cancelBszPhotoCrop = function() {
    const overlay = document.getElementById("bszPhotoCropperOverlay");
    if (overlay) overlay.style.display = "none";
    if (bszCropperInstance) {
        bszCropperInstance.destroy();
        bszCropperInstance = null;
    }
};

window.confirmBszPhotoCrop = function() {
    if (!bszCropperInstance) return;

    const croppedCanvas = bszCropperInstance.getCroppedCanvas({
        width: 400,
        height: 480,
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high'
    });

    const dataUrl = croppedCanvas.toDataURL("image/jpeg", 0.92);
    croppedCanvas.toBlob(function(blob) {
        const croppedFile = new File([blob], "student_passport_photo.jpg", { type: "image/jpeg" });
        cancelBszPhotoCrop();
        if (typeof bszCropCallback === "function") {
            bszCropCallback(dataUrl, croppedFile);
        }
    }, "image/jpeg", 0.92);
};

window.previewRegistrationPhoto = function(input) {
    if (input.files && input.files[0]) {
        openBszPhotoCropper(input.files[0], function(croppedDataUrl, croppedFile) {
            selectedRegistrationPhotoDataUrl = croppedDataUrl;
            selectedRegistrationPhotoFile = croppedFile;

            const prev = document.getElementById("track-photo-preview");
            const ph = document.getElementById("track-photo-placeholder");
            const lbl = document.getElementById("track-photo-label");
            if (prev) { prev.src = croppedDataUrl; prev.style.display = "block"; }
            if (ph) ph.style.display = "none";
            if (lbl) { lbl.innerText = "✓ Photo Cropped & Ready"; lbl.style.color = "#00ff88"; }
        });
    }
};

document.addEventListener("change", function(e) {
    if (e.target && e.target.id === "legacy-photo-input" && e.target.files && e.target.files[0]) {
        openBszPhotoCropper(e.target.files[0], function(croppedDataUrl, croppedFile) {
            localStorage.setItem("student_profile_photo_data", croppedDataUrl);
            window._latestCroppedLegacyFile = croppedFile;

            const prev = document.getElementById("legacy-photo-prev");
            const ph = document.getElementById("legacy-photo-ph");
            if (prev) { prev.src = croppedDataUrl; prev.style.display = "block"; }
            if (ph) ph.style.display = "none";
        });
    }
}, true);

// -------------------------------------------------------------------------
// 4. EDIT PROFILE (STRICT AI PHOTO CHECK + AUTO-BAN + MOBILE & SESSION)
// -------------------------------------------------------------------------
window.openEditProfileModal = function() {
    if (typeof closeProfilePopupModal === "function") {
        closeProfilePopupModal();
    }

    const oldName = localStorage.getItem("student_tracked_name") || "";
    const oldCollege = localStorage.getItem("student_tracked_college") || "";
    const oldSem = localStorage.getItem("student_tracked_sem") || "";
    const prevSavedSession = localStorage.getItem("student_tracked_session") || "N/A";
    const oldMob = localStorage.getItem("student_tracked_mobile") || "";
    const oldPhoto = localStorage.getItem("student_profile_photo_data") || "";
    const studentUID = localStorage.getItem("student_portal_uid");
    const currentPortalId = localStorage.getItem("student_portal_student_id") || (studentUID ? "BSZ-" + studentUID.slice(-6) : "N/A");

    let editedPhotoDataUrl = oldPhoto;
    let editedPhotoFile = null;
    let photoWasChanged = false;

    Swal.fire({
        title: '<span style="color:#00f7ff; font-size:1.6rem; font-weight:800;">✏️ Edit Profile, Session & Photo</span>',
        html: `
            <div style="text-align:center; margin: 8px 0 12px 0;">
                <div onclick="document.getElementById('edit-swal-photo').click()" style="width:76px; height:76px; margin:0 auto 5px auto; border-radius:50%; border:2px solid #00f7ff; background:#0f172a; display:flex; align-items:center; justify-content:center; overflow:hidden; cursor:pointer;">
                    <img id="edit-swal-photo-prev" src="${oldPhoto}" style="display:${oldPhoto ? 'block' : 'none'}; width:100%; height:100%; object-fit:cover;">
                    <span id="edit-swal-photo-ph" style="display:${oldPhoto ? 'none' : 'block'}; color:#00f7ff; font-size:1.1rem; font-weight:700;">📷 Change</span>
                </div>
                <span style="color:#94a3b8; font-size:1rem;">Tap photo to crop &amp; update (AI Verified)</span>
                <input type="file" id="edit-swal-photo" accept="image/*" style="display:none;">
            </div>
            <div style="display: flex; flex-direction: column; gap: 9px; text-align: left;">
                <div>
                    <label style="color:#cbd5e1; font-size:1.05rem; font-weight:600; display:block; margin-bottom:3px;">Full Name:</label>
                    <input type="text" id="edit-swal-name" value="${oldName}" style="width:100%; padding:9px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                </div>
                <div>
                    <label style="color:#cbd5e1; font-size:1.05rem; font-weight:600; display:block; margin-bottom:3px;">Mobile Number (10-digit):</label>
                    <input type="tel" id="edit-swal-mobile" maxlength="10" value="${oldMob}" style="width:100%; padding:9px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                </div>
                <div>
                    <label style="color:#cbd5e1; font-size:1.05rem; font-weight:600; display:block; margin-bottom:3px;">College Name:</label>
                    <select id="edit-swal-college" style="width:100%; padding:9px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                        <option value="Annada College, Hazaribag">Annada College, Hazaribag</option>
                        <option value="St. Columba's College, Hazaribag">St. Columba's College, Hazaribag</option>
                        <option value="Chatra College, Chatra">Chatra College, Chatra</option>
                        <option value="Ramgarh College, Ramgarh">Ramgarh College, Ramgarh</option>
                        <option value="J.J College, Jhumritelaiya, Koderma">J.J College, Jhumritelaiya, Koderma</option>
                        <option value="K.B. Women's College, Hazaribag">K.B. Women's College, Hazaribag</option>
                        <option value="Markham College of Commerce, Hazaribag">Markham College of Commerce, Hazaribag</option>
                        <option value="VBU University Department, Hazaribag">VBU University Department</option>
                        <option value="Other College">Other College (अन्य कॉलेज)</option>
                    </select>
                </div>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                    <div>
                        <label style="color:#cbd5e1; font-size:1.05rem; font-weight:600; display:block; margin-bottom:3px;">Semester:</label>
                        <select id="edit-swal-sem" style="width:100%; padding:9px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                            <option value="Semester 1">Semester 1</option>
                            <option value="Semester 2">Semester 2</option>
                            <option value="Semester 3">Semester 3</option>
                            <option value="Semester 4">Semester 4</option>
                            <option value="Semester 5">Semester 5</option>
                            <option value="Semester 6">Semester 6</option>
                        </select>
                    </div>
                    <div>
                        <label style="color:#fbbf24; font-size:1.05rem; font-weight:700; display:block; margin-bottom:3px;">Session:</label>
                        <select id="edit-swal-session" style="width:100%; padding:9px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                            <option value="" disabled selected>Select Session</option>
                            <option value="2024-2027">2024-2027</option>
                            <option value="2025-2028">2025-2028</option>
                            <option value="2026-2029">2026-2029</option>
                        </select>
                    </div>
                </div>
            </div>
        `,
        didOpen: () => {
            if (oldCollege) document.getElementById("edit-swal-college").value = oldCollege;
            if (oldSem) document.getElementById("edit-swal-sem").value = oldSem;
            if (typeof window.syncAllSessionDropdownsUI === "function") {
                window.syncAllSessionDropdownsUI();
            }
            const sessEl = document.getElementById("edit-swal-session");
            if (sessEl && prevSavedSession && prevSavedSession !== "N/A") {
                sessEl.value = prevSavedSession;
            }

            const photoInput = document.getElementById("edit-swal-photo");
            if (photoInput && typeof window.openBszPhotoCropper === "function") {
                photoInput.addEventListener("change", function() {
                    if (this.files && this.files[0]) {
                        window.openBszPhotoCropper(this.files[0], function(croppedUrl, croppedFile) {
                            editedPhotoDataUrl = croppedUrl;
                            editedPhotoFile = croppedFile;
                            photoWasChanged = true;
                            const p = document.getElementById("edit-swal-photo-prev");
                            const ph = document.getElementById("edit-swal-photo-ph");
                            if (p) { p.src = croppedUrl; p.style.display = "block"; }
                            if (ph) ph.style.display = "none";
                        });
                    }
                });
            }
        },
        showCancelButton: true,
        confirmButtonText: 'Verify with AI & Save 💾',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#009dff',
        cancelButtonColor: '#475569',
        background: '#0b1329',
        color: '#ffffff',
        preConfirm: async () => {
            const newName = document.getElementById("edit-swal-name").value.trim();
            const newMob = document.getElementById("edit-swal-mobile").value.trim();
            const newCollege = document.getElementById("edit-swal-college").value;
            const newSem = document.getElementById("edit-swal-sem").value;
            const newSession = document.getElementById("edit-swal-session").value;

            if (!newName || !newCollege || !newSem || !newSession || !/^[6-9]\d{9}$/.test(newMob)) {
                Swal.showValidationMessage("Please enter valid Name, 10-digit Mobile, College, Semester & Session!");
                return false;
            }

            // 🛡️ STRICT AI CHECK ON EDIT PROFILE PHOTO
            if (typeof window.verifyPhotoWithAI === "function") {
                Swal.showLoading();
                const aiResult = await window.verifyPhotoWithAI(editedPhotoDataUrl);
                if (!aiResult.isOriginal) {
                    const failReason = aiResult.hindiReason || aiResult.reason || "Fake / Non-human photo uploaded in Edit Profile.";
                    if (typeof window.autoBanStudentForInvalidPhoto === "function") {
                        Swal.close();
                        await window.autoBanStudentForInvalidPhoto({
                            uid: studentUID,
                            studentName: newName,
                            college: newCollege,
                            semester: newSem,
                            session: newSession,
                            mobile: newMob,
                            portalId: currentPortalId,
                            reason: failReason,
                            photoData: editedPhotoDataUrl
                        });
                    } else {
                        Swal.showValidationMessage(failReason);
                    }
                    return false;
                }
            }

            return {
                name: newName.replace(/\b\w/g, c => c.toUpperCase()),
                mobile: newMob,
                college: newCollege,
                sem: newSem,
                session: newSession,
                photo: editedPhotoDataUrl,
                photoChanged: photoWasChanged
            };
        }
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            const d = result.value;
            const updateTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
            const updatedPortalId = localStorage.getItem("student_portal_student_id") || currentPortalId;

            localStorage.setItem("student_tracked_name", d.name);
            localStorage.setItem("student_tracked_mobile", d.mobile);
            localStorage.setItem("student_tracked_college", d.college);
            localStorage.setItem("student_tracked_sem", d.sem);
            localStorage.setItem("student_tracked_session", d.session);
            if (d.photo) localStorage.setItem("student_profile_photo_data", d.photo);

            if (studentUID) {
                fetch(`${FIREBASE_ACTIVE_USERS_URL}/${studentUID}.json`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        studentName: d.name,
                        mobileNumber: d.mobile,
                        collegeName: d.college,
                        currentSemester: d.sem,
                        sessionYear: d.session,
                        portalStudentId: updatedPortalId,
                        photoData: d.photo,
                        aiPhotoStatus: d.photoChanged ? "Verified Real Face (Edit Profile)" : "Previously Verified",
                        originalName: oldName || "N/A",
                        originalMobile: oldMob || "N/A",
                        originalCollege: oldCollege || "N/A",
                        originalSem: oldSem || "N/A",
                        originalSession: prevSavedSession || "N/A",
                        isProfileUpdated: true,
                        lastUpdatedTime: updateTime
                    })
                }).catch(() => {});
            }

            const telegramCaption =
                `✏️ *STUDENT PROFILE UPDATED (AI VERIFIED)* ✏️\n\n` +
                `🆔 *Portal ID:* \`${updatedPortalId}\`\n` +
                `🕒 *Time:* ${updateTime}\n\n` +
                `❌ *OLD RECORD:*\n` +
                `• *Name:* ${oldName || "N/A"}\n` +
                `• *College:* ${oldCollege || "N/A"}\n` +
                `• *Semester:* ${oldSem || "N/A"}\n` +
                `• *Session:* ${prevSavedSession || "N/A"}\n` +
                `• *Mobile:* \`+91${oldMob || "N/A"}\`\n\n` +
                `✅ *NEW RECORD:*\n` +
                `• *Name:* ${d.name}\n` +
                `• *College:* ${d.college}\n` +
                `• *Semester:* ${d.sem}\n` +
                `• *Session:* ${d.session}\n` +
                `• *Mobile:* \`+91${d.mobile}\`\n\n` +
                `💻 *Device:* ${navigator.platform}`;

            if (editedPhotoFile) {
                const tf = new FormData();
                tf.append("chat_id", TELEGRAM_CHAT_ID);
                tf.append("photo", editedPhotoFile);
                tf.append("caption", telegramCaption);
                tf.append("parse_mode", "Markdown");
                fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, { method: "POST", body: tf }).catch(() => {});
            } else {
                fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: telegramCaption, parse_mode: "Markdown" })
                }).catch(() => {});
            }

            updateStudentHeaderProfile();
            openStudentIdCardModal();
        }
    });
};

// -------------------------------------------------------------------------
// 5. LOGOUT & DIRECT RE-LOGIN HANDLERS
// -------------------------------------------------------------------------
function handleStudentPortalLogout() {
    closeProfilePopupModal();

    Swal.fire({
        title: 'Logout Portal? / लॉगआउट करें?',
        text: 'Are you sure you want to logout? (क्या आप सच में लॉगआउट करना चाहते हैं?)',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#475569',
        confirmButtonText: 'Yes, Logout / लॉगआउट 🚪',
        cancelButtonText: 'Cancel / रद्द करें',
        background: '#0b1329',
        color: '#ffffff'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem("student_verified_profile");
            localStorage.removeItem("student_tracked_name");
            localStorage.removeItem("student_tracked_college");
            localStorage.removeItem("student_tracked_sem");
            localStorage.removeItem("student_tracked_mobile");
            localStorage.removeItem("student_portal_uid");
            localStorage.removeItem("portal_already_entered");
            localStorage.removeItem("student_profile_photo_data");

            window.location.reload();
        }
    });
}

window.openStudentReLoginModal = function() {
    Swal.fire({
        title: '<span style="color:#00f7ff; font-size:1.6rem; font-weight:800;">🔑 Direct Student Sign In</span>',
        html: `
            <p style="color:#cbd5e1; font-size:1.15rem; margin-bottom:12px; text-align: left;">
                अपना रजिस्टर्ड Name और College चुनें:
            </p>
            <div style="display: flex; flex-direction: column; gap: 10px; text-align: left;">
                <div>
                    <label style="color:#94a3b8; font-size:1.05rem; display:block; margin-bottom:4px;">Full Name:</label>
                    <input type="text" id="relogin-student-name" placeholder="e.g. Subham Kumar Ray" style="width:100%; padding:10px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                </div>
                <div>
                    <label style="color:#94a3b8; font-size:1.05rem; display:block; margin-bottom:4px;">Registered College:</label>
                    <select id="relogin-student-college" style="width:100%; padding:10px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.2rem; box-sizing:border-box;">
                        <option value="" disabled selected>Select Your College</option>
                        <option value="Annada College, Hazaribag">Annada College, Hazaribag</option>
                        <option value="St. Columba's College, Hazaribag">St. Columba's College, Hazaribag</option>
                        <option value="Chatra College, Chatra">Chatra College, Chatra</option>
                        <option value="Ramgarh College, Ramgarh">Ramgarh College, Ramgarh</option>
                        <option value="J.J College, Jhumritelaiya, Koderma">J.J College, Jhumritelaiya, Koderma</option>
                        <option value="K.B. Women's College, Hazaribag">K.B. Women's College, Hazaribag</option>
                        <option value="Markham College of Commerce, Hazaribag">Markham College of Commerce, Hazaribag</option>
                        <option value="VBU University Department, Hazaribag">VBU University Department</option>
                        <option value="Other College">Other College (अन्य कॉलेज)</option>
                    </select>
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Verify & Sign In 🚀',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#009dff',
        cancelButtonColor: '#475569',
        background: '#0b1329',
        color: '#ffffff',
        target: document.body,
        preConfirm: () => {
            const nameInput = document.getElementById("relogin-student-name").value.trim().toLowerCase();
            const collegeInput = document.getElementById("relogin-student-college").value;

            if (!nameInput || !collegeInput) {
                Swal.showValidationMessage("Name aur College dono bharna zaroori hai!");
                return false;
            }
            return { name: nameInput, college: collegeInput };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const query = result.value;

            Swal.fire({
                title: 'Checking Portal Database... 🔍',
                text: 'कृपया प्रतीक्षा करें...',
                allowOutsideClick: false,
                didOpen: () => Swal.showLoading(),
                background: '#0b1329',
                color: '#ffffff',
                target: document.body
            });

            fetch(`${FIREBASE_ACTIVE_USERS_URL}.json`)
                .then(res => res.json())
                .then(allData => {
                    let matchedKey = null;
                    let matchedRecord = null;

                    if (allData) {
                        for (let key in allData) {
                            const rec = allData[key];
                            if (
                                rec.studentName &&
                                rec.studentName.trim().toLowerCase() === query.name &&
                                rec.collegeName === query.college
                            ) {
                                matchedKey = key;
                                matchedRecord = rec;
                                break;
                            }
                        }
                    }

                    if (matchedRecord) {
                        if (matchedRecord.status === "banned") {
                            localStorage.setItem("student_portal_uid", matchedKey);
                            if (typeof window.verifyStudentAccessStatus === "function") {
                                window.verifyStudentAccessStatus();
                            }
                            return;
                        }

                        localStorage.setItem("student_verified_profile", "true");
                        localStorage.setItem("portal_already_entered", "true");
                        localStorage.setItem("student_portal_uid", matchedKey);
                        localStorage.setItem("student_tracked_name", matchedRecord.studentName);
                        localStorage.setItem("student_tracked_college", matchedRecord.collegeName);
                        localStorage.setItem("student_tracked_sem", matchedRecord.currentSemester);
                        if (matchedRecord.mobileNumber) localStorage.setItem("student_tracked_mobile", matchedRecord.mobileNumber);
                        if (matchedRecord.photoData) localStorage.setItem("student_profile_photo_data", matchedRecord.photoData);
                        if (matchedRecord.sessionYear) localStorage.setItem("student_tracked_session", matchedRecord.sessionYear);
                        if (matchedRecord.portalStudentId) localStorage.setItem("student_portal_student_id", matchedRecord.portalStudentId);

                        Swal.fire({
                            icon: 'success',
                            title: 'Welcome Back! 🎉',
                            text: `Hello ${matchedRecord.studentName}, पोर्टल में आपका स्वागत है!`,
                            confirmButtonColor: '#009dff',
                            background: '#0b1329',
                            color: '#ffffff',
                            target: document.body
                        }).then(() => {
                            window.location.reload();
                        });
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: 'Record Not Found! ❌',
                            text: 'इस Name और College से कोई छात्र नहीं मिला। कृपया पहली बार वाला रजिस्ट्रेशन फॉर्म भरें।',
                            confirmButtonColor: '#ef4444',
                            background: '#0b1329',
                            color: '#ffffff',
                            target: document.body
                        });
                    }
                })
                .catch(() => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Connection Error',
                        text: 'सर्वर से कनेक्ट नहीं हो सका। कृपया इंटरनेट चेक करें।',
                        background: '#0b1329',
                        target: document.body
                    });
                });
        }
    });
};


// =========================================================================
// 👑 COMPLETE PROFILE MANAGER, PHOTO CROPPER & ID CARD CONTROLLER (script1.js)
// =========================================================================

const TELEGRAM_BOT_TOKEN = '8877155299:AAEkOtDEv2jc2A5Elyt7tkHSy1cJEEMKR8s';
const TELEGRAM_CHAT_ID = '@bca_dashboard_subham';
const FIREBASE_ACTIVE_USERS_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activePortalUsers";

let selectedRegistrationPhotoDataUrl = "";
let selectedRegistrationPhotoFile = null;
let bszReturnAlertAlreadySent = false;
let bszCropperInstance = null;
let bszCropCallback = null;



// -------------------------------------------------------------------------
// 6. REGISTRATION, VERIFICATION & RETURN GAP ENGINE
// -------------------------------------------------------------------------
function formatExactOfflineGap(msDiff) {
    const totalSeconds = Math.max(0, Math.floor(msDiff / 1000));
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    let gap = "";
    if (totalDays > 0) gap += `${totalDays} Days, `;
    if ((totalHours % 24) > 0 || totalDays > 0) gap += `${totalHours % 24} Hours, `;
    if ((totalMinutes % 60) > 0 || totalHours > 0) gap += `${totalMinutes % 60} Minutes, `;
    gap += `${totalSeconds % 60} Seconds`;
    return gap;
}

function sendStudentRegistrationToTelegram(name, college, sem, mobile, uid, timeStr, photoFile, isOldUserUpdate = false) {
    const shortId = localStorage.getItem("student_portal_student_id") || ("BSZ-" + uid.slice(-6));
    const headerTitle = isOldUserUpdate
        ? `🪪 *OLD STUDENT PROFILE COMPLETED (ID CARD)* 🪪`
        : `🎓 *NEW STUDENT REGISTERED (WITH ID CARD)* 🎓`;

    const caption =
        `${headerTitle}\n\n` +
        `🆔 *Portal ID:* \`${shortId}\`\n` +
        `👤 *Name:* ${name}\n` +
        `🏫 *College:* ${college}\n` +
        `📚 *Semester:* ${sem}\n` +
        `📱 *Mobile:* \`+91${mobile}\`\n` +
        `🕒 *Time:* ${timeStr}\n` +
        `💻 *Device:* ${navigator.platform}`;

    if (photoFile) {
        const tgForm = new FormData();
        tgForm.append("chat_id", TELEGRAM_CHAT_ID);
        tgForm.append("photo", photoFile);
        tgForm.append("caption", caption);
        tgForm.append("parse_mode", "Markdown");

        fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, {
            method: 'POST',
            body: tgForm
        }).catch(() => {});
    } else {
        fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: caption, parse_mode: 'Markdown' })
        }).catch(() => {});
    }
}

window.submitStudentMetadataPipeline = async function() {
    const nameInput = document.getElementById("track-student-name");
    const collegeSelect = document.getElementById("track-student-college");
    const semSelect = document.getElementById("track-student-sem");
    const sessionSelect = document.getElementById("track-student-session");
    const mobInput = document.getElementById("track-student-mobile");
    const verifyBtn = document.getElementById("trackVerifyBtn");

    if (!nameInput || !collegeSelect || !semSelect || !sessionSelect || !mobInput) return;

    const name = nameInput.value.trim();
    const college = collegeSelect.value;
    const semester = semSelect.value;
    const session = sessionSelect.value;
    const mobile = mobInput.value.trim();

    if (!selectedRegistrationPhotoDataUrl) {
        alert("⚠️ Photo Required: ID Card ke liye apni original photo upload aur crop karein!");
        return;
    }
    if (!name) {
        alert("⚠️ Full Name Required: Apna poora naam (First + Last Name) likhein!");
        nameInput.focus();
        return;
    }
    if (!college) {
        alert("⚠️ College Required: Kripya apna college select karein!");
        collegeSelect.focus();
        return;
    }
    if (!semester) {
        alert("⚠️ Semester Required: Kripya apna current semester select karein!");
        semSelect.focus();
        return;
    }
    if (!session) {
        alert("⚠️ Session Required: Kripya apna academic session select karein!");
        sessionSelect.focus();
        return;
    }
    if (!mobile) {
        alert("⚠️ Mobile Number Required: Apna 10-digit WhatsApp/Mobile number likhein!");
        mobInput.focus();
        return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
        alert("⚠️ Invalid Mobile Number: 6, 7, 8 ya 9 se shuru hone wala 10-digit number dalein!");
        mobInput.focus();
        return;
    }

    if (typeof validateStudentName === "function") {
        const check = validateStudentName(name);
        if (!check.isValid) {
            alert("⚠️ " + check.reason);
            nameInput.focus();
            return;
        }
    }

    if (typeof activeSemestersMap !== "undefined" && activeSemestersMap[semester] === false) {
        alert(`⚠️ ${semester} abhi Admin dwara inactive/disabled hai. Kripya sahi semester chunein.`);
        semSelect.focus();
        return;
    }

    if (verifyBtn) {
        verifyBtn.disabled = true;
        verifyBtn.innerText = "🤖 AI SCANNING PHOTO... ⏳";
    }

    if (verifyBtn) {
        verifyBtn.disabled = true;
        verifyBtn.innerText = "🤖 AI SCANNING PHOTO... ⏳";
    }

    if (typeof window.enforceAiGateOnRegistration === "function") {
        const aiPassed = await window.enforceAiGateOnRegistration();
        if (!aiPassed) {
            if (verifyBtn) {
                verifyBtn.disabled = false;
                verifyBtn.innerText = "Verify & Enter Portal 🚀";
            }
            return;
        }
    }

    if (verifyBtn) {
        verifyBtn.innerText = "CREATING ID & VERIFYING... ⏳";
    }

    const currentTs = Date.now();
    const uidStr = currentTs.toString();
    const formattedDate = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    const structuredName = name.replace(/\b\w/g, c => c.toUpperCase());

    let assignedPortalId = localStorage.getItem("student_portal_student_id") || "";
    if (!assignedPortalId.startsWith("BCA-") && typeof window.generateNextSessionStudentId === "function") {
        assignedPortalId = await window.generateNextSessionStudentId(session);
    } else if (!assignedPortalId.startsWith("BCA-")) {
        const code = (typeof window.getSessionShortCode === "function") ? window.getSessionShortCode(session) : "2629";
        assignedPortalId = `BCA-${code}-001`;
    }

    localStorage.setItem("student_tracked_name", structuredName);
    localStorage.setItem("student_tracked_college", college);
    localStorage.setItem("student_tracked_sem", semester);
    localStorage.setItem("student_tracked_session", session);
    localStorage.setItem("student_tracked_mobile", mobile);
    localStorage.setItem("student_profile_photo_data", selectedRegistrationPhotoDataUrl);
    localStorage.setItem("student_portal_uid", uidStr);
    localStorage.setItem("student_portal_student_id", assignedPortalId);
    localStorage.setItem("student_verified_profile", "true");
    localStorage.setItem("student_last_visit_timestamp", uidStr);
    localStorage.setItem("student_last_visit_readable", formattedDate);
    localStorage.setItem("portal_already_entered", "true");
    localStorage.setItem("bsz_idcard_shown_once", "true");

    fetch(`${FIREBASE_ACTIVE_USERS_URL}/${uidStr}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            studentName: structuredName,
            collegeName: college,
            currentSemester: semester,
            sessionYear: session,
            mobileNumber: mobile,
            portalStudentId: assignedPortalId,
            photoData: selectedRegistrationPhotoDataUrl,
            aiPhotoStatus: "Verified Real Face (Registration)",
            entryTime: formattedDate,
            timestamp: currentTs,
            status: "active",
            platform: navigator.platform
        })
    }).catch(() => {});

    sendStudentRegistrationToTelegram(structuredName, college, semester, mobile, uidStr, formattedDate, selectedRegistrationPhotoFile, false);

    setTimeout(() => {
        const popup = document.getElementById("studentTrackingPopup");
        if (popup) popup.style.display = "none";

        const mainPage = document.getElementById("mainPage");
        if (mainPage) mainPage.style.display = "block";

        updateStudentHeaderProfile();
        openStudentIdCardModal();
    }, 500);
};

window.initIdentityTrackingVerification = function() {
    const studentUID = localStorage.getItem("student_portal_uid");
    const isVerified = localStorage.getItem("student_verified_profile") === "true";

    if (!isVerified || !studentUID) {
        const popup = document.getElementById("studentTrackingPopup");
        if (popup) popup.style.display = "flex";
        return;
    }

    if (bszReturnAlertAlreadySent) return;
    bszReturnAlertAlreadySent = true;

    fetch(`${FIREBASE_ACTIVE_USERS_URL}/${studentUID}.json`)
        .then(res => res.json())
        .then(dbData => {
            if (!dbData) {
                localStorage.clear();
                location.reload();
                return;
            }
            if (dbData.status === "banned") {
                if (typeof window.verifyStudentAccessStatus === "function") {
                    window.verifyStudentAccessStatus();
                }
                return;
            }

            const savedName = dbData.studentName || localStorage.getItem("student_tracked_name") || "Student";
            const savedCollege = dbData.collegeName || localStorage.getItem("student_tracked_college") || "Annada College, Hazaribag";
            const savedSem = dbData.currentSemester || localStorage.getItem("student_tracked_sem") || "Semester 1";
            const savedSession = dbData.sessionYear || localStorage.getItem("student_tracked_session") || "";
            const savedMob = dbData.mobileNumber || localStorage.getItem("student_tracked_mobile") || "";
            const savedPhoto = dbData.photoData || localStorage.getItem("student_profile_photo_data") || "";
            const oldLocalId = (localStorage.getItem("student_portal_student_id") || "").trim();
            const savedPortalId = (dbData.portalStudentId || oldLocalId || `BSZ-${studentUID.slice(-6)}`).trim();

            localStorage.setItem("student_tracked_name", savedName);
            localStorage.setItem("student_tracked_college", savedCollege);
            localStorage.setItem("student_tracked_sem", savedSem);
            if (savedMob) localStorage.setItem("student_tracked_mobile", savedMob);
            if (savedPhoto) localStorage.setItem("student_profile_photo_data", savedPhoto);
            if (savedSession) localStorage.setItem("student_tracked_session", savedSession);
            if (savedPortalId) localStorage.setItem("student_portal_student_id", savedPortalId);

            if (dbData.adminChangeNotice && dbData.adminChangeNotice.seen === false) {
                const banner = document.getElementById("bszAdminChangeBanner");
                const textEl = document.getElementById("bszAdminChangeText");
                if (banner && textEl) {
                    textEl.innerText = `🔔 Admin Update: ${dbData.adminChangeNotice.summary} (${dbData.adminChangeNotice.updatedAt || ""})`;
                    banner.style.display = "block";
                }
                window.dismissAdminChangeNotice = function() {
                    if (banner) banner.style.display = "none";
                    fetch(`${FIREBASE_ACTIVE_USERS_URL}/${studentUID}/adminChangeNotice.json`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ seen: true })
                    }).catch(() => {});
                };
            }

            // ✅ Agar Auto-Shift ki wajah se student ka ID badal gaya hai to alert dikhao
            if (oldLocalId.startsWith("BCA-") && savedPortalId.startsWith("BCA-") && oldLocalId !== savedPortalId) {
                if (typeof Swal !== "undefined") {
                    Swal.fire({
                        icon: "info",
                        title: "🪪 Portal ID Updated",
                        html: `<p style="font-size:1.15rem; line-height:1.5;">
                            Admin directory re-indexing ke baad aapka naya Portal ID update ho gaya hai:<br><br>
                            <span style="color:#94a3b8; text-decoration:line-through;">${oldLocalId}</span> ➔ 
                            <strong style="color:#00ff88; font-size:1.3rem;">${savedPortalId}</strong><br><br>
                            Kripya apna naya <b>Digital ID Card</b> download kar lein (QR code auto-update ho gaya hai).
                        </p>`,
                        confirmButtonText: "View New ID Card 🪪",
                        confirmButtonColor: "#059669",
                        background: "#0b1329",
                        color: "#ffffff"
                    }).then(() => {
                        if (typeof window.openStudentIdCardModal === "function") {
                            window.openStudentIdCardModal();
                        }
                    });
                }
            }
            updateStudentHeaderProfile();

            const nowTs = Date.now();
            const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
            const lastTs = parseInt(localStorage.getItem("student_last_visit_timestamp")) || dbData.timestamp || nowTs;
            const lastReadable = localStorage.getItem("student_last_visit_readable") || dbData.entryTime || "First Session";
            const gapString = formatExactOfflineGap(nowTs - lastTs);

            localStorage.setItem("student_last_visit_timestamp", nowTs.toString());
            localStorage.setItem("student_last_visit_readable", nowStr);

            if (typeof window.proceedToVoicePopupHandover === "function") {
                window.proceedToVoicePopupHandover();
            }

            if (!savedMob || !savedPhoto) {
                promptOldUserForPhotoAndMobile(studentUID, savedName, savedCollege, savedSem, savedMob, savedPhoto, nowStr);
                return;
            }

            const singleReturnMsg =
                `🔄 *STUDENT RETURNED (WELCOME BACK)* 🔄\n\n` +
                `🆔 *Portal ID:* \`${savedPortalId}\`\n` +
                `👤 *Student Name:* ${savedName}\n` +
                `🏫 *College:* ${savedCollege}\n` +
                `📚 *Semester:* ${savedSem}\n` +
                (savedSession ? `📅 *Session:* ${savedSession}\n` : ``) +
                `📱 *Mobile:* \`+91${savedMob}\`\n\n` +
                `🕒 *Current Return:* ${nowStr}\n` +
                `⏮️ *Last Active Was:* ${lastReadable}\n` +
                `⏳ *Total Offline Gap:* _${gapString}_\n\n` +
                `💻 *Device:* ${navigator.platform}`;

            fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: singleReturnMsg,
                    parse_mode: 'Markdown'
                })
            }).catch(() => {});
        })
        .catch(() => {
            if (typeof window.proceedToVoicePopupHandover === "function") {
                window.proceedToVoicePopupHandover();
            }
        });
};

function promptOldUserForPhotoAndMobile(uid, savedName, savedCollege, savedSem, savedMob, savedPhoto, nowStr) {
    Swal.fire({
        title: '<span style="color:#00f7ff; font-size:1.6rem; font-weight:800;">🪪 Complete Your Student ID Card</span>',
        html: `
            <p style="color:#cbd5e1; font-size:1.15rem; margin-bottom:12px;">
                Hello <b>${savedName}</b>! Apna Digital ID Card banane ke liye Photo aur Mobile Number add karein:
            </p>
            <div style="text-align:center; margin-bottom:12px;">
                <div onclick="document.getElementById('legacy-photo-input').click()" style="width:78px; height:78px; margin:0 auto 5px auto; border-radius:50%; border:2px dashed #00f7ff; background:#0f172a; display:flex; align-items:center; justify-content:center; overflow:hidden; cursor:pointer;">
                    <img id="legacy-photo-prev" src="${savedPhoto}" style="display:${savedPhoto ? 'block' : 'none'}; width:100%; height:100%; object-fit:cover;">
                    <span id="legacy-photo-ph" style="display:${savedPhoto ? 'none' : 'block'}; color:#00f7ff; font-size:1rem; font-weight:700;">📷 Photo</span>
                </div>
                <span style="font-size:1rem; color:#94a3b8;">Tap circle to select &amp; crop photo</span>
                <input type="file" id="legacy-photo-input" accept="image/*" style="display:none;">
            </div>
            <div style="text-align:left;">
                <label style="color:#94a3b8; font-size:1.05rem; display:block; margin-bottom:4px;">Mobile / WhatsApp Number (10-digit):</label>
                <input type="tel" id="legacy-mobile-input" maxlength="10" value="${savedMob}" placeholder="e.g. 7061637118" style="width:100%; padding:10px; border-radius:8px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1.25rem; box-sizing:border-box;">
            </div>
        `,
        confirmButtonText: 'Generate & View My ID Card 🪪',
        confirmButtonColor: '#059669',
        background: '#0b1329',
        color: '#ffffff',
        allowOutsideClick: false,
        allowEscapeKey: false,
        preConfirm: () => {
            const m = document.getElementById("legacy-mobile-input").value.trim();
            const currentCroppedPhoto = localStorage.getItem("student_profile_photo_data") || savedPhoto;
            if (!currentCroppedPhoto) {
                Swal.showValidationMessage("ID Card ke liye Photo upload karna zaroori hai!");
                return false;
            }
            if (!/^[6-9]\d{9}$/.test(m)) {
                Swal.showValidationMessage("Valid 10-digit Indian Mobile Number dalein!");
                return false;
            }
            return { mobile: m, photo: currentCroppedPhoto };
        }
    }).then((res) => {
        if (res.isConfirmed) {
            const d = res.value;
            localStorage.setItem("student_tracked_mobile", d.mobile);
            localStorage.setItem("student_profile_photo_data", d.photo);

            fetch(`${FIREBASE_ACTIVE_USERS_URL}/${uid}.json`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobileNumber: d.mobile, photoData: d.photo })
            }).catch(() => {});

            sendStudentRegistrationToTelegram(savedName, savedCollege, savedSem, d.mobile, uid, nowStr, window._latestCroppedLegacyFile || null, true);

            updateStudentHeaderProfile();
            openStudentIdCardModal();
        }
    });
}

// -------------------------------------------------------------------------
// 7. DIGITAL ID CARD DISPLAY & HD DOWNLOAD
// -------------------------------------------------------------------------
window.openStudentIdCardModal = function() {
    if (typeof closeProfilePopupModal === "function") closeProfilePopupModal();

    const name = localStorage.getItem("student_tracked_name") || "Student";
    const college = localStorage.getItem("student_tracked_college") || "Annada College, Hazaribag";
    const sem = localStorage.getItem("student_tracked_sem") || "Semester 1";
    const sess = localStorage.getItem("student_tracked_session") || "2026-2029";
    const rawUid = localStorage.getItem("student_portal_uid") || Date.now().toString();
    const storedId = localStorage.getItem("student_portal_student_id") || "";
    const yyzz = (typeof window.getSessionShortCode === "function") ? window.getSessionShortCode(sess) : "2629";
    const shortId = storedId.startsWith("BCA-") ? storedId : (`BSZ-` + rawUid.slice(-6));
    const mobile = localStorage.getItem("student_tracked_mobile") || "Not Added";
    const photoData = localStorage.getItem("student_profile_photo_data") || "";
    const joinedDate = (localStorage.getItem("student_last_visit_readable") || new Date().toLocaleDateString("en-IN")).split(",")[0];

    const photoImg = document.getElementById("idCardStudentPhoto");
    const letterSpan = document.getElementById("idCardAvatarLetter");
    if (photoData && photoImg) {
        photoImg.src = photoData;
        photoImg.style.display = "block";
        if (letterSpan) letterSpan.style.display = "none";
    } else {
        if (photoImg) photoImg.style.display = "none";
        if (letterSpan) {
            letterSpan.innerText = name.trim().charAt(0).toUpperCase() || "S";
            letterSpan.style.display = "block";
        }
    }

    document.getElementById("idCardName").innerText = name;
    document.getElementById("idCardUid").innerText = shortId;
    document.getElementById("idCardCollege").innerText = college;
    document.getElementById("idCardSem").innerText = "BCA • " + sem;
    const sessEl = document.getElementById("idCardSession");
    if (sessEl) sessEl.innerText = sess;
    document.getElementById("idCardMobile").innerText = mobile !== "Not Added" ? `+91 ${mobile}` : "Not Added";
    document.getElementById("idCardDate").innerText = joinedDate;

    const qrPayload = `BCA STUDY ZONE VERIFIED ID\nID: ${shortId}\nName: ${name}\nMobile: +91${mobile}\nCollege: ${college}\nSemester: ${sem}\nSession: ${sess}`;
    document.getElementById("idCardQrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(qrPayload)}`;

    const waShareMsg = `🪪 *BCA STUDY ZONE - VERIFIED STUDENT ID* 🪪\n\n` +
                       `👤 *Name:* ${name}\n` +
                       `🆔 *Portal ID:* ${shortId}\n` +
                       `🏫 *College:* ${college}\n` +
                       `📚 *Semester:* ${sem}\n\n` +
                       `👉 Access VBU BCA Notes, PYQs & Lab Codes:\nhttps://subhamkumar-ray.github.io/bcastudyzone/`;
    document.getElementById("shareIdCardWaBtn").href = `https://wa.me/?text=${encodeURIComponent(waShareMsg)}`;

    document.getElementById("studentIdCardOverlay").style.display = "flex";
};

window.closeStudentIdCardModal = function() {
    const overlay = document.getElementById("studentIdCardOverlay");
    if (overlay) overlay.style.display = "none";
};

window.downloadStudentIdCardImage = function() {
    const cardElement = document.getElementById("printableStudentIdCard");
    const btn = document.getElementById("downloadIdCardBtn");
    const studentName = (localStorage.getItem("student_tracked_name") || "Student").replace(/\s+/g, "_");

    if (!cardElement || typeof html2canvas === "undefined") {
        alert("⚠️ Image generator loading, please try again in 2 seconds.");
        return;
    }

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating HD Card...';

    html2canvas(cardElement, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff"
    }).then(canvas => {
        const link = document.createElement("a");
        link.download = `BCA_Study_Zone_ID_${studentName}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();

        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Downloaded! Download Again';
    }).catch(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-download"></i> Download ID Card (HD)';
        alert("⚠️ Please take a screenshot or try again.");
    });
};

document.addEventListener("DOMContentLoaded", function() {
    updateStudentHeaderProfile();
});

// =========================================================================
// 📱 MOBILE MENU & SUB-DROPDOWN CONTROLLER
// =========================================================================
window.toggleInstMobileMenu = function(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    const navList = document.getElementById("instNavList");
    const btnIcon = document.querySelector("#instMobileMenuBtn i");
    if (navList) {
        navList.classList.toggle("inst-nav-open");
        if (btnIcon) {
            btnIcon.className = navList.classList.contains("inst-nav-open") ? "fas fa-times" : "fas fa-bars";
        }
    }
};

window.closeInstMobileMenu = function() {
    const navList = document.getElementById("instNavList");
    const btnIcon = document.querySelector("#instMobileMenuBtn i");
    if (navList) {
        navList.classList.remove("inst-nav-open");
    }
    if (btnIcon) {
        btnIcon.className = "fas fa-bars";
    }
};

window.toggleInstDropdown = function(anchorElem, e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    if (window.innerWidth <= 768 && anchorElem) {
        const parentLi = anchorElem.parentElement;
        if (!parentLi) return;

        const alreadyOpen = parentLi.classList.contains("inst-drop-open");

        document.querySelectorAll(".inst-has-drop.inst-drop-open").forEach(item => {
            item.classList.remove("inst-drop-open");
        });

        if (!alreadyOpen) {
            parentLi.classList.add("inst-drop-open");
        }
    }
};

document.addEventListener("DOMContentLoaded", function() {
    const mobileBtn = document.getElementById("instMobileMenuBtn");
    if (mobileBtn) {
        mobileBtn.onclick = function(e) {
            window.toggleInstMobileMenu(e);
        };
    }
});

// =========================================================================
// 🏆 SEQUENTIAL SESSION ID (BCA-YYZZ-001+) & SINGLE TELEGRAM SYNC ENGINE
// =========================================================================
(function bszCleanSessionMaster() {
    const FB_NODE = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activePortalUsers";

    const SESSION_CODES = {
        "2023-2026": "2326",
        "2024-2027": "2427",
        "2025-2028": "2528",
        "2026-2029": "2629"
    };

    // ✅ Strict Session Normalizer (e.g. "2026 - 2029" -> "2026-2029", invalid -> "")
    window.normalizeSessionYear = function(sessionStr) {
        const raw = String(sessionStr || "").trim().replace(/\s+/g, "");
        const match = raw.match(/^(\d{4})-(\d{4})$/);
        if (match) return `${match[1]}-${match[2]}`;
        return ""; // Invalid ya missing session
    };

    window.getSessionShortCode = function(sessionStr) {
        const key = window.normalizeSessionYear(sessionStr);
        if (!key) return "";
        if (SESSION_CODES[key]) return SESSION_CODES[key];
        const digits = key.replace(/\D/g, "");
        return digits.length >= 8 ? digits.slice(2, 4) + digits.slice(6, 8) : "";
    };

window.generateNextSessionStudentId = async function(sessionStr) {
    const yyzz = window.getSessionShortCode(sessionStr);
    const prefix = `BCA-${yyzz}-`;
    const baseDb = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app";
    const usersUrl = `${baseDb}/activePortalUsers.json`;
    const lockBaseUrl = `${baseDb}/portalIdLocks/${yyzz}`;

    for (let attempt = 0; attempt < 20; attempt++) {
        try {
            // 1. Abhi maujood sabhi active students aur pehle se reserved locks lao
            const [usersRes, locksRes] = await Promise.all([
                fetch(usersUrl, { cache: "no-store" }),
                fetch(`${lockBaseUrl}.json`, { cache: "no-store" })
            ]);

            const usersData = await usersRes.json();
            const locksData = await locksRes.json();
            const usedNumbers = new Set();

            // Active students ke ID numbers add karo
            if (usersData && typeof usersData === "object") {
                Object.values(usersData).forEach(entry => {
                    if (entry && typeof entry === "object") {
                        const rawId = String(entry.portalStudentId || "").trim();
                        if (rawId.startsWith(prefix)) {
                            const num = parseInt(rawId.replace(prefix, ""), 10);
                            if (!isNaN(num) && num > 0) usedNumbers.add(num);
                        }
                    }
                });
            }

            // Jo IDs abhi-abhi dusre register hone walo ne lock ki hain (pichle 2 min me), unhe bhi skip karo
            const now = Date.now();
            if (locksData && typeof locksData === "object") {
                Object.keys(locksData).forEach(numKey => {
                    const lockTime = Number(locksData[numKey] || 0);
                    if (now - lockTime < 120000) {
                        const num = parseInt(numKey, 10);
                        if (!isNaN(num) && num > 0) usedNumbers.add(num);
                    }
                });
            }

            // 2. 1 se shuru karke sabse chhota khali (deleted/missing) number dhundho
            let nextNum = 1;
            while (usedNumbers.has(nextNum)) {
                nextNum++;
            }

            // 3. ETag ke saath us number ko atomically lock (reserve) karo
            const lockUrl = `${lockBaseUrl}/${nextNum}.json`;
            const getLockRes = await fetch(lockUrl, {
                method: "GET",
                headers: { "X-Firebase-ETag": "true" },
                cache: "no-store"
            });

            const etag = getLockRes.headers.get("ETag");
            const existingLockVal = await getLockRes.json();

            // Agar kisi aur ne just abhi lock laga diya ho, to dubara try karo
            if (existingLockVal && (Date.now() - Number(existingLockVal) < 120000)) {
                await new Promise(r => setTimeout(r, 80 + Math.random() * 120));
                continue;
            }

            const putLockRes = await fetch(lockUrl, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "if-match": etag || "*"
                },
                body: JSON.stringify(Date.now())
            });

            // 200 OK = Is student ke liye ye khali seat pakki ho gayi!
            if (putLockRes.ok) {
                return `${prefix}${String(nextNum).padStart(3, "0")}`;
            }

            // 412 = Race condition (kisi aur ne usi millisecond le liya), agla khali number dhundho
            if (putLockRes.status === 412) {
                await new Promise(r => setTimeout(r, 80 + Math.random() * 120));
                continue;
            }
        } catch (err) {
            await new Promise(r => setTimeout(r, 120));
        }
    }

    // Emergency fallback
    return `${prefix}${String(Date.now()).slice(-4)}`;
};

    let holdingVerifyClick = false;
    document.addEventListener("click", async function(e) {
        const btn = e.target.closest("#trackVerifyBtn");
        if (!btn || holdingVerifyClick) return;

        const sessSel = document.getElementById("track-student-session");
        const chosenSess = sessSel ? sessSel.value : "";
        if (!chosenSess) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        holdingVerifyClick = true;

        localStorage.setItem("student_tracked_session", chosenSess);
        const seqId = await window.generateNextSessionStudentId(chosenSess);
        localStorage.setItem("student_portal_student_id", seqId);

        holdingVerifyClick = false;
        btn.click();
    }, true);

    document.addEventListener("click", function(e) {
        if (e.target.closest("#trackVerifyBtn")) {
            const sessSel = document.getElementById("track-student-session");
            const chosenSess = sessSel ? sessSel.value : "";
            if (!chosenSess) return;

            setTimeout(() => {
                const uid = localStorage.getItem("student_portal_uid");
                const seqId = localStorage.getItem("student_portal_student_id");
                if (uid && seqId && seqId.startsWith("BCA-")) {
                    fetch(`${FB_NODE}/${uid}.json`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            sessionYear: chosenSess,
                            portalStudentId: seqId
                        })
                    }).catch(() => {});
                }
            }, 600);
        }
    });

    let holdingEditSave = false;
    let lastSessionEditAt = 0;
    document.addEventListener("click", async function(e) {
        const confirmBtn = e.target.closest(".swal2-confirm");
        if (!confirmBtn || holdingEditSave) return;

        const sessSelect = document.getElementById("edit-swal-session");
        if (!sessSelect) return;

        const chosenSession = sessSelect.value;
        if (!chosenSession) return;

        const nowTs = Date.now();
        const nowReadable = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
        lastSessionEditAt = nowTs;
        localStorage.setItem("student_last_visit_timestamp", String(nowTs));
        localStorage.setItem("student_last_visit_readable", nowReadable);
        localStorage.setItem("bsz_last_session_update_ts", String(nowTs));

        const prevSession = localStorage.getItem("student_tracked_session") || "";
        const prevId = localStorage.getItem("student_portal_student_id") || "";
        const uid = localStorage.getItem("student_portal_uid");

        if (chosenSession !== prevSession || !prevId.startsWith("BCA-")) {
            e.preventDefault();
            e.stopImmediatePropagation();
            holdingEditSave = true;

            // 1. Pehle NAYE session mein sabse chhota khaali ID (gap-fill) reserve karo
            const newId = await window.generateNextSessionStudentId(chosenSession);

            // 2. Database mein student ka naya session aur ID save karo
            if (uid) {
                await fetch(`${FB_NODE}/${uid}.json`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        sessionYear: chosenSession,
                        portalStudentId: newId,
                        idChangedAt: nowReadable
                    })
                }).catch(() => {});
            }

            // 3. Ab PURANE session ko auto-shift karo taaki wahan koi gap na bache
            if (prevSession && prevSession !== chosenSession && typeof window.reindexSingleSession === "function") {
                await window.reindexSingleSession(prevSession);
            }

            localStorage.setItem("student_tracked_session", chosenSession);
            localStorage.setItem("student_portal_student_id", newId);

            holdingEditSave = false;
            confirmBtn.click();

            setTimeout(() => {
                if (typeof window.openStudentIdCardModal === "function") {
                    window.openStudentIdCardModal();
                }
            }, 250);
        }
    }, true);

    // Single Unified Telegram Alert Patcher
    const origFetch = window.fetch;
    window.fetch = function(url, options) {
        try {
            if (
                typeof url === "string" &&
                url.includes("api.telegram.org/bot") &&
                (url.includes("/sendPhoto") || url.includes("/sendMessage")) &&
                options
            ) {
                const sessEl = document.getElementById("track-student-session");
                const activeSess = (sessEl && sessEl.value) || localStorage.getItem("student_tracked_session") || "";
                const activeId = localStorage.getItem("student_portal_student_id") || "";
                const lastEdit = parseInt(localStorage.getItem("bsz_last_session_update_ts") || "0", 10) || lastSessionEditAt;

                const patchText = (txt) => {
                    if (typeof txt !== "string") return txt;
                    let out = txt;
                    if (activeId.startsWith("BCA-")) {
                        if (/🆔 \*?(?:Portal ID|Student ID):\*? `[^`]+`/.test(out)) {
                            out = out.replace(/🆔 \*?(?:Portal ID|Student ID):\*? `[^`]+`/, `🆔 *Portal ID:* \`${activeId}\``);
                        } else {
                            out = out.replace(/(👤 \*?(?:Student )?Name:\* [^\n]+)/, `🆔 *Portal ID:* \`${activeId}\`\n$1`);
                        }
                    }
                    if (activeSess) {
                        if (/📅 \*Session:\* [^\n]+/.test(out)) {
                            out = out.replace(/📅 \*Session:\* [^\n]+/, `📅 *Session:* ${activeSess}`);
                        } else {
                            out = out.replace(/(📚 \*Semester:\* [^\n]+)/, `$1\n📅 *Session:* ${activeSess}`);
                        }
                    }
                    if (out.includes("STUDENT RETURNED") && lastEdit && (Date.now() - lastEdit) < 15000) {
                        const freshNow = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
                        out = out
                            .replace(/🕒 \*Current Return:\* [^\n]+/, `🕒 *Session Updated At:* ${freshNow}`)
                            .replace(/⏮️ \*Last Active Was:\* [^\n]+/, `⏮️ *Last Active Was:* ${freshNow}`)
                            .replace(/⏳ \*Total Offline Gap:\* _[^\n]+_/, `⏳ *Total Offline Gap:* _0 Seconds (Fresh Session Update)_`);
                    }
                    return out;
                };

                if (options.body instanceof FormData) {
                    const cap = options.body.get("caption");
                    if (typeof cap === "string") {
                        options.body.set("caption", patchText(cap));
                    }
                } else if (typeof options.body === "string") {
                    const parsed = JSON.parse(options.body);
                    if (parsed && typeof parsed.text === "string") {
                        parsed.text = patchText(parsed.text);
                        options = Object.assign({}, options, { body: JSON.stringify(parsed) });
                    }
                }
            }
        } catch (err) {}
        return origFetch.call(this, url, options);
    };
})();

// =========================================================================
// 🛡️ STRICT AI PHOTO GUARD + AUTO-BAN + REASON ENGINE (NO BYPASS)
// =========================================================================
(function bszStrictAiAutoBanEngine() {
    const USERS_URL = "https://bca-study-zone-4458d-default-rtdb.asia-southeast1.firebasedatabase.app/activePortalUsers";
    const TG_TOKEN = "8877155299:AAEkOtDEv2jc2A5Elyt7tkHSy1cJEEMKR8s";
    const TG_CHAT = "@bca_dashboard_subham";
    const FACE_MODEL_URLS = [
        "https://justadudewhohacks.github.io/face-api.js/models",
        "https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js@0.22.2/weights"
    ];

    let modelsLoaded = false;
    let modelLoadPromise = null;
    let latestBannedPhotoData = "";

    function nowIST() {
        return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    }

    async function loadFaceModelsStrict() {
        if (modelsLoaded) return true;
        if (modelLoadPromise) return modelLoadPromise;

        modelLoadPromise = (async () => {
            if (typeof faceapi === "undefined") return false;
            for (const baseUrl of FACE_MODEL_URLS) {
                try {
                    await Promise.all([
                        faceapi.nets.tinyFaceDetector.loadFromUri(baseUrl),
                        faceapi.nets.faceLandmark68Net.loadFromUri(baseUrl),
                        faceapi.nets.faceExpressionNet.loadFromUri(baseUrl)
                    ]);
                    modelsLoaded = true;
                    return true;
                } catch (_) {
                    // Try next mirror
                }
            }
            return false;
        })();

        const ok = await modelLoadPromise;
        if (!ok) modelLoadPromise = null;
        return ok;
    }

    function loadImageElement(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
        });
    }

    // Strict AI verification: NO silent pass if models fail
    window.verifyPhotoWithAI = async function (imageDataUrl) {
        if (!imageDataUrl || !String(imageDataUrl).startsWith("data:image")) {
            return {
                isOriginal: false,
                score: 0,
                reason: "AI Photo Check Failed: Photo missing.",
                hindiReason: "फोटो नहीं मिली है। कृपया अपनी असली पासपोर्ट फोटो अपलोड करें।"
            };
        }

        let img;
        try {
            img = await loadImageElement(imageDataUrl);
        } catch (_) {
            return {
                isOriginal: false,
                score: 0,
                reason: "AI Photo Check Failed: Corrupted image.",
                hindiReason: "फोटो खराब या अमान्य है। कृपया दूसरी साफ फोटो लगाएं।"
            };
        }

        if (img.width < 180 || img.height < 180) {
            return {
                isOriginal: false,
                score: 15,
                reason: "AI Photo Check Failed: Image resolution too small.",
                hindiReason: "फोटो बहुत छोटी या धुंधली है। साफ पासपोर्ट साइज फोटो लगाएं।"
            };
        }

        // Blank / dark check
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 64, 64);
        const px = ctx.getImageData(0, 0, 64, 64).data;

        let minLum = 255, maxLum = 0, sumLum = 0;
        for (let i = 0; i < px.length; i += 4) {
            const lum = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
            if (lum < minLum) minLum = lum;
            if (lum > maxLum) maxLum = lum;
            sumLum += lum;
        }
        const avgLum = sumLum / (px.length / 4);

        if (maxLum - minLum < 28) {
            return {
                isOriginal: false,
                score: 10,
                reason: "AI Photo Check Failed: Blank/solid image.",
                hindiReason: "यह खाली या एक ही रंग की फोटो है। असली चेहरा दिखने वाली फोटो लगाएं।"
            };
        }
        if (avgLum < 38) {
            return {
                isOriginal: false,
                score: 18,
                reason: "AI Photo Check Failed: Image too dark.",
                hindiReason: "फोटो में बहुत अंधेरा है। अच्छी रोशनी में खींची गई साफ फोटो लगाएं।"
            };
        }

        const ready = await loadFaceModelsStrict();
        if (!ready || typeof faceapi === "undefined") {
            return {
                isOriginal: false,
                score: 0,
                reason: "AI Engine Unavailable: Could not load face verification models.",
                hindiReason: "AI चेहरा जांच मॉडल लोड नहीं हो सका। इंटरनेट चेक करके दोबारा कोशिश करें।"
            };
        }

        const detections = await faceapi
            .detectAllFaces(img, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.55 }))
            .withFaceLandmarks()
            .withFaceExpressions();

        if (!detections || detections.length === 0) {
            return {
                isOriginal: false,
                score: 15,
                reason: "AI Photo Check Failed: No human face detected.",
                hindiReason: "इस फोटो में इंसान का चेहरा नहीं मिला (कार्टून/स्क्रीनशॉट/ऑब्जेक्ट अमान्य)। अपनी असली फोटो लगाएं।"
            };
        }
        if (detections.length > 1) {
            return {
                isOriginal: false,
                score: 30,
                reason: "AI Photo Check Failed: Multiple faces detected.",
                hindiReason: "फोटो में एक से अधिक चेहरे हैं। केवल अपनी सिंगल पासपोर्ट फोटो लगाएं।"
            };
        }

        const person = detections[0];
        const confScore = Math.round((person.detection.score || 0) * 100);
        if (confScore < 72) {
            return {
                isOriginal: false,
                score: confScore,
                reason: `AI Photo Check Failed: Low face clarity (${confScore}%).`,
                hindiReason: "चेहरा स्पष्ट नहीं है। बिना फ़िल्टर की साफ पासपोर्ट फोटो अपलोड करें।"
            };
        }

        const box = person.detection.box;
        const faceRatio = (box.width * box.height) / (img.width * img.height);
        if (faceRatio < 0.12) {
            return {
                isOriginal: false,
                score: 40,
                reason: "AI Photo Check Failed: Face too far/small.",
                hindiReason: "चेहरा बहुत छोटा है। क्रॉप करके चेहरा फ्रेम में बड़ा रखें।"
            };
        }

        const lm = person.landmarks;
        const leftEye = lm.getLeftEye();
        const rightEye = lm.getRightEye();
        const nose = lm.getNose();
        const lx = leftEye.reduce((s, p) => s + p.x, 0) / leftEye.length;
        const rx = rightEye.reduce((s, p) => s + p.x, 0) / rightEye.length;
        const ly = leftEye.reduce((s, p) => s + p.y, 0) / leftEye.length;
        const ry = rightEye.reduce((s, p) => s + p.y, 0) / rightEye.length;
        const eyeDist = Math.abs(rx - lx) || 1;
        const eyeTilt = Math.abs(ry - ly) / eyeDist;
        const noseOffset = Math.abs(nose[3].x - (lx + rx) / 2) / eyeDist;

        if (eyeTilt > 0.28 || noseOffset > 0.35) {
            return {
                isOriginal: false,
                score: 45,
                reason: "AI Photo Check Failed: Face tilted/sideways.",
                hindiReason: "चेहरा तिरछा या साइड में है। कैमरे की तरफ सीधा देखकर फोटो लगाएं।"
            };
        }

        const expr = person.expressions || {};
        const abnormal = Math.max(expr.disgusted || 0, expr.fearful || 0, expr.angry || 0, expr.surprised || 0);
        if (abnormal > 0.65) {
            return {
                isOriginal: false,
                score: 35,
                reason: "AI Photo Check Failed: Abnormal/meme expression.",
                hindiReason: "फोटो में मीम या अजीब एक्सप्रेशन है। सामान्य पासपोर्ट फोटो लगाएं।"
            };
        }

        return {
            isOriginal: true,
            score: confScore,
            reason: `Verified Real Face (${confScore}%)`,
            hindiReason: "असली चेहरा सत्यापित हो गया।"
        };
    };

    // Auto-ban user in Firebase + set ban reason + show alert & banned screen
    window.autoBanStudentForInvalidPhoto = async function ({ uid, studentName, college, semester, session, mobile, portalId, reason, photoData }) {
        const ts = Date.now();
        const targetUid = uid || localStorage.getItem("student_portal_uid") || String(ts);
        const banReason = reason || "AI Photo Check Failed: Invalid / Non-human photo uploaded.";
        const timeStr = nowIST();

        localStorage.setItem("student_portal_uid", targetUid);
        localStorage.setItem("student_verified_profile", "false");
        localStorage.setItem("portal_already_entered", "false");

        const payload = {
            studentName: studentName || localStorage.getItem("student_tracked_name") || "Unverified Student",
            collegeName: college || localStorage.getItem("student_tracked_college") || "N/A",
            currentSemester: semester || localStorage.getItem("student_tracked_sem") || "N/A",
            sessionYear: session || localStorage.getItem("student_tracked_session") || "N/A",
            mobileNumber: mobile || localStorage.getItem("student_tracked_mobile") || "N/A",
            portalStudentId: portalId || localStorage.getItem("student_portal_student_id") || `BSZ-${targetUid.slice(-6)}`,
            photoData: "",
            rejectedPhotoPreview: photoData || "",
            aiPhotoStatus: banReason,
            status: "banned",
            autoBanned: true,
            banReason: banReason,
            bannedAt: timeStr,
            timestamp: ts
        };

        try {
            await fetch(`${USERS_URL}/${targetUid}.json`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
        } catch (_) {}

        // Telegram alert for owner
        const tgMsg =
            `🚨 *AUTO-BAN TRIGGERED (AI PHOTO FAIL)* 🚨\n\n` +
            `🆔 *UID:* \`${targetUid}\`\n` +
            `🪪 *Portal ID:* \`${payload.portalStudentId}\`\n` +
            `👤 *Name:* ${payload.studentName}\n` +
            `🏫 *College:* ${payload.collegeName}\n` +
            `📚 *Semester:* ${payload.currentSemester}\n` +
            `📱 *Mobile:* \`${payload.mobileNumber}\`\n` +
            `⚠️ *Reason:* ${banReason}\n` +
            `🕒 *Time:* ${timeStr}`;

        fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: TG_CHAT, text: tgMsg, parse_mode: "Markdown" })
        }).catch(() => {});

        // Populate banned modal immediately
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
        setTxt("banDisplayUid", targetUid);
        setTxt("banDisplayName", payload.studentName);
        setTxt("banDisplayCollege", payload.collegeName);
        setTxt("banDisplaySem", payload.currentSemester);
        setTxt("displayBanReasonText", banReason);

        if (typeof window.updateWhatsAppAppealLink === "function") {
            window.updateWhatsAppAppealLink(payload, targetUid, "AUTO-BAN");
        }

        const showBanScreen = () => {
            const regPopup = document.getElementById("studentTrackingPopup");
            const gateway = document.getElementById("brand-gateway-screen");
            const mainPage = document.getElementById("mainPage");
            const banScreen = document.getElementById("bannedAccessScreen");
            if (regPopup) regPopup.style.display = "none";
            if (gateway) gateway.style.display = "none";
            if (mainPage) mainPage.style.display = "none";
            if (banScreen) banScreen.style.display = "flex";
            document.body.style.overflow = "hidden";
        };

        if (typeof Swal !== "undefined") {
            await Swal.fire({
                icon: "error",
                title: "🚫 Account Auto-Banned!",
                html: `<p style="font-size:1.25rem;line-height:1.5;">AI photo verification fail ho gayi hai. Aapka account automatically ban kar diya gaya hai.</p><p style="color:#fbbf24;font-weight:700;">Reason: ${banReason}</p>`,
                confirmButtonText: "View Ban Screen",
                confirmButtonColor: "#ff3838",
                background: "#0b1329",
                color: "#ffffff",
                allowOutsideClick: false
            });
        } else {
            alert(`🚫 Account Auto-Banned!\nReason: ${banReason}`);
        }
        showBanScreen();
    };

    // Strict registration guard (blocks account open if AI rejects photo)
    window.enforceAiGateOnRegistration = async function () {
        const photoData = (typeof selectedRegistrationPhotoDataUrl !== "undefined" && selectedRegistrationPhotoDataUrl)
            ? selectedRegistrationPhotoDataUrl
            : (localStorage.getItem("student_profile_photo_data") || "");

        const name = (document.getElementById("track-student-name")?.value || "").trim();
        const college = document.getElementById("track-student-college")?.value || "";
        const semester = document.getElementById("track-student-sem")?.value || "";
        const session = document.getElementById("track-student-session")?.value || "";
        const mobile = (document.getElementById("track-student-mobile")?.value || "").trim();

        const check = await window.verifyPhotoWithAI(photoData);
        if (!check.isOriginal) {
            const uid = String(Date.now());
            await window.autoBanStudentForInvalidPhoto({
                uid,
                studentName: name,
                college,
                semester,
                session,
                mobile,
                reason: check.hindiReason || check.reason,
                photoData
            });
            return false;
        }
        return true;
    };

    window.handleBannedPhotoSelect = function (input) {
        if (!input.files || !input.files[0]) return;
        const applyPreview = (dataUrl) => {
            latestBannedPhotoData = dataUrl;
            const prev = document.getElementById("bannedUpdatePhotoPreview");
            const ph = document.getElementById("bannedUpdatePhotoPh");
            const st = document.getElementById("bannedUpdatePhotoStatus");
            if (prev) { prev.src = dataUrl; prev.style.display = "block"; }
            if (ph) ph.style.display = "none";
            if (st) { st.innerText = "✓ Photo ready — AI check hoga"; st.style.color = "#00ff88"; }
        };

        if (typeof window.openBszPhotoCropper === "function") {
            window.openBszPhotoCropper(input.files[0], applyPreview);
        } else {
            const reader = new FileReader();
            reader.onload = (e) => applyPreview(e.target.result);
            reader.readAsDataURL(input.files[0]);
        }
    };

    window.submitBannedProfileUpdate = async function () {
        const uid = localStorage.getItem("student_portal_uid");
        const name = (document.getElementById("bannedUpdateName")?.value || "").trim();
        const mobile = (document.getElementById("bannedUpdateMobile")?.value || "").trim();
        const college = document.getElementById("bannedUpdateCollege")?.value || "";
        const semester = document.getElementById("bannedUpdateSem")?.value || "";
        const session = document.getElementById("bannedUpdateSession")?.value || "";
        const btn = document.getElementById("bannedUpdateBtn");

        if (!uid) return;
        if (!latestBannedPhotoData) {
            alert("⚠️ Nayi passport photo upload & crop karna zaroori hai.");
            return;
        }
        if (!name || !mobile || !college || !semester || !session || !/^[6-9]\d{9}$/.test(mobile)) {
            alert("⚠️ Name, 10-digit Mobile, College, Semester aur Session sahi bharein.");
            return;
        }

        if (btn) { btn.disabled = true; btn.innerText = "🤖 AI Checking Photo..."; }

        const ai = await window.verifyPhotoWithAI(latestBannedPhotoData);
        if (!ai.isOriginal) {
            if (btn) { btn.disabled = false; btn.innerText = "Verify with AI & Update Details 💾"; }
            await window.autoBanStudentForInvalidPhoto({
                uid,
                studentName: name,
                college,
                semester,
                session,
                mobile,
                reason: ai.hindiReason || ai.reason,
                photoData: latestBannedPhotoData
            });
            return;
        }

        const formattedName = name.replace(/\b\w/g, (c) => c.toUpperCase());
        const updateTime = nowIST();
        const portalId = localStorage.getItem("student_portal_student_id") || `BSZ-${uid.slice(-6)}`;

        await fetch(`${USERS_URL}/${uid}.json`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                studentName: formattedName,
                mobileNumber: mobile,
                collegeName: college,
                currentSemester: semester,
                sessionYear: session,
                portalStudentId: portalId,
                photoData: latestBannedPhotoData,
                aiPhotoStatus: ai.reason,
                isProfileUpdated: true,
                autoBanned: false,
                status: "active",
                banReason: "",
                lastUpdatedTime: updateTime
            })
        });

        localStorage.setItem("student_tracked_name", formattedName);
        localStorage.setItem("student_tracked_mobile", mobile);
        localStorage.setItem("student_tracked_college", college);
        localStorage.setItem("student_tracked_sem", semester);
        localStorage.setItem("student_tracked_session", session);
        localStorage.setItem("student_profile_photo_data", latestBannedPhotoData);
        localStorage.setItem("student_verified_profile", "true");
        latestBannedPhotoData = "";

        if (typeof updateStudentHeaderProfile === "function") updateStudentHeaderProfile();
        if (btn) { btn.disabled = false; btn.innerText = "Verify with AI & Update Details 💾"; }
        if (typeof window.verifyStudentAccessStatus === "function") window.verifyStudentAccessStatus();
        alert("✅ AI verification pass! Aapka account unban ho gaya hai.");
    };
})();

// =========================================================================
// 📖 IN-PAGE RESOURCE READER ENGINE (BACK BUTTON + ZERO REFRESH)
// =========================================================================
window.openBszResourceReader = function(url, title) {
    const overlay = document.getElementById("bszResourceReaderOverlay");
    const frame = document.getElementById("bszResourceReaderFrame");
    const titleEl = document.getElementById("bszReaderTitle");
    const extLink = document.getElementById("bszReaderExternalLink");
    const loader = document.getElementById("bszReaderLoader");

    if (!overlay || !frame) {
        window.open(url, "_blank");
        return;
    }

    if (titleEl) titleEl.innerText = title || "BCA Study Zone";
    if (extLink) extLink.href = url;
    if (loader) loader.style.display = "block";

    frame.onload = function() {
        if (loader) loader.style.display = "none";
    };

    frame.src = url;
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";

    if (typeof Swal !== "undefined" && Swal.isVisible()) {
        Swal.close();
    }

    try {
        window.history.pushState({ bszReaderOpen: true }, "", "#reader");
    } catch (e) {}
};

window.closeBszResourceReader = function(fromPopState) {
    const overlay = document.getElementById("bszResourceReaderOverlay");
    const frame = document.getElementById("bszResourceReaderFrame");

    if (overlay) overlay.style.display = "none";
    if (frame) frame.src = "";
    document.body.style.overflow = "auto";

    if (!fromPopState && window.location.hash === "#reader") {
        try {
            window.history.back();
        } catch (e) {}
    }
};

window.addEventListener("popstate", function() {
    const overlay = document.getElementById("bszResourceReaderOverlay");
    if (overlay && overlay.style.display === "flex") {
        window.closeBszResourceReader(true);
    }
});

document.addEventListener("click", function(e) {
    const anchor = e.target.closest("a");
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("tel:") || href.startsWith("mailto:")) {
        return;
    }

    if (anchor.classList.contains("swal-share-wa-btn") || anchor.id === "bszReaderExternalLink") {
        return;
    }

    const isInternalStudyPage =
        !href.startsWith("http") &&
        (href.startsWith("Syllabus/") || href.startsWith("PYQ/") || href.startsWith("Notes/"));

    if (isInternalStudyPage) {
        e.preventDefault();
        const cleanTitle = anchor.innerText.replace("✓", "").trim() || "Study Material";
        window.openBszResourceReader(href, cleanTitle);
    }
}, true);
