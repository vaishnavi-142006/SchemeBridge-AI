
"use strict";

// ==========================================
// SCHEMEBRIDGE AI - GOVERNMENT SCHEME DATABASE
// ==========================================

const SCHEME_CATEGORIES = [
    "Education",
    "Agriculture",
    "Healthcare",
    "Housing",
    "Employment",
    "Women & Child Welfare",
    "Business & MSME",
    "Social Welfare",
    "Food & Nutrition",
    "Energy & Environment",
    "Banking & Insurance",
    "Science & Technology",
    "Sports & Culture",
    "Transport & Tourism",
    "Public Safety & Justice",
    "Utility & Sanitation",
    "Government Jobs & Recruitment"
];

const SCHEME_ICONS = [
    "🎓", "🌾", "🏥", "🏠",
    "💼", "👩", "🏭", "🤝",
    "🍚", "☀️", "🏦", "💻",
    "🏅", "🚌", "⚖️", "🚰",
    "🏛️"
];
// ==========================================
// OFFICIAL GOVERNMENT PORTALS
// ==========================================

const PORTALS = {
    MYSCHEME: "https://www.myscheme.gov.in/",
    NSP: "https://scholarships.gov.in/Students",
    NSP_INFO: "https://scholarships.gov.in/All-Scholarships",
    SSP: "https://ssp.karnataka.gov.in/",
    SEVA: "https://sevasindhu.karnataka.gov.in/",
    KARNATAKA: "https://www.karnataka.gov.in/",
    INDIA: "https://www.india.gov.in/",
    AICTE: "https://www.aicte-india.org/",
    UGC: "https://www.ugc.gov.in/",
    SOCIAL: "https://socialjustice.gov.in/",
    TRIBAL: "https://tribal.nic.in/",
    EDUCATION: "https://www.education.gov.in/",
    DISABILITY: "https://depwd.gov.in/",
    INSPIRE: "https://online-inspire.gov.in/",
    ICAR: "https://icar.gov.in/",
    LABOUR: "https://labour.gov.in/",
    AGRICULTURE: "https://agriwelfare.gov.in/",
    HEALTH: "https://mohfw.gov.in/",
    WOMEN: "https://wcd.gov.in/",
    MSME: "https://msme.gov.in/",
    SPORTS: "https://yas.nic.in/",
    CULTURE: "https://www.indiaculture.gov.in/",
    TOURISM: "https://tourism.gov.in/"
};

// ==========================================
// DOCUMENT GROUPS
// Indicative documents, not exhaustive lists.
// ==========================================

const DOCUMENTS = {

    education: [
        "Identity proof",
        "Previous examination marksheet",
        "Admission or bonafide certificate",
        "Bank account details",
        "Income certificate, where applicable"
    ],

    agriculture: [
        "Identity proof",
        "Land or tenancy records, where applicable",
        "Bank account details",
        "Crop details, where applicable"
    ],

    healthcare: [
        "Identity proof",
        "Beneficiary or household records",
        "Medical records, where applicable"
    ],

    housing: [
        "Identity proof",
        "Residence proof",
        "Income certificate",
        "Household and property records"
    ],

    employment: [
        "Identity proof",
        "Residence proof",
        "Educational or skill certificates"
    ],

    women: [
        "Identity proof",
        "Residence proof",
        "Bank account details",
        "Relevant beneficiary records"
    ],

    business: [
        "Identity proof",
        "Business details",
        "Bank account details",
        "Project report, where applicable"
    ],

    welfare: [
        "Identity proof",
        "Residence proof",
        "Income or beneficiary records",
        "Bank account details"
    ],

    food: [
        "Identity proof",
        "Household details",
        "Ration card, where applicable"
    ],

    energy: [
        "Identity proof",
        "Address proof",
        "Relevant utility or consumer records"
    ],

    banking: [
        "Identity proof",
        "Address proof",
        "Bank account details"
    ],

    science: [
        "Identity proof",
        "Academic or professional records",
        "Research proposal, where applicable"
    ],

    sports: [
        "Identity proof",
        "Age proof",
        "Achievement certificates, where applicable"
    ],

    transport: [
        "Identity proof",
        "Residence proof",
        "Relevant beneficiary documents"
    ],

    justice: [
        "Identity proof",
        "Relevant case documents",
        "Income proof, where applicable"
    ],

    utility: [
        "Identity proof",
        "Residence proof",
        "Household or utility details"
    ]

};

// ==========================================
// APPLICATION PROCEDURES
// ==========================================

const PROCEDURES = {

    nsp: [
        "Visit the National Scholarship Portal.",
        "Check the current scheme guidelines.",
        "Complete One Time Registration if required.",
        "Log in and select the eligible scholarship.",
        "Complete the application form.",
        "Provide the required documents.",
        "Submit and track verification status."
    ],

    ssp: [
        "Visit the Karnataka SSP portal.",
        "Check the applicable scholarship department.",
        "Complete registration or login.",
        "Enter academic and personal details.",
        "Complete document verification if required.",
        "Submit and track the application."
    ],

    seva: [
        "Visit Karnataka Seva Sindhu.",
        "Search for the relevant government service.",
        "Read the latest eligibility requirements.",
        "Complete registration or login.",
        "Provide the required documents.",
        "Submit and retain the acknowledgement."
    ],

    general: [
        "Visit the official government portal.",
        "Read the latest scheme guidelines.",
        "Confirm eligibility and application availability.",
        "Collect the required documents.",
        "Follow the online or offline application process.",
        "Retain the acknowledgement, where provided."
    ],

    offline: [
        "Visit the official information portal.",
        "Locate the responsible local government office.",
        "Confirm eligibility and required documents.",
        "Complete the prescribed application process.",
        "Track the application through the concerned office."
    ]

};

// ==========================================
// SCHEME RECORD GENERATOR
// ==========================================

function createGovernmentScheme(
    id,
    sector,
    name,
    department,
    benefit,
    eligibility,
    url,
    documentGroup,
    options = {}
) {

    return {

        id: id,

        sector: sector,

        category: SCHEME_CATEGORIES[sector],

        name: name,

        department: department,

        government: options.government || "Central",

        state: options.state || "Scheme-specific",

        description: options.description || benefit,

        benefit: benefit,

        eligibility: eligibility,

        rules: options.rules || {},

        incomeLimit: options.incomeLimit ?? null,

        minAge: options.minAge ?? null,

        maxAge: options.maxAge ?? null,

        educationLevel: options.educationLevel || "Scheme-specific",

        docs: [
            ...new Set([
                ...(DOCUMENTS[documentGroup] || []),
                ...(options.extraDocs || [])
            ])
        ],

        url: url,

        applyUrl: url,

        sourceUrl: options.sourceUrl || url,

        applicationMode: options.applicationMode || "Check official portal",

        applicationProcedure:
            PROCEDURES[options.procedure || "general"],

        openingDate: options.openingDate || null,

        deadline: options.deadline || null,

        academicYear: options.academicYear || null,

        deadlineNote: options.deadlineNote ||
            "Check the official portal for current application dates.",

        lastVerified: options.lastVerified || null,

        verificationStatus: options.lastVerified
            ? "Application dates checked; other details require verification"
            : "Preliminary record - verify official guidelines"

    };

}

// ==========================================
// NSP SCHOLARSHIP HELPER
// ==========================================

function nspScholarship(
    id,
    name,
    department,
    benefit,
    eligibility,
    deadline,
    extraDocs = [],
    rules = {},
    openingDate = null
) {

    return createGovernmentScheme(

        id,
        0,
        name,
        department,
        benefit,
        eligibility,
        PORTALS.NSP,
        "education",

        {
            procedure: "nsp",
            applicationMode: "Online through NSP",
            academicYear: "2026-27",
            openingDate: openingDate,
            deadline: deadline,
            sourceUrl: PORTALS.NSP_INFO,
            lastVerified: deadline ? "2026-12-13" : null,
            extraDocs: extraDocs,
            rules: rules,
            deadlineNote:
                "Check NSP for extensions, renewal dates and verification deadlines."
        }

    );

}

// ==========================================
// KARNATAKA SCHEME HELPER
// ==========================================

function karnatakaScheme(
    id,
    sector,
    name,
    department,
    benefit,
    eligibility,
    documentGroup,
    url = PORTALS.SEVA,
    options = {}
) {

    return createGovernmentScheme(

        id,
        sector,
        name,
        department,
        benefit,
        eligibility,
        url,
        documentGroup,

        {
            ...options,
            government: "Karnataka State",
            state: "Karnataka",
            procedure: options.procedure || "seva",
            rules: {
                state: "Karnataka",
                ...(options.rules || {})
            }
        }

    );

}

// ==========================================
// 1. EDUCATION AND SCHOLARSHIPS
// ==========================================

const EDUCATION_SCHEMES = [

    nspScholarship(
        "pragati",
        "AICTE Pragati Scholarship - Technical Degree",
        "AICTE",
        "Financial assistance for girls pursuing technical degrees.",
        [
            "Girl student",
            "Eligible technical degree admission",
            "Meet AICTE income and admission conditions"
        ],
        "2026-12-31",
        ["Technical course admission proof"],
        { gender: "female", occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "pragati-diploma",
        "AICTE Pragati Scholarship - Technical Diploma",
        "AICTE",
        "Financial assistance for girls pursuing technical diplomas.",
        [
            "Girl student",
            "Eligible technical diploma admission",
            "Meet applicable family income conditions"
        ],
        "2026-12-31",
        ["Diploma admission proof"],
        { gender: "female", occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "saksham-degree",
        "AICTE Saksham Scholarship - Technical Degree",
        "AICTE",
        "Educational assistance for students with disabilities.",
        [
            "Eligible disability status",
            "Admission to an eligible technical degree course",
            "Meet prescribed income requirements"
        ],
        "2026-12-31",
        ["Disability certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "saksham-diploma",
        "AICTE Saksham Scholarship - Technical Diploma",
        "AICTE",
        "Educational assistance for technical diploma students with disabilities.",
        [
            "Eligible disability status",
            "Admission to an eligible diploma course"
        ],
        "2026-12-31",
        ["Disability certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "swanath-degree",
        "AICTE Swanath Scholarship - Technical Degree",
        "AICTE",
        "Support for students belonging to specified vulnerable groups.",
        [
            "Meet Swanath beneficiary conditions",
            "Eligible technical degree admission"
        ],
        "2026-12-31",
        ["Relevant beneficiary certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "swanath-diploma",
        "AICTE Swanath Scholarship - Technical Diploma",
        "AICTE",
        "Support for eligible vulnerable students pursuing diplomas.",
        [
            "Meet Swanath beneficiary conditions",
            "Eligible technical diploma admission"
        ],
        "2026-12-31",
        ["Relevant beneficiary certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "central-sector",
        "PM-USP Central Sector Scholarship",
        "Department of Higher Education",
        "Merit-based financial assistance for college and university students.",
        [
            "Meet Class 12 board percentile requirements",
            "Pursue an eligible regular course",
            "Meet prescribed family income conditions",
            "Follow restrictions on other scholarships"
        ],
        "2026-12-31",
        ["Class 12 marksheet"],
        { occupation: "student" },
        "2026-06-02"
    ),

    nspScholarship(
        "nmms",
        "National Means-cum-Merit Scholarship",
        "Department of School Education and Literacy",
        "Financial support to eligible secondary school students.",
        [
            "Qualify the prescribed selection examination",
            "Meet school and family income requirements"
        ],
        "2026-12-31",
        ["Selection examination records"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "yasasvi-school",
        "PM YASASVI Top Class School Education",
        "Department of Social Justice and Empowerment",
        "Educational support for eligible OBC, EBC and DNT students.",
        [
            "Belong to an eligible beneficiary category",
            "Attend an eligible school",
            "Meet income and selection requirements"
        ],
        "2026-12-31",
        ["Category certificate"],
        { occupation: "student" },
        "2026-10-22"
    ),

    nspScholarship(
        "yasasvi-college",
        "PM YASASVI Top Class College Education",
        "Department of Social Justice and Empowerment",
        "Higher education assistance for eligible OBC, EBC and DNT students.",
        [
            "Eligible beneficiary category",
            "Admission to a notified institution",
            "Meet applicable income conditions"
        ],
        "2026-12-11",
        ["Category certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "top-class-sc",
        "Top Class Education Scholarship for SC Students",
        "Department of Social Justice and Empowerment",
        "Higher education financial assistance.",
        [
            "Scheduled Caste student",
            "Admission to a notified institution",
            "Meet applicable income requirements"
        ],
        "2026-12-11",
        ["SC certificate"],
        { occupation: "student", category: "SC" },
        "2026-06-01"
    ),

    nspScholarship(
        "top-class-st",
        "National Scholarship for Higher Education of ST Students",
        "Ministry of Tribal Affairs",
        "Higher education support for eligible ST students.",
        [
            "Scheduled Tribe student",
            "Admission to an eligible institution",
            "Meet scheme income requirements"
        ],
        "2026-12-31",
        ["ST certificate"],
        { occupation: "student", category: "ST" },
        "2026-06-01"
    ),

    nspScholarship(
        "disability-prematric",
        "Pre-Matric Scholarship for Students with Disabilities",
        "Department of Empowerment of Persons with Disabilities",
        "School education financial assistance.",
        [
            "Eligible disability status",
            "Eligible school class",
            "Meet prescribed income requirements"
        ],
        "2026-10-31",
        ["Disability certificate"],
        { occupation: "student" },
        "2026-07-25"
    ),

    nspScholarship(
        "disability-postmatric",
        "Post-Matric Scholarship for Students with Disabilities",
        "Department of Empowerment of Persons with Disabilities",
        "Post-matric education financial assistance.",
        [
            "Eligible disability status",
            "Eligible post-matric course",
            "Meet applicable income conditions"
        ],
        "2026-12-31",
        ["Disability certificate"],
        { occupation: "student" },
        "2026-07-25"
    ),

    nspScholarship(
        "disability-topclass",
        "Top Class Education for Students with Disabilities",
        "Department of Empowerment of Persons with Disabilities",
        "Higher education support at eligible institutions.",
        [
            "Eligible disability status",
            "Admission to a notified institution"
        ],
        "2026-12-31",
        ["Disability certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "ugc-pg",
        "National Scholarship for Post Graduate Studies",
        "UGC",
        "Financial assistance for eligible postgraduate students.",
        [
            "Eligible postgraduate admission",
            "Meet UGC merit and age requirements"
        ],
        "2026-12-31",
        ["Undergraduate marksheet"],
        { occupation: "student" },
        "2026-09-16"
    ),

    nspScholarship(
        "ishan-uday",
        "Ishan Uday Special Scholarship",
        "UGC",
        "Higher education assistance for eligible North Eastern Region students.",
        [
            "Eligible North Eastern Region domicile",
            "Eligible undergraduate admission",
            "Meet income conditions"
        ],
        "2026-12-31",
        ["Domicile certificate"],
        { occupation: "student" },
        "2026-09-16"
    ),

    nspScholarship(
        "capf-scholarship",
        "Prime Minister Scholarship for CAPF and Assam Rifles Wards",
        "Ministry of Home Affairs",
        "Professional education assistance for eligible wards and widows.",
        [
            "Meet service-family beneficiary conditions",
            "Eligible professional course admission"
        ],
        "2026-12-31",
        ["Service certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "police-scholarship",
        "Prime Minister Scholarship for Eligible Police Personnel Wards",
        "Ministry of Home Affairs",
        "Education assistance for eligible families of personnel killed in specified attacks.",
        [
            "Meet notified service-family conditions",
            "Eligible professional education"
        ],
        "2026-12-31",
        ["Service and beneficiary certificates"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "railway-scholarship",
        "Prime Minister Scholarship - Ministry of Railways",
        "Ministry of Railways",
        "Professional education support for eligible railway protection personnel families.",
        [
            "Meet railway service-family conditions",
            "Eligible professional course"
        ],
        "2026-12-31",
        ["Service certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "labour-prematric",
        "Education Assistance for Eligible Workers Wards - Pre-Matric",
        "Ministry of Labour and Employment",
        "School education assistance for eligible worker families.",
        [
            "Parent belongs to a notified worker group",
            "Meet class and income conditions"
        ],
        "2026-10-31",
        ["Parent employment certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "labour-postmatric",
        "Education Assistance for Eligible Workers Wards - Post-Matric",
        "Ministry of Labour and Employment",
        "Post-matric educational assistance.",
        [
            "Parent belongs to a notified worker group",
            "Eligible post-matric education"
        ],
        "2026-12-31",
        ["Parent employment certificate"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "icar-ug",
        "ICAR National Talent Scholarship - UG",
        "ICAR",
        "Financial assistance for eligible agriculture undergraduates.",
        [
            "Eligible agricultural university admission",
            "Meet ICAR selection requirements"
        ],
        "2026-12-31",
        ["ICAR admission records"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "icar-pg",
        "ICAR Post Graduate Scholarship",
        "ICAR",
        "Financial assistance for eligible agricultural postgraduate students.",
        [
            "Eligible postgraduate admission",
            "Meet ICAR selection requirements"
        ],
        "2026-12-31",
        ["ICAR selection records"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "icar-nts-pg",
        "ICAR National Talent Scholarship - PG",
        "ICAR",
        "Postgraduate agricultural education assistance.",
        [
            "Meet ICAR admission and scholarship conditions"
        ],
        "2026-12-31",
        ["ICAR admission records"],
        { occupation: "student" },
        "2026-06-01"
    ),

    nspScholarship(
        "icar-research",
        "ICAR Junior and Senior Research Fellowships",
        "ICAR",
        "Research fellowship support.",
        [
            "Eligible agricultural research programme",
            "Meet ICAR fellowship selection requirements"
        ],
        "2026-12-31",
        ["Research admission records"],
        { occupation: "student" },
        "2026-06-01"
    ),

    createGovernmentScheme(
        "nsp", 0,
        "Post-Matric Scholarship for SC Students",
        "Department of Social Justice and Empowerment",
        "Post-matric educational assistance.",
        ["SC student", "Eligible course", "Meet state income rules"],
        PORTALS.MYSCHEME,
        "education",
        {
            extraDocs: ["SC certificate"],
            rules: { occupation: "student", category: "SC" }
        }
    ),

    createGovernmentScheme(
        "sc-prematric", 0,
        "Pre-Matric Scholarship for SC Students",
        "Department of Social Justice and Empowerment",
        "School education financial assistance.",
        ["Eligible SC student", "Meet class and income requirements"],
        PORTALS.MYSCHEME,
        "education",
        {
            extraDocs: ["SC certificate"],
            rules: { occupation: "student", category: "SC" }
        }
    ),

    createGovernmentScheme(
        "st-postmatric", 0,
        "Post-Matric Scholarship for ST Students",
        "Ministry of Tribal Affairs",
        "Post-matric educational assistance.",
        ["ST student", "Eligible course", "Meet income requirements"],
        PORTALS.TRIBAL,
        "education",
        {
            extraDocs: ["ST certificate"],
            rules: { occupation: "student", category: "ST" }
        }
    ),

    createGovernmentScheme(
        "st-prematric", 0,
        "Pre-Matric Scholarship for ST Students",
        "Ministry of Tribal Affairs",
        "School education assistance.",
        ["Eligible ST student", "Meet school and income requirements"],
        PORTALS.TRIBAL,
        "education",
        {
            extraDocs: ["ST certificate"],
            rules: { occupation: "student", category: "ST" }
        }
    ),

    createGovernmentScheme(
        "inspire", 0,
        "INSPIRE Scholarship for Higher Education",
        "Department of Science and Technology",
        "Scholarship support for eligible basic and natural science students.",
        ["Eligible science course", "Meet merit and age requirements"],
        PORTALS.INSPIRE,
        "education"
    ),

    createGovernmentScheme(
        "vidyalaxmi", 0,
        "PM Vidyalaxmi",
        "Department of Higher Education",
        "Education loan and eligible interest support.",
        ["Admission to a qualifying institution", "Meet loan conditions"],
        "https://pmvidyalaxmi.co.in/",
        "education"
    ),

    createGovernmentScheme(
        "csis", 0,
        "Central Sector Interest Subsidy Scheme",
        "Department of Higher Education",
        "Eligible education loan interest subsidy.",
        ["Eligible education loan", "Meet course and income requirements"],
        PORTALS.EDUCATION,
        "education"
    ),

    createGovernmentScheme(
        "overseas-sc", 0,
        "National Overseas Scholarship",
        "Department of Social Justice and Empowerment",
        "Financial assistance for eligible overseas higher education.",
        ["Eligible beneficiary category", "Overseas admission", "Meet selection rules"],
        "https://nosmsje.gov.in/",
        "education"
    ),

    createGovernmentScheme(
        "fellowship-sc", 0,
        "National Fellowship for SC Students",
        "Department of Social Justice and Empowerment",
        "Research fellowship assistance.",
        ["SC candidate", "Eligible research programme", "Meet selection conditions"],
        PORTALS.SOCIAL,
        "education"
    ),

    createGovernmentScheme(
        "fellowship-st", 0,
        "National Fellowship for ST Students",
        "Ministry of Tribal Affairs",
        "Research fellowship assistance.",
        ["ST candidate", "Eligible research programme"],
        PORTALS.TRIBAL,
        "education"
    ),

    karnatakaScheme(
        "ssp", 0,
        "Karnataka SSP Post-Matric Scholarship",
        "Karnataka Scholarship Departments",
        "Department-specific fee reimbursement and educational assistance.",
        ["Karnataka beneficiary", "Eligible post-matric course", "Meet department rules"],
        "education",
        PORTALS.SSP,
        {
            procedure: "ssp",
            rules: { occupation: "student" },
            extraDocs: ["Category certificate, where applicable"]
        }
    ),

    karnatakaScheme(
        "ssp-prematric", 0,
        "Karnataka SSP Pre-Matric Scholarship",
        "Karnataka Scholarship Departments",
        "Financial assistance for eligible school students.",
        ["Karnataka beneficiary", "Eligible school class", "Meet department rules"],
        "education",
        PORTALS.SSP,
        {
            procedure: "ssp",
            rules: { occupation: "student" }
        }
    ),

    karnatakaScheme(
        "vidyasiri", 0,
        "Karnataka Vidyasiri",
        "Backward Classes Welfare Department",
        "Eligible food and accommodation assistance.",
        ["Meet beneficiary category, course and income conditions"],
        "education",
        PORTALS.SSP,
        {
            procedure: "ssp",
            rules: { occupation: "student" }
        }
    ),

    karnatakaScheme(
        "labour-education", 0,
        "Karnataka Labour Welfare Educational Assistance",
        "Karnataka Labour Welfare Board",
        "Education assistance for eligible workers children.",
        ["Parent meets Labour Welfare Board conditions", "Eligible education"],
        "education",
        "https://klwb.karnataka.gov.in/",
        {
            extraDocs: ["Parent employment certificate"]
        }
    ),

    karnatakaScheme(
        "construction-education", 0,
        "Construction Workers Educational Assistance",
        "Karnataka Building and Other Construction Workers Welfare Board",
        "Educational assistance for eligible registered workers children.",
        ["Parent has eligible worker registration", "Meet education conditions"],
        "education",
        "https://karbwwb.karnataka.gov.in/",
        {
            extraDocs: ["Worker registration certificate"]
        }
    ),

    karnatakaScheme(
        "sc-prize-money", 0,
        "Karnataka Prize Money for Eligible SC Students",
        "Social Welfare Department",
        "Merit-based educational incentive.",
        ["SC student", "Meet prescribed course and result conditions"],
        "education",
        PORTALS.KARNATAKA,
        {
            rules: { occupation: "student", category: "SC" }
        }
    )

];

// ==========================================
// COMPACT RECORD HELPER FOR OTHER CATEGORIES
// ==========================================

function standardScheme(
    id, sector, name, department,
    benefit, eligibility, url, docs, rules = {}
) {

    return createGovernmentScheme(
        id, sector, name, department,
        benefit, eligibility, url, docs,
        { rules: rules }
    );

}

// ==========================================
// 2. AGRICULTURE
// ==========================================

const AGRICULTURE_SCHEMES = [

    standardScheme(
        "kisan", 1, "PM-KISAN",
        "Ministry of Agriculture",
        "Income support of Rs. 6,000 annually for eligible farmer families.",
        ["Eligible landholding farmer family", "Not covered by exclusion criteria"],
        "https://pmkisan.gov.in/",
        "agriculture",
        { occupation: "farmer", land: "yes" }
    ),

    standardScheme(
        "fasal", 1, "PM Fasal Bima Yojana",
        "Ministry of Agriculture",
        "Insurance against covered crop losses.",
        ["Eligible farmer", "Notified crop and area", "Season-specific enrolment"],
        "https://pmfby.gov.in/",
        "agriculture",
        { occupation: "farmer" }
    ),

    standardScheme(
        "kcc", 1, "Kisan Credit Card",
        "Government of India and Participating Banks",
        "Agricultural credit facilities.",
        ["Eligible farming or allied activity", "Meet bank requirements"],
        PORTALS.MYSCHEME,
        "agriculture"
    ),

    standardScheme(
        "soil-health", 1, "Soil Health Card",
        "Ministry of Agriculture",
        "Soil testing and nutrient recommendations.",
        ["Eligible agricultural land or farming activity"],
        "https://soilhealth.dac.gov.in/",
        "agriculture"
    ),

    standardScheme(
        "kusum", 1, "PM-KUSUM",
        "Ministry of New and Renewable Energy",
        "Support for eligible agricultural solar installations.",
        ["Meet applicable component and state requirements"],
        "https://mnre.gov.in/",
        "agriculture"
    ),

    standardScheme(
        "pmksy", 1, "PM Krishi Sinchayee Yojana",
        "Government of India",
        "Irrigation and water-use efficiency support.",
        ["Eligible farm or irrigation project", "Meet state guidelines"],
        "https://pmksy.gov.in/",
        "agriculture"
    ),

    standardScheme(
        "pmkmy", 1, "PM Kisan Maandhan Yojana",
        "Ministry of Agriculture",
        "Contributory pension for eligible small and marginal farmers.",
        ["Meet entry age and landholding requirements"],
        "https://maandhan.in/",
        "agriculture"
    ),

    karnatakaScheme(
        "raitha-siri", 1, "Raitha Siri",
        "Karnataka Agriculture Department",
        "Support for eligible millet cultivation.",
        ["Meet crop and notified season requirements"],
        "agriculture",
        "https://raitamitra.karnataka.gov.in/"
    )

];

// ==========================================
// 3. HEALTHCARE
// ==========================================

const HEALTH_SCHEMES = [

    standardScheme(
        "jay", 2, "Ayushman Bharat PM-JAY",
        "National Health Authority",
        "Hospitalisation cover under applicable beneficiary rules.",
        ["Eligible beneficiary or covered household"],
        "https://beneficiary.nha.gov.in/",
        "healthcare"
    ),

    standardScheme(
        "jsy", 2, "Janani Suraksha Yojana",
        "Ministry of Health and Family Welfare",
        "Maternal healthcare and institutional delivery assistance.",
        ["Eligible pregnant woman", "Meet applicable state conditions"],
        "https://nhm.gov.in/",
        "healthcare"
    ),

    standardScheme(
        "jssk", 2, "Janani Shishu Suraksha Karyakram",
        "National Health Mission",
        "Specified free maternal and newborn healthcare services.",
        ["Eligible mother or infant using covered public health services"],
        "https://nhm.gov.in/",
        "healthcare"
    ),

    standardScheme(
        "pmsma", 2, "PM Surakshit Matritva Abhiyan",
        "Ministry of Health and Family Welfare",
        "Antenatal healthcare services.",
        ["Pregnant woman requiring eligible antenatal services"],
        "https://pmsma.mohfw.gov.in/",
        "healthcare"
    ),

    standardScheme(
        "nikshay", 2, "Ni-kshay Poshan Yojana",
        "National TB Elimination Programme",
        "Nutritional assistance for eligible tuberculosis patients.",
        ["Eligible registered TB patient"],
        "https://nikshay.in/",
        "healthcare"
    ),

    karnatakaScheme(
        "arogya-karnataka", 2,
        "Ayushman Bharat Arogya Karnataka",
        "Karnataka Health Department",
        "Healthcare assistance under applicable coverage rules.",
        ["Eligible Karnataka beneficiary", "Meet health scheme conditions"],
        "healthcare",
        "https://arogya.karnataka.gov.in/"
    )

];

// ==========================================
// 4. HOUSING
// ==========================================

const HOUSING_SCHEMES = [

    standardScheme(
        "urban", 3, "PM Awas Yojana Urban 2.0",
        "Ministry of Housing and Urban Affairs",
        "Housing assistance under eligible urban components.",
        ["Eligible urban household", "Meet income and house ownership rules"],
        "https://pmay-urban.gov.in/",
        "housing",
        { area: "urban", house: "no" }
    ),

    standardScheme(
        "rural", 3, "PM Awas Yojana Gramin",
        "Ministry of Rural Development",
        "Housing assistance for eligible rural households.",
        ["Rural household", "Meet approved beneficiary selection criteria"],
        "https://pmayg.nic.in/",
        "housing",
        { area: "rural" }
    ),

    karnatakaScheme(
        "basava-vasati", 3, "Basava Vasati Yojana",
        "Karnataka Housing Department",
        "Housing assistance for eligible beneficiaries.",
        ["Meet income, residence and housing conditions"],
        "housing",
        "https://ashraya.karnataka.gov.in/"
    ),

    karnatakaScheme(
        "ambedkar-housing", 3,
        "Dr. B. R. Ambedkar Nivasa Yojana",
        "Karnataka Housing Department",
        "Housing assistance for notified beneficiary groups.",
        ["Meet category, income and housing conditions"],
        "housing",
        "https://ashraya.karnataka.gov.in/"
    ),

    karnatakaScheme(
        "vajpayee-housing", 3,
        "Vajpayee Urban Housing Scheme",
        "Karnataka Housing Department",
        "Housing support for eligible urban households.",
        ["Meet notified urban housing conditions"],
        "housing",
        "https://ashraya.karnataka.gov.in/"
    )

];

// ==========================================
// 5. EMPLOYMENT AND SKILL DEVELOPMENT
// ==========================================

const EMPLOYMENT_SCHEMES = [

    standardScheme(
        "nrega", 4, "MGNREGA",
        "Ministry of Rural Development",
        "Statutory rural wage employment support.",
        ["Adult member of a rural household", "Willing to perform eligible manual work"],
        "https://nrega.nic.in/",
        "employment",
        { area: "rural", minAge: 18 }
    ),

    standardScheme(
        "skill", 4, "PM Kaushal Vikas Yojana",
        "Ministry of Skill Development",
        "Skill training and certification.",
        ["Meet course and training eligibility"],
        "https://www.skillindiadigital.gov.in/",
        "employment"
    ),

    standardScheme(
        "ddugky", 4, "Deen Dayal Upadhyaya Grameen Kaushalya Yojana",
        "Ministry of Rural Development",
        "Placement-linked skill development.",
        ["Eligible rural youth", "Meet age and beneficiary requirements"],
        "https://ddugky.gov.in/",
        "employment"
    ),

    standardScheme(
        "internship", 4, "PM Internship Scheme",
        "Ministry of Corporate Affairs",
        "Internship opportunities and applicable financial assistance.",
        ["Meet current internship age, education and exclusion conditions"],
        "https://pminternship.mca.gov.in/",
        "employment"
    ),

    standardScheme(
        "naps", 4, "National Apprenticeship Promotion Scheme",
        "Ministry of Skill Development",
        "Apprenticeship training and applicable stipend support.",
        ["Meet apprenticeship and trade requirements"],
        "https://www.apprenticeshipindia.gov.in/",
        "employment"
    ),

    standardScheme(
        "nats", 4, "National Apprenticeship Training Scheme",
        "Ministry of Education",
        "Practical training for eligible graduates and diploma holders.",
        ["Eligible qualification", "Meet apprenticeship conditions"],
        "https://nats.education.gov.in/",
        "employment"
    ),

    karnatakaScheme(
        "yuva-nidhi", 4, "Karnataka Yuva Nidhi",
        "Karnataka Government",
        "Unemployment assistance for eligible graduates and diploma holders.",
        ["Meet qualification, graduation period and unemployment requirements"],
        "employment"
    )

];

// ==========================================
// 6. WOMEN AND CHILD WELFARE
// ==========================================

const WOMEN_SCHEMES = [

    standardScheme(
        "matru", 5, "PM Matru Vandana Yojana",
        "Ministry of Women and Child Development",
        "Maternity benefit assistance.",
        ["Eligible pregnant or lactating woman", "Meet current beneficiary conditions"],
        "https://pmmvy.wcd.gov.in/",
        "women",
        { gender: "female" }
    ),

    standardScheme(
        "sukanya", 5, "Sukanya Samriddhi Yojana",
        "Ministry of Finance",
        "Government-backed savings account for eligible girl children.",
        ["Meet girl child age and account opening conditions"],
        "https://www.indiapost.gov.in/",
        "women"
    ),

    standardScheme(
        "palna", 5, "Palna Scheme",
        "Ministry of Women and Child Development",
        "Childcare and creche services.",
        ["Eligible child and caregiver under local service conditions"],
        PORTALS.WOMEN,
        "women"
    ),

    standardScheme(
        "vatsalya", 5, "Mission Vatsalya",
        "Ministry of Women and Child Development",
        "Child protection and eligible care assistance.",
        ["Child requiring eligible protection or care services"],
        PORTALS.WOMEN,
        "women"
    ),

    standardScheme(
        "sakhi", 5, "One Stop Centre Scheme",
        "Ministry of Women and Child Development",
        "Integrated support services for women affected by violence.",
        ["Woman requiring covered support services"],
        PORTALS.WOMEN,
        "women"
    ),

    karnatakaScheme(
        "gruha-lakshmi", 5, "Karnataka Gruha Lakshmi",
        "Women and Child Development Department",
        "Monthly financial assistance for eligible women heads of households.",
        ["Meet household head and exclusion conditions"],
        "women",
        PORTALS.SEVA,
        { rules: { gender: "female" } }
    ),

    karnatakaScheme(
        "udyogini", 5, "Karnataka Udyogini",
        "Karnataka State Women's Development Corporation",
        "Entrepreneurship and eligible financial assistance for women.",
        ["Meet age, income and business requirements"],
        "women",
        PORTALS.SEVA,
        { rules: { gender: "female" } }
    )

];

// ==========================================
// 7. BUSINESS AND MSME
// ==========================================

const BUSINESS_SCHEMES = [

    standardScheme(
        "mudra", 6, "PM MUDRA Yojana",
        "Ministry of Finance",
        "Loans for eligible microenterprises.",
        ["Eligible business activity", "Meet lender requirements"],
        "https://www.mudra.org.in/",
        "business"
    ),

    standardScheme(
        "pmegp", 6, "Prime Minister Employment Generation Programme",
        "Ministry of MSME",
        "Credit-linked assistance for eligible enterprises.",
        ["Eligible new enterprise", "Meet project and applicant requirements"],
        "https://www.kviconline.gov.in/pmegpeportal/",
        "business"
    ),

    standardScheme(
        "vishwakarma", 6, "PM Vishwakarma",
        "Ministry of MSME",
        "Training, toolkit and credit support for eligible artisans.",
        ["Work in a notified traditional trade", "Meet registration requirements"],
        "https://pmvishwakarma.gov.in/",
        "business"
    ),

    standardScheme(
        "svanidhi", 6, "PM SVANidhi",
        "Ministry of Housing and Urban Affairs",
        "Working capital support for eligible street vendors.",
        ["Eligible street vendor", "Meet local authority requirements"],
        "https://pmsvanidhi.mohua.gov.in/",
        "business"
    ),

    standardScheme(
        "cgtmse", 6, "Credit Guarantee Scheme for Micro and Small Enterprises",
        "Ministry of MSME",
        "Credit guarantee support through participating lenders.",
        ["Eligible enterprise", "Meet lender and guarantee conditions"],
        "https://www.cgtmse.in/",
        "business"
    ),

    standardScheme(
        "msme-zed", 6, "MSME Sustainable ZED Certification",
        "Ministry of MSME",
        "Support for eligible quality and sustainability certification.",
        ["Eligible MSME registration", "Meet certification requirements"],
        "https://zed.msme.gov.in/",
        "business"
    ),

    karnatakaScheme(
        "airavata", 6, "Karnataka Airavata Scheme",
        "Karnataka Welfare Development Corporations",
        "Livelihood assistance through eligible vehicle-based enterprises.",
        ["Meet corporation beneficiary and enterprise requirements"],
        "business"
    )

];

// ==========================================
// 8. SOCIAL WELFARE
// ==========================================

const WELFARE_SCHEMES = [

    standardScheme(
        "pension", 7, "National Social Assistance Programme",
        "Ministry of Rural Development",
        "Social assistance for eligible vulnerable households.",
        ["Meet applicable pension or assistance conditions"],
        "https://nsap.nic.in/",
        "welfare"
    ),

    standardScheme(
        "old-age", 7, "Indira Gandhi National Old Age Pension",
        "Ministry of Rural Development",
        "Pension assistance for eligible older persons.",
        ["Meet age and poverty-related requirements"],
        "https://nsap.nic.in/",
        "welfare"
    ),

    standardScheme(
        "widow-pension", 7, "Indira Gandhi National Widow Pension",
        "Ministry of Rural Development",
        "Pension assistance for eligible widows.",
        ["Meet widow, age and poverty-related conditions"],
        "https://nsap.nic.in/",
        "welfare"
    ),

    standardScheme(
        "disability-pension", 7, "Indira Gandhi National Disability Pension",
        "Ministry of Rural Development",
        "Pension assistance for eligible persons with disabilities.",
        ["Meet disability, age and poverty-related conditions"],
        "https://nsap.nic.in/",
        "welfare"
    ),

    standardScheme(
        "adip", 7, "ADIP Scheme",
        "Department of Empowerment of Persons with Disabilities",
        "Assistive devices for eligible persons with disabilities.",
        ["Meet disability and income conditions"],
        PORTALS.DISABILITY,
        "welfare"
    ),

    karnatakaScheme(
        "sandhya-suraksha", 7, "Sandhya Suraksha Yojana",
        "Karnataka Revenue Department",
        "Pension support for eligible senior citizens.",
        ["Meet age, income and pension exclusion conditions"],
        "welfare"
    ),

    karnatakaScheme(
        "manaswini", 7, "Manaswini Scheme",
        "Karnataka Revenue Department",
        "Social pension assistance for eligible women.",
        ["Meet marital status, age and income conditions"],
        "welfare"
    )

];

// ==========================================
// 9. FOOD AND NUTRITION
// ==========================================

const FOOD_SCHEMES = [

    standardScheme(
        "food", 8, "National Food Security Act Entitlements",
        "Department of Food and Public Distribution",
        "Food grain entitlements for eligible households.",
        ["Eligible household under state identification rules"],
        "https://nfsa.gov.in/",
        "food"
    ),

    standardScheme(
        "antyodaya", 8, "Antyodaya Anna Yojana",
        "Department of Food and Public Distribution",
        "Food security assistance for identified vulnerable households.",
        ["Eligible Antyodaya household classification"],
        "https://nfsa.gov.in/",
        "food"
    ),

    standardScheme(
        "poshan", 8, "PM POSHAN",
        "Ministry of Education",
        "School meal support for eligible children.",
        ["Attend a covered school and class"],
        "https://pmposhan.education.gov.in/",
        "food"
    ),

    standardScheme(
        "poshan-2", 8, "Saksham Anganwadi and POSHAN 2.0",
        "Ministry of Women and Child Development",
        "Nutrition and Anganwadi services.",
        ["Meet child, maternal or other covered beneficiary conditions"],
        PORTALS.WOMEN,
        "food"
    ),

    karnatakaScheme(
        "anna-bhagya", 8, "Karnataka Anna Bhagya",
        "Food and Civil Supplies Department",
        "Food security support for eligible ration card households.",
        ["Meet current ration card and beneficiary conditions"],
        "food",
        "https://ahara.kar.nic.in/"
    )

];

// ==========================================
// 10. ENERGY AND ENVIRONMENT
// ==========================================

const ENERGY_SCHEMES = [

    standardScheme(
        "solar", 9, "PM Surya Ghar Muft Bijli Yojana",
        "Ministry of New and Renewable Energy",
        "Subsidy for eligible residential rooftop solar systems.",
        ["Eligible residential electricity consumer", "Meet installation conditions"],
        "https://www.pmsuryaghar.gov.in/",
        "energy"
    ),

    standardScheme(
        "ujjwala", 9, "PM Ujjwala Yojana",
        "Ministry of Petroleum and Natural Gas",
        "LPG connection assistance for eligible households.",
        ["Eligible adult woman", "Meet household LPG and beneficiary conditions"],
        "https://www.pmuy.gov.in/",
        "energy"
    ),

    standardScheme(
        "ujala", 9, "UJALA Programme",
        "Ministry of Power",
        "Access to energy-efficient lighting products.",
        ["Meet local product availability and programme conditions"],
        "https://eeslindia.org/",
        "energy"
    ),

    standardScheme(
        "gobardhan", 9, "GOBARdhan",
        "Department of Drinking Water and Sanitation",
        "Support for eligible organic waste and biogas projects.",
        ["Meet applicable project registration requirements"],
        "https://gobardhan.co.in/",
        "energy"
    ),

    karnatakaScheme(
        "gruha-jyothi", 9, "Karnataka Gruha Jyothi",
        "Karnataka Energy Department",
        "Electricity bill assistance under applicable consumption rules.",
        ["Eligible domestic electricity connection", "Meet consumption conditions"],
        "energy"
    )

];

// ==========================================
// 11. BANKING AND INSURANCE
// ==========================================

const BANKING_SCHEMES = [

    standardScheme(
        "jandhan", 10, "PM Jan Dhan Yojana",
        "Ministry of Finance",
        "Access to basic banking services.",
        ["Meet applicable bank account opening requirements"],
        "https://pmjdy.gov.in/",
        "banking"
    ),

    standardScheme(
        "pmjjby", 10, "PM Jeevan Jyoti Bima Yojana",
        "Ministry of Finance",
        "Life insurance under applicable enrolment conditions.",
        ["Eligible bank account holder", "Meet entry age requirements"],
        "https://jansuraksha.gov.in/",
        "banking"
    ),

    standardScheme(
        "pmsby", 10, "PM Suraksha Bima Yojana",
        "Ministry of Finance",
        "Accident insurance under applicable enrolment conditions.",
        ["Eligible bank account holder", "Meet age requirements"],
        "https://jansuraksha.gov.in/",
        "banking"
    ),

    standardScheme(
        "apy", 10, "Atal Pension Yojana",
        "Ministry of Finance",
        "Contributory pension support.",
        ["Meet entry age, account and taxpayer exclusion requirements"],
        "https://www.pfrda.org.in/",
        "banking"
    ),

    standardScheme(
        "shram-yogi", 10, "PM Shram Yogi Maandhan",
        "Ministry of Labour and Employment",
        "Contributory pension for eligible unorganised workers.",
        ["Meet age, income and employment requirements"],
        "https://maandhan.in/",
        "banking"
    )

];

// ==========================================
// 12. SCIENCE AND TECHNOLOGY
// ==========================================

const SCIENCE_SCHEMES = [

    standardScheme(
        "inspire-awards", 11, "INSPIRE Awards MANAK",
        "Department of Science and Technology",
        "Support for innovative school student ideas.",
        ["Eligible school student", "Meet nomination requirements"],
        "https://www.inspireawards-dst.gov.in/",
        "science"
    ),

    standardScheme(
        "nidhi-prayas", 11, "NIDHI PRAYAS",
        "Department of Science and Technology",
        "Prototype development assistance for eligible innovators.",
        ["Eligible innovation proposal", "Meet incubator selection requirements"],
        "https://nidhi.dst.gov.in/",
        "science"
    ),

    standardScheme(
        "nidhi-eir", 11, "NIDHI Entrepreneur in Residence",
        "Department of Science and Technology",
        "Entrepreneurship fellowship assistance.",
        ["Meet innovation and incubator selection requirements"],
        "https://nidhi.dst.gov.in/",
        "science"
    ),

    standardScheme(
        "pmrf", 11, "Prime Minister Research Fellowship",
        "Ministry of Education",
        "Fellowship assistance for eligible doctoral researchers.",
        ["Meet institutional and research selection requirements"],
        "https://www.pmrf.in/",
        "science"
    ),

    karnatakaScheme(
        "elevate", 11, "Karnataka ELEVATE",
        "Karnataka Innovation and Technology Society",
        "Grant support for selected innovative startups.",
        ["Eligible startup", "Meet current call and selection conditions"],
        "science",
        "https://startup.karnataka.gov.in/"
    )

];

// ==========================================
// 13. SPORTS AND CULTURE
// ==========================================

const SPORTS_SCHEMES = [

    standardScheme(
        "khelo-india", 12, "Khelo India",
        "Ministry of Youth Affairs and Sports",
        "Sports development and selected athlete support.",
        ["Meet programme-specific sporting selection criteria"],
        "https://kheloindia.gov.in/",
        "sports"
    ),

    standardScheme(
        "tops", 12, "Target Olympic Podium Scheme",
        "Ministry of Youth Affairs and Sports",
        "Training and competition support for selected athletes.",
        ["Selection under applicable elite athlete criteria"],
        "https://sportsauthorityofindia.nic.in/",
        "sports"
    ),

    standardScheme(
        "young-artists", 12, "Scholarships to Young Artists",
        "Ministry of Culture",
        "Training assistance for eligible young artists.",
        ["Meet art discipline, age and selection conditions"],
        PORTALS.CULTURE,
        "sports"
    ),

    standardScheme(
        "artist-pension", 12, "Financial Assistance for Veteran Artists",
        "Ministry of Culture",
        "Financial support for eligible veteran artists.",
        ["Meet age, income and artistic contribution conditions"],
        PORTALS.CULTURE,
        "sports"
    ),

    standardScheme(
        "cultural-talent", 12, "Cultural Talent Search Scholarship",
        "Centre for Cultural Resources and Training",
        "Support for eligible children developing cultural talents.",
        ["Meet age, artistic training and selection requirements"],
        "https://ccrtindia.gov.in/",
        "sports"
    )

];

// ==========================================
// 14. TRANSPORT AND TOURISM
// ==========================================

const TRANSPORT_SCHEMES = [

    karnatakaScheme(
        "shakti", 13, "Karnataka Shakti Scheme",
        "Karnataka Transport Department",
        "Free travel on eligible state-operated bus services.",
        ["Meet Karnataka residence and beneficiary conditions", "Use covered bus services"],
        "transport"
    ),

    karnatakaScheme(
        "student-bus-pass", 13, "Karnataka Student Bus Pass",
        "Karnataka State Road Transport Corporation",
        "Concessional bus travel for eligible students.",
        ["Eligible student", "Meet route and institution conditions"],
        "transport",
        PORTALS.SEVA
    ),

    standardScheme(
        "swadesh-darshan", 13, "Swadesh Darshan 2.0",
        "Ministry of Tourism",
        "Tourism destination development support.",
        ["Eligible implementing agency or approved destination project"],
        "https://swadeshdarshan.gov.in/",
        "transport"
    ),

    standardScheme(
        "prashad", 13, "PRASHAD Scheme",
        "Ministry of Tourism",
        "Development of approved pilgrimage and heritage destinations.",
        ["Eligible implementing agency and approved project"],
        PORTALS.TOURISM,
        "transport"
    )

];

// ==========================================
// 15. PUBLIC SAFETY AND JUSTICE
// ==========================================

const JUSTICE_SCHEMES = [

    standardScheme(
        "legal-aid", 14, "Free Legal Aid",
        "National Legal Services Authority",
        "Free legal assistance for eligible applicants.",
        ["Meet statutory legal aid eligibility conditions"],
        "https://nalsa.gov.in/",
        "justice"
    ),

    standardScheme(
        "tele-law", 14, "Tele-Law",
        "Department of Justice",
        "Access to legal advice services.",
        ["Meet applicable service access conditions"],
        "https://tele-law.in/",
        "justice"
    ),

    standardScheme(
        "nyaya-bandhu", 14, "Nyaya Bandhu",
        "Department of Justice",
        "Pro bono legal assistance services.",
        ["Meet applicable legal assistance conditions"],
        "https://doj.gov.in/",
        "justice"
    ),

    karnatakaScheme(
        "victim-compensation", 14,
        "Karnataka Victim Compensation Scheme",
        "Karnataka State Legal Services Authority",
        "Compensation for eligible victims under applicable rules.",
        ["Meet victim compensation eligibility and case requirements"],
        "justice",
        "https://kslsa.karnataka.gov.in/"
    )

];

// ==========================================
// 16. UTILITY AND SANITATION
// ==========================================

const UTILITY_SCHEMES = [

    standardScheme(
        "sbm-rural", 15, "Swachh Bharat Mission Gramin",
        "Department of Drinking Water and Sanitation",
        "Rural sanitation and eligible household toilet assistance.",
        ["Meet rural household or project eligibility"],
        "https://swachhbharatmission.ddws.gov.in/",
        "utility"
    ),

    standardScheme(
        "sbm-urban", 15, "Swachh Bharat Mission Urban",
        "Ministry of Housing and Urban Affairs",
        "Urban sanitation and waste management services.",
        ["Meet applicable municipal programme conditions"],
        "https://sbmurban.org/",
        "utility"
    ),

    standardScheme(
        "jal-jeevan", 15, "Jal Jeevan Mission",
        "Ministry of Jal Shakti",
        "Rural household tap water infrastructure.",
        ["Eligible rural household or approved village project"],
        "https://jaljeevanmission.gov.in/",
        "utility"
    ),

    standardScheme(
        "amrut", 15, "AMRUT 2.0",
        "Ministry of Housing and Urban Affairs",
        "Urban water supply and sewerage infrastructure development.",
        ["Covered urban local body or approved infrastructure project"],
        "https://amrut.mohua.gov.in/",
        "utility"
    ),

    standardScheme(
        "namaste", 15, "NAMASTE Scheme",
        "Department of Social Justice and Empowerment",
        "Safety, rehabilitation and livelihood support for eligible sanitation workers.",
        ["Meet notified sanitation worker beneficiary conditions"],
        PORTALS.SOCIAL,
        "utility"
    )

];

/* ==========================================
   17. GOVERNMENT JOBS AND RECRUITMENT
========================================== */

function createGovernmentJob(
    id,
    name,
    department,
    qualification,
    selection,
    url,
    government = "Central",
    options = {}
) {
    return {
        id: id,
        sector: 16,
        category: "Government Jobs & Recruitment",
        type: "recruitment",

        name: name,
        department: department,
        government: government,

        state: government === "Karnataka State"
            ? "Karnataka"
            : "All India / Notification-specific",

        description:
            name + " recruitment information and official notifications.",

        benefit:
            "Employment opportunity. Salary and allowances as per the official recruitment notification.",

        qualification: qualification,

        selectionProcess: selection,

        vacancies: options.vacancies ?? null,

        salary: options.salary ||
            "As per official notification",

        applicationFee: options.applicationFee ||
            "As per category and official notification",

        notificationNumber:
            options.notificationNumber || null,

        notificationDate:
            options.notificationDate || null,

        eligibility: [
            "Educational qualification: " + qualification,
            "Meet the prescribed age requirements.",
            "Meet nationality and category requirements.",
            "Satisfy all conditions in the recruitment notification."
        ],

        rules: {},

        incomeLimit: null,
        minAge: options.minAge ?? null,
        maxAge: options.maxAge ?? null,

        educationLevel: "Scheme-specific",

        docs: [
            "Valid identity proof",
            "Recent passport-size photograph",
            "Signature",
            "Date of birth proof",
            "Educational marksheets",
            "Educational qualification certificates",
            "Category certificate, if applicable",
            "Disability certificate, if applicable",
            "Experience certificate, if required",
            "Domicile certificate, if required"
        ],

        url: url,
        applyUrl: options.applyUrl || url,
        sourceUrl: options.sourceUrl || url,

        applicationMode: "Recruitment portal",

        applicationProcedure: [
            "Visit the official recruitment portal.",
            "Open the latest recruitment notification.",
            "Check the available posts and vacancies.",
            "Read qualification and age requirements.",
            "Check application fees and closing dates.",
            "Register or log in when applications are open.",
            "Complete the online application form.",
            "Upload the required documents.",
            "Pay the application fee, if applicable.",
            "Submit and download the acknowledgement.",
            "Track examination dates and admit card updates."
        ],

        openingDate: options.openingDate || null,
        deadline: options.deadline || null,

        academicYear: null,

        deadlineNote:
            "Recruitment dates vary by notification. Check the official portal for active applications.",

        lastVerified: options.lastVerified || null,

        verificationStatus:
            "Recruitment directory entry. Current vacancy and application status require verification."
    };
}


/* ==========================================
   CENTRAL GOVERNMENT RECRUITMENT
========================================== */

const GOVERNMENT_JOB_SCHEMES = [

    // UPSC

    createGovernmentJob(
        "job-upsc-cse",
        "UPSC Civil Services Examination (IAS, IPS, IFS)",
        "Union Public Service Commission",
        "Recognised bachelor's degree",
        "Preliminary examination, Main examination and interview",
        "https://upsc.gov.in/"
    ),

    createGovernmentJob(
        "job-upsc-ese",
        "UPSC Engineering Services Examination",
        "Union Public Service Commission",
        "Eligible engineering degree or equivalent qualification",
        "Preliminary examination, Main examination and personality test",
        "https://upsc.gov.in/"
    ),

    createGovernmentJob(
        "job-upsc-cds",
        "UPSC Combined Defence Services (CDS)",
        "Union Public Service Commission",
        "Degree or academy-specific qualification",
        "Written examination, SSB and medical examination",
        "https://upsc.gov.in/"
    ),

    createGovernmentJob(
        "job-upsc-nda",
        "UPSC National Defence Academy (NDA)",
        "Union Public Service Commission",
        "Class 12 with wing-specific subject requirements",
        "Written examination, SSB and medical examination",
        "https://upsc.gov.in/"
    ),

    createGovernmentJob(
        "job-upsc-capf",
        "UPSC CAPF Assistant Commandant",
        "Union Public Service Commission",
        "Recognised bachelor's degree",
        "Written examination, physical tests, medical examination and interview",
        "https://upsc.gov.in/"
    ),

    createGovernmentJob(
        "job-upsc-forest",
        "UPSC Indian Forest Service",
        "Union Public Service Commission",
        "Degree with prescribed science subjects or eligible professional degree",
        "Preliminary examination, Main examination and interview",
        "https://upsc.gov.in/"
    ),

    // SSC

    createGovernmentJob(
        "job-ssc-cgl",
        "SSC Combined Graduate Level (CGL)",
        "Staff Selection Commission",
        "Bachelor's degree with post-specific requirements",
        "Computer-based examinations and post-specific tests",
        "https://ssc.gov.in/"
    ),

    createGovernmentJob(
        "job-ssc-chsl",
        "SSC Combined Higher Secondary Level (CHSL)",
        "Staff Selection Commission",
        "Class 12 or equivalent",
        "Computer-based examinations and applicable skill tests",
        "https://ssc.gov.in/"
    ),

    createGovernmentJob(
        "job-ssc-mts",
        "SSC Multi Tasking Staff (MTS)",
        "Staff Selection Commission",
        "Class 10 or equivalent",
        "Computer-based examination and applicable physical tests",
        "https://ssc.gov.in/"
    ),

    createGovernmentJob(
        "job-ssc-je",
        "SSC Junior Engineer (JE)",
        "Staff Selection Commission",
        "Relevant engineering degree or diploma",
        "Computer-based examinations",
        "https://ssc.gov.in/"
    ),

    createGovernmentJob(
        "job-ssc-cpo",
        "SSC Central Police Organisation (CPO)",
        "Staff Selection Commission",
        "Bachelor's degree",
        "Written examinations, physical tests and medical examination",
        "https://ssc.gov.in/"
    ),

    createGovernmentJob(
        "job-ssc-gd",
        "SSC General Duty Constable",
        "Staff Selection Commission",
        "Class 10 or equivalent",
        "Computer-based examination, physical tests and medical examination",
        "https://ssc.gov.in/"
    ),

    createGovernmentJob(
        "job-ssc-steno",
        "SSC Stenographer Grade C and D",
        "Staff Selection Commission",
        "Class 12 or equivalent",
        "Computer-based examination and stenography skill test",
        "https://ssc.gov.in/"
    ),

    // BANKING

    createGovernmentJob(
        "job-ibps-po",
        "IBPS Probationary Officer (PO)",
        "Institute of Banking Personnel Selection",
        "Recognised bachelor's degree",
        "Preliminary examination, Main examination and interview",
        "https://www.ibps.in/"
    ),

    createGovernmentJob(
        "job-ibps-clerk",
        "IBPS Customer Service Associate (Clerk)",
        "Institute of Banking Personnel Selection",
        "Bachelor's degree and applicable language requirements",
        "Preliminary and Main examinations",
        "https://www.ibps.in/"
    ),

    createGovernmentJob(
        "job-ibps-so",
        "IBPS Specialist Officer (SO)",
        "Institute of Banking Personnel Selection",
        "Relevant specialist degree or professional qualification",
        "Preliminary examination, Main examination and interview",
        "https://www.ibps.in/"
    ),

    createGovernmentJob(
        "job-ibps-rrb",
        "IBPS Regional Rural Bank Recruitment",
        "Institute of Banking Personnel Selection",
        "Degree and post-specific qualifications",
        "Examinations and interview where applicable",
        "https://www.ibps.in/"
    ),

    createGovernmentJob(
        "job-sbi-po",
        "SBI Probationary Officer",
        "State Bank of India",
        "Recognised bachelor's degree",
        "Preliminary examination, Main examination and further assessment",
        "https://sbi.co.in/web/careers"
    ),

    createGovernmentJob(
        "job-sbi-clerk",
        "SBI Junior Associate",
        "State Bank of India",
        "Bachelor's degree and applicable language requirements",
        "Preliminary and Main examinations",
        "https://sbi.co.in/web/careers"
    ),

    createGovernmentJob(
        "job-rbi",
        "RBI Officer and Assistant Recruitment",
        "Reserve Bank of India",
        "Post-specific educational qualification",
        "Examinations and post-specific assessment",
        "https://opportunities.rbi.org.in/"
    ),

    // RAILWAYS

    createGovernmentJob(
        "job-rrb-ntpc",
        "RRB Non-Technical Popular Categories (NTPC)",
        "Railway Recruitment Board",
        "Class 12 or degree depending on the post",
        "Computer-based tests and applicable skill tests",
        "https://www.rrbapply.gov.in/"
    ),

    createGovernmentJob(
        "job-rrb-je",
        "RRB Junior Engineer",
        "Railway Recruitment Board",
        "Relevant engineering diploma or degree",
        "Computer-based tests, document verification and medical examination",
        "https://www.rrbapply.gov.in/"
    ),

    createGovernmentJob(
        "job-rrb-alp",
        "RRB Assistant Loco Pilot",
        "Railway Recruitment Board",
        "Prescribed ITI, diploma or technical qualification",
        "Computer-based tests, aptitude test and medical examination",
        "https://www.rrbapply.gov.in/"
    ),

    createGovernmentJob(
        "job-rrb-groupd",
        "RRB Level 1 (Group D) Recruitment",
        "Railway Recruitment Board",
        "Qualification specified in the recruitment notification",
        "Computer-based test, physical efficiency test and medical examination",
        "https://www.rrbapply.gov.in/"
    ),

    // DEFENCE

    createGovernmentJob(
        "job-army",
        "Indian Army Recruitment",
        "Indian Army",
        "Entry-specific school, diploma or degree qualification",
        "Entry-specific examination, physical and medical assessment",
        "https://joinindianarmy.nic.in/"
    ),

    createGovernmentJob(
        "job-navy",
        "Indian Navy Recruitment",
        "Indian Navy",
        "Entry-specific educational qualification",
        "Examination or shortlisting, physical and medical assessment",
        "https://www.joinindiannavy.gov.in/"
    ),

    createGovernmentJob(
        "job-airforce",
        "Indian Air Force Recruitment",
        "Indian Air Force",
        "Entry-specific educational qualification",
        "Examination, selection tests and medical assessment",
        "https://indianairforce.nic.in/"
    ),

    // SCIENCE AND TECHNOLOGY

    createGovernmentJob(
        "job-isro-scientist",
        "ISRO Scientist and Engineer Recruitment",
        "Indian Space Research Organisation",
        "Relevant engineering or science qualification",
        "Written examination or shortlisting and interview",
        "https://www.isro.gov.in/Careers.html"
    ),

    createGovernmentJob(
        "job-isro-technical",
        "ISRO Technical Assistant and Technician Recruitment",
        "Indian Space Research Organisation",
        "Relevant diploma, ITI or prescribed qualification",
        "Written examination and applicable skill test",
        "https://www.isro.gov.in/Careers.html"
    ),

    createGovernmentJob(
        "job-drdo-scientist",
        "DRDO Scientist Recruitment",
        "Defence Research and Development Organisation",
        "Relevant engineering or science degree",
        "Shortlisting and selection as specified by RAC",
        "https://rac.gov.in/"
    ),

    createGovernmentJob(
        "job-drdo-ceptam",
        "DRDO CEPTAM Technical Recruitment",
        "Defence Research and Development Organisation",
        "Post-specific technical or educational qualification",
        "Computer-based examination and applicable skill tests",
        "https://www.drdo.gov.in/"
    ),

    // POSTAL DEPARTMENT

    createGovernmentJob(
        "job-post-gds",
        "India Post Gramin Dak Sevak (GDS)",
        "Department of Posts",
        "Class 10 and prescribed language requirements",
        "Merit-based shortlisting and document verification",
        "https://indiapostgdsonline.gov.in/"
    ),

    // PUBLIC SECTOR UNDERTAKINGS

    createGovernmentJob(
        "job-bel",
        "BEL Engineer and Technical Recruitment",
        "Bharat Electronics Limited",
        "Relevant engineering degree, diploma or other prescribed qualification",
        "Written examination or interview as notified",
        "https://bel-india.in/"
    ),

    createGovernmentJob(
        "job-hal",
        "HAL Engineer and Technical Recruitment",
        "Hindustan Aeronautics Limited",
        "Relevant technical or professional qualification",
        "Post-specific examination or interview",
        "https://hal-india.co.in/"
    ),

    createGovernmentJob(
        "job-bhel",
        "BHEL Engineer and Supervisor Recruitment",
        "Bharat Heavy Electricals Limited",
        "Relevant engineering degree or diploma",
        "Examination and applicable interview",
        "https://careers.bhel.in/"
    ),

    createGovernmentJob(
        "job-ongc",
        "ONGC Graduate and Technical Recruitment",
        "Oil and Natural Gas Corporation",
        "Relevant degree or professional qualification",
        "Notification-specific examination or shortlisting and interview",
        "https://ongcindia.com/"
    ),

    // TEACHING AND HEALTHCARE

    createGovernmentJob(
        "job-kvs",
        "Kendriya Vidyalaya Teaching Recruitment",
        "Kendriya Vidyalaya Sangathan",
        "Teaching qualification prescribed for the post",
        "Written examination and applicable interview",
        "https://kvsangathan.nic.in/"
    ),

    createGovernmentJob(
        "job-nvs",
        "Navodaya Vidyalaya Teaching Recruitment",
        "Navodaya Vidyalaya Samiti",
        "Post-specific teaching qualification",
        "Written examination and applicable interview",
        "https://navodaya.gov.in/"
    ),

    createGovernmentJob(
        "job-aiims",
        "AIIMS Medical, Nursing and Technical Recruitment",
        "All India Institute of Medical Sciences",
        "Relevant medical, nursing or technical qualification",
        "Recruitment-specific examination or interview",
        "https://www.aiimsexams.ac.in/"
    ),

    /* ======================================
       KARNATAKA GOVERNMENT RECRUITMENT
    ====================================== */

    createGovernmentJob(
        "job-kpsc-kas",
        "KPSC Karnataka Administrative Service (KAS)",
        "Karnataka Public Service Commission",
        "Recognised bachelor's degree",
        "Preliminary examination, Main examination and interview",
        "https://kpsc.kar.nic.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-kpsc-groupa",
        "KPSC Group A Recruitment",
        "Karnataka Public Service Commission",
        "Post-specific degree or professional qualification",
        "Examination and applicable interview",
        "https://kpsc.kar.nic.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-kpsc-groupb",
        "KPSC Group B Recruitment",
        "Karnataka Public Service Commission",
        "Post-specific educational qualification",
        "Competitive examination and applicable assessment",
        "https://kpsc.kar.nic.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-kpsc-groupc",
        "KPSC Group C Recruitment",
        "Karnataka Public Service Commission",
        "Post-specific school, diploma or degree qualification",
        "Competitive examination and document verification",
        "https://kpsc.kar.nic.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-kea",
        "KEA Government Department Recruitment",
        "Karnataka Examinations Authority",
        "Qualification prescribed by the recruiting department",
        "Competitive examination and document verification",
        "https://cetonline.karnataka.gov.in/kea/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-ksp-psi",
        "Karnataka Police Sub Inspector (PSI)",
        "Karnataka State Police",
        "Recognised bachelor's degree",
        "Written examination, physical tests and medical assessment",
        "https://ksp.karnataka.gov.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-ksp-constable",
        "Karnataka Police Constable Recruitment",
        "Karnataka State Police",
        "Qualification prescribed for the constable post",
        "Written examination, physical tests and medical assessment",
        "https://ksp.karnataka.gov.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-karnataka-forest",
        "Karnataka Forest Department Recruitment",
        "Karnataka Forest Department",
        "Post-specific educational qualification",
        "Written examination and applicable physical tests",
        "https://aranya.gov.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-karnataka-teacher",
        "Karnataka Government School Teacher Recruitment",
        "Department of School Education",
        "Relevant teaching qualification and applicable eligibility tests",
        "Recruitment examination or merit-based selection",
        "https://schooleducation.karnataka.gov.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-karnataka-health",
        "Karnataka Health Department Recruitment",
        "Department of Health and Family Welfare",
        "Relevant medical, nursing or technical qualification",
        "Notification-specific selection process",
        "https://hfwcom.karnataka.gov.in/",
        "Karnataka State"
    ),

    createGovernmentJob(
        "job-karnataka-court",
        "Karnataka High Court and District Court Recruitment",
        "High Court of Karnataka",
        "Post-specific educational or legal qualification",
        "Written examination, skill test or interview",
        "https://karnatakajudiciary.kar.nic.in/",
        "Karnataka State"
    )

];

// ==========================================
// COMBINE ALL GOVERNMENT SCHEMES
// ==========================================

const GOVERNMENT_SCHEMES = [
    ...EDUCATION_SCHEMES,
    ...AGRICULTURE_SCHEMES,
    ...HEALTH_SCHEMES,
    ...HOUSING_SCHEMES,
    ...EMPLOYMENT_SCHEMES,
    ...WOMEN_SCHEMES,
    ...BUSINESS_SCHEMES,
    ...WELFARE_SCHEMES,
    ...FOOD_SCHEMES,
    ...ENERGY_SCHEMES,
    ...BANKING_SCHEMES,
    ...SCIENCE_SCHEMES,
    ...SPORTS_SCHEMES,
    ...TRANSPORT_SCHEMES,
    ...JUSTICE_SCHEMES,
    ...UTILITY_SCHEMES,
    ...GOVERNMENT_JOB_SCHEMES
];

// ==========================================
// DEADLINE STATUS
// ==========================================

function getSchemeDeadlineStatus(scheme) {

    if (!scheme.deadline) {

        return {
            status: "Check official portal",
            daysRemaining: null
        };

    }

    const now = new Date();

    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const deadline = new Date(
        scheme.deadline + "T00:00:00"
    );

    if (Number.isNaN(deadline.getTime())) {

        return {
            status: "Date unavailable",
            daysRemaining: null
        };

    }

    const days = Math.round(
        (deadline - today) / 86400000
    );

    if (days < 0) {

        return {
            status: "Listed deadline passed",
            daysRemaining: days
        };

    }

    if (days === 0) {

        return {
            status: "Listed deadline today",
            daysRemaining: 0
        };

    }

    return {
        status: "Before listed deadline",
        daysRemaining: days
    };

}

// ==========================================
// SEARCH GOVERNMENT SCHEMES
// ==========================================

function searchGovernmentSchemes(keyword = "") {

    const text = keyword.toLowerCase().trim();

    return GOVERNMENT_SCHEMES.filter(scheme => {

        return [

            scheme.name,

            scheme.category,

            scheme.department,

            scheme.government,

            scheme.benefit,

            ...scheme.eligibility

        ].join(" ").toLowerCase().includes(text);

    });

}

// ==========================================
// CATEGORY FILTER
// ==========================================

function getSchemesByCategory(category) {

    return GOVERNMENT_SCHEMES.filter(scheme =>

        scheme.category === category ||
        scheme.sector === category

    );

}

// ==========================================
// FIND SCHEME BY ID
// ==========================================

function getGovernmentSchemeById(id) {

    return GOVERNMENT_SCHEMES.find(
        scheme => scheme.id === id
    ) || null;

}

// ==========================================
// GOVERNMENT TYPE FILTER
// ==========================================

function getSchemesByGovernment(government) {

    return GOVERNMENT_SCHEMES.filter(

        scheme => scheme.government === government

    );

}

// ==========================================
// DATABASE SUMMARY
// ==========================================

const SCHEME_DATABASE_SUMMARY = {

    totalSchemes: GOVERNMENT_SCHEMES.length,

    totalCategories: SCHEME_CATEGORIES.length,

    educationSchemes: EDUCATION_SCHEMES.length,

    centralSchemes: GOVERNMENT_SCHEMES.filter(
        s => s.government === "Central"
    ).length,

    karnatakaSchemes: GOVERNMENT_SCHEMES.filter(
        s => s.government === "Karnataka State"
    ).length

};

// ==========================================
// DATABASE VALIDATION
// ==========================================

function validateSchemeDatabase() {

    const errors = [];

    const ids = new Set();

    GOVERNMENT_SCHEMES.forEach(scheme => {

        if (ids.has(scheme.id)) {

            errors.push(
                "Duplicate scheme ID: " + scheme.id
            );

        }

        ids.add(scheme.id);

        if (!scheme.name || !scheme.applyUrl) {

            errors.push(
                "Missing information: " + scheme.id
            );

        }

        if (
            scheme.sector < 0 ||
            scheme.sector >= SCHEME_CATEGORIES.length
        ) {

            errors.push(
                "Invalid category: " + scheme.id
            );

        }

        if (!Array.isArray(scheme.eligibility)) {

            errors.push(
                "Invalid eligibility: " + scheme.id
            );

        }

        if (!Array.isArray(scheme.docs)) {

            errors.push(
                "Invalid documents: " + scheme.id
            );

        }

    });

    return errors;

}

const SCHEME_DATABASE_ERRORS =
    validateSchemeDatabase();

console.log(
    "SchemeBridge AI Database:",
    SCHEME_DATABASE_SUMMARY
);

if (SCHEME_DATABASE_ERRORS.length > 0) {

    console.error(
        "Database errors:",
        SCHEME_DATABASE_ERRORS
    );

} else {

    console.log(
        "Scheme database structural validation passed."
    );

}

// END OF GOVERNMENT SCHEME DATABASE
