const API_BASE = "/api";

// ==========================================
// 0. TRILINGUAL I18N TRANSLATIONS (SI / TA / EN)
// ==========================================
const TRANSLATIONS = {
    en: {
        app_subtitle: "AI-Powered Urban Infrastructure Reporting System for Sri Lanka",
        tab_login: "Sign In",
        tab_register: "Register",
        lbl_email: "Email Address",
        lbl_password: "Password",
        btn_signin: "Sign In to Portal",
        lbl_fullname: "Full Name",
        lbl_phone: "Phone Number",
        lbl_role: "Account Role",
        role_citizen: "Citizen (පුරවැසියා)",
        role_officer: "Field Officer (නිලධාරී)",
        role_admin: "Municipal Admin (පරිපාලක)",
        lbl_dept: "Sri Lankan Authority / Department",
        btn_register: "Create Account",
        badge_citizen: "Citizen Portal",
        btn_logout: "Logout",
        rep_heading: "Report an Infrastructure Issue",
        rep_sub: "Upload a photo — our MobileNetV2 AI will auto-classify & route it to the relevant Sri Lankan authority.",
        lbl_issue_title: "Issue Title",
        ph_title: "e.g., Deep pothole near Vavuniya Bus Stand",
        lbl_desc: "Description",
        ph_desc: "Briefly describe severity or nearby landmarks...",
        lbl_photo: "Evidence Photo (AI Analysis)",
        lbl_gps: "Pin GPS Location on Map",
        btn_my_gps: "📍 Use My GPS",
        ph_landmark: "Street / City (e.g., Colombo, Kandy, Vavuniya)",
        btn_submit_ai: "Submit & Run AI Detection",
        btn_analyzing: "Analyzing Image with MobileNetV2 AI...",
        ai_complete: "AI Analysis Complete",
        ai_det_cat: "Detected Category:",
        ai_routed: "Routed Authority:",
        ai_priority: "Priority Level:",
        my_reports: "My Reported Issues",
        btn_refresh: "Refresh List",
        no_reports: "No issues reported yet. Submit your first report on the left!",
        stat_total: "Total Reports",
        stat_pending: "Pending Review",
        stat_duplicates: "AI Duplicate Flags",
        stat_resolved: "Resolved Issues",
        opt_all_status: "All Statuses",
        opt_all_cat: "All AI Categories",
        btn_refresh_data: "Refresh Data",
        btn_assign: "Assign Officer",
        btn_mark_res: "Mark as Resolved",
        modal_resolve_title: "Mark Issue as Resolved",
        lbl_res_notes: "Resolution Notes",
        lbl_proof_photo: "Upload Proof Photo",
        btn_cancel: "Cancel",
        btn_confirm_res: "Confirm Resolution"
    },
    si: {
        app_subtitle: "AI තාක්ෂණයෙන් බලගැන්වූ ශ්‍රී ලංකා නාගරික යටිතල පහසුකම් වාර්තාකරණ පද්ධතිය",
        tab_login: "පිවිසෙන්න",
        tab_register: "ලියාපදිංචි වන්න",
        lbl_email: "විද්‍යුත් තැපෑල (Email)",
        lbl_password: "මුරපදය (Password)",
        btn_signin: "පද්ධතියට පිවිසෙන්න",
        lbl_fullname: "සම්පූර්ණ නම",
        lbl_phone: "දුරකථන අංකය",
        lbl_role: "භූමිකාව (Role)",
        role_citizen: "පුරවැසියා (Citizen)",
        role_officer: "ක්ෂේත්‍ර නිලධාරී (Officer)",
        role_admin: "නාගරික පරිපාලක (Admin)",
        lbl_dept: "අයත් ආයතනය / දෙපාර්තමේන්තුව",
        btn_register: "ගිණුමක් සාදන්න",
        badge_citizen: "පුරවැසි ද්වාරය",
        btn_logout: "ඉවත් වන්න",
        rep_heading: "යටිතල පහසුකම් ගැටලුවක් වාර්තා කරන්න",
        rep_sub: "ඡායාරූපයක් උඩුගත කරන්න — අපගේ MobileNetV2 AI මගින් එය අදාළ ආයතනයට ස්වයංක්‍රීයව යොමු කරනු ඇත.",
        lbl_issue_title: "ගැටලුවේ මාතෘකාව",
        ph_title: "උදා: ප්‍රධාන බස් නැවතුම අසල මාර්ගයේ වළක්",
        lbl_desc: "විස්තරය",
        ph_desc: "ගැටලුව පිළිබඳ කෙටි විස්තරයක් ඇතුළත් කරන්න...",
        lbl_photo: "සාක්ෂි ඡායාරූපය (AI විශ්ලේෂණය සඳහා)",
        lbl_gps: "සිතියමේ GPS ස්ථානය ලකුණු කරන්න",
        btn_my_gps: "📍 මගේ ස්ථානය ලබාගන්න",
        ph_landmark: "මාර්ගය / නගරය (උදා: කොළඹ, මහනුවර, වවුනියාව)",
        btn_submit_ai: "යොමු කර AI පරීක්ෂාව අරඹන්න",
        btn_analyzing: "MobileNetV2 AI මගින් ඡායාරූපය පරීක්ෂා කරමින් පවතී...",
        ai_complete: "AI විශ්ලේෂණය සම්පූර්ණයි",
        ai_det_cat: "හඳුනාගත් කාණ්ඩය:",
        ai_routed: "යොමු කළ ආයතනය:",
        ai_priority: "ප්‍රමුඛතා මට්ටම:",
        my_reports: "මා වාර්තා කළ ගැටලු",
        btn_refresh: "යාවත්කාලීන කරන්න",
        no_reports: "තවමත් ගැටලු වාර්තා කර නොමැත. වම් පසින් ඔබේ පළමු වාර්තාව යොමු කරන්න!",
        stat_total: "මුළු වාර්තා",
        stat_pending: "විමර්ශනයට ඇති",
        stat_duplicates: "AI අනුපිටපත් (Duplicates)",
        stat_resolved: "විසඳන ලද ගැටලු",
        opt_all_status: "සියලුම තත්ත්වයන්",
        opt_all_cat: "සියලුම AI කාණ්ඩ",
        btn_refresh_data: "දත්ත යාවත්කාලීන කරන්න",
        btn_assign: "නිලධාරියෙකු පවරන්න",
        btn_mark_res: "විසඳූ බවට සලකුණු කරන්න",
        modal_resolve_title: "ගැටලුව විසඳූ බව තහවුරු කරන්න",
        lbl_res_notes: "විසඳුම් සටහන්",
        lbl_proof_photo: "සාක්ෂි ඡායාරූපය උඩුගත කරන්න",
        btn_cancel: "අවලංගු කරන්න",
        btn_confirm_res: "විසඳුම තහවුරු කරන්න"
    },
    ta: {
        app_subtitle: "AI தொழில்நுட்பத்தால் இயங்கும் இலங்கை நகர்ப்புற உள்கட்டமைப்பு புகார் அமைப்பு",
        tab_login: "உள்நுழைக",
        tab_register: "பதிவு செய்க",
        lbl_email: "மின்னஞ்சல் முகவரி",
        lbl_password: "கடவுச்சொல்",
        btn_signin: "போர்ட்டலில் உள்நுழைக",
        lbl_fullname: "முழு பெயர்",
        lbl_phone: "தொலைபேசி எண்",
        lbl_role: "பங்கு (Role)",
        role_citizen: "குடிமகன் (Citizen)",
        role_officer: "கள அதிகாரி (Officer)",
        role_admin: "நகராட்சி நிர்வாகி (Admin)",
        lbl_dept: "அதிகாரி துறை / நிறுவனம்",
        btn_register: "கணக்கை உருவாக்கவும்",
        badge_citizen: "குடிமக்கள் போர்ட்டல்",
        btn_logout: "வெளியேறு",
        rep_heading: "உள்கட்டமைப்பு சிக்கலைப் புகாரளிக்கவும்",
        rep_sub: "புகைப்படத்தைப் பதிவேற்றவும் — எங்கள் MobileNetV2 AI தானாகவே வகைப்படுத்தி உரிய நிறுவனத்திற்கு அனுப்பும்.",
        lbl_issue_title: "சிக்கலின் தலைப்பு",
        ph_title: "உதா: வவுனியா பேருந்து நிலையம் அருகே சாலையில் பள்ளம்",
        lbl_desc: "விளக்கம்",
        ph_desc: "சிக்கல் குறித்த சுருக்கமான விளக்கம்...",
        lbl_photo: "ஆதாரப் புகைப்படம் (AI பகுப்பாய்வு)",
        lbl_gps: "வரைபடத்தில் GPS இடத்தைக் குறிக்கவும்",
        btn_my_gps: "📍 எனது GPS இடத்தைப் பயன்படுத்து",
        ph_landmark: "தெரு / நகரம் (உதா: கொழும்பு, கண்டி, வவுனியா)",
        btn_submit_ai: "சமர்ப்பித்து AI ஆய்வை இயக்கவும்",
        btn_analyzing: "MobileNetV2 AI மூலம் புகைப்படம் பகுப்பாய்வு செய்யப்படுகிறது...",
        ai_complete: "AI பகுப்பாய்வு முடிந்தது",
        ai_det_cat: "கண்டறியப்பட்ட வகை:",
        ai_routed: "அனுப்பப்பட்ட நிறுவனம்:",
        ai_priority: "முன்னுரிமை நிலை:",
        my_reports: "நான் புகாரளித்த சிக்கல்கள்",
        btn_refresh: "புதுப்பிக்கவும்",
        no_reports: "இதுவரை எந்தப் புகாரும் இல்லை. இடதுபுறத்தில் உங்கள் முதல் புகாரைச் சமர்ப்பிக்கவும்!",
        stat_total: "மொத்த புகார்கள்",
        stat_pending: "நிலுவையில் உள்ளவை",
        stat_duplicates: "AI நகல் புகார்கள்",
        stat_resolved: "தீர்க்கப்பட்ட சிக்கல்கள்",
        opt_all_status: "அனைத்து நிலைகளும்",
        opt_all_cat: "அனைத்து AI வகைகளும்",
        btn_refresh_data: "தரவைப் புதுப்பிக்கவும்",
        btn_assign: "அதிகாரியை நியமிக்கவும்",
        btn_mark_res: "தீர்க்கப்பட்டதாகக் குறிக்கவும்",
        modal_resolve_title: "சிக்கல் தீர்க்கப்பட்டதை உறுதிப்படுத்தவும்",
        lbl_res_notes: "தீர்வு குறிப்புகள்",
        lbl_proof_photo: "ஆதாரப் புகைப்படத்தைப் பதிவேற்றவும்",
        btn_cancel: "ரத்து செய்",
        btn_confirm_res: "தீர்வை உறுதிப்படுத்து"
    }
};

function getLang() {
    return localStorage.getItem("civiclink_lang") || "si";
}

function setLanguage(lang) {
    localStorage.setItem("civiclink_lang", lang);
    applyLanguage();
    if (document.getElementById("citizen-complaints-list")) loadCitizenComplaints();
    if (document.getElementById("admin-complaints-grid")) loadAdminComplaints();
    if (document.getElementById("officer-complaints-grid")) loadOfficerComplaints();
}

function applyLanguage() {
    const lang = getLang();
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.si;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key]) el.placeholder = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
        const isActive = btn.getAttribute("data-lang-btn") === lang;
        btn.className = isActive
            ? "lang-btn px-3 py-1 text-xs font-semibold rounded-xl bg-[#8D153A] text-amber-300 border border-amber-400/50 transition shadow"
            : "lang-btn px-3 py-1 text-xs font-semibold rounded-xl text-slate-400 hover:text-white transition";
    });
}

// Helper for Base64 & legacy image URLs
function getImageSrc(url) {
    if (!url) return "";
    return url.startsWith("data:") ? url : `${API_BASE}${url}`;
}

// ==========================================
// 1. AUTHENTICATION (index.html)
// ==========================================
function switchTab(tab) {
    const loginForm = document.getElementById("login-form");
    const regForm = document.getElementById("register-form");
    const tabLogin = document.getElementById("tab-login");
    const tabReg = document.getElementById("tab-register");

    if (tab === "login") {
        loginForm.classList.remove("hidden");
        regForm.classList.add("hidden");
        tabLogin.className = "py-2 text-xs font-semibold rounded-lg bg-[#8D153A] text-white transition";
        tabReg.className = "py-2 text-xs font-semibold rounded-lg text-slate-400 hover:text-white transition";
    } else {
        loginForm.classList.add("hidden");
        regForm.classList.remove("hidden");
        tabReg.className = "py-2 text-xs font-semibold rounded-lg bg-[#00534E] text-white transition";
        tabLogin.className = "py-2 text-xs font-semibold rounded-lg text-slate-400 hover:text-white transition";
    }
}

function toggleDeptField() {
    const roleEl = document.getElementById("reg-role");
    const deptDiv = document.getElementById("dept-container");
    if (!roleEl || !deptDiv) return;
    deptDiv.classList.toggle("hidden", roleEl.value !== "officer");
}

function showAlert(msg, isError = true) {
    const box = document.getElementById("auth-alert");
    if (!box) return;

    if (Array.isArray(msg)) {
        box.textContent = msg.map(err => `${err.loc[err.loc.length - 1]}: ${err.msg}`).join(" | ");
    } else if (typeof msg === "object" && msg !== null) {
        box.textContent = JSON.stringify(msg);
    } else {
        box.textContent = msg;
    }

    box.className = `mb-4 p-3 rounded-xl text-xs ${isError ? "bg-red-500/20 text-red-300 border border-red-500/40" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"}`;
    box.classList.remove("hidden");
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (!res.ok) {
                showAlert(data.detail || "Login failed", true);
                return;
            }

            localStorage.setItem("civiclink_token", data.access_token);
            localStorage.setItem("civiclink_user", JSON.stringify(data.user));

            // Role-based redirect
            if (data.user.role === "citizen") {
                window.location.href = "citizen.html";
            } else if (data.user.role === "officer") {
                window.location.href = "officer.html";
            } else {
                window.location.href = "admin.html";
            }
        } catch (err) {
            showAlert(err.message || "Network error", true);
        }
    });
}

const registerForm = document.getElementById("register-form");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
            full_name: document.getElementById("reg-name").value,
            email: document.getElementById("reg-email").value,
            phone: document.getElementById("reg-phone").value,
            role: "citizen",
            department: null,
            password: document.getElementById("reg-password").value
        };

        try {
            const res = await fetch(`${API_BASE}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok) {
                showAlert(data.detail || "Registration failed", true);
                return;
            }

            showAlert("Account created! Please sign in now.", false);
            switchTab("login");
        } catch (err) {
            showAlert(err.message || "Network error", true);
        }
    });
}

function logout() {
    localStorage.removeItem("civiclink_token");
    localStorage.removeItem("civiclink_user");
    window.location.href = "index.html";
}

// ==========================================
// 2. CITIZEN PORTAL (citizen.html)
// ==========================================
let map, marker;

function initCitizenPortal() {
    const user = JSON.parse(localStorage.getItem("civiclink_user"));
    if (!user) return (window.location.href = "index.html");

    document.getElementById("user-greeting").textContent = `${user.full_name} (ID: #${user.user_id})`;

    const googleStreets = L.tileLayer("https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
        maxZoom: 20,
        subdomains: ["mt0", "mt1", "mt2", "mt3"],
        attribution: "© Google Maps"
    });

    const googleHybrid = L.tileLayer("https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}", {
        maxZoom: 20,
        subdomains: ["mt0", "mt1", "mt2", "mt3"],
        attribution: "© Google Maps"
    });

    map = L.map("map", {
        center: [6.9271, 79.8612],
        zoom: 14,
        layers: [googleStreets]
    });

    L.control.layers({
        "Google Streets": googleStreets,
        "Google Satellite": googleHybrid
    }).addTo(map);

    marker = L.marker([6.9271, 79.8612], { draggable: true }).addTo(map);

    map.on("click", (e) => {
        updatePin(e.latlng.lat, e.latlng.lng);
    });
    marker.on("dragend", () => {
        const pos = marker.getLatLng();
        updatePin(pos.lat, pos.lng);
    });

    const searchInput = document.getElementById("comp-loc-search");
    if (searchInput) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                searchLocation();
            }
        });
    }

    loadCitizenComplaints();
}

function updatePin(lat, lng) {
    marker.setLatLng([lat, lng]);
    document.getElementById("comp-lat").value = lat.toFixed(6);
    document.getElementById("comp-lng").value = lng.toFixed(6);
}

function getCurrentLocation() {
    if (!navigator.geolocation) return alert("Geolocation not supported");
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude } = pos.coords;
            map.setView([latitude, longitude], 16);
            updatePin(latitude, longitude);
        },
        (err) => {
            alert("GPS location ලබාගත නොහැක: " + err.message + ". කරුණාකර පහළින් ස්ථානය Search කරන්න.");
        }
    );
}

async function searchLocation() {
    const searchInput = document.getElementById("comp-loc-search") || document.getElementById("comp-loc-text");
    const statusEl = document.getElementById("loc-search-status");
    const query = searchInput ? searchInput.value.trim() : "";

    if (!query) {
        if (statusEl) statusEl.textContent = "කරුණාකර තැනක නමක් type කරන්න (උදා: Vavuniya, Kandy, Colombo).";
        return;
    }

    if (statusEl) statusEl.textContent = "Searching location...";

    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=lk&limit=1`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data || data.length === 0) {
            if (statusEl) statusEl.textContent = "Location එක හොයාගන්න බැරි වුණා. වෙනත් නමක් try කරන්න.";
            return;
        }

        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        const displayName = data[0].display_name;

        map.setView([lat, lon], 15);
        updatePin(lat, lon);

        const locTextInput = document.getElementById("comp-loc-text");
        if (locTextInput) locTextInput.value = displayName;

        if (statusEl) statusEl.textContent = `✅ Selected: ${displayName}`;
    } catch (error) {
        if (statusEl) statusEl.textContent = "Search කරද්දී error එකක් ආවා. ආයෙත් try කරන්න.";
        console.error(error);
    }
}

function previewImage(event) {
    const img = document.getElementById("image-preview");
    img.src = URL.createObjectURL(event.target.files[0]);
    img.classList.remove("hidden");
}

const complaintForm = document.getElementById("complaint-form");
if (complaintForm) {
    initCitizenPortal();

    complaintForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const dict = TRANSLATIONS[getLang()];
        const user = JSON.parse(localStorage.getItem("civiclink_user"));
        const btn = document.getElementById("submit-btn");
        btn.disabled = true;
        btn.textContent = dict.btn_analyzing;

        const formData = new FormData();
        formData.append("citizen_id", user.user_id);
        formData.append("title", document.getElementById("comp-title").value);
        formData.append("description", document.getElementById("comp-desc").value);
        formData.append("latitude", document.getElementById("comp-lat").value);
        formData.append("longitude", document.getElementById("comp-lng").value);
        formData.append("location_text", document.getElementById("comp-loc-text").value);
        formData.append("image", document.getElementById("comp-image").files[0]);

        try {
            const res = await fetch(`${API_BASE}/complaints/`, {
                method: "POST",
                body: formData
            });
            const data = await res.json();
            if (!res.ok) {
                const errMsg = Array.isArray(data.detail)
                    ? data.detail.map(d => `${d.loc[d.loc.length - 1]}: ${d.msg}`).join(" | ")
                    : (data.detail || "Submission failed");
                throw new Error(errMsg);
            }

            document.getElementById("ai-result-box").classList.remove("hidden");
            document.getElementById("res-category").textContent = data.ai_category.replace("_", " ");
            document.getElementById("res-confidence").textContent = `${data.ai_confidence}% Confidence`;
            document.getElementById("res-dept").textContent = data.recommended_department;
            document.getElementById("res-priority").textContent = data.priority;

            const dupBanner = document.getElementById("res-duplicate-banner");
            if (data.is_duplicate) {
                dupBanner.textContent = `⚠️ Duplicate Alert: Similar issue already reported (Complaint #${data.duplicate_of_id}) within 50m radius.`;
                dupBanner.classList.remove("hidden");
            } else {
                dupBanner.classList.add("hidden");
            }

            complaintForm.reset();
            document.getElementById("image-preview").classList.add("hidden");
            const statusEl = document.getElementById("loc-search-status");
            if (statusEl) statusEl.textContent = "";
            loadCitizenComplaints();
        } catch (err) {
            alert(err.message);
        } finally {
            btn.disabled = false;
            btn.textContent = dict.btn_submit_ai;
        }
    });
}

async function loadCitizenComplaints() {
    const dict = TRANSLATIONS[getLang()];
    const user = JSON.parse(localStorage.getItem("civiclink_user"));
    const container = document.getElementById("citizen-complaints-list");
    if (!container) return;

    const res = await fetch(`${API_BASE}/complaints/`);
    const all = await res.json();
    const mine = all.filter(c => c.citizen_id === user.user_id);

    if (mine.length === 0) {
        container.innerHTML = `<p class="text-sm text-slate-500">${dict.no_reports}</p>`;
        return;
    }

    container.innerHTML = mine.map(c => `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex gap-4">
            <img src="${getImageSrc(c.image_url)}" class="w-28 h-28 object-cover rounded-xl bg-slate-800 shrink-0">
            <div class="flex-1 space-y-1">
                <div class="flex justify-between items-start">
                    <h3 class="font-bold text-sm">${c.title}</h3>
                    <span class="text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColor(c.status)}">${c.status}</span>
                </div>
                <p class="text-xs text-slate-400">${c.description || ""}</p>
                <div class="flex flex-wrap gap-2 pt-2">
                    <span class="text-[11px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md uppercase font-semibold">
                        AI: ${c.ai_category.replace("_", " ")} (${c.ai_confidence}%)
                    </span>
                    <span class="text-[11px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md">
                        ${c.recommended_department}
                    </span>
                    ${c.is_duplicate ? `<span class="text-[11px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-md">Duplicate of #${c.duplicate_of_id}</span>` : ""}
                </div>
            </div>
        </div>
    `).join("");
}

// ==========================================
// 3. MUNICIPAL ADMIN DASHBOARD (admin.html)
// ==========================================
let cachedOfficers = [];

const adminGrid = document.getElementById("admin-complaints-grid");
if (adminGrid) {
    const user = JSON.parse(localStorage.getItem("civiclink_user"));
    if (!user) window.location.href = "index.html";
    else if (user.role === "citizen") window.location.href = "citizen.html";
    else if (user.role === "officer") window.location.href = "officer.html";

    document.getElementById("user-greeting").textContent = `${user.full_name} (${user.role.toUpperCase()})`;
    document.getElementById("role-badge").textContent = user.role;

    const usersSection = document.getElementById("manage-users-section");
    if (usersSection) usersSection.classList.remove("hidden");

    // Load officers first so dropdowns are populated when complaints render
    loadAdminUsers().then(() => loadAdminComplaints());
}

async function loadAdminComplaints() {
    const dict = TRANSLATIONS[getLang()];
    const status = document.getElementById("filter-status").value;
    const category = document.getElementById("filter-category").value;

    let url = `${API_BASE}/complaints/?`;
    if (status) url += `status=${status}&`;
    if (category) url += `category=${category}`;

    const res = await fetch(url);
    const complaints = await res.json();

    document.getElementById("stat-total").textContent = complaints.length;
    document.getElementById("stat-pending").textContent = complaints.filter(c => c.status === "Pending").length;
    document.getElementById("stat-duplicates").textContent = complaints.filter(c => c.is_duplicate).length;
    document.getElementById("stat-resolved").textContent = complaints.filter(c => c.status === "Resolved").length;

    adminGrid.innerHTML = complaints.map(c => {
        const assignedOfficer = cachedOfficers.find(o => o.user_id === c.assigned_officer_id);
        return `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div class="relative">
                <img src="${getImageSrc(c.image_url)}" class="w-full h-44 object-cover bg-slate-800">
                <span class="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-semibold ${statusColor(c.status)}">
                    ${c.status}
                </span>
                ${c.is_duplicate ? `<span class="absolute top-3 left-3 text-xs bg-purple-600 text-white px-2.5 py-1 rounded-full font-semibold">Duplicate #${c.duplicate_of_id}</span>` : ""}
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                    <div class="flex justify-between items-center text-xs text-amber-400 font-semibold uppercase mb-1">
                        <span>${c.ai_category.replace("_", " ")} (${c.ai_confidence}%)</span>
                        <span class="${c.priority === 'High' ? 'text-red-400' : 'text-amber-300'}">${c.priority} Priority</span>
                    </div>
                    <h3 class="font-bold text-base">#${c.complaint_id} - ${c.title}</h3>
                    <p class="text-xs text-slate-400 mt-1">${c.recommended_department}</p>
                    <p class="text-[11px] text-slate-500 mt-1">📍 GPS: ${c.latitude}, ${c.longitude}</p>
                    ${assignedOfficer ? `<p class="text-[11px] text-blue-300 mt-1">👤 Assigned: ${assignedOfficer.full_name} (${assignedOfficer.department || 'General'})</p>` : ""}
                </div>

                <div class="pt-3 border-t border-slate-800 space-y-2">
                    ${c.status === "Pending" ? `
                        <div class="flex gap-2">
                            <select id="officer-input-${c.complaint_id}"
                                class="flex-1 min-w-0 px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white">
                                <option value="">Select Officer...</option>
                                ${cachedOfficers.map(o => `
                                    <option value="${o.user_id}">${o.full_name} (${o.department || 'General'})</option>
                                `).join("")}
                            </select>
                            <button onclick="assignOfficer(${c.complaint_id})"
                                class="px-3 py-1.5 bg-[#8D153A] hover:bg-[#a81945] rounded-lg text-xs font-semibold shrink-0">
                                ${dict.btn_assign}
                            </button>
                        </div>
                    ` : ""}

                    ${c.status !== "Resolved" ? `
                        <button onclick="openResolveModal(${c.complaint_id})"
                            class="w-full py-1.5 bg-[#00534E]/40 hover:bg-[#00534E] text-emerald-200 hover:text-white border border-emerald-500/40 rounded-lg text-xs font-semibold transition">
                            ${dict.btn_mark_res}
                        </button>
                    ` : `
                        <p class="text-xs text-emerald-400">✅ Resolved: ${c.resolution_notes || ""}</p>
                    `}
                </div>
            </div>
        </div>
    `}).join("");
}

async function assignOfficer(complaintId) {
    const officerId = document.getElementById(`officer-input-${complaintId}`).value;
    if (!officerId) return alert("Please select a Field Officer from the dropdown.");

    const token = localStorage.getItem("civiclink_token");
    const formData = new FormData();
    formData.append("officer_id", officerId);

    const res = await fetch(`${API_BASE}/complaints/${complaintId}/assign`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${token}` },
        body: formData
    });
    if (res.ok) {
        loadAdminComplaints();
    } else {
        const err = await res.json();
        alert(err.detail || "Failed to assign officer");
    }
}

// ==========================================
// 4. FIELD OFFICER PORTAL (officer.html)
// ==========================================
const officerGrid = document.getElementById("officer-complaints-grid");
if (officerGrid) {
    const user = JSON.parse(localStorage.getItem("civiclink_user"));
    if (!user) window.location.href = "index.html";
    else if (user.role === "citizen") window.location.href = "citizen.html";
    else if (user.role === "admin") window.location.href = "admin.html";

    document.getElementById("user-greeting").textContent = `${user.full_name} (ID: #${user.user_id})`;
    const deptLabel = document.getElementById("officer-dept-label");
    if (deptLabel) deptLabel.textContent = `Department: ${user.department || 'General'} • ක්ෂේත්‍ර නිලධාරී ද්වාරය`;

    loadOfficerComplaints();
}

async function loadOfficerComplaints() {
    const dict = TRANSLATIONS[getLang()];
    const user = JSON.parse(localStorage.getItem("civiclink_user"));
    const grid = document.getElementById("officer-complaints-grid");
    if (!grid) return;

    const res = await fetch(`${API_BASE}/complaints/`);
    const all = await res.json();

    // Filter only issues assigned to this officer
    const myTasks = all.filter(c => c.assigned_officer_id === user.user_id);

    document.getElementById("off-stat-total").textContent = myTasks.length;
    document.getElementById("off-stat-active").textContent = myTasks.filter(c => c.status !== "Resolved").length;
    document.getElementById("off-stat-resolved").textContent = myTasks.filter(c => c.status === "Resolved").length;

    if (myTasks.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-sm">
            No issues assigned to you yet. Check back after the Municipal Admin assigns a task!
        </div>`;
        return;
    }

    grid.innerHTML = myTasks.map(c => `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div class="relative">
                <img src="${getImageSrc(c.image_url)}" class="w-full h-44 object-cover bg-slate-800">
                <span class="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-semibold ${statusColor(c.status)}">
                    ${c.status}
                </span>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                    <div class="flex justify-between items-center text-xs text-amber-400 font-semibold uppercase mb-1">
                        <span>${c.ai_category.replace("_", " ")} (${c.ai_confidence}%)</span>
                        <span class="${c.priority === 'High' ? 'text-red-400' : 'text-amber-300'}">${c.priority} Priority</span>
                    </div>
                    <h3 class="font-bold text-base">#${c.complaint_id} - ${c.title}</h3>
                    <p class="text-xs text-slate-400 mt-1">${c.description || ""}</p>
                    <p class="text-[11px] text-slate-500 mt-1">📍 GPS: ${c.latitude}, ${c.longitude}</p>
                </div>

                <div class="pt-3 border-t border-slate-800">
                    ${c.status !== "Resolved" ? `
                        <button onclick="openResolveModal(${c.complaint_id})"
                            class="w-full py-2 bg-[#00534E] hover:bg-[#006b65] text-white rounded-lg text-xs font-semibold transition">
                            ${dict.btn_mark_res}
                        </button>
                    ` : `
                        <p class="text-xs text-emerald-400">✅ Resolved: ${c.resolution_notes || ""}</p>
                    `}
                </div>
            </div>
        </div>
    `).join("");
}

// ==========================================
// 5. SHARED RESOLVE MODAL
// ==========================================
function openResolveModal(compId) {
    document.getElementById("resolve-comp-id").value = compId;
    document.getElementById("resolve-modal").classList.remove("hidden");
}

function closeResolveModal() {
    document.getElementById("resolve-modal").classList.add("hidden");
}

async function submitResolution() {
    const compId = document.getElementById("resolve-comp-id").value;
    const notes = document.getElementById("resolve-notes").value;
    const proofFile = document.getElementById("resolve-proof").files[0];

    if (!notes || !proofFile) return alert("Please enter notes and upload a proof image.");

    const token = localStorage.getItem("civiclink_token");
    const formData = new FormData();
    formData.append("resolution_notes", notes);
    formData.append("proof_image", proofFile);

    const res = await fetch(`${API_BASE}/complaints/${compId}/resolve`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${token}` },
        body: formData
    });
    if (res.ok) {
        closeResolveModal();
        if (document.getElementById("admin-complaints-grid")) loadAdminComplaints();
        if (document.getElementById("officer-complaints-grid")) loadOfficerComplaints();
    } else {
        const err = await res.json();
        alert(err.detail || "Failed to resolve complaint");
    }
}

// ==========================================
// 6. ADMIN USER MANAGEMENT PANEL
// ==========================================
async function loadAdminUsers() {
    const tbody = document.getElementById("admin-users-tbody");
    if (!tbody) return;

    const token = localStorage.getItem("civiclink_token");
    try {
        const res = await fetch(`${API_BASE}/auth/users`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (!res.ok) return;
        const users = await res.json();

        // Cache officers for the Assign Officer dropdown
        cachedOfficers = users.filter(u => u.role === "officer");

        tbody.innerHTML = users.map(u => `
            <tr class="hover:bg-slate-800/40">
                <td class="px-3 py-2 font-mono text-slate-400">#${u.user_id}</td>
                <td class="px-3 py-2 font-semibold text-white">${u.full_name}</td>
                <td class="px-3 py-2">${u.email}</td>
                <td class="px-3 py-2">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                        u.role === 'admin' ? 'bg-red-500/20 text-red-300' :
                        u.role === 'officer' ? 'bg-blue-500/20 text-blue-300' :
                        'bg-slate-700 text-slate-300'
                    }">${u.role}${u.department ? ` (${u.department})` : ''}</span>
                </td>
                <td class="px-3 py-2 flex gap-2 items-center">
                    <select id="role-sel-${u.user_id}" class="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs">
                        <option value="citizen" ${u.role === 'citizen' ? 'selected' : ''}>Citizen</option>
                        <option value="officer" ${u.role === 'officer' ? 'selected' : ''}>Officer</option>
                        <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Admin</option>
                    </select>
                    <select id="dept-sel-${u.user_id}" class="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs">
                        <option value="">No Dept</option>
                        <option value="Road" ${u.department === 'Road' ? 'selected' : ''}>Road</option>
                        <option value="Waste" ${u.department === 'Waste' ? 'selected' : ''}>Waste</option>
                        <option value="Drainage" ${u.department === 'Drainage' ? 'selected' : ''}>Drainage</option>
                        <option value="Lighting" ${u.department === 'Lighting' ? 'selected' : ''}>Lighting</option>
                    </select>
                </td>
                <td class="px-3 py-2 text-right">
                    <button onclick="saveUserRole(${u.user_id})"
                        class="px-3 py-1 bg-[#00534E] hover:bg-[#006b65] text-white rounded text-xs font-semibold">
                        Save
                    </button>
                </td>
            </tr>
        `).join("");
    } catch (err) {
        console.error("Failed to load users:", err);
    }
}

async function saveUserRole(userId) {
    const token = localStorage.getItem("civiclink_token");
    const role = document.getElementById(`role-sel-${userId}`).value;
    const department = document.getElementById(`dept-sel-${userId}`).value || null;

    const res = await fetch(`${API_BASE}/auth/users/${userId}/role`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ role, department })
    });

    if (res.ok) {
        alert(`User #${userId} updated to ${role.toUpperCase()}!`);
        await loadAdminUsers();
        loadAdminComplaints(); // Refresh dropdowns immediately
    } else {
        const err = await res.json();
        alert(err.detail || "Failed to update role");
    }
}

function statusColor(status) {
    if (status === "Pending") return "bg-amber-500/20 text-amber-300";
    if (status === "Assigned") return "bg-blue-500/20 text-blue-300";
    if (status === "Resolved") return "bg-emerald-500/20 text-emerald-300";
    return "bg-slate-700 text-slate-300";
}

document.addEventListener("DOMContentLoaded", applyLanguage);

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
}