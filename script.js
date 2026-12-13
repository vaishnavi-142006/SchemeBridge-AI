
"use strict";

// ==========================================
// PART 1 OF 4
// SCHEMEBRIDGE AI
// ==========================================

// ==========================================
// 1. CONNECT GOVERNMENT SCHEME DATABASE
// ==========================================

const schemes = GOVERNMENT_SCHEMES;
const sectors = SCHEME_CATEGORIES;
const icons = SCHEME_ICONS;

const $ = id => document.getElementById(id);

// ==========================================
// 2. INDIAN STATES AND UNION TERRITORIES
// ==========================================

const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"
];

// ==========================================
// 3. MULTILINGUAL INTERFACE
// ==========================================

const translations = {

    en: {
        hero: "Discover government benefits in your language.",
        description: "Find government schemes, check preliminary eligibility and prepare your applications.",
        profile: "Citizen Profile",
        eligibility: "Check Eligibility",
        explore: "Explore Government Schemes",
        matches: "Your Potential Matches",
        review: "Schemes Requiring Further Review",
        search: "Search government schemes...",
        assistant: "SchemeBridge AI Assistant",
        saved: "Saved Schemes & Deadlines",
        help: "Help Center",
        apply: "Apply Now",
        details: "View Details",
        documents: "Required Documents",
        procedure: "Application Procedure",
        deadline: "Application Deadline",
        home: "Home",
        clear: "Clear Profile"
    },

    hi: {
        hero: "अपनी भाषा में सरकारी योजनाएँ खोजें।",
        description: "सरकारी योजनाएँ खोजें, पात्रता जाँचें और आवेदन की तैयारी करें।",
        profile: "नागरिक प्रोफ़ाइल",
        eligibility: "पात्रता जाँचें",
        explore: "सरकारी योजनाएँ खोजें",
        matches: "संभावित योजनाएँ",
        review: "अधिक जाँच की आवश्यकता वाली योजनाएँ",
        search: "सरकारी योजनाएँ खोजें...",
        assistant: "योजना सहायक",
        saved: "सहेजी गई योजनाएँ और समय सीमा",
        help: "सहायता केंद्र",
        apply: "आवेदन करें",
        details: "विवरण देखें",
        documents: "आवश्यक दस्तावेज़",
        procedure: "आवेदन प्रक्रिया",
        deadline: "आवेदन की अंतिम तिथि",
        home: "मुख्य पृष्ठ",
        clear: "प्रोफ़ाइल हटाएँ"
    },

    kn: {
        hero: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ.",
        description: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ, ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಿದ್ಧರಾಗಿ.",
        profile: "ನಾಗರಿಕರ ಪ್ರೊಫೈಲ್",
        eligibility: "ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ",
        explore: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
        matches: "ಸಂಭಾವ್ಯ ಯೋಜನೆಗಳು",
        review: "ಹೆಚ್ಚಿನ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವ ಯೋಜನೆಗಳು",
        search: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ...",
        assistant: "ಯೋಜನಾ ಸಹಾಯಕ",
        saved: "ಉಳಿಸಿದ ಯೋಜನೆಗಳು ಮತ್ತು ಗಡುವುಗಳು",
        help: "ಸಹಾಯ ಕೇಂದ್ರ",
        apply: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        details: "ವಿವರಗಳನ್ನು ನೋಡಿ",
        documents: "ಅಗತ್ಯ ದಾಖಲೆಗಳು",
        procedure: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ",
        deadline: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಕೊನೆಯ ದಿನಾಂಕ",
        home: "ಮುಖಪುಟ",
        clear: "ಪ್ರೊಫೈಲ್ ಅಳಿಸಿ"
    }

};

// ==========================================
// 4. LOCAL STORAGE
// ==========================================

const STORAGE_KEY = "schemebridge.v3";

let state = {
    lang: "en",
    profile: null,
    saved: [],
    docs: {},
    dates: {},
    plans: {}
};

try {

    const stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
    );

    state = {
        ...state,
        ...stored
    };

} catch (error) {

    console.warn("Local storage could not be loaded.");

}

if (!translations[state.lang]) {
    state.lang = "en";
}

if (!Array.isArray(state.saved)) {
    state.saved = [];
}

state.docs = state.docs || {};
state.dates = state.dates || {};
state.plans = state.plans || {};

function saveState() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );

    } catch (error) {

        console.warn("Unable to save local data.");

    }

}

// ==========================================
// 5. USER INTERFACE STATE
// ==========================================

const ui = {
    query: "",
    sector: -1,
    government: "all",
    deadline: "all",
    eligibility: "all",
    sort: "default",
    messages: [],
    autoSpeak: false,
    listening: false
};

let toastTimer = null;
let previewURL = null;
let recognition = null;

// ==========================================
// 6. HELPER FUNCTIONS
// ==========================================

function t(key) {

    return translations[state.lang]?.[key]
        || translations.en[key]
        || key;

}

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]
    );

}

function safeURL(value) {

    try {

        const url = new URL(value);

        return url.protocol === "https:"
            ? escapeHTML(url.href)
            : "#";

    } catch (error) {

        return "#";

    }

}

function currentPath() {

    return location.hash.slice(1) || "/";

}

function findScheme(id) {

    return schemes.find(
        scheme => scheme.id === id
    );

}

function formatDate(value) {

    if (!value) {
        return "Check official portal";
    }

    const date = new Date(
        value + "T00:00:00"
    );

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleDateString(
        {
            en: "en-IN",
            hi: "hi-IN",
            kn: "kn-IN"
        }[state.lang],
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}

function toast(message) {

    $("toast").textContent = message;

    $("toast").classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        $("toast").classList.remove("show");

    }, 3000);

}

function releasePreview() {

    if (previewURL) {

        URL.revokeObjectURL(previewURL);

        previewURL = null;

    }

}

// ==========================================
// 7. APPLICATION DEADLINE STATUS
// ==========================================

function deadlineInfo(scheme) {

    if (!scheme.deadline) {

        return {
            label: "Check official portal",
            days: null,
            type: "unknown"
        };

    }

    const result = getSchemeDeadlineStatus(scheme);

    const days = result.daysRemaining;

    if (days === null) {

        return {
            label: "Date unavailable",
            days: null,
            type: "unknown"
        };

    }

    if (days < 0) {

        return {
            label: "Listed deadline passed",
            days: days,
            type: "closed"
        };

    }

    if (scheme.openingDate) {

        const now = new Date();

        const today = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
        );

        const opening = new Date(
            scheme.openingDate + "T00:00:00"
        );

        if (opening > today) {

            return {
                label: "Listed opening date pending",
                days: days,
                type: "upcoming"
            };

        }

    }

    return {
        label: days === 0
            ? "Listed deadline today"
            : days + " days until listed deadline",
        days: days,
        type: "dated"
    };

}

// ==========================================
// 8. PRELIMINARY ELIGIBILITY ENGINE
// ==========================================

function checkEligibility(scheme) {

    const profile = state.profile;

    const passed = [];
    const failed = [];
    const unknown = [];

    if (!profile) {

        return {
            status: "Not checked",
            passed,
            failed,
            unknown
        };

    }

    const rules = {
        ...(scheme.rules || {})
    };

    if (scheme.government === "Karnataka State") {
        rules.state = "Karnataka";
    }

    if (
        scheme.incomeLimit !== null &&
        scheme.incomeLimit !== undefined
    ) {

        rules.maxIncome = scheme.incomeLimit;

    }

    if (
        scheme.minAge !== null &&
        scheme.minAge !== undefined
    ) {

        rules.minAge = scheme.minAge;

    }

    if (
        scheme.maxAge !== null &&
        scheme.maxAge !== undefined
    ) {

        rules.maxAge = scheme.maxAge;

    }

    if (
        scheme.educationLevel &&
        scheme.educationLevel !== "Scheme-specific"
    ) {

        rules.education = scheme.educationLevel;

    }

    const labels = {
        occupation: "Occupation",
        gender: "Gender",
        state: "State",
        category: "Social category",
        area: "Residential area",
        land: "Land ownership",
        house: "House ownership",
        education: "Education",
        disability: "Disability status",
        maxIncome: "Family income limit",
        minAge: "Minimum age",
        maxAge: "Maximum age"
    };

    Object.entries(rules).forEach(([key, expected]) => {

        let actual = profile[key];

        if (key === "minAge" || key === "maxAge") {
            actual = profile.age;
        }

        if (key === "maxIncome") {
            actual = profile.income;
        }

        const label = labels[key] || key;

        if (
            actual === "" ||
            actual === null ||
            actual === undefined ||
            actual === "unknown"
        ) {

            unknown.push(label);

            return;

        }

        let matched;

        if (key === "minAge") {

            matched = Number(actual) >= Number(expected);

        } else if (key === "maxAge") {

            matched = Number(actual) <= Number(expected);

        } else if (key === "maxIncome") {

            matched = Number(actual) <= Number(expected);

        } else if (Array.isArray(expected)) {

            matched = expected.some(value =>

                String(value).toLowerCase() ===
                String(actual).toLowerCase()

            );

        } else {

            matched = String(actual).toLowerCase() ===
                String(expected).toLowerCase();

        }

        if (matched) {

            passed.push(label);

        } else {

            failed.push(label);

        }

    });

    let status = "Needs review";

    if (failed.length) {

        status = "Not matched";

    } else if (passed.length && !unknown.length) {

        status = "Potential match";

    }

    return {
        status,
        passed,
        failed,
        unknown
    };

}

// ==========================================
// 9. SAVE AND REMOVE SCHEMES
// ==========================================

function isSaved(id) {

    return state.saved.includes(id);

}

function toggleSaved(id) {

    if (isSaved(id)) {

        state.saved = state.saved.filter(
            value => value !== id
        );

        toast("Scheme removed from saved list");

    } else {

        state.saved.push(id);

        toast("Scheme saved successfully");

    }

    saveState();

    render();

}

// ==========================================
// 10. SCHEME CARDS
// ==========================================

function schemeCard(scheme) {

    const result = checkEligibility(scheme);

    const deadline = deadlineInfo(scheme);

    const eligibleClass =
        result.status === "Potential match"
            ? "eligible"
            : "";

    return `

        <article class="scheme-card">

            <div class="scheme-card-top">

                <span class="match-badge ${eligibleClass}">
                    ${escapeHTML(result.status)}
                </span>

                <span class="scheme-type">
                    ${escapeHTML(scheme.government)}
                </span>

            </div>

            <p class="small saffron">

                ${icons[scheme.sector]}

                ${escapeHTML(scheme.category)}

            </p>

            <h3>
                ${escapeHTML(scheme.name)}
            </h3>

            <p class="provider">
                ${escapeHTML(scheme.department)}
            </p>

            <p class="benefit">
                ${escapeHTML(scheme.benefit)}
            </p>

            <p class="small">

                <strong>Application deadline:</strong>

                ${escapeHTML(formatDate(scheme.deadline))}

            </p>

            <p class="days ${
                deadline.type === "closed" ? "urgent" : ""
            }">

                ${escapeHTML(deadline.label)}

            </p>

            <div class="scheme-card-bottom">

                <button
                    type="button"
                    class="bell-button ${
                        isSaved(scheme.id) ? "on" : ""
                    }"
                    data-act="save"
                    data-id="${escapeHTML(scheme.id)}"
                    aria-label="Save or remove scheme">

                    ${isSaved(scheme.id) ? "★" : "☆"}

                </button>

                <div class="card-actions">

                    <a
                        class="button button-outline"
                        href="#/scheme/${escapeHTML(scheme.id)}">

                        ${t("details")}

                    </a>

                    <a
                        class="button button-saffron"
                        href="${safeURL(scheme.applyUrl)}"
                        target="_blank"
                        rel="noopener noreferrer">

                        Official Portal ↗

                    </a>

                </div>

            </div>

        </article>

    `;

}

function schemeGrid(items) {

    if (!items.length) {

        return `

            <div class="empty-state">

                No matching schemes found.

                Try changing your search or filters.

            </div>

        `;

    }

    return `

        <div class="scheme-grid">

            ${items.map(schemeCard).join("")}

        </div>

    `;

}

// ==========================================
// 11. PROFILE FORM FIELD GENERATOR
// ==========================================

function formField(
    name,
    label,
    values = "text",
    placeholder = ""
) {

    const value = state.profile?.[name] ?? "";

    return `

        <label class="field">

            ${escapeHTML(label)}

            ${Array.isArray(values)

                ? `

                    <select name="${name}">

                        <option value="">
                            Select ${escapeHTML(label)}
                        </option>

                        ${values.map(item => `

                            <option
                                value="${escapeHTML(item)}"
                                ${item === value ? "selected" : ""}>

                                ${escapeHTML(item)}

                            </option>

                        `).join("")}

                    </select>

                `

                : `

                    <input
                        name="${name}"
                        type="${values}"
                        value="${escapeHTML(value)}"
                        placeholder="${escapeHTML(placeholder)}"
                        ${values === "number" ? 'min="0"' : ""}
                        ${name === "age" ? 'max="120"' : ""}
                        ${name === "marks" ? 'max="100" step="0.01"' : ""}
                        ${name === "name" ? "maxlength='100'" : ""}>

                `

            }

        </label>

    `;

}

// ==========================================
// 12. CITIZEN PROFILE
// ==========================================

function profileForm() {

    return `

        <form id="profile-form" class="profile-card">

            <h2>${t("profile")}</h2>

            <p class="small muted">

                Enter your details to discover potential
                government scheme matches.

            </p>

            <div class="form-grid">

                ${formField(
                    "name",
                    "Full Name",
                    "text",
                    "Enter your name"
                )}

                ${formField(
                    "age",
                    "Age",
                    "number",
                    "Enter your age"
                )}

                ${formField(
                    "gender",
                    "Gender",
                    ["female", "male", "other"]
                )}

                ${formField(
                    "state",
                    "State",
                    states
                )}

                ${formField(
                    "district",
                    "District",
                    "text",
                    "Enter your district"
                )}

                ${formField(
                    "category",
                    "Social Category",
                    [
                        "General",
                        "SC",
                        "ST",
                        "OBC",
                        "EWS",
                        "EBC",
                        "DNT",
                        "Other"
                    ]
                )}

                ${formField(
                    "occupation",
                    "Occupation",
                    [
                        "student",
                        "farmer",
                        "employee",
                        "business",
                        "self-employed",
                        "unemployed",
                        "homemaker",
                        "labourer",
                        "senior citizen",
                        "other"
                    ]
                )}

                ${formField(
                    "income",
                    "Annual Family Income (₹)",
                    "number",
                    "Enter annual income"
                )}

                ${formField(
                    "area",
                    "Residential Area",
                    ["rural", "urban"]
                )}

                ${formField(
                    "education",
                    "Education Level",
                    [
                        "school",
                        "pre-matric",
                        "post-matric",
                        "diploma",
                        "undergraduate",
                        "postgraduate",
                        "phd",
                        "other"
                    ]
                )}

                ${formField(
                    "marks",
                    "Previous Exam Marks (%)",
                    "number",
                    "Optional"
                )}

                ${formField(
                    "disability",
                    "Person with Disability",
                    ["yes", "no"]
                )}

                ${formField(
                    "land",
                    "Own Agricultural Land?",
                    ["yes", "no"]
                )}

                ${formField(
                    "house",
                    "Own Permanent House?",
                    ["yes", "no"]
                )}

            </div>

            <button
                type="submit"
                class="button button-saffron button-block">

                ${t("eligibility")}

            </button>

            <p class="form-note">

                Your profile is stored in this browser.

                Do not enter Aadhaar numbers, passwords
                or bank account numbers.

            </p>

            <button
                type="button"
                class="text-button"
                data-act="clear-profile">

                ${t("clear")}

            </button>

        </form>

    `;

}

// ==========================================
// END OF PART 1
// PASTE PART 2 BELOW THIS LINE
// ==========================================

// ==========================================
// PART 2 OF 4
// WEBSITE PAGES AND SCHEME DETAILS
// ==========================================

// ==========================================
// 13. GOVERNMENT CATEGORY DESCRIPTIONS
// ==========================================

const categoryDescriptions = [

    "Scholarships, fellowships, educational loans and student benefits.",

    "Farmer assistance, crop insurance, subsidies and agricultural development.",

    "Health insurance, medical assistance and healthcare services.",

    "Affordable housing and financial assistance for home construction.",

    "Skill development, internships and employment assistance.",

    "Financial assistance, maternity benefits and child development.",

    "Business loans, startup support and MSME development.",

    "Pensions, disability assistance and social security.",

    "Food security, ration cards and nutrition programmes.",

    "Solar energy, electricity subsidies and environmental protection.",

    "Bank accounts, insurance, savings and pension programmes.",

    "Research funding, innovation and technology development.",

    "Sports scholarships, athlete support and cultural development.",

    "Transport concessions, bus passes and tourism programmes.",

    "Legal assistance, citizen protection and justice services.",

    "Drinking water, sanitation and public utility services.",

    "Central and Karnataka government jobs, examinations and recruitment."

];

// ==========================================
// 14. CATEGORY CARDS
// ==========================================

function renderCategories() {

    return `

        <div class="category-grid">

            ${sectors.map((category, index) => {

                const count = schemes.filter(
                    scheme => Number(scheme.sector) === index
                ).length;

                return `

                    <button
                        type="button"
                        class="category-card"
                        data-act="category"
                        data-sector="${index}">

                        <span>
                            ${icons[index] || "🏛️"}
                        </span>

                        <h3>
                            ${escapeHTML(category)}
                        </h3>

                        <p>
                            ${escapeHTML(
                                categoryDescriptions[index] ||
                                "Explore government opportunities."
                            )}
                        </p>

                        <span class="small">

                            ${count} ${
                                index === 16
                                    ? "Recruitment Entries"
                                    : "Schemes"
                            } →

                        </span>

                    </button>

                `;

            }).join("")}

        </div>

    `;

}

// ==========================================
// 15. HOMEPAGE
// ==========================================

function renderHome() {

    const potentialMatches = state.profile

        ? schemes.filter(scheme =>

            checkEligibility(scheme).status ===
            "Potential match"

        )

        : [];

    const reviewMatches = state.profile

        ? schemes.filter(scheme =>

            checkEligibility(scheme).status ===
            "Needs review"

        )

        : [];

    const scholarshipCount = schemes.filter(
        scheme => Number(scheme.sector) === 0
    ).length;

    const jobCount = schemes.filter(
        scheme => Number(scheme.sector) === 16
    ).length;

    return `

        <section class="hero">

            <div class="container hero-grid">

                <div>

                    <span class="eyebrow">

                        🇮🇳 GOVERNMENT SCHEME ACCESSIBILITY PLATFORM

                    </span>

                    <h1>

                        ${t("hero")}

                    </h1>

                    <p class="hero-description">

                        ${t("description")}

                        Discover scholarships, government jobs,
                        agricultural benefits, healthcare,
                        housing and other citizen services
                        through one platform.

                    </p>

                    <div class="card-actions">

                        <a
                            href="#/search"
                            class="button button-saffron">

                            Explore All Schemes →

                        </a>

                        <a
                            href="#/assistant"
                            class="button button-outline">

                            ✦ Ask AI Assistant

                        </a>

                    </div>

                    <div class="feature-list">

                        <div class="feature-item">

                            <span class="feature-icon">🏛️</span>

                            <div>

                                <strong>
                                    ${schemes.length}+ Opportunities
                                </strong>

                                <span>
                                    Central and Karnataka government
                                    catalogue entries
                                </span>

                            </div>

                        </div>

                        <div class="feature-item">

                            <span class="feature-icon">📂</span>

                            <div>

                                <strong>
                                    ${sectors.length} Categories
                                </strong>

                                <span>
                                    Government schemes and recruitment
                                </span>

                            </div>

                        </div>

                        <div class="feature-item">

                            <span class="feature-icon">🎓</span>

                            <div>

                                <strong>
                                    ${scholarshipCount} Education Programmes
                                </strong>

                                <span>
                                    Scholarships and educational assistance
                                </span>

                            </div>

                        </div>

                        <div class="feature-item">

                            <span class="feature-icon">💼</span>

                            <div>

                                <strong>
                                    ${jobCount} Recruitment Entries
                                </strong>

                                <span>
                                    Government examinations and job portals
                                </span>

                            </div>

                        </div>

                        <div class="feature-item">

                            <span class="feature-icon">🎙️</span>

                            <div>

                                <strong>Multilingual Voice Assistant</strong>

                                <span>
                                    English, Hindi and Kannada voice input
                                </span>

                            </div>

                        </div>

                        <div class="feature-item">

                            <span class="feature-icon">📋</span>

                            <div>

                                <strong>Eligibility & Documents</strong>

                                <span>
                                    Preliminary eligibility and
                                    application preparation
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                ${profileForm()}

            </div>

        </section>

        <section class="page">

            <div class="container">

                <div class="section-heading">

                    <div>

                        <h2>
                            ${t("explore")}
                        </h2>

                        <p>
                            Browse opportunities by category.
                        </p>

                    </div>

                    <a
                        href="#/search"
                        class="button button-outline">

                        View All →

                    </a>

                </div>

                ${renderCategories()}

            </div>

        </section>

        ${state.profile ? `

            <section class="page">

                <div class="container">

                    <div class="section-heading">

                        <div>

                            <h2>

                                ${t("matches")}

                                (${potentialMatches.length})

                            </h2>

                            <p>

                                Based on the information available
                                in your citizen profile.

                            </p>

                        </div>

                    </div>

                    ${schemeGrid(
                        potentialMatches.slice(0, 9)
                    )}

                    <p class="static-note">

                        Potential matches do not guarantee
                        eligibility or approval.

                        Always verify the complete requirements
                        on the official government portal.

                    </p>

                </div>

            </section>

            <section class="page">

                <div class="container">

                    <div class="section-heading">

                        <div>

                            <h2>

                                ${t("review")}

                                (${reviewMatches.length})

                            </h2>

                            <p>

                                These opportunities require additional
                                eligibility information or official
                                verification.

                            </p>

                        </div>

                    </div>

                    ${schemeGrid(
                        reviewMatches.slice(0, 6)
                    )}

                </div>

            </section>

        ` : ""}

        <section class="page">

            <div class="container">

                <div class="contact-card">

                    <h2>Need help finding the right opportunity?</h2>

                    <p>

                        Ask about scholarships, government jobs,
                        eligibility, required documents,
                        application procedures and deadlines.

                    </p>

                    <a
                        href="#/assistant"
                        class="button button-saffron">

                        Open AI Assistant →

                    </a>

                </div>

            </div>

        </section>

    `;

}

// ==========================================
// 16. SCHEME SEARCH ENGINE
// ==========================================

function getFilteredSchemes() {

    const query = ui.query
        .toLowerCase()
        .trim();

    const searchWords = query
        .split(/\s+/)
        .filter(Boolean);

    let results = schemes.filter(scheme => {

        // Category filter

        if (
            ui.sector !== -1 &&
            Number(scheme.sector) !== Number(ui.sector)
        ) {

            return false;

        }

        // Government filter

        if (
            ui.government !== "all" &&
            scheme.government !== ui.government
        ) {

            return false;

        }

        // Deadline filter

        if (ui.deadline !== "all") {

            const deadline = deadlineInfo(scheme);

            if (deadline.type !== ui.deadline) {

                return false;

            }

        }

        // Eligibility filter

        if (ui.eligibility !== "all") {

            const result = checkEligibility(scheme);

            if (result.status !== ui.eligibility) {

                return false;

            }

        }

        // Search across scheme information

        if (searchWords.length) {

            const searchableText = [

                scheme.id,
                scheme.name,
                scheme.category,
                scheme.department,
                scheme.government,
                scheme.state,
                scheme.description,
                scheme.benefit,
                scheme.qualification,
                scheme.selectionProcess,
                scheme.educationLevel,

                ...(scheme.eligibility || []),

                ...(scheme.docs || [])

            ].join(" ").toLowerCase();

            return searchWords.every(word =>

                searchableText.includes(word)

            );

        }

        return true;

    });

    // Alphabetical sorting

    if (ui.sort === "name") {

        results.sort((a, b) =>

            a.name.localeCompare(b.name)

        );

    }

    // Deadline sorting

    if (ui.sort === "deadline") {

        results.sort((a, b) => {

            const first = deadlineInfo(a);

            const second = deadlineInfo(b);

            const firstDays =
                first.days !== null &&
                first.days >= 0
                    ? first.days
                    : Infinity;

            const secondDays =
                second.days !== null &&
                second.days >= 0
                    ? second.days
                    : Infinity;

            if (firstDays === secondDays) {

                return a.name.localeCompare(b.name);

            }

            return firstDays - secondDays;

        });

    }

    // Eligibility sorting

    if (ui.sort === "eligibility") {

        const priority = {

            "Potential match": 0,

            "Needs review": 1,

            "Not checked": 2,

            "Not matched": 3

        };

        results.sort((a, b) =>

            priority[checkEligibility(a).status] -

            priority[checkEligibility(b).status]

        );

    }

    return results;

}

// ==========================================
// 17. FILTER SELECT GENERATOR
// ==========================================

function filterSelect(id, label, options, selected) {

    return `

        <label class="field">

            ${escapeHTML(label)}

            <select id="${escapeHTML(id)}">

                ${options.map(([value, text]) => `

                    <option
                        value="${escapeHTML(value)}"
                        ${
                            String(value) === String(selected)
                                ? "selected"
                                : ""
                        }>

                        ${escapeHTML(text)}

                    </option>

                `).join("")}

            </select>

        </label>

    `;

}

// ==========================================
// 18. EXPLORE GOVERNMENT SCHEMES PAGE
// ==========================================

function renderSearch() {

    const results = getFilteredSchemes();

    const categoryOptions = [

        [-1, "All Categories"],

        ...sectors.map(
            (category, index) => [index, category]
        )

    ];

    return `

        <section class="page">

            <div class="container">

                <h1 class="page-title">

                    ${t("explore")}

                </h1>

                <p class="page-subtitle">

                    Search scholarships, government schemes,
                    recruitment opportunities and citizen benefits.

                </p>

                <div class="search-box">

                    <span>⌕</span>

                    <input
                        id="scheme-search"
                        type="search"
                        placeholder="${escapeHTML(t("search"))}"
                        value="${escapeHTML(ui.query)}"
                        autocomplete="off">

                </div>

                <div class="panel">

                    <div class="panel-heading">

                        <h2>Search Filters</h2>

                        <button
                            type="button"
                            class="text-button"
                            data-act="reset-filters">

                            Reset Filters

                        </button>

                    </div>

                    <div class="form-grid">

                        ${filterSelect(

                            "category-filter",

                            "Category",

                            categoryOptions,

                            ui.sector

                        )}

                        ${filterSelect(

                            "government-filter",

                            "Government",

                            [

                                ["all", "All Governments"],

                                ["Central", "Central Government"],

                                [
                                    "Karnataka State",
                                    "Karnataka Government"
                                ]

                            ],

                            ui.government

                        )}

                        ${filterSelect(

                            "deadline-filter",

                            "Application Status",

                            [

                                ["all", "All Dates"],

                                [
                                    "dated",
                                    "Before Listed Deadline"
                                ],

                                [
                                    "upcoming",
                                    "Listed Opening Date Pending"
                                ],

                                [
                                    "closed",
                                    "Listed Deadline Passed"
                                ],

                                [
                                    "unknown",
                                    "Check Official Portal"
                                ]

                            ],

                            ui.deadline

                        )}

                        ${filterSelect(

                            "eligibility-filter",

                            "Eligibility",

                            [

                                ["all", "All Opportunities"],

                                [
                                    "Potential match",
                                    "Potential Matches"
                                ],

                                [
                                    "Needs review",
                                    "Needs Further Review"
                                ],

                                [
                                    "Not matched",
                                    "Not Matched"
                                ],

                                [
                                    "Not checked",
                                    "Not Checked"
                                ]

                            ],

                            ui.eligibility

                        )}

                        ${filterSelect(

                            "sort-filter",

                            "Sort By",

                            [

                                ["default", "Default Order"],

                                ["name", "Name: A to Z"],

                                [
                                    "deadline",
                                    "Nearest Listed Deadline"
                                ],

                                [
                                    "eligibility",
                                    "Eligibility Match"
                                ]

                            ],

                            ui.sort

                        )}

                    </div>

                </div>

                <div class="filter-row">

                    <button
                        type="button"
                        class="filter-button ${
                            ui.sector === -1 ? "active" : ""
                        }"
                        data-act="category"
                        data-sector="-1">

                        All

                    </button>

                    ${sectors.map((category, index) => `

                        <button
                            type="button"
                            class="filter-button ${
                                Number(ui.sector) === index
                                    ? "active"
                                    : ""
                            }"
                            data-act="category"
                            data-sector="${index}">

                            ${icons[index] || "🏛️"}

                            ${escapeHTML(category)}

                        </button>

                    `).join("")}

                </div>

                <p
                    class="result-count"
                    id="result-count">

                    Showing ${results.length} of
                    ${schemes.length} opportunities

                </p>

                <div id="search-results">

                    ${schemeGrid(results)}

                </div>

                <p class="static-note">

                    Application dates, recruitment vacancies
                    and eligibility conditions may change.

                    Visit the official portal before applying.

                </p>

            </div>

        </section>

    `;

}

// ==========================================
// 19. UPDATE SEARCH RESULTS
// WITHOUT INTERRUPTING USER TYPING
// ==========================================

function updateSearchResults() {

    const results = getFilteredSchemes();

    const resultsContainer = $("search-results");

    const countContainer = $("result-count");

    if (resultsContainer) {

        resultsContainer.innerHTML = schemeGrid(results);

    }

    if (countContainer) {

        countContainer.textContent =

            `Showing ${results.length} of ` +

            `${schemes.length} opportunities`;

    }

}

// ==========================================
// 20. ELIGIBILITY DETAILS
// ==========================================

function eligibilityDetails(scheme) {

    const result = checkEligibility(scheme);

    const conditions = scheme.eligibility || [];

    const additionalConditions = [];

    if (scheme.minAge != null) {

        additionalConditions.push(

            "Minimum age: " + scheme.minAge + " years"

        );

    }

    if (scheme.maxAge != null) {

        additionalConditions.push(

            "Maximum age: " + scheme.maxAge + " years"

        );

    }

    if (scheme.incomeLimit != null) {

        additionalConditions.push(

            "Annual family income limit: ₹" +

            Number(scheme.incomeLimit)
                .toLocaleString("en-IN")

        );

    }

    if (
        scheme.educationLevel &&
        scheme.educationLevel !== "Scheme-specific"
    ) {

        additionalConditions.push(

            "Education level: " + scheme.educationLevel

        );

    }

    const allConditions = [

        ...new Set([

            ...conditions,

            ...additionalConditions

        ])

    ];

    return `

        <div class="panel">

            <h2>Eligibility Criteria</h2>

            <ul class="eligibility-list">

                ${allConditions.length

                    ? allConditions.map(condition => `

                        <li>

                            ${escapeHTML(condition)}

                        </li>

                    `).join("")

                    : `

                        <li>

                            Check the official notification
                            for eligibility requirements.

                        </li>

                    `

                }

            </ul>

            <div class="check-result">

                <h3>Your Eligibility Result</h3>

                <p>

                    <span class="match-badge ${
                        result.status === "Potential match"
                            ? "eligible"
                            : ""
                    }">

                        ${escapeHTML(result.status)}

                    </span>

                </p>

                ${!state.profile ? `

                    <p>

                        Complete your Citizen Profile
                        to check preliminary eligibility.

                    </p>

                    <a
                        href="#/"
                        class="button button-outline">

                        Complete Profile →

                    </a>

                ` : ""}

                ${result.passed.length ? `

                    <p class="success">

                        <strong>Matching conditions</strong>

                    </p>

                    <ul class="eligibility-list">

                        ${result.passed.map(item => `

                            <li class="success">

                                ✓ ${escapeHTML(item)}

                            </li>

                        `).join("")}

                    </ul>

                ` : ""}

                ${result.failed.length ? `

                    <p class="danger">

                        <strong>Conditions not matched</strong>

                    </p>

                    <ul class="eligibility-list">

                        ${result.failed.map(item => `

                            <li class="danger">

                                ✕ ${escapeHTML(item)}

                            </li>

                        `).join("")}

                    </ul>

                ` : ""}

                ${result.unknown.length ? `

                    <p>

                        <strong>
                            Additional information required
                        </strong>

                    </p>

                    <ul class="eligibility-list">

                        ${result.unknown.map(item => `

                            <li>

                                ${escapeHTML(item)}

                            </li>

                        `).join("")}

                    </ul>

                ` : ""}

                <p class="static-note">

                    This is a preliminary eligibility check
                    based on available catalogue rules.

                    Final eligibility is determined by the
                    respective government department.

                </p>

            </div>

        </div>

    `;

}

// ==========================================
// 21. DOCUMENT CHECKLIST
// ==========================================

function renderDocuments(scheme) {

    const documents = scheme.docs || [];

    const checkedDocuments = Array.isArray(
        state.docs[scheme.id]
    )

        ? state.docs[scheme.id]

        : [];

    const completed = documents.filter(

        documentName =>
            checkedDocuments.includes(documentName)

    ).length;

    const percentage = documents.length

        ? Math.round(
            completed / documents.length * 100
        )

        : 0;

    return `

        <div class="panel">

            <div class="panel-heading">

                <h2>

                    ${t("documents")}

                </h2>

                <span class="small">

                    ${completed}/${documents.length}

                </span>

            </div>

            <div class="progress">

                <span style="width:${percentage}%"></span>

            </div>

            <p class="small muted">

                ${percentage}% of document checklist completed

            </p>

            <ul class="document-list">

                ${documents.map((documentName, index) => `

                    <li>

                        <label class="${
                            checkedDocuments.includes(documentName)
                                ? "done"
                                : ""
                        }">

                            <input
                                type="checkbox"
                                data-document="true"
                                data-id="${escapeHTML(scheme.id)}"
                                data-index="${index}"
                                ${
                                    checkedDocuments.includes(documentName)
                                        ? "checked"
                                        : ""
                                }>

                            ${escapeHTML(documentName)}

                        </label>

                    </li>

                `).join("")}

            </ul>

            ${!documents.length ? `

                <p>

                    Refer to the official application guidelines
                    for the required documents.

                </p>

            ` : ""}

            <p class="static-note">

                Document requirements may vary according
                to the applicant and recruitment notification.

            </p>

        </div>

    `;

}

// ==========================================
// 22. DOCUMENT UPLOAD AND PREVIEW
// ==========================================

function renderDocumentUpload(scheme) {

    return `

        <div class="panel">

            <h2>Document Preparation</h2>

            <p class="muted">

                Select a document to preview it locally
                before submitting your official application.

            </p>

            <div class="document-controls">

                <select id="document-type">

                    <option value="">

                        Select Document Type

                    </option>

                    ${(scheme.docs || []).map(documentName => `

                        <option value="${escapeHTML(documentName)}">

                            ${escapeHTML(documentName)}

                        </option>

                    `).join("")}

                    <option value="Other Document">

                        Other Document

                    </option>

                </select>

                <label class="button button-outline file-button">

                    Upload Document

                    <input
                        id="document-upload"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png,.webp">

                </label>

            </div>

            <div id="document-preview"></div>

            <div class="static-note">

                <strong>Privacy notice:</strong>

                Your selected file is previewed locally
                in your browser.

                It is not uploaded to a server.

                Automatic OCR, authenticity checking,
                signature detection and certificate verification
                are not available in this frontend version.

            </div>

        </div>

    `;

}

function previewDocument(file) {

    const container = $("document-preview");

    if (!container) {

        return;

    }

    releasePreview();

    if (!file) {

        container.innerHTML = "";

        return;

    }

    const allowedTypes = [

        "application/pdf",

        "image/jpeg",

        "image/png",

        "image/webp"

    ];

    if (!allowedTypes.includes(file.type)) {

        container.innerHTML = `

            <p class="danger">

                Please select a PDF, JPG, PNG or WEBP file.

            </p>

        `;

        return;

    }

    const maximumSize = 10 * 1024 * 1024;

    if (file.size > maximumSize) {

        container.innerHTML = `

            <p class="danger">

                File size must not exceed 10 MB.

            </p>

        `;

        return;

    }

    previewURL = URL.createObjectURL(file);

    const fileSize =

        (file.size / 1024 / 1024).toFixed(2);

    const documentType =

        $("document-type")?.value ||

        "Not specified";

    container.innerHTML = `

        <div class="verification-preview">

            ${file.type.startsWith("image/") ? `

                <img
                    src="${escapeHTML(previewURL)}"
                    alt="Selected document preview">

            ` : `

                <div>

                    <p>📄 PDF Document</p>

                    <a
                        class="button button-outline"
                        href="${escapeHTML(previewURL)}"
                        target="_blank"
                        rel="noopener noreferrer">

                        Open PDF Preview ↗

                    </a>

                </div>

            `}

            <div>

                <p>

                    <strong>File:</strong>

                    ${escapeHTML(file.name)}

                </p>

                <p>

                    <strong>Document type:</strong>

                    ${escapeHTML(documentType)}

                </p>

                <p>

                    <strong>Size:</strong>

                    ${fileSize} MB

                </p>

                <p class="success">

                    ✓ Supported file format

                </p>

                <p class="success">

                    ✓ File size within limit

                </p>

                <p class="muted">

                    Document contents have not been verified.

                </p>

                <button
                    type="button"
                    class="button button-outline"
                    data-act="remove-document">

                    Remove Document

                </button>

            </div>

        </div>

    `;

}

// ==========================================
// 23. APPLICATION PROCEDURE
// ==========================================

function renderApplicationProcedure(scheme) {

    const procedure = Array.isArray(
        scheme.applicationProcedure
    )

        ? scheme.applicationProcedure

        : [

            "Visit the official government portal.",

            "Read the latest application guidelines.",

            "Check eligibility and required documents.",

            "Follow the application instructions.",

            "Save your acknowledgement after submission."

        ];

    return `

        <div class="panel">

            <h2>

                ${t("procedure")}

            </h2>

            <p>

                <strong>Application Mode:</strong>

                ${escapeHTML(

                    scheme.applicationMode ||

                    "Check official portal"

                )}

            </p>

            <ol class="eligibility-list">

                ${procedure.map(step => `

                    <li>

                        ${escapeHTML(step)}

                    </li>

                `).join("")}

            </ol>

            <div class="card-actions">

                <a
                    href="${safeURL(
                        scheme.applyUrl || scheme.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="button button-saffron">

                    ${scheme.type === "recruitment"

                        ? "Check Recruitment & Apply"

                        : "Apply / Visit Official Portal"

                    } ↗

                </a>

                <a
                    href="${safeURL(
                        scheme.sourceUrl || scheme.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="button button-outline">

                    Official Guidelines ↗

                </a>

            </div>

            <p class="static-note">

                SchemeBridge AI does not submit applications
                on your behalf.

                Applications must be completed through
                the official government portal when available.

            </p>

        </div>

    `;

}

// ==========================================
// 24. APPLICATION DEADLINE CARD
// ==========================================

function renderDeadlineCard(scheme) {

    const deadline = deadlineInfo(scheme);

    const personalDate = state.dates[scheme.id] || "";

    return `

        <div class="deadline-card">

            <p class="deadline-label">

                ${t("deadline")}

            </p>

            <h2 class="deadline-date">

                ${escapeHTML(
                    formatDate(scheme.deadline)
                )}

            </h2>

            <p class="deadline-days">

                ${escapeHTML(deadline.label)}

            </p>

            ${scheme.openingDate ? `

                <p>

                    <strong>Opening Date:</strong>

                    ${escapeHTML(
                        formatDate(scheme.openingDate)
                    )}

                </p>

            ` : ""}

            ${scheme.academicYear ? `

                <p>

                    <strong>Academic Year:</strong>

                    ${escapeHTML(scheme.academicYear)}

                </p>

            ` : ""}

            <p class="deadline-note">

                ${escapeHTML(

                    scheme.deadlineNote ||

                    "Verify the current deadline on the official portal."

                )}

            </p>

            <div class="deadline-actions">

                <button
                    type="button"
                    class="button button-saffron"
                    data-act="save"
                    data-id="${escapeHTML(scheme.id)}">

                    ${isSaved(scheme.id)

                        ? "★ Remove from Saved"

                        : "☆ Save Opportunity"

                    }

                </button>

                <a
                    class="button button-outline"
                    href="${safeURL(
                        scheme.applyUrl || scheme.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer">

                    Official Portal ↗

                </a>

            </div>

        </div>

        <div class="panel">

            <h2>Application Reminder</h2>

            <p class="muted">

                Set a personal reminder date to prepare
                or submit your application.

            </p>

            <label class="field">

                Personal Reminder Date

                <input
                    type="date"
                    id="reminder-date"
                    data-id="${escapeHTML(scheme.id)}"
                    value="${escapeHTML(personalDate)}">

            </label>

            <div class="card-actions">

                <button
                    type="button"
                    class="button button-saffron"
                    data-act="set-reminder"
                    data-id="${escapeHTML(scheme.id)}">

                    Save Reminder

                </button>

                <button
                    type="button"
                    class="button button-outline"
                    data-act="calendar"
                    data-id="${escapeHTML(scheme.id)}">

                    Add to Calendar

                </button>

                ${personalDate ? `

                    <button
                        type="button"
                        class="text-button"
                        data-act="remove-reminder"
                        data-id="${escapeHTML(scheme.id)}">

                        Remove Reminder

                    </button>

                ` : ""}

            </div>

            ${personalDate ? `

                <p class="success">

                    ✓ Personal reminder saved for

                    ${escapeHTML(
                        formatDate(personalDate)
                    )}

                </p>

            ` : ""}

            <p class="static-note">

                Personal reminders are stored in this browser.

                Export and import the calendar event
                to receive notifications from your calendar app.

                Background notifications are not available
                in this frontend version.

            </p>

        </div>

    `;

}

// ==========================================
// 25. SCHEME INFORMATION PAGE
// ==========================================

function renderSchemeDetails(id) {

    const scheme = findScheme(id);

    if (!scheme) {

        return `

            <section class="page">

                <div class="container narrow">

                    <div class="empty-state">

                        <h2>Opportunity Not Found</h2>

                        <p>

                            The requested government opportunity
                            could not be found.

                        </p>

                        <a
                            href="#/search"
                            class="button button-saffron">

                            Explore Government Schemes

                        </a>

                    </div>

                </div>

            </section>

        `;

    }

    const eligibility = checkEligibility(scheme);

    return `

        <section class="page">

            <div class="container">

                <a
                    href="#/search"
                    class="back-link">

                    ← Back to Government Opportunities

                </a>

                <div class="detail-grid">

                    <div>

                        <div class="panel">

                            <div class="scheme-card-top">

                                <span class="scheme-type">

                                    ${escapeHTML(
                                        scheme.government
                                    )}

                                </span>

                                <span class="match-badge ${
                                    eligibility.status === "Potential match"
                                        ? "eligible"
                                        : ""
                                }">

                                    ${escapeHTML(
                                        eligibility.status
                                    )}

                                </span>

                            </div>

                            <p class="small saffron">

                                ${icons[scheme.sector] || "🏛️"}

                                ${escapeHTML(
                                    scheme.category
                                )}

                            </p>

                            <h1 class="detail-title">

                                ${escapeHTML(
                                    scheme.name
                                )}

                            </h1>

                            <p class="provider">

                                ${escapeHTML(
                                    scheme.department
                                )}

                            </p>

                            <p class="detail-summary">

                                ${escapeHTML(

                                    scheme.description ||

                                    scheme.benefit

                                )}

                            </p>

                            <div class="card-actions">

                                <a
                                    href="${safeURL(
                                        scheme.applyUrl || scheme.url
                                    )}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="button button-saffron">

                                    ${scheme.type === "recruitment"

                                        ? "Check Recruitment & Apply"

                                        : "Apply / Official Portal"

                                    } ↗

                                </a>

                                <button
                                    type="button"
                                    class="button button-outline"
                                    data-act="save"
                                    data-id="${escapeHTML(scheme.id)}">

                                    ${isSaved(scheme.id)

                                        ? "★ Saved"

                                        : "☆ Save Opportunity"

                                    }

                                </button>

                            </div>

                        </div>

                        <div class="panel">

                            <h2>

                                ${scheme.type === "recruitment"

                                    ? "Employment Opportunity"

                                    : "Scheme Benefits"

                                }

                            </h2>

                            <p>

                                ${escapeHTML(
                                    scheme.benefit
                                )}

                            </p>

                            <p>

                                <strong>Department:</strong>

                                ${escapeHTML(
                                    scheme.department
                                )}

                            </p>

                            <p>

                                <strong>Government:</strong>

                                ${escapeHTML(
                                    scheme.government
                                )}

                            </p>

                            <p>

                                <strong>Applicable Region:</strong>

                                ${escapeHTML(

                                    scheme.state ||

                                    "Scheme-specific"

                                )}

                            </p>

                        </div>

                        ${renderJobInformation(scheme)}

                        ${eligibilityDetails(scheme)}

                        ${renderDocuments(scheme)}

                        ${renderDocumentUpload(scheme)}

                        ${renderApplicationProcedure(scheme)}

                        ${renderApplicationPlan(scheme)}

                    </div>

                    <aside class="detail-aside">

                        ${renderDeadlineCard(scheme)}

                        <div class="panel">

                            <h2>Official Resources</h2>

                            <ul class="eligibility-list">

                                <li>

                                    <a
                                        class="link"
                                        href="${safeURL(
                                            scheme.sourceUrl || scheme.url
                                        )}"
                                        target="_blank"
                                        rel="noopener noreferrer">

                                        Official Scheme Information ↗

                                    </a>

                                </li>

                                <li>

                                    <a
                                        class="link"
                                        href="${safeURL(
                                            scheme.applyUrl || scheme.url
                                        )}"
                                        target="_blank"
                                        rel="noopener noreferrer">

                                        Official Application Portal ↗

                                    </a>

                                </li>

                                <li>

                                    <a
                                        class="link"
                                        href="https://www.myscheme.gov.in/"
                                        target="_blank"
                                        rel="noopener noreferrer">

                                        myScheme Government Portal ↗

                                    </a>

                                </li>

                                <li>

                                    <a
                                        class="link"
                                        href="https://www.india.gov.in/"
                                        target="_blank"
                                        rel="noopener noreferrer">

                                        National Portal of India ↗

                                    </a>

                                </li>

                            </ul>

                            <p class="small muted">

                                <strong>Catalogue verification:</strong>

                                ${escapeHTML(

                                    scheme.verificationStatus ||

                                    "Official verification required"

                                )}

                            </p>

                            ${scheme.lastVerified ? `

                                <p class="small muted">

                                    <strong>Recorded verification date:</strong>

                                    ${escapeHTML(
                                        formatDate(scheme.lastVerified)
                                    )}

                                </p>

                            ` : ""}

                        </div>

                        <div class="panel">

                            <h2>Need Assistance?</h2>

                            <p>

                                Ask the assistant about this
                                opportunity's eligibility,
                                benefits, documents or
                                application procedure.

                            </p>

                            <button
                                type="button"
                                class="button button-saffron button-block"
                                data-act="ask-scheme"
                                data-id="${escapeHTML(scheme.id)}">

                                ✦ Ask AI Assistant

                            </button>

                        </div>

                    </aside>

                </div>

            </div>

        </section>

    `;

}

// ==========================================
// END OF PART 2
// PASTE PART 3 BELOW THIS LINE
// ==========================================

// ==========================================
// PART 3 OF 4
// GOVERNMENT JOBS, APPLICATION PLANNER,
// REMINDERS AND CORRECTED AI ASSISTANT
// ==========================================

// ==========================================
// 26. GOVERNMENT JOB INFORMATION
// ==========================================

function renderJobInformation(scheme) {

    if (
        scheme.type !== "recruitment" &&
        Number(scheme.sector) !== 16
    ) {

        return "";

    }

    const details = [

        [
            "Recruiting Organisation",
            scheme.department
        ],

        [
            "Educational Qualification",
            scheme.qualification ||
            "Refer to official notification"
        ],

        [
            "Selection Process",
            scheme.selectionProcess ||
            "Refer to official notification"
        ],

        [
            "Total Vacancies",
            scheme.vacancies ??
            "Check latest notification"
        ],

        [
            "Salary / Pay Scale",
            scheme.salary ||
            "As per official notification"
        ],

        [
            "Application Fee",
            scheme.applicationFee ||
            "As per official notification"
        ],

        [
            "Minimum Age",
            scheme.minAge != null
                ? scheme.minAge + " years"
                : "As per notification"
        ],

        [
            "Maximum Age",
            scheme.maxAge != null
                ? scheme.maxAge + " years"
                : "As per notification"
        ],

        [
            "Notification Number",
            scheme.notificationNumber ||
            "Check official portal"
        ],

        [
            "Notification Date",
            formatDate(scheme.notificationDate)
        ],

        [
            "Application Start Date",
            formatDate(scheme.openingDate)
        ],

        [
            "Application Last Date",
            formatDate(scheme.deadline)
        ],

        [
            "Recruitment Status",
            deadlineInfo(scheme).label
        ]

    ];

    return `

        <div class="panel">

            <h2>Government Job Information</h2>

            <p class="small muted">

                Recruitment details, qualifications,
                selection process and application information.

            </p>

            <div class="job-information">

                ${details.map(([label, value]) => `

                    <div class="job-info-row">

                        <strong>

                            ${escapeHTML(label)}

                        </strong>

                        <span>

                            ${escapeHTML(value)}

                        </span>

                    </div>

                `).join("")}

            </div>

            <div class="card-actions">

                <a
                    class="button button-saffron"
                    href="${safeURL(
                        scheme.applyUrl || scheme.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer">

                    Check Recruitment & Apply ↗

                </a>

                <a
                    class="button button-outline"
                    href="${safeURL(
                        scheme.sourceUrl || scheme.url
                    )}"
                    target="_blank"
                    rel="noopener noreferrer">

                    Official Notification ↗

                </a>

            </div>

            <p class="static-note">

                This is a recruitment directory entry.

                It does not guarantee that vacancies
                are currently available.

                Verify the latest official notification,
                eligibility, application dates and fees
                before applying.

            </p>

        </div>

    `;

}

// ==========================================
// 27. APPLICATION PLANNER
// ==========================================

function renderApplicationPlan(scheme) {

    const plan = state.plans[scheme.id] || [];

    return `

        <div class="panel">

            <h2>Smart Application Planner</h2>

            <p class="muted">

                Generate a personalised application
                preparation checklist based on the
                available scheme information.

            </p>

            <button
                type="button"
                class="button button-saffron"
                data-act="generate-plan"
                data-id="${escapeHTML(scheme.id)}">

                ✦ Generate Application Plan

            </button>

            ${plan.length ? `

                <div class="plan-overview">

                    <p>

                        <strong>

                            Your Application Roadmap

                        </strong>

                    </p>

                    <p class="small">

                        ${plan.length} preparation steps

                    </p>

                </div>

                <ol class="plan-list">

                    ${plan.map((step, index) => `

                        <li>

                            <p class="plan-when">

                                STEP ${index + 1}

                            </p>

                            <p class="plan-detail">

                                ${escapeHTML(step)}

                            </p>

                        </li>

                    `).join("")}

                </ol>

            ` : ""}

            <p class="static-note">

                This plan is generated using stored
                scheme information and your document checklist.

                Confirm all requirements with the
                responsible government department.

            </p>

        </div>

    `;

}

// ==========================================
// 28. GENERATE APPLICATION PLAN
// ==========================================

function generatePlan(scheme) {

    if (!scheme) {

        return;

    }

    const checkedDocuments =
        state.docs[scheme.id] || [];

    const missingDocuments =

        (scheme.docs || []).filter(

            (documentName, index) =>

                !checkedDocuments.includes(documentName) &&
                !checkedDocuments.includes(index)

        );

    const eligibility = checkEligibility(scheme);

    const deadline = deadlineInfo(scheme);

    const plan = [];

    plan.push(

        "Visit the official portal and read the latest notification or scheme guidelines."

    );

    if (!state.profile) {

        plan.push(

            "Complete your Citizen Profile to perform a preliminary eligibility check."

        );

    }

    if (eligibility.failed.length) {

        plan.push(

            "Review these potentially unmatched conditions: " +

            eligibility.failed.join(", ") + "."

        );

    }

    if (eligibility.unknown.length) {

        plan.push(

            "Collect additional eligibility information for: " +

            eligibility.unknown.join(", ") + "."

        );

    }

    if (deadline.type === "closed") {

        plan.push(

            "The listed deadline has passed. Check whether the next application cycle has been announced."

        );

    } else if (deadline.type === "upcoming") {

        plan.push(

            "The listed application opening date is pending. Prepare your documents before applications begin."

        );

    } else if (scheme.deadline) {

        plan.push(

            "Verify the listed application deadline: " +

            formatDate(scheme.deadline) + "."

        );

    } else {

        plan.push(

            "Check the official portal for current application opening and closing dates."

        );

    }

    if (missingDocuments.length) {

        plan.push(

            "Prepare the following documents: " +

            missingDocuments.join(", ") + "."

        );

    } else {

        plan.push(

            "Review your completed document checklist and confirm all official requirements."

        );

    }

    if (
        scheme.type === "recruitment" ||
        Number(scheme.sector) === 16
    ) {

        plan.push(

            "Verify the educational qualification, age limit, vacancies and selection process."

        );

        plan.push(

            "Check the applicable examination or application fee."

        );

    }

    plan.push(

        ...(scheme.applicationProcedure || [])

    );

    plan.push(

        "Review all entered information before submitting your application."

    );

    plan.push(

        "Download and safely store the application acknowledgement or registration number."

    );

    plan.push(

        "Track your application status through the official portal."

    );

    state.plans[scheme.id] =

        [...new Set(plan)];

    saveState();

    render();

    toast("Application plan generated successfully");

}

// ==========================================
// 29. SAVED SCHEMES AND REMINDERS
// ==========================================

function renderDeadlines() {

    const savedSchemes = schemes.filter(

        scheme => state.saved.includes(scheme.id)

    );

    const reminders = schemes.filter(

        scheme => Boolean(state.dates[scheme.id])

    ).sort((a, b) =>

        state.dates[a.id].localeCompare(
            state.dates[b.id]
        )

    );

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return `

        <section class="container page">

            <h1 class="page-title">

                ${t("saved")}

            </h1>

            <p class="page-subtitle">

                Manage your saved government schemes,
                scholarships, recruitment opportunities
                and application reminders.

            </p>

            <div class="panel">

                <h2>Application Overview</h2>

                <div class="form-grid">

                    <div>

                        <p class="muted">

                            Saved Opportunities

                        </p>

                        <h2>${savedSchemes.length}</h2>

                    </div>

                    <div>

                        <p class="muted">

                            Personal Reminders

                        </p>

                        <h2>${reminders.length}</h2>

                    </div>

                </div>

            </div>

            <h2 class="subsection-title">

                Personal Application Reminders

            </h2>

            ${reminders.length ? `

                <ul class="deadline-list">

                    ${reminders.map(scheme => {

                        const date = state.dates[scheme.id];

                        const reminderDate =

                            new Date(date + "T00:00:00");

                        const difference = Math.round(

                            (
                                Date.UTC(
                                    reminderDate.getFullYear(),
                                    reminderDate.getMonth(),
                                    reminderDate.getDate()
                                ) -

                                Date.UTC(
                                    today.getFullYear(),
                                    today.getMonth(),
                                    today.getDate()
                                )
                            ) / 86400000

                        );

                        let status;

                        if (difference < 0) {

                            status = "Reminder date passed";

                        } else if (difference === 0) {

                            status = "Reminder today";

                        } else {

                            status = difference + " days remaining";

                        }

                        return `

                            <li class="deadline-item">

                                <div class="day-tile ${
                                    difference >= 0 &&
                                    difference <= 7
                                        ? "urgent"
                                        : ""
                                }">

                                    <strong>

                                        ${reminderDate.getDate()}

                                    </strong>

                                    <span>

                                        ${escapeHTML(

                                            reminderDate.toLocaleDateString(
                                                "en-IN",
                                                { month: "short" }
                                            )

                                        )}

                                    </span>

                                </div>

                                <div>

                                    <a
                                        class="deadline-name"
                                        href="#/scheme/${escapeHTML(scheme.id)}">

                                        ${escapeHTML(scheme.name)}

                                    </a>

                                    <p class="deadline-meta">

                                        Personal reminder:

                                        ${escapeHTML(formatDate(date))}

                                    </p>

                                    <p class="deadline-meta">

                                        ${escapeHTML(status)}

                                    </p>

                                    <p class="deadline-meta">

                                        Listed application deadline:

                                        ${escapeHTML(
                                            formatDate(scheme.deadline)
                                        )}

                                    </p>

                                </div>

                                <div class="deadline-item-actions">

                                    <button
                                        type="button"
                                        class="button button-outline"
                                        data-act="calendar"
                                        data-id="${escapeHTML(scheme.id)}">

                                        Calendar

                                    </button>

                                    <button
                                        type="button"
                                        class="text-button"
                                        data-act="remove-reminder"
                                        data-id="${escapeHTML(scheme.id)}">

                                        Remove

                                    </button>

                                </div>

                            </li>

                        `;

                    }).join("")}

                </ul>

            ` : `

                <div class="empty-state">

                    <h3>No reminders added</h3>

                    <p>

                        Open a government opportunity
                        and select a personal reminder date.

                    </p>

                    <a
                        href="#/search"
                        class="button button-saffron">

                        Explore Opportunities →

                    </a>

                </div>

            `}

            <h2 class="subsection-title">

                Saved Opportunities (${savedSchemes.length})

            </h2>

            ${schemeGrid(savedSchemes)}

            <p class="static-note">

                Saved opportunities and reminders are stored
                locally in your browser.

                Email, SMS and automatic background
                notifications are not enabled.

            </p>

        </section>

    `;

}

// ==========================================
// 30. SAVE PERSONAL REMINDER
// ==========================================

function setReminder(scheme) {

    if (!scheme) {

        return;

    }

    const dateInput = $("reminder-date");

    const date = dateInput?.value;

    if (!date) {

        toast("Please select a reminder date");

        return;

    }

    const selectedDate =

        new Date(date + "T00:00:00");

    if (Number.isNaN(selectedDate.getTime())) {

        toast("Please select a valid date");

        return;

    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {

        toast("Please select today or a future date");

        return;

    }

    state.dates[scheme.id] = date;

    if (!state.saved.includes(scheme.id)) {

        state.saved.push(scheme.id);

    }

    saveState();

    render();

    toast("Application reminder saved");

}

// ==========================================
// 31. REMOVE PERSONAL REMINDER
// ==========================================

function removeReminder(scheme) {

    if (!scheme) {

        return;

    }

    delete state.dates[scheme.id];

    saveState();

    render();

    toast("Application reminder removed");

}

// ==========================================
// 32. CALENDAR EXPORT
// ==========================================

function escapeCalendar(value) {

    return String(value || "")

        .replace(/\\/g, "\\\\")

        .replace(/\r?\n/g, "\\n")

        .replace(/,/g, "\\,")

        .replace(/;/g, "\\;");

}

function exportCalendar(scheme) {

    if (!scheme) {

        return;

    }

    const date = state.dates[scheme.id];

    if (!date) {

        toast("Save a personal reminder date first");

        return;

    }

    const timestamp = new Date()

        .toISOString()

        .replace(/[-:]|\.\d{3}/g, "");

    const nextDate = new Date(

        date + "T00:00:00Z"

    );

    if (Number.isNaN(nextDate.getTime())) {

        toast("Invalid reminder date");

        return;

    }

    nextDate.setUTCDate(

        nextDate.getUTCDate() + 1

    );

    const endDate = nextDate

        .toISOString()

        .slice(0, 10)

        .replace(/-/g, "");

    const calendar = [

        "BEGIN:VCALENDAR",

        "VERSION:2.0",

        "PRODID:-//SchemeBridge AI//EN",

        "CALSCALE:GREGORIAN",

        "BEGIN:VEVENT",

        "UID:" +

            scheme.id +

            "-" +

            date +

            "@schemebridge",

        "DTSTAMP:" + timestamp,

        "DTSTART;VALUE=DATE:" +

            date.replace(/-/g, ""),

        "DTEND;VALUE=DATE:" + endDate,

        "SUMMARY:" + escapeCalendar(

            scheme.name + " application reminder"

        ),

        "DESCRIPTION:" + escapeCalendar(

            "Personal application reminder. " +

            "Verify the official application deadline at: " +

            (scheme.applyUrl || scheme.url || "")

        ),

        "BEGIN:VALARM",

        "TRIGGER:-PT9H",

        "ACTION:DISPLAY",

        "DESCRIPTION:Government application reminder",

        "END:VALARM",

        "END:VEVENT",

        "END:VCALENDAR",

        ""

    ].join("\r\n");

    const blob = new Blob(

        [calendar],

        {

            type: "text/calendar;charset=utf-8"

        }

    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =

        scheme.id + "-reminder.ics";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

    toast("Calendar file exported");

}

// ==========================================
// 33. AI ASSISTANT CONVERSATION CONTEXT
// ==========================================

let assistantContext = {

    schemeIds: [],

    lastQuestion: "",

    categories: []

};

// ==========================================
// 34. ASSISTANT CATEGORY KEYWORDS
// ==========================================

const assistantCategoryKeywords = [

    [
        "scholarship",
        "scholarships",
        "education",
        "student",
        "students",
        "college",
        "school",
        "fellowship",
        "vidyasiri",
        "nsp",
        "ssp",
        "aicte",
        "ವಿದ್ಯಾರ್ಥಿ",
        "ವಿದ್ಯಾರ್ಥಿವೇತನ",
        "ಶಿಕ್ಷಣ",
        "छात्रवृत्ति",
        "शिक्षा"
    ],

    [
        "farmer",
        "farmers",
        "farming",
        "agriculture",
        "kisan",
        "crop",
        "ರೈತ",
        "ಕೃಷಿ",
        "किसान",
        "खेती"
    ],

    [
        "healthcare",
        "health",
        "hospital",
        "medical",
        "treatment",
        "ayushman",
        "ಆರೋಗ್ಯ",
        "ಆಸ್ಪತ್ರೆ",
        "स्वास्थ्य",
        "अस्पताल"
    ],

    [
        "housing",
        "house",
        "awas",
        "home construction",
        "ಮನೆ",
        "ವಸತಿ",
        "आवास",
        "मकान"
    ],

    [
        "internship",
        "internships",
        "apprenticeship",
        "skill development",
        "skill training",
        "employment assistance",
        "ಕೌಶಲ್ಯ",
        "कौशल"
    ],

    [
        "women",
        "woman",
        "maternity",
        "pregnancy",
        "child welfare",
        "ಮಹಿಳೆ",
        "ಮಗು",
        "महिला",
        "बच्चा"
    ],

    [
        "business",
        "startup",
        "enterprise",
        "msme",
        "mudra",
        "entrepreneur",
        "ವ್ಯಾಪಾರ",
        "व्यवसाय"
    ],

    [
        "pension",
        "widow",
        "elderly",
        "senior citizen",
        "disability",
        "social welfare",
        "ಪಿಂಚಣಿ",
        "पेंशन"
    ],

    [
        "food",
        "ration",
        "nutrition",
        "grain",
        "ಆಹಾರ",
        "ಪಡಿತರ",
        "राशन",
        "भोजन"
    ],

    [
        "solar",
        "electricity",
        "energy",
        "environment",
        "lpg",
        "ವಿದ್ಯುತ್",
        "ಸೌರ",
        "बिजली",
        "सौर"
    ],

    [
        "bank account",
        "insurance",
        "savings",
        "banking",
        "ಬ್ಯಾಂಕ್",
        "ಬಿಮೆ",
        "बैंक",
        "बीमा"
    ],

    [
        "research",
        "innovation",
        "science",
        "technology",
        "ವಿಜ್ಞಾನ",
        "विज्ञान"
    ],

    [
        "sports",
        "athlete",
        "culture",
        "artist",
        "ಕ್ರೀಡೆ",
        "खेल",
        "कला"
    ],

    [
        "transport",
        "tourism",
        "bus pass",
        "travel",
        "ಪ್ರಯಾಣ",
        "बस",
        "यात्रा"
    ],

    [
        "legal aid",
        "justice",
        "public safety",
        "law",
        "ಕಾನೂನು",
        "न्याय",
        "कानून"
    ],

    [
        "water",
        "sanitation",
        "toilet",
        "drinking water",
        "ನೀರು",
        "पानी",
        "स्वच्छता"
    ],

    [
        "job",
        "jobs",
        "recruitment",
        "vacancy",
        "vacancies",
        "upsc",
        "ssc",
        "kpsc",
        "isro",
        "drdo",
        "ibps",
        "rrb",
        "sbi",
        "railway",
        "railways",
        "police",
        "defence",
        "constable",
        "government exam",
        "ಸರ್ಕಾರಿ ಉದ್ಯೋಗ",
        "ನೇಮಕಾತಿ",
        "सरकारी नौकरी",
        "भर्ती"
    ]

];

// ==========================================
// 35. ASSISTANT STOP WORDS
// ==========================================

const assistantStopWords = new Set(

    (

        "a an the is are was were be been being " +

        "what which who when where why how can could " +

        "should would will do does did i me my you your " +

        "we our they them their it its this that these those " +

        "for of to in on at by with from and or as about " +

        "please tell give show find list get want need " +

        "know explain provide information details all " +

        "government govt scheme schemes programme programmes " +

        "apply application applications deadline deadlines " +

        "last closing opening date dates documents document " +

        "required requirement requirements eligibility eligible " +

        "benefit benefits procedure process available latest " +

        "current currently status qualification qualifications " +

        "salary salaries fee fees vacancy vacancies recruitment " +

        "job jobs notification notifications selection " +

        "exam examination exams age limit limits central " +

        "karnataka state india official portal link links " +

        "after before today now year years"

    ).split(/\s+/)

);

// ==========================================
// 36. NORMALISE ASSISTANT TEXT
// ==========================================

function normalizeAssistantText(value) {

    return String(value || "")

        .normalize("NFKC")

        .toLowerCase()

        .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")

        .replace(/\s+/g, " ")

        .trim();

}

function tokenizeAssistantText(value) {

    const normalized = normalizeAssistantText(value);

    if (!normalized) {

        return [];

    }

    return normalized

        .split(" ")

        .filter(Boolean);

}

function containsAssistantPhrase(text, phrase) {

    const normalizedText =

        " " + normalizeAssistantText(text) + " ";

    const normalizedPhrase =

        " " + normalizeAssistantText(phrase) + " ";

    return normalizedText.includes(normalizedPhrase);

}

// ==========================================
// 37. COMMON SCHEME AND JOB ALIASES
// ==========================================

const assistantAliases = {

    "pm kisan": ["pm-kisan", "kisan samman nidhi"],

    "pragati": ["pragati"],

    "saksham": ["saksham"],

    "swanath": ["swanath"],

    "nsp": ["national scholarship portal"],

    "ssp": ["ssp", "state scholarship portal"],

    "vidyasiri": ["vidyasiri"],

    "nmms": ["nmms", "national means"],

    "pmjay": ["ayushman", "pmjay", "pm-jay"],

    "ayushman bharat": ["ayushman"],

    "pmay": ["pmay", "awas yojana"],

    "mudra": ["mudra"],

    "gruha lakshmi": ["gruha lakshmi", "gruhalakshmi"],

    "gruha jyothi": ["gruha jyothi", "gruhajyothi"],

    "yuva nidhi": ["yuva nidhi"],

    "ias": ["civil services", "upsc cse"],

    "ips": ["civil services", "upsc cse"],

    "kas": ["kpsc kas", "administrative service"],

    "cgl": ["ssc cgl", "combined graduate level"],

    "chsl": ["ssc chsl", "combined higher secondary"],

    "nda": ["upsc nda", "national defence academy"],

    "cds": ["upsc cds", "combined defence services"],

    "ntpc": ["rrb ntpc", "non technical popular"],

    "gds": ["post gds", "gramin dak sevak"],

    "isro": ["isro", "indian space research"],

    "drdo": ["drdo", "defence research"],

    "kpsc": ["kpsc", "karnataka public service"],

    "upsc": ["upsc", "union public service"],

    "ibps": ["ibps", "banking personnel selection"],

    "sbi": ["sbi", "state bank of india"],

    "rrb": ["rrb", "railway recruitment"]

};

// ==========================================
// 38. IDENTIFY QUESTION INTENT
// ==========================================

function identifyAssistantIntent(question) {

    const text = normalizeAssistantText(question);

    return {

        deadline:

            /deadline|last date|closing date|opening date|when to apply|application date|ಕೊನೆಯ ದಿನಾಂಕ|अंतिम तिथि/u

                .test(text),

        documents:

            /document|certificate|marksheet|ದಾಖಲೆ|दस्तावेज/u

                .test(text),

        procedure:

            /how to apply|application process|procedure|registration|register|ಅರ್ಜಿ ಸಲ್ಲಿಸುವ|आवेदन कैसे/u

                .test(text),

        eligibility:

            /eligib|qualification|who can apply|age limit|income limit|ಅರ್ಹತೆ|पात्रता/u

                .test(text),

        benefits:

            /benefit|amount|financial assistance|how much|ಲಾಭ|लाभ/u

                .test(text),

        salary:

            /salary|pay scale|monthly pay|ವೇತನ|वेतन/u

                .test(text),

        vacancies:

            /vacanc|number of posts|available posts|रिक्ति/u

                .test(text),

        fee:

            /application fee|exam fee|registration fee|शुल्क/u

                .test(text),

        selection:

            /selection process|exam pattern|selection procedure|interview/u

                .test(text),

        link:

            /apply link|official link|website|portal|application link/u

                .test(text),

        profile:

            /my eligibility|am i eligible|schemes for me|jobs for me|scholarships for me|based on my profile|my profile/u

                .test(text),

        current:

            /currently open|applications open|active vacancies|latest jobs|current vacancies|open now/u

                .test(text)

    };

}

// ==========================================
// 39. ASSISTANT CATEGORY DETECTION
// ==========================================

function detectAssistantCategories(question) {

    let categories = assistantCategoryKeywords

        .map((keywords, index) => ({

            index,

            matched: keywords.some(keyword =>

                containsAssistantPhrase(
                    question,
                    keyword
                )

            )

        }))

        .filter(item => item.matched)

        .map(item => item.index);

    const text = normalizeAssistantText(question);

    const recruitmentQuestion =

        /\b(job|jobs|recruitment|vacancy|vacancies|upsc|ssc|kpsc|isro|drdo|ibps|rrb|sbi|constable|kas)\b/u

            .test(text) ||

        text.includes("ಸರ್ಕಾರಿ ಉದ್ಯೋಗ") ||

        text.includes("सरकारी नौकरी");

    if (recruitmentQuestion) {

        categories = [16];

    }

    return categories;

}

// ==========================================
// 40. CORRECTED ASSISTANT RESPONSE ENGINE
// ==========================================

// ==========================================
// CONVERSATIONAL CITIZEN PROFILE
// ==========================================

let conversationProfile = {};

function handleCitizenConversation(question) {

    const text = String(question || "")
        .toLowerCase()
        .trim();

    // Detect age from natural-language questions.

    const ageMatch = text.match(
        /\b(\d{1,3})\s*[- ]?\s*(?:years?|yrs?)[- ]?\s*old\b/
    );

    if (ageMatch) {
        const age = Number(ageMatch[1]);

        if (age > 0 && age <= 120) {
            conversationProfile.age = age;
        }
    }

    // Detect education and occupation.

    const engineering = /\b(engineering|b\.?tech|b\.?e\.?)\b/i
        .test(text);

    if (engineering) {

        conversationProfile.occupation = "student";
        conversationProfile.education = "undergraduate";
        conversationProfile.course = "engineering";

    
    } else if (/\bdiploma\b/i.test(text)) {

        conversationProfile.occupation = "student";
        conversationProfile.education = "diploma";
        conversationProfile.course = "diploma";

    } else if (/\bpostgraduate\b/i.test(text)) {

        conversationProfile.occupation = "student";
        conversationProfile.education = "postgraduate";
        conversationProfile.course = "postgraduate";

    } else if (/\bundergraduate\b/i.test(text)) {

        conversationProfile.occupation = "student";
        conversationProfile.education = "undergraduate";
        conversationProfile.course = "undergraduate";

    } else if (/\bschool\b/i.test(text)) {

        conversationProfile.occupation = "student";
        conversationProfile.education = "school";
        conversationProfile.course = "school";

    } else if (/\bstudents?\b/i.test(text)) {

        conversationProfile.occupation = "student";

    }


    // Detect gender.

    if (/\b(female|girl|woman)\b/.test(text)) {

        conversationProfile.gender = "female";

    } else if (/\b(male|boy|man)\b/.test(text)) {

        conversationProfile.gender = "male";

    }

    // Detect state.

    const detectedState = states.find(item =>
        text.includes(item.toLowerCase())
    );

    if (detectedState) {
        conversationProfile.state = detectedState;
    }

    // Detect social category.

    const categoryMatch = text.match(
        /\b(sc|st|obc|ews|general|ebc|dnt)\b/i
    );

    if (categoryMatch) {

        conversationProfile.category =
            categoryMatch[1].toUpperCase();

    }

    // Detect annual income.

    const incomeMatch = text.match(
        /(?:income|salary).*?(\d[\d,]*(?:\.\d+)?)\s*(lakh|lac|thousand|k)?/i
    );

    if (incomeMatch) {

        let income = Number(
            incomeMatch[1].replace(/,/g, "")
        );

        const unit = incomeMatch[2];

        if (unit === "lakh" || unit === "lac") {
            income *= 100000;
        }

        if (unit === "thousand" || unit === "k") {
            income *= 1000;
        }

        conversationProfile.income = income;

    }

    // Detect personal eligibility requests.

    const personalRequest =
        /\b(i am|i'm|my age|my income|my category|my family|for me|my eligible|am i eligible|i study|i belong|i live)\b/i
            .test(text);

    const profile = {
        ...(state.profile || {}),
        ...conversationProfile
    };

    
// Recognize short answers to profile questions.

const courseReply =
    /^(engineering|engineering student|b\.?e\.?|b\.?tech|diploma|diploma student|school|school education|undergraduate|undergraduate degree|postgraduate|postgraduate degree|degree student)$/i
        .test(text);

const profileReply =
    /^(male|female|boy|girl|sc|st|obc|general|ews|ebc|dnt)$/i
        .test(text);

const studentRequest =
    /\b(scholarships?|student schemes|education schemes|educational schemes)\b/i
        .test(text);

const activeConversation =
    Object.keys(conversationProfile).length > 0;

const explicitJobRequest =
    /\b(jobs?|recruitment|vacancies|vacancy|upsc|ssc|kpsc)\b/i
        .test(text);

    if (explicitJobRequest) {
        return null;
    }

    if (
        !personalRequest &&
        !(
            activeConversation &&
            (
                courseReply ||
                profileReply ||
                studentRequest ||
                ageMatch ||
                incomeMatch ||
                detectedState
            )
        )
    ) {
        return null;
    }


    // Ask for occupation if unavailable.

    if (!profile.occupation) {

        return {
            text:
                "I can help you discover suitable government schemes.\n\n" +
                "Are you a student, farmer, employee, business owner or currently unemployed?",
            sources: []
        };

    }

    // Student-specific guidance.

    if (profile.occupation === "student") {

        if (!profile.course && !profile.education) {

            return {
                text:
                    "I understand that you are a student" +
                    (profile.age
                        ? " aged " + profile.age
                        : "") +
                    ".\n\n" +
                    "Which course are you currently pursuing?\n\n" +
                    "For example:\n" +
                    "• Engineering\n" +
                    "• Diploma\n" +
                    "• School education\n" +
                    "• Undergraduate degree\n" +
                    "• Postgraduate degree",
                sources: []
            };

        }

        const studentSchemes = schemes.filter(scheme => {

            if (Number(scheme.sector) !== 0) {
                return false;
            }

            if (
                profile.state &&
                scheme.government === "Karnataka State" &&
                profile.state !== "Karnataka"
            ) {
                return false;
            }

            if (
                profile.age != null &&
                scheme.minAge != null &&
                profile.age < scheme.minAge
            ) {
                return false;
            }

            if (
                profile.age != null &&
                scheme.maxAge != null &&
                profile.age > scheme.maxAge
            ) {
                return false;
            }

            if (
                profile.income != null &&
                scheme.incomeLimit != null &&
                profile.income > scheme.incomeLimit
            ) {
                return false;
            }

            if (
                profile.gender &&
                scheme.rules?.gender &&
                profile.gender.toLowerCase() !==
                String(scheme.rules.gender).toLowerCase()
            ) {
                return false;
            }

            if (
                profile.category &&
                typeof scheme.rules?.category === "string" &&
                profile.category.toLowerCase() !==
                scheme.rules.category.toLowerCase()
            ) {
                return false;
            }

            return true;

        });

        // Prioritize engineering-related scholarships.

        const preferredIds = [
            "pragati",
            "saksham-degree",
            "swanath-degree",
            "central-sector",
            "ssp",
            "vidyasiri",
            "vidyalaxmi",
            "csis"
        ];

        const results = studentSchemes
            .filter(scheme =>
                preferredIds.includes(scheme.id)
            )
            .sort((a, b) =>
                preferredIds.indexOf(a.id) -
                preferredIds.indexOf(b.id)
            )
            .slice(0, 8);

        const missing = [];

        if (!profile.state) {
            missing.push("State");
        }

        if (!profile.gender) {
            missing.push("Gender");
        }

        if (!profile.category) {
            missing.push("Social category");
        }

        if (profile.income == null) {
            missing.push("Annual family income");
        }

        let answer =
            "Based on the information you provided:\n\n";

        if (profile.age) {
            answer += "Age: " + profile.age + "\n";
        }

        answer += "Occupation: Student\n";

        if (profile.course) {
            answer += "Course: " + profile.course + "\n";
        }

        if (profile.state) {
            answer += "State: " + profile.state + "\n";
        }

        answer +=
            "\nHere are some potential educational programmes:\n\n";

        if (!results.length) {

            answer +=
                "No suitable programme was found in the selected shortlist.\n";

        }

        results.forEach((scheme, index) => {

            answer +=
                (index + 1) + ". " + scheme.name + "\n";

            answer +=
                "Benefits: " + scheme.benefit + "\n";

            answer +=
                "Eligibility: " +
                (scheme.eligibility || []).join("; ") +
                "\n";

            answer +=
                "Listed deadline: " +
                formatDate(scheme.deadline) +
                "\n\n";

        });

        if (missing.length) {

            answer +=
                "To narrow down these recommendations, " +
                "please provide:\n\n";

            missing.forEach(item => {
                answer += "• " + item + "\n";
            });

        }

        answer +=
            "\nThese are potential opportunities, not confirmed eligibility. " +
            "Verify all requirements on the official portals.";

        return {
            text: answer,
            sources: results
        };

    }

    // Allow the existing assistant to handle other questions.

    return null;

}

function assistantResponse(question) {
    const conversationalAnswer =
    handleCitizenConversation(question);

    if (conversationalAnswer !== null) {
        return conversationalAnswer;
    }

    const originalQuestion =

        String(question || "").trim();

    const text = normalizeAssistantText(

        originalQuestion

    );

    if (!text) {

        return {

            text: "Please enter a question.",

            sources: []

        };

    }

    // Handle greetings without returning random schemes.

    if (

        /^(hi|hello|hey|good morning|good afternoon|good evening|namaste|ನಮಸ್ಕಾರ|नमस्ते)$/u

            .test(text)

    ) {

        return {

            text:

                "Hello! Welcome to SchemeBridge AI.\n\n" +

                "I can help you find:\n" +

                "• Government scholarships\n" +

                "• Central and Karnataka government jobs\n" +

                "• Agriculture and farmer benefits\n" +

                "• Healthcare and housing schemes\n" +

                "• Eligibility requirements\n" +

                "• Application deadlines and documents\n\n" +

                "What would you like to know?",

            sources: []

        };

    }

    if (

        /^(thanks|thank you|thankyou|ok thanks|ಧನ್ಯವಾದಗಳು|धन्यवाद)$/u

            .test(text)

    ) {

        return {

            text:

                "You're welcome! Let me know if you need help with another government opportunity.",

            sources: []

        };

    }

    const intent = identifyAssistantIntent(text);

    let categories = detectAssistantCategories(text);

    // Remove generic words from the question.

    let tokens = [

        ...new Set(

            tokenizeAssistantText(text).filter(

                word =>

                    !assistantStopWords.has(word) &&

                    word.length > 1

            )

        )

    ];

    // Detect location preferences.

    const karnatakaOnly =

        containsAssistantPhrase(text, "karnataka government") ||

        containsAssistantPhrase(text, "karnataka state") ||

        containsAssistantPhrase(text, "state government") ||

        text.includes("ಕರ್ನಾಟಕ ಸರ್ಕಾರ") ||

        text.includes("कर्नाटक सरकार");

    const centralOnly =

        containsAssistantPhrase(text, "central government") ||

        text.includes("ಕೇಂದ್ರ ಸರ್ಕಾರ") ||

        text.includes("केंद्र सरकार");

    const karnatakaMentioned =

        containsAssistantPhrase(text, "karnataka") ||

        text.includes("ಕರ್ನಾಟಕ") ||

        text.includes("कर्नाटक");

    // Detect known scheme aliases.

    const matchedAliases = Object.entries(

        assistantAliases

    ).filter(([alias]) =>

        containsAssistantPhrase(text, alias)

    );

    // Determine whether this is a follow-up question.

    const followUpQuestion =

        assistantContext.schemeIds.length > 0 &&

        categories.length === 0 &&

        matchedAliases.length === 0 &&

        !karnatakaOnly &&

        !centralOnly &&

        (

            /^(what about|how about|tell me more|and what|its|their|this scheme|that scheme|these schemes)/u

                .test(text) ||

            (

                tokens.length === 0 &&

                Object.values(intent).some(Boolean)

            )

        );

    // Handle profile-specific questions.

    if (intent.profile && !state.profile) {

        return {

            text:

                "Please complete your Citizen Profile on the homepage first.\n\n" +

                "I can then use your age, education, occupation, income and state to identify preliminary matches.",

            sources: []

        };

    }

    // Do not pretend to have live recruitment data.

    if (intent.current) {

        const liveCandidates = schemes.filter(scheme => {

            if (

                categories.length &&

                !categories.includes(Number(scheme.sector))

            ) {

                return false;

            }

            if (

                karnatakaOnly &&

                scheme.government !== "Karnataka State"

            ) {

                return false;

            }

            if (

                centralOnly &&

                scheme.government !== "Central"

            ) {

                return false;

            }

            return true;

        });

        const relevantLiveCandidates =

            liveCandidates.filter(scheme => {

                if (!tokens.length) {

                    return true;

                }

                const searchable =

                    normalizeAssistantText([

                        scheme.name,

                        scheme.id,

                        scheme.department,

                        scheme.category,

                        scheme.qualification

                    ].join(" "));

                return tokens.some(word =>

                    containsAssistantPhrase(searchable, word)

                );

            }).slice(0, 5);

        return {

            text:

                "I cannot confirm live application or vacancy status because this version uses a local catalogue.\n\n" +

                (

                    relevantLiveCandidates.length

                        ? "Check the relevant official portals listed below for current notifications and application dates."

                        : "Please enter a specific recruitment organisation or government scheme name."

                ),

            sources: relevantLiveCandidates

        };

    }

    // Start with the relevant catalogue.

    let candidates = schemes.filter(scheme => {

        if (

            categories.length &&

            !categories.includes(Number(scheme.sector))

        ) {

            return false;

        }

        if (

            karnatakaOnly &&

            scheme.government !== "Karnataka State"

        ) {

            return false;

        }

        if (

            centralOnly &&

            scheme.government !== "Central"

        ) {

            return false;

        }

        return true;

    });

    // Reuse previously discussed schemes for follow-ups.

    if (followUpQuestion) {

        candidates = candidates.filter(scheme =>

            assistantContext.schemeIds.includes(scheme.id)

        );

        categories = assistantContext.categories;

    }

    // Rank only genuinely relevant results.

    let ranked = candidates.map(scheme => {

        const nameText = normalizeAssistantText(

            scheme.name

        );

        const identityText = normalizeAssistantText([

            scheme.id,

            scheme.name,

            scheme.department

        ].join(" "));

        const searchableText = normalizeAssistantText([

            scheme.name,

            scheme.category,

            scheme.department,

            scheme.description,

            scheme.benefit,

            scheme.qualification,

            scheme.educationLevel,

            ...(scheme.eligibility || [])

        ].join(" "));

        let score = 0;

        let identityScore = 0;

        let matchedWords = 0;

        // Full scheme name receives highest priority.

        if (

            nameText &&

            containsAssistantPhrase(text, nameText)

        ) {

            score += 120;

            identityScore += 120;

        }

        // Match known aliases such as PM-KISAN or ISRO.

        matchedAliases.forEach(([alias, values]) => {

            const aliasMatch = values.some(value =>

                containsAssistantPhrase(
                    identityText,
                    value
                )

            );

            if (aliasMatch) {

                score += 50;

                identityScore += 50;

            }

        });

        // Match meaningful words only.

        tokens.forEach(word => {

            if (

                containsAssistantPhrase(nameText, word)

            ) {

                score += 15;

                identityScore += 15;

                matchedWords++;

            } else if (

                containsAssistantPhrase(identityText, word)

            ) {

                score += 8;

                identityScore += 8;

                matchedWords++;

            } else if (

                containsAssistantPhrase(searchableText, word)

            ) {

                score += 3;

                matchedWords++;

            }

        });

        // Category relevance is not enough for
        // an unrelated specific question.

        const categoryMatch =

            categories.includes(Number(scheme.sector));

        if (categoryMatch) {

            score += 5;

        }

        // Prefer Karnataka records when Karnataka
        // is mentioned, without excluding Central schemes.

        if (

            karnatakaMentioned &&

            scheme.government === "Karnataka State"

        ) {

            score += 4;

        }

        // Use profile information only when requested.

        const eligibility = checkEligibility(scheme);

        if (intent.profile) {

            if (eligibility.status === "Potential match") {

                score += 10;

            } else if (

                eligibility.status === "Not matched"

            ) {

                score -= 20;

            }

        }

        return {

            scheme,

            score,

            identityScore,

            matchedWords,

            categoryMatch,

            eligibility

        };

    });


    // Remove irrelevant results.

    ranked = ranked.filter(item => {

        if (
            intent.profile &&
            item.eligibility.status === "Not matched"
        ) {
            return false;
        }

        // Allow genuine follow-up questions.

        if (followUpQuestion) {
            return assistantContext.schemeIds.includes(
                item.scheme.id
            );
        }

        // Prioritize recognized scheme names.

        if (matchedAliases.length > 0) {
            return item.identityScore >= 50;
        }

        // Remove broad category words from specific searches.

        const specificTokens = tokens.filter(word => {

            return !categories.some(index => {

                const keywords =
                    assistantCategoryKeywords[index] || [];

                return keywords.some(keyword =>
                    containsAssistantPhrase(keyword, word)
                );

            });

        });

        // Handle general category questions.

        if (
            categories.length > 0 &&
            specificTokens.length === 0
        ) {
            return item.categoryMatch;
        }

        // Handle profile-based recommendations.

        if (
            intent.profile &&
            specificTokens.length === 0
        ) {
            return item.eligibility.status ===
                "Potential match";
        }

        // Do not return random schemes.

        if (specificTokens.length === 0) {
            return false;
        }

        const searchableText = normalizeAssistantText([

            item.scheme.name,
            item.scheme.id,
            item.scheme.department,
            item.scheme.description,
            item.scheme.benefit,
            item.scheme.qualification,
            item.scheme.educationLevel,
            ...(item.scheme.eligibility || [])

        ].join(" "));

        const matchedTokens = specificTokens.filter(word =>

            containsAssistantPhrase(
                searchableText,
                word
            )

        );

        // Require meaningful matches.

        const minimumMatches = Math.max(
            1,
            Math.ceil(specificTokens.length * 0.75)
        );

        if (matchedTokens.length < minimumMatches) {
            return false;
        }

        // Reject results outside the requested category.

        if (
            categories.length > 0 &&
            !item.categoryMatch
        ) {
            return false;
        }

        return true;

    });


    // Sort by relevance.

    ranked.sort((a, b) =>

        b.score - a.score ||

        b.identityScore - a.identityScore

    );

    // Avoid unrelated suggestions when an exact
    // scheme or recruitment name is recognised.

    if (

        ranked.length &&

        ranked[0].identityScore >= 50

    ) {

        ranked = ranked.filter(item =>

            item.identityScore >= 50

        );

    }

    // Return the most relevant results.

    const results = ranked

        .slice(0, 5)

        .map(item => item.scheme);

    if (!results.length) {

        return {

            text:

                "I could not find a relevant answer in the local government catalogue.\n\n" +

                "Try asking about a specific scheme, scholarship, recruitment organisation or government benefit.\n\n" +

                "Examples:\n" +

                "• AICTE Pragati scholarship eligibility\n" +

                "• Karnataka government jobs\n" +

                "• ISRO recruitment qualification\n" +

                "• PM-KISAN application procedure\n" +

                "• Ayushman Bharat benefits\n\n" +

                "I will not provide unrelated schemes or invent missing information.",

            sources: []

        };

    }

    // Generate an answer based on the actual question.

    const answers = results.map((scheme, index) => {

        const lines = [

            `${index + 1}. ${scheme.name}`,

            "Department: " +

                (scheme.department || "Check official portal")

        ];

        const isJob =

            scheme.type === "recruitment" ||

            Number(scheme.sector) === 16;

        const hasSpecificIntent =

            intent.deadline ||

            intent.documents ||

            intent.procedure ||

            intent.eligibility ||

            intent.benefits ||

            intent.salary ||

            intent.vacancies ||

            intent.fee ||

            intent.selection ||

            intent.link;

        // Answer deadline questions.

        if (intent.deadline) {

            lines.push(

                "Application opening date: " +

                    formatDate(scheme.openingDate),

                "Application deadline: " +

                    formatDate(scheme.deadline),

                "Status: " +

                    deadlineInfo(scheme).label

            );

            if (scheme.deadlineNote) {

                lines.push(scheme.deadlineNote);

            }

        }

        // Answer document questions.

        if (intent.documents) {

            lines.push("\nRequired documents:");

            if (scheme.docs?.length) {

                scheme.docs.forEach(documentName => {

                    lines.push("• " + documentName);

                });

            } else {

                lines.push(

                    "Check the official notification for document requirements."

                );

            }

        }

        // Answer application procedure questions.

        if (intent.procedure) {

            lines.push("\nApplication procedure:");

            if (scheme.applicationProcedure?.length) {

                scheme.applicationProcedure.forEach(

                    (step, stepIndex) => {

                        lines.push(

                            `${stepIndex + 1}. ${step}`

                        );

                    }

                );

            } else {

                lines.push(

                    "Follow the instructions on the official portal."

                );

            }

        }

        // Answer eligibility questions.

        if (intent.eligibility || intent.profile) {

            lines.push("\nEligibility requirements:");

            (scheme.eligibility || []).forEach(

                condition => {

                    lines.push("• " + condition);

                }

            );

            if (scheme.qualification) {

                lines.push(

                    "Educational qualification: " +

                    scheme.qualification

                );

            }

            if (scheme.incomeLimit != null) {

                lines.push(

                    "Annual income limit: ₹" +

                    Number(scheme.incomeLimit)

                        .toLocaleString("en-IN")

                );

            }

            if (scheme.minAge != null) {

                lines.push(

                    "Minimum age: " +

                    scheme.minAge + " years"

                );

            }

            if (scheme.maxAge != null) {

                lines.push(

                    "Maximum age: " +

                    scheme.maxAge + " years"

                );

            }

            if (intent.profile && state.profile) {

                const result = checkEligibility(scheme);

                lines.push(

                    "Your preliminary eligibility: " +

                    result.status

                );

                if (result.unknown.length) {

                    lines.push(

                        "Additional information required: " +

                        result.unknown.join(", ")

                    );

                }

            }

        }

        // Answer benefit-related questions.

        if (intent.benefits) {

            lines.push(

                "\nBenefits: " +

                (

                    scheme.benefit ||

                    "Check official guidelines"

                )

            );

        }

        // Answer recruitment-specific questions.

        if (intent.salary) {

            lines.push(

                isJob

                    ? "Salary: " +

                        (

                            scheme.salary ||

                            "Check official notification"

                        )

                    : "This is not a recruitment entry. Benefit: " +

                        (

                            scheme.benefit ||

                            "Check official guidelines"

                        )

            );

        }

        if (intent.vacancies) {

            lines.push(

                isJob

                    ? "Vacancies: " +

                        (

                            scheme.vacancies ??

                            "Current vacancy count is not available in the local catalogue."

                        )

                    : "Vacancy information is not applicable to this scheme."

            );

        }

        if (intent.fee) {

            lines.push(

                "Application fee: " +

                (

                    scheme.applicationFee ||

                    "Check official application guidelines."

                )

            );

        }

        if (intent.selection) {

            lines.push(

                "Selection process: " +

                (

                    scheme.selectionProcess ||

                    "Check official selection guidelines."

                )

            );

        }

        // General information when no specific
        // question intent is identified.

        if (!hasSpecificIntent) {

            if (isJob) {

                lines.push(

                    "Qualification: " +

                        (

                            scheme.qualification ||

                            "Check official notification"

                        ),

                    "Selection process: " +

                        (

                            scheme.selectionProcess ||

                            "Check official notification"

                        ),

                    "Vacancies: " +

                        (

                            scheme.vacancies ??

                            "Check official notification"

                        ),

                    "Salary: " +

                        (

                            scheme.salary ||

                            "As per notification"

                        )

                );

            } else {

                lines.push(

                    "Benefits: " +

                    (

                        scheme.benefit ||

                        "Check official portal"

                    )

                );

            }

            lines.push(

                "Application deadline: " +

                formatDate(scheme.deadline)

            );

        }

        // Include official application link.

        lines.push(

            "\nOfficial application portal: " +

            (

                scheme.applyUrl ||

                scheme.url ||

                "Not available"

            )

        );

        return lines.join("\n");

    });

    // Save context for the next question.

    assistantContext = {

        schemeIds: results.map(scheme => scheme.id),

        lastQuestion: originalQuestion,

        categories: categories

    };

    return {

        text:

            "Here is the relevant information from the SchemeBridge catalogue:\n\n" +

            answers.join("\n\n") +

            "\n\nPlease verify current dates, eligibility and application availability on the official government portal.",

        sources: results

    };

}

// ==========================================
// 41. AI ASSISTANT SUGGESTIONS
// ==========================================

const assistantSuggestions = [

    "Show me government scholarships",

    "Scholarships for engineering students",

    "Show me Karnataka government jobs",

    "ISRO recruitment qualification",

    "What are the benefits of PM-KISAN?",

    "How to apply for AICTE Pragati?",

    "Show me healthcare schemes",

    "What documents are required for SSP?",

    "Show me housing schemes",

    "Check my eligibility"

];

// ==========================================
// 42. RENDER AI ASSISTANT PAGE
// ==========================================

function renderAssistant() {

    const messages = ui.messages || [];

    return `

        <section class="narrow page assistant-layout">

            <div class="assistant-header">

                <h1 class="page-title">

                    ✦ ${t("assistant")}

                </h1>

                <p class="page-subtitle">

                    Your government scheme and
                    recruitment information assistant.

                </p>

                <div class="card-actions">

                    <label class="checkbox-field">

                        <input
                            type="checkbox"
                            id="auto-speak"
                            ${ui.autoSpeak ? "checked" : ""}>

                        Read answers aloud

                    </label>

                    <button
                        type="button"
                        class="text-button"
                        data-act="clear-chat">

                        Clear Conversation

                    </button>

                </div>

            </div>

            <div
                class="chat-messages"
                id="chat-messages"
                aria-live="polite">

                ${messages.length ? `

                    ${messages.map((message, index) => `

                        <div class="chat-message ${
                            message.role === "user"
                                ? "user"
                                : ""
                        }">

                            <p class="small">

                                <strong>

                                    ${message.role === "user"

                                        ? "You"

                                        : "SchemeBridge AI"

                                    }

                                </strong>

                            </p>

                            <div class="message-text">${escapeHTML(message.text)}</div>
                            
                            ${message.role !== "user" &&

                            message.sources?.length ? `

                                <div class="sources">

                                    <p>

                                        <strong>

                                            Related Government Opportunities

                                        </strong>

                                    </p>

                                    <ul>

                                        ${message.sources.map(scheme => `

                                            <li>

                                                <a
                                                    class="link"
                                                    href="#/scheme/${escapeHTML(scheme.id)}">

                                                    ${escapeHTML(scheme.name)}

                                                </a>

                                                <div class="card-actions">

                                                    <a
                                                        class="button button-outline"
                                                        href="#/scheme/${escapeHTML(scheme.id)}">

                                                        View Details

                                                    </a>

                                                    <a
                                                        class="button button-saffron"
                                                        href="${safeURL(
                                                            scheme.applyUrl ||
                                                            scheme.url
                                                        )}"
                                                        target="_blank"
                                                        rel="noopener noreferrer">

                                                        Official Portal ↗

                                                    </a>

                                                </div>

                                            </li>

                                        `).join("")}

                                    </ul>

                                </div>

                            ` : ""}

                            ${message.role !== "user" ? `

                                <button
                                    type="button"
                                    class="text-button"
                                    data-act="speak"
                                    data-index="${index}">

                                    🔊 Read Answer

                                </button>

                            ` : ""}

                        </div>

                    `).join("")}

                ` : `

                    <div class="chat-message">

                        <p>

                            <strong>SchemeBridge AI</strong>

                        </p>

                        <p>

                            Hello! I am your government
                            information assistant.

                        </p>

                        <p>

                            Ask me about scholarships,
                            government jobs, eligibility,
                            application deadlines,
                            documents or government benefits.

                        </p>

                        <p>

                            You can type your question
                            or use the microphone.

                        </p>

                    </div>

                `}

            </div>

            ${!messages.length ? `

                <div class="suggestion-list">

                    ${assistantSuggestions.map(question => `

                        <button
                            type="button"
                            class="suggestion"
                            data-act="suggestion"
                            data-question="${escapeHTML(question)}">

                            ${escapeHTML(question)}

                        </button>

                    `).join("")}

                </div>

            ` : ""}

            <form
                id="chat-form"
                class="chat-form">

                <button
                    type="button"
                    class="round-button ${
                        ui.listening ? "listening" : ""
                    }"
                    data-act="mic"
                    aria-label="Start or stop voice input">

                    🎙️

                </button>

                <input
                    type="text"
                    id="chat-input"
                    name="question"
                    placeholder="Ask about schemes, scholarships or jobs..."
                    autocomplete="off"
                    maxlength="1000"
                    required>

                <button
                    type="submit"
                    class="round-button send"
                    aria-label="Send question">

                    ➤

                </button>

            </form>

            <p class="static-note">

                SchemeBridge AI currently uses
                a local catalogue and keyword-based
                question matching.

                Live government data, full multilingual
                answer generation and LLM-based
                reasoning are not yet connected.

                Always verify official information.

            </p>

        </section>

    `;

}

// ==========================================
// 43. SEND QUESTION TO ASSISTANT
// ==========================================

function askAssistant(question) {

    const cleanQuestion =

        String(question || "").trim();

    if (!cleanQuestion) {

        toast("Please enter a question");

        return;

    }

    ui.messages.push({

        role: "user",

        text: cleanQuestion,

        sources: []

    });

    const response = assistantResponse(

        cleanQuestion

    );

    ui.messages.push({

        role: "assistant",

        text: response.text,

        sources: response.sources || []

    });

    render();

    requestAnimationFrame(() => {

        const messages = $("chat-messages");

        if (messages) {

            messages.scrollTop =

                messages.scrollHeight;

        }

        const lastMessage =

            messages?.lastElementChild;

        if (lastMessage) {

            lastMessage.scrollIntoView({

                behavior: "smooth",

                block: "nearest"

            });

        }

    });

    if (ui.autoSpeak) {

        speakText(response.text);

    }

}

// ==========================================
// 44. CLEAR ASSISTANT CONVERSATION
// ==========================================

function clearAssistantConversation() {
    conversationProfile = {};

    ui.messages = [];

    assistantContext = {

        schemeIds: [],

        lastQuestion: "",

        categories: []

    };

    if ("speechSynthesis" in window) {

        window.speechSynthesis.cancel();

    }

    render();

    toast("Conversation cleared");

}

// ==========================================
// 45. ASK ABOUT A SPECIFIC SCHEME
// ==========================================

function askAboutScheme(scheme) {

    if (!scheme) {

        return;

    }

    assistantContext = {

        schemeIds: [scheme.id],

        lastQuestion: scheme.name,

        categories: [Number(scheme.sector)]

    };

    const question =

        "Tell me about " + scheme.name;

    const response = assistantResponse(question);

    ui.messages.push({

        role: "user",

        text: question,

        sources: []

    });

    ui.messages.push({

        role: "assistant",

        text: response.text,

        sources: response.sources || []

    });

    if (currentPath() !== "/assistant") {

        location.hash = "/assistant";

    } else {

        render();

    }

}

// ==========================================
// 46. HELP CENTER
// ==========================================

function renderHelp() {

    const questions = [

        [

            "What is SchemeBridge AI?",

            "SchemeBridge AI is a student-developed government scheme accessibility platform that helps citizens discover scholarships, government jobs, financial assistance and other government opportunities."

        ],

        [

            "Is SchemeBridge AI an official government website?",

            "No. SchemeBridge AI is an independent educational project. All official applications must be submitted through the responsible government department or recruitment portal."

        ],

        [

            "How do I check my eligibility?",

            "Complete your Citizen Profile on the homepage. The platform compares your information with available structured eligibility rules and displays preliminary matches."

        ],

        [

            "Can I apply for government jobs through this website?",

            "You can discover recruitment organisations, qualifications, selection procedures and official application portals. Actual applications must be submitted through the official recruitment website."

        ],

        [

            "Can I find scholarships for engineering students?",

            "Yes. Open the Education category or ask the assistant about engineering scholarships, AICTE scholarships, NSP or Karnataka SSP. Check the official eligibility requirements for your course and academic year."

        ],

        [

            "Does the assistant use a real LLM?",

            "Not in the current frontend version. The assistant uses improved keyword matching, category detection, stored scheme information and basic conversation context."

        ],

        [

            "Why are some application deadlines unavailable?",

            "Application dates change across recruitment and scheme cycles. Missing dates are not invented. Visit the official portal to check the latest application schedule."

        ],

        [

            "Are government job vacancies updated automatically?",

            "No. The current version contains a local recruitment directory. Live vacancy collection and automatic notification updates require backend integration."

        ],

        [

            "How do application reminders work?",

            "Open an opportunity, select a personal reminder date and save it. You can also export the reminder as a calendar event. Calendar notifications depend on your calendar application."

        ],

        [

            "Can the platform verify my certificates?",

            "The current version supports local document previews and preparation checklists. OCR, signature detection and certificate authenticity verification will require additional implementation."

        ],

        [

            "Where is my personal information stored?",

            "Your profile, saved opportunities and reminders are stored in your browser using localStorage. Selected document files are previewed locally. Browser voice services may process audio externally."

        ],

        [

            "Which languages are supported?",

            "The interface provides partial English, Hindi and Kannada translations. Voice recognition depends on browser support. Full multilingual answer generation is not yet implemented."

        ]

    ];

    return `

        <section class="container page">

            <h1 class="page-title">

                ${t("help")}

            </h1>

            <p class="page-subtitle">

                Find answers to common questions
                about SchemeBridge AI.

            </p>

            <div class="panel">

                <h2>Frequently Asked Questions</h2>

                <div class="faq-list">

                    ${questions.map(([question, answer]) => `

                        <details>

                            <summary>

                                ${escapeHTML(question)}

                            </summary>

                            <p>

                                ${escapeHTML(answer)}

                            </p>

                        </details>

                    `).join("")}

                </div>

            </div>

            <div class="panel">

                <h2>Official Government Resources</h2>

                <ul class="eligibility-list">

                    <li>

                        <a
                            class="link"
                            href="https://www.myscheme.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            myScheme — Government Schemes ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://www.india.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            National Portal of India ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://scholarships.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            National Scholarship Portal ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://ssp.karnataka.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            Karnataka State Scholarship Portal ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://upsc.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            UPSC Recruitment ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://ssc.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            Staff Selection Commission ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://kpsc.kar.nic.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            Karnataka Public Service Commission ↗

                        </a>

                    </li>

                    <li>

                        <a
                            class="link"
                            href="https://www.ncs.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer">

                            National Career Service ↗

                        </a>

                    </li>

                </ul>

            </div>

            <div class="contact-card">

                <h2>Contact Our Team</h2>

                <p>

                    SchemeBridge AI

                </p>

                <p>

                    Developed by Raising Stars

                </p>

                <p>

                    For feedback, suggestions or
                    technical issues, contact us.

                </p>

                <a
                    class="button button-saffron"
                    href="mailto:raisingstars1@gmail.com">

                    Contact Us

                </a>

            </div>

        </section>

    `;

}

// ==========================================
// END OF PART 3
// PASTE PART 4 BELOW THIS LINE
// ==========================================

// ==========================================
// PART 4 OF 4
// VOICE, MULTILINGUAL SUPPORT,
// EVENT HANDLERS AND INITIALIZATION
// ==========================================

// ==========================================
// 47. SPEECH LANGUAGE SETTINGS
// ==========================================

function speechLanguage() {

    const languages = {

        en: "en-IN",

        hi: "hi-IN",

        kn: "kn-IN"

    };

    return languages[state.lang] || "en-IN";

}

// ==========================================
// 48. TEXT-TO-SPEECH
// ==========================================

function speakText(text) {

    if (!("speechSynthesis" in window)) {

        toast(
            "Text-to-speech is not supported in this browser"
        );

        return;

    }

    if (!text || !String(text).trim()) {

        toast("No answer available to read");

        return;

    }

    window.speechSynthesis.cancel();

    const cleanText = String(text)

        .replace(/https?:\/\/[^\s]+/g, "Official website link")

        .replace(/[•★☆✓✕→↗]/g, " ")

        .trim();

    const utterance = new SpeechSynthesisUtterance(

        cleanText

    );

    // Catalogue answers are primarily in English.
    // Detect Kannada or Hindi text when available.

    if (/[\u0C80-\u0CFF]/u.test(cleanText)) {

        utterance.lang = "kn-IN";

    } else if (/[\u0900-\u097F]/u.test(cleanText)) {

        utterance.lang = "hi-IN";

    } else {

        utterance.lang = "en-IN";

    }

    utterance.rate = 0.95;

    utterance.pitch = 1;

    utterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const selectedVoice =

        voices.find(voice =>

            voice.lang.toLowerCase() ===

            utterance.lang.toLowerCase()

        ) ||

        voices.find(voice =>

            voice.lang.toLowerCase().startsWith(

                utterance.lang.split("-")[0]

            )

        );

    if (selectedVoice) {

        utterance.voice = selectedVoice;

    }

    utterance.onerror = event => {

        if (

            event.error !== "interrupted" &&

            event.error !== "canceled"

        ) {

            toast("Unable to read the answer aloud");

        }

    };

    window.speechSynthesis.speak(utterance);

}

// ==========================================
// 49. STOP SPEECH OUTPUT
// ==========================================

function stopSpeaking() {

    if ("speechSynthesis" in window) {

        window.speechSynthesis.cancel();

    }

}

// ==========================================
// 50. UPDATE MICROPHONE BUTTON
// ==========================================

function updateMicrophoneButton() {

    const microphone = document.querySelector(

        '[data-act="mic"]'

    );

    if (!microphone) {

        return;

    }

    microphone.classList.toggle(

        "listening",

        ui.listening

    );

    microphone.setAttribute(

        "aria-pressed",

        String(ui.listening)

    );

    microphone.setAttribute(

        "aria-label",

        ui.listening

            ? "Stop voice input"

            : "Start voice input"

    );

    microphone.textContent =

        ui.listening ? "⏹" : "🎙️";

    microphone.title =

        ui.listening

            ? "Listening... Click to stop"

            : "Speak your question";

}

// ==========================================
// 51. STOP VOICE RECOGNITION
// ==========================================

function stopVoiceInput() {

    const activeRecognition = recognition;

    recognition = null;

    ui.listening = false;

    if (activeRecognition) {

        try {

            activeRecognition.abort();

        } catch (error) {

            console.warn(

                "Voice recognition could not be stopped",

                error

            );

        }

    }

    updateMicrophoneButton();

}

// ==========================================
// 52. START VOICE RECOGNITION
// ==========================================

function startVoiceInput() {

    if (ui.listening) {

        stopVoiceInput();

        return;

    }

    const SpeechRecognition =

        window.SpeechRecognition ||

        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        toast(

            "Voice recognition is unavailable. Try Google Chrome or Microsoft Edge."

        );

        return;

    }

    if (currentPath() !== "/assistant") {

        return;

    }

    stopSpeaking();

    const session = new SpeechRecognition();

    recognition = session;

    session.lang = speechLanguage();

    session.continuous = false;

    session.interimResults = false;

    session.maxAlternatives = 1;

    session.onstart = () => {

        if (recognition !== session) {

            return;

        }

        ui.listening = true;

        updateMicrophoneButton();

        const messages = {

            en: "Listening... Speak your question",

            hi: "सुन रहा हूँ... अपना प्रश्न बोलें",

            kn: "ಆಲಿಸುತ್ತಿದ್ದೇನೆ... ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಹೇಳಿ"

        };

        toast(

            messages[state.lang] ||

            messages.en

        );

    };

    session.onresult = event => {

        if (recognition !== session) {

            return;

        }

        const transcript =

            event.results?.[0]?.[0]?.transcript || "";

        const question = transcript.trim();

        if (!question) {

            toast("No speech detected");

            return;

        }

        const chatInput = $("chat-input");

        if (chatInput) {

            chatInput.value = question;

        }

        recognition = null;

        ui.listening = false;

        updateMicrophoneButton();

        if (currentPath() === "/assistant") {

            askAssistant(question);

        }

    };

    session.onerror = event => {

        if (recognition !== session) {

            return;

        }

        recognition = null;

        ui.listening = false;

        updateMicrophoneButton();

        const errorMessages = {

            "not-allowed":

                "Microphone permission denied. Allow microphone access in your browser.",

            "service-not-allowed":

                "Speech recognition service is unavailable.",

            "no-speech":

                "No speech detected. Please try again.",

            "audio-capture":

                "No microphone was detected.",

            "network":

                "Network error. Check your internet connection.",

            "language-not-supported":

                "The selected speech language is not supported."

        };

        if (event.error !== "aborted") {

            toast(

                errorMessages[event.error] ||

                "Voice recognition failed. Please try again."

            );

        }

    };

    session.onend = () => {

        if (recognition !== session) {

            return;

        }

        recognition = null;

        ui.listening = false;

        updateMicrophoneButton();

    };

    try {

        session.start();

    } catch (error) {

        recognition = null;

        ui.listening = false;

        updateMicrophoneButton();

        toast("Unable to start voice recognition");

        console.error(error);

    }

}

// ==========================================
// 53. MULTILINGUAL LANGUAGE SWITCHING
// ==========================================

function updateLanguage(language) {

    if (!translations[language]) {

        return;

    }

    stopVoiceInput();

    stopSpeaking();

    state.lang = language;

    saveState();

    document.documentElement.lang = language;

    render();

    const messages = {

        en: "Language changed to English",

        hi: "भाषा हिंदी में बदल दी गई है",

        kn: "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ"

    };

    toast(messages[language]);

}

// ==========================================
// 54. UPDATE LANGUAGE BUTTONS
// ==========================================

function updateLanguageButtons() {

    document.querySelectorAll(

        '[data-action="language"]'

    ).forEach(button => {

        const selected =

            button.dataset.lang === state.lang;

        button.classList.toggle(

            "active",

            selected

        );

        button.setAttribute(

            "aria-pressed",

            String(selected)

        );

    });

    document.documentElement.lang = state.lang;

}

// ==========================================
// 55. UPDATE NAVIGATION TRANSLATIONS
// ==========================================

function updateNavigationLanguage() {

    const labels = {

        "/": t("home"),

        "/search": t("explore"),

        "/assistant": t("assistant"),

        "/deadlines": t("saved"),

        "/help": t("help")

    };

    const navigationIcons = {

        "/": "⌂",

        "/search": "⌕",

        "/assistant": "✦",

        "/deadlines": "◷",

        "/help": "?"

    };

    document.querySelectorAll(

        ".drawer-nav a[data-nav]"

    ).forEach(link => {

        const route = link.dataset.nav;

        if (!labels[route]) {

            return;

        }

        link.innerHTML = `

            <span>

                ${navigationIcons[route] || ""}

            </span>

            ${escapeHTML(labels[route])}

        `;

    });

}

// ==========================================
// 56. UPDATE ACTIVE NAVIGATION LINK
// ==========================================

function updateActiveNavigation() {

    let path = currentPath();

    if (path.startsWith("/scheme/")) {

        path = "/search";

    }

    document.querySelectorAll(

        ".drawer-nav a[data-nav]"

    ).forEach(link => {

        const active =

            link.dataset.nav === path;

        link.classList.toggle(

            "active",

            active

        );

        if (active) {

            link.setAttribute(

                "aria-current",

                "page"

            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

// ==========================================
// 57. OPEN NAVIGATION DRAWER
// ==========================================

function openMenu() {

    const drawer = $("menu-drawer");

    const overlay = $("drawer-overlay");

    const menuButton = $("menu-button");

    if (!drawer || !overlay) {

        return;

    }

    drawer.classList.add("open");

    drawer.setAttribute(

        "aria-hidden",

        "false"

    );

    overlay.hidden = false;

    document.body.classList.add("menu-open");

    menuButton?.setAttribute(

        "aria-expanded",

        "true"

    );

    $("menu-close")?.focus();

}

// ==========================================
// 58. CLOSE NAVIGATION DRAWER
// ==========================================

function closeMenu(restoreFocus = true) {

    const drawer = $("menu-drawer");

    const overlay = $("drawer-overlay");

    const menuButton = $("menu-button");

    const wasOpen =

        drawer?.classList.contains("open");

    drawer?.classList.remove("open");

    drawer?.setAttribute(

        "aria-hidden",

        "true"

    );

    if (overlay) {

        overlay.hidden = true;

    }

    document.body.classList.remove("menu-open");

    menuButton?.setAttribute(

        "aria-expanded",

        "false"

    );

    if (wasOpen && restoreFocus) {

        menuButton?.focus();

    }

}

// ==========================================
// 59. SAVE CITIZEN PROFILE
// ==========================================

function saveCitizenProfile(form) {

    const formData = new FormData(form);

    const profile = {};

    for (const [key, value] of formData.entries()) {

        profile[key] = String(value).trim();

    }

    if (!profile.name) {

        toast("Please enter your name");

        form.elements.namedItem("name")?.focus();

        return;

    }

    if (

        profile.age === "" ||

        !Number.isInteger(Number(profile.age)) ||

        Number(profile.age) < 0 ||

        Number(profile.age) > 120

    ) {

        toast("Please enter a valid age");

        form.elements.namedItem("age")?.focus();

        return;

    }

    if (!profile.gender) {

        toast("Please select your gender");

        return;

    }

    if (!profile.state) {

        toast("Please select your state");

        return;

    }

    if (!profile.occupation) {

        toast("Please select your occupation");

        return;

    }

    if (

        profile.income !== "" &&

        (

            !Number.isFinite(Number(profile.income)) ||

            Number(profile.income) < 0

        )

    ) {

        toast("Please enter a valid annual income");

        return;

    }

    if (

        profile.marks !== "" &&

        (

            !Number.isFinite(Number(profile.marks)) ||

            Number(profile.marks) < 0 ||

            Number(profile.marks) > 100

        )

    ) {

        toast("Marks must be between 0 and 100");

        return;

    }

    profile.age = Number(profile.age);

    profile.income =

        profile.income === ""

            ? ""

            : Number(profile.income);

    profile.marks =

        profile.marks === ""

            ? ""

            : Number(profile.marks);

    state.profile = profile;

    saveState();

    const matches = schemes.filter(scheme =>

        checkEligibility(scheme).status ===

        "Potential match"

    );

    render();

    toast(

        "Profile saved. " +

        matches.length +

        " potential matches found."

    );

    requestAnimationFrame(() => {

        const sections = document.querySelectorAll(

            "#app section"

        );

        const matchSection =

            Array.from(sections).find(section =>

                section.querySelector("h2")

                    ?.textContent.includes(t("matches"))

            );

        matchSection?.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}

// ==========================================
// 60. CLEAR CITIZEN PROFILE
// ==========================================

function clearCitizenProfile() {

    if (!state.profile) {

        $("profile-form")?.reset();

        toast("Profile form cleared");

        return;

    }

    const confirmed = window.confirm(

        "Do you want to clear your saved Citizen Profile?"

    );

    if (!confirmed) {

        return;

    }

    state.profile = null;

    saveState();

    render();

    toast("Citizen Profile cleared");

}

// ==========================================
// 61. SELECT GOVERNMENT CATEGORY
// ==========================================

function selectCategory(sector) {

    const category = Number(sector);

    if (

        !Number.isInteger(category) ||

        category < -1 ||

        category >= sectors.length

    ) {

        return;

    }

    ui.sector = category;

    if (currentPath() !== "/search") {

        ui.query = "";

        ui.government = "all";

        ui.deadline = "all";

        ui.eligibility = "all";

        ui.sort = "default";

        location.hash = "/search";

    } else {

        render();

    }

}

// ==========================================
// 62. RESET SEARCH FILTERS
// ==========================================

function resetFilters() {

    ui.query = "";

    ui.sector = -1;

    ui.government = "all";

    ui.deadline = "all";

    ui.eligibility = "all";

    ui.sort = "default";

    render();

    toast("Search filters reset");

}

// ==========================================
// 63. UPDATE DOCUMENT CHECKLIST
// ==========================================

function updateDocumentChecklist(checkbox) {

    const scheme = findScheme(

        checkbox.dataset.id

    );

    const index = Number(

        checkbox.dataset.index

    );

    if (

        !scheme ||

        !Number.isInteger(index) ||

        index < 0 ||

        index >= (scheme.docs || []).length

    ) {

        return;

    }

    const documentName = scheme.docs[index];

    const checkedDocuments = Array.isArray(

        state.docs[scheme.id]

    )

        ? [...state.docs[scheme.id]]

        : [];

    const normalizedDocuments = checkedDocuments

        .map(item =>

            typeof item === "number"

                ? scheme.docs[item]

                : item

        )

        .filter(Boolean);

    const selected = new Set(

        normalizedDocuments

    );

    if (checkbox.checked) {

        selected.add(documentName);

    } else {

        selected.delete(documentName);

    }

    state.docs[scheme.id] =

        Array.from(selected);

    saveState();

    const completed = scheme.docs.filter(

        item => selected.has(item)

    ).length;

    const total = scheme.docs.length;

    const percentage = total

        ? Math.round(completed / total * 100)

        : 0;

    checkbox.closest("label")?.classList.toggle(

        "done",

        checkbox.checked

    );

    // Update checklist without reloading the page.
    // This preserves the uploaded document preview.

    const panel = checkbox.closest(".panel");

    if (panel) {

        const progressBar = panel.querySelector(

            ".progress span"

        );

        const counter = panel.querySelector(

            ".panel-heading .small"

        );

        const progressText = panel.querySelector(

            ".small.muted"

        );

        if (progressBar) {

            progressBar.style.width =

                percentage + "%";

        }

        if (counter) {

            counter.textContent =

                completed + "/" + total;

        }

        if (progressText) {

            progressText.textContent =

                percentage +

                "% of document checklist completed";

        }

    }

    if (completed === total && total > 0) {

        toast("Document checklist completed");

    }

}

// ==========================================
// 64. REMOVE UPLOADED DOCUMENT
// ==========================================

function removeUploadedDocument() {

    releasePreview();

    const uploadInput = $("document-upload");

    const preview = $("document-preview");

    if (uploadInput) {

        uploadInput.value = "";

    }

    if (preview) {

        preview.innerHTML = "";

    }

    toast("Document removed");

}

// ==========================================
// 65. UPDATE SEARCH FILTER
// ==========================================

function updateSearchFilter(element) {

    switch (element.id) {

        case "category-filter":

            ui.sector = Number(element.value);

            break;

        case "government-filter":

            ui.government = element.value;

            break;

        case "deadline-filter":

            ui.deadline = element.value;

            break;

        case "eligibility-filter":

            ui.eligibility = element.value;

            break;

        case "sort-filter":

            ui.sort = element.value;

            break;

        default:

            return;

    }

    render();

    document.getElementById(element.id)?.focus();

}

// ==========================================
// 66. MAIN WEBSITE ROUTER
// ==========================================

function render() {

    const app = $("app");

    if (!app) {

        console.error(

            "Main application container #app was not found."

        );

        return;

    }

    const path = currentPath();

    releasePreview();

    if (path !== "/assistant") {

        stopVoiceInput();

        stopSpeaking();

    }

    try {

        if (path === "/") {

            app.innerHTML = renderHome();

            document.title =

                "SchemeBridge AI | Government Scheme Accessibility Platform";

        } else if (path === "/search") {

            app.innerHTML = renderSearch();

            document.title =

                "Explore Government Schemes | SchemeBridge AI";

        } else if (path === "/assistant") {

            app.innerHTML = renderAssistant();

            document.title =

                "AI Assistant | SchemeBridge AI";

        } else if (path === "/deadlines") {

            app.innerHTML = renderDeadlines();

            document.title =

                "Saved Schemes & Deadlines | SchemeBridge AI";

        } else if (path === "/help") {

            app.innerHTML = renderHelp();

            document.title =

                "Help Center | SchemeBridge AI";

        } else if (path.startsWith("/scheme/")) {

            const schemeId = decodeURIComponent(

                path.slice("/scheme/".length)

            );

            const scheme = findScheme(schemeId);

            app.innerHTML = renderSchemeDetails(

                schemeId

            );

            document.title = scheme

                ? scheme.name + " | SchemeBridge AI"

                : "Opportunity Not Found | SchemeBridge AI";

        } else {

            app.innerHTML = `

                <section class="container narrow page">

                    <div class="empty-state">

                        <h1>Page Not Found</h1>

                        <p>

                            The requested page is unavailable.

                        </p>

                        <a
                            href="#/"
                            class="button button-saffron">

                            Return to Home

                        </a>

                    </div>

                </section>

            `;

        }

        updateLanguageButtons();

        updateNavigationLanguage();

        updateActiveNavigation();

        updateMicrophoneButton();

    } catch (error) {

        console.error(

            "SchemeBridge rendering error:",

            error

        );

        app.innerHTML = `

            <section class="container narrow page">

                <div class="empty-state">

                    <h2>Unable to Load This Page</h2>

                    <p>

                        An unexpected application error occurred.

                        Please refresh the website.

                    </p>

                    <p class="small muted">

                        Open the browser console for technical details.

                    </p>

                    <a
                        href="#/"
                        class="button button-saffron">

                        Return to Home

                    </a>

                </div>

            </section>

        `;

    }

}

// ==========================================
// 67. FORM SUBMISSION EVENT HANDLER
// ==========================================

document.addEventListener("submit", event => {

    const form = event.target;

    // Citizen Profile Form

    if (form.id === "profile-form") {

        event.preventDefault();

        saveCitizenProfile(form);

        return;

    }

    // AI Assistant Chat Form

    if (form.id === "chat-form") {

        event.preventDefault();

        const input = $("chat-input");

        const question = input?.value.trim();

        if (!question) {

            toast("Please enter a question");

            return;

        }

        stopVoiceInput();

        askAssistant(question);

        return;

    }

});

// ==========================================
// 68. LIVE SEARCH INPUT EVENT HANDLER
// ==========================================

document.addEventListener("input", event => {

    const element = event.target;

    if (element.id === "scheme-search") {

        ui.query = element.value;

        updateSearchResults();

    }

});

// ==========================================
// 69. CHANGE EVENT HANDLER
// ==========================================

document.addEventListener("change", event => {

    const element = event.target;

    // Search Filters

    const filterIds = [

        "category-filter",

        "government-filter",

        "deadline-filter",

        "eligibility-filter",

        "sort-filter"

    ];

    if (filterIds.includes(element.id)) {

        updateSearchFilter(element);

        return;

    }

    // Document Checklist

    if (element.dataset.document === "true") {

        updateDocumentChecklist(element);

        return;

    }

    // Document Upload

    if (element.id === "document-upload") {

        const file = element.files?.[0];

        previewDocument(file);

        return;

    }

    // Document Type Selection

    if (element.id === "document-type") {

        const file =

            $("document-upload")?.files?.[0];

        if (file) {

            previewDocument(file);

        }

        return;

    }

    // Automatic Voice Output

    if (element.id === "auto-speak") {

        ui.autoSpeak = element.checked;

        if (!ui.autoSpeak) {

            stopSpeaking();

        }

        toast(

            ui.autoSpeak

                ? "Automatic voice output enabled"

                : "Automatic voice output disabled"

        );

        return;

    }

});

// ==========================================
// 70. BUTTON CLICK EVENT HANDLER
// ==========================================

document.addEventListener("click", event => {

    const target = event.target;

    if (!(target instanceof Element)) {

        return;

    }

    // Open Menu

    if (target.closest("#menu-button")) {

        const drawer = $("menu-drawer");

        if (drawer?.classList.contains("open")) {

            closeMenu();

        } else {

            openMenu();

        }

        return;

    }

    // Close Menu

    if (

        target.closest("#menu-close") ||

        target.closest("#drawer-overlay")

    ) {

        closeMenu();

        return;

    }

    // Drawer Navigation Links

    const navigationLink = target.closest(

        ".drawer-nav a[data-nav]"

    );

    if (navigationLink) {

        closeMenu(false);

        return;

    }

    // Language Switch Buttons

    const languageButton = target.closest(

        '[data-action="language"]'

    );

    if (languageButton) {

        updateLanguage(

            languageButton.dataset.lang

        );

        return;

    }

    // Application Action Buttons

    const actionButton = target.closest(

        "[data-act]"

    );

    if (!actionButton) {

        return;

    }

    const action = actionButton.dataset.act;

    const id = actionButton.dataset.id;

    const scheme = id

        ? findScheme(id)

        : null;

    switch (action) {

        // ==================================
        // CATEGORY SELECTION
        // ==================================

        case "category":

            selectCategory(

                actionButton.dataset.sector

            );

            break;

        // ==================================
        // RESET SEARCH FILTERS
        // ==================================

        case "reset-filters":

            resetFilters();

            break;

        // ==================================
        // SAVE GOVERNMENT OPPORTUNITY
        // ==================================

        case "save":

            if (scheme) {

                toggleSaved(scheme.id);

            }

            break;

        // ==================================
        // CLEAR CITIZEN PROFILE
        // ==================================

        case "clear-profile":

            clearCitizenProfile();

            break;

        // ==================================
        // GENERATE APPLICATION PLAN
        // ==================================

        case "generate-plan":

            if (scheme) {

                generatePlan(scheme);

            }

            break;

        // ==================================
        // SAVE PERSONAL REMINDER
        // ==================================

        case "set-reminder":

            if (scheme) {

                setReminder(scheme);

            }

            break;

        // ==================================
        // REMOVE PERSONAL REMINDER
        // ==================================

        case "remove-reminder":

            if (scheme) {

                removeReminder(scheme);

            }

            break;

        // ==================================
        // EXPORT CALENDAR EVENT
        // ==================================

        case "calendar":

            if (scheme) {

                exportCalendar(scheme);

            }

            break;

        // ==================================
        // REMOVE UPLOADED DOCUMENT
        // ==================================

        case "remove-document":

            removeUploadedDocument();

            break;

        // ==================================
        // AI ASSISTANT SUGGESTIONS
        // ==================================

        case "suggestion":

            if (actionButton.dataset.question) {

                stopVoiceInput();

                askAssistant(

                    actionButton.dataset.question

                );

            }

            break;

        // ==================================
        // START / STOP MICROPHONE
        // ==================================

        case "mic":

            startVoiceInput();

            break;

        // ==================================
        // READ ASSISTANT ANSWER ALOUD
        // ==================================

        case "speak": {

            const index = Number(

                actionButton.dataset.index

            );

            const message = ui.messages[index];

            if (

                message &&

                message.role === "assistant"

            ) {

                speakText(message.text);

            }

            break;

        }

        // ==================================
        // STOP SPEECH OUTPUT
        // ==================================

        case "stop-speech":

            stopSpeaking();

            break;

        // ==================================
        // CLEAR AI CONVERSATION
        // ==================================

        case "clear-chat":

            stopVoiceInput();

            clearAssistantConversation();

            break;

        // ==================================
        // ASK ABOUT SPECIFIC SCHEME
        // ==================================

        case "ask-scheme":

            if (scheme) {

                askAboutScheme(scheme);

            }

            break;

        default:

            console.warn(

                "Unknown application action:",

                action

            );

    }

});

// ==========================================
// 71. KEYBOARD EVENT HANDLER
// ==========================================

document.addEventListener("keydown", event => {

    // Escape closes menu and stops voice.

    if (event.key === "Escape") {

        closeMenu();

        stopVoiceInput();

        stopSpeaking();

        return;

    }

    // Keep keyboard navigation inside an open drawer.

    const drawer = $("menu-drawer");

    if (

        event.key === "Tab" &&

        drawer?.classList.contains("open")

    ) {

        const focusable = Array.from(

            drawer.querySelectorAll(

                'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]'

            )

        ).filter(element =>

            element.getClientRects().length > 0

        );

        if (!focusable.length) {

            return;

        }

        const first = focusable[0];

        const last = focusable[focusable.length - 1];

        if (

            event.shiftKey &&

            document.activeElement === first

        ) {

            event.preventDefault();

            last.focus();

        } else if (

            !event.shiftKey &&

            document.activeElement === last

        ) {

            event.preventDefault();

            first.focus();

        }

    }

});

// ==========================================
// 72. PAGE NAVIGATION EVENT HANDLER
// ==========================================

window.addEventListener("hashchange", () => {

    closeMenu(false);

    stopVoiceInput();

    stopSpeaking();

    render();

    window.scrollTo({

        top: 0,

        left: 0,

        behavior: "auto"

    });

    $("app")?.focus({

        preventScroll: true

    });

});

// ==========================================
// 73. CLEANUP WHEN LEAVING WEBSITE
// ==========================================

window.addEventListener("pagehide", () => {

    stopVoiceInput();

    stopSpeaking();

    releasePreview();

});

// ==========================================
// 74. RESTORE WEBSITE AFTER BROWSER BACK
// ==========================================

window.addEventListener("pageshow", event => {

    if (event.persisted) {

        render();

    }

});

// ==========================================
// 75. CHECK GOVERNMENT SCHEME DATABASE
// ==========================================

function checkDatabase() {

    if (!Array.isArray(schemes)) {

        console.error(

            "GOVERNMENT_SCHEMES must be an array."

        );

        return false;

    }

    if (!Array.isArray(sectors)) {

        console.error(

            "SCHEME_CATEGORIES must be an array."

        );

        return false;

    }

    if (!Array.isArray(icons)) {

        console.error(

            "SCHEME_ICONS must be an array."

        );

        return false;

    }

    if (!schemes.length) {

        console.error(

            "No government scheme records were loaded."

        );

        return false;

    }

    const ids = new Set();

    const errors = [];

    schemes.forEach((scheme, index) => {

        if (!scheme || typeof scheme !== "object") {

            errors.push(

                "Invalid scheme record at index " + index

            );

            return;

        }

        if (!scheme.id) {

            errors.push(

                "Missing ID at record " + index

            );

        } else if (ids.has(scheme.id)) {

            errors.push(

                "Duplicate scheme ID: " + scheme.id

            );

        }

        ids.add(scheme.id);

        if (!scheme.name) {

            errors.push(

                "Missing scheme name: " + scheme.id

            );

        }

        if (

            scheme.sector == null ||

            !Number.isInteger(Number(scheme.sector)) ||

            Number(scheme.sector) < 0 ||

            Number(scheme.sector) >= sectors.length

        ) {

            errors.push(

                "Invalid category: " + scheme.id

            );

        }

        if (!scheme.applyUrl && !scheme.url) {

            errors.push(

                "Missing application portal: " + scheme.id

            );

        }

        if (

            scheme.docs != null &&

            !Array.isArray(scheme.docs)

        ) {

            errors.push(

                "Invalid document list: " + scheme.id

            );

        }

        if (

            scheme.eligibility != null &&

            !Array.isArray(scheme.eligibility)

        ) {

            errors.push(

                "Invalid eligibility list: " + scheme.id

            );

        }

    });

    if (sectors.length !== 17) {

        console.warn(

            "Expected 17 categories, but found " +

            sectors.length

        );

    }

    if (icons.length !== sectors.length) {

        console.warn(

            "Category and icon counts do not match."

        );

    }

    if (errors.length) {

        console.warn(

            "Government scheme database warnings:",

            errors

        );

    }

    const hasInvalidRecord = schemes.some(scheme =>

        !scheme ||

        typeof scheme !== "object" ||

        typeof scheme.id !== "string" ||

        typeof scheme.name !== "string" ||

        (

            scheme.docs != null &&

            !Array.isArray(scheme.docs)

        ) ||

        (

            scheme.eligibility != null &&

            !Array.isArray(scheme.eligibility)

        ) ||

        (

            scheme.applicationProcedure != null &&

            !Array.isArray(scheme.applicationProcedure)

        )

    );

    return !hasInvalidRecord;

}

// ==========================================
// 76. CLEAN INVALID SAVED RECORDS
// ==========================================

function cleanSavedRecords() {

    const validIds = new Set(

        schemes.map(scheme => scheme.id)

    );

    state.saved = [...new Set(

        state.saved.filter(id =>

            validIds.has(id)

        )

    )];

    ["docs", "dates", "plans"].forEach(key => {

        if (

            !state[key] ||

            typeof state[key] !== "object" ||

            Array.isArray(state[key])

        ) {

            state[key] = {};

        }

        Object.keys(state[key]).forEach(id => {

            if (!validIds.has(id)) {

                delete state[key][id];

            }

        });

    });

    Object.keys(state.docs).forEach(id => {

        const scheme = findScheme(id);

        const documents = scheme?.docs || [];

        const stored = state.docs[id];

        state.docs[id] = Array.isArray(stored)

            ? [...new Set(

                stored.map(item =>

                    typeof item === "number"

                        ? documents[item]

                        : item

                ).filter(item =>

                    documents.includes(item)

                )

            )]

            : [];

    });

    Object.keys(state.plans).forEach(id => {

        if (!Array.isArray(state.plans[id])) {

            delete state.plans[id];

        } else {

            state.plans[id] = state.plans[id]

                .filter(step => typeof step === "string");

        }

    });

    Object.keys(state.dates).forEach(id => {

        const date = state.dates[id];

        if (

            typeof date !== "string" ||

            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||

            Number.isNaN(

                new Date(date + "T00:00:00").getTime()

            )

        ) {

            delete state.dates[id];

        }

    });

    saveState();

}

// ==========================================
// 77. DISPLAY DATABASE SUMMARY IN CONSOLE
// ==========================================

function displayDatabaseSummary() {

    console.log(

        "=========================================="

    );

    console.log(

        "SCHEMEBRIDGE AI - FRONTEND INITIALIZATION"

    );

    console.log(

        "=========================================="

    );

    console.log(

        "Total catalogue entries:",

        schemes.length

    );

    console.log(

        "Total categories:",

        sectors.length

    );

    console.log(

        "Education programmes:",

        schemes.filter(scheme =>

            Number(scheme.sector) === 0

        ).length

    );

    console.log(

        "Government recruitment entries:",

        schemes.filter(scheme =>

            Number(scheme.sector) === 16

        ).length

    );

    console.log(

        "Central Government entries:",

        schemes.filter(scheme =>

            scheme.government === "Central"

        ).length

    );

    console.log(

        "Karnataka Government entries:",

        schemes.filter(scheme =>

            scheme.government === "Karnataka State"

        ).length

    );

    console.table(

        sectors.map((category, index) => ({

            "Category": category,

            "Total Entries": schemes.filter(scheme =>

                Number(scheme.sector) === index

            ).length

        }))

    );

    console.log(

        "Voice recognition supported:",

        Boolean(

            window.SpeechRecognition ||

            window.webkitSpeechRecognition

        )

    );

    console.log(

        "Text-to-speech supported:",

        "speechSynthesis" in window

    );

    console.log(

        "Current language:",

        state.lang

    );

    console.log(

        "=========================================="

    );

}

// ==========================================
// 78. INITIALIZE SCHEMEBRIDGE AI
// ==========================================

function initializeWebsite() {

    const app = $("app");

    if (!app) {

        console.error(

            "Initialization failed: #app is missing."

        );

        return;

    }

    if (!checkDatabase()) {

        app.innerHTML = `

            <section class="container narrow page">

                <div class="empty-state">

                    <h2>Government Database Error</h2>

                    <p>

                        The government scheme catalogue
                        could not be loaded correctly.

                    </p>

                    <p>

                        Check schemes.js and make sure it
                        is loaded before script.js.

                    </p>

                </div>

            </section>

        `;

        return;

    }

    if (

        state.profile &&

        (

            typeof state.profile !== "object" ||

            Array.isArray(state.profile)

        )

    ) {

        state.profile = null;

    }

    cleanSavedRecords();

    document.documentElement.lang = state.lang;

    closeMenu(false);

    if (!location.hash) {

        history.replaceState(

            null,

            "",

            "#/"

        );

    }

    render();

    displayDatabaseSummary();

    if ("speechSynthesis" in window) {

        window.speechSynthesis.getVoices();

    }

}

// ==========================================
// 79. START WEBSITE AFTER HTML IS LOADED
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeWebsite,

        { once: true }

    );

} else {

    initializeWebsite();

}

// ==========================================
// END OF PART 4
// END OF COMPLETE SCRIPT.JS
// SCHEMEBRIDGE AI
// DEVELOPED BY RAISING STARS
// ==========================================
