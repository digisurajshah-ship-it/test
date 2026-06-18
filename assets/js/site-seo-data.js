/**
 * Ruhil Care — SEO metadata registry (titles, descriptions, keywords, schema)
 * Update SITE_BASE_URL when deploying to production domain.
 */
window.RuhilSeoData = (function () {
 "use strict";

 var SITE = {
 baseUrl: "https://ruhilcare.com.au",
 name: "Ruhil Care",
 legalName: "Ruhil Care Pty Ltd",
 tagline: "With you, for you, forever.",
 phone: "+61-1300-011-500",
 phoneDisplay: "1300 011 500",
 email: "info@ruhilcare.com.au",
 address: {
 street: "225-231 Wallgrove Road",
 suburb: "Cecil Park",
 state: "NSW",
 postcode: "2178",
 country: "AU",
 },
 geo: { lat: -33.8782, lng: 150.8124 },
 logo: "/assets/images/ruhil-logo.png",
 defaultOgImage: "/assets/images/hero-care.jpg",
 areaServed: ["Greater Western Sydney", "NSW", "Penrith", "Cecil Park", "Liverpool", "Campbelltown", "Blacktown"],
 };

 var PRIMARY_KEYWORDS = [
 "NDIS provider",
 "registered NDIS provider",
 "disability support services",
 "NDIS services NSW",
 "Supported Independent Living",
 "SIL provider",
 "personal care NDIS",
 "community participation NDIS",
 "home care NDIS",
 "Core Supports NDIS",
 ];

 var pages = {
 "index.html": {
 title: "Ruhil Care | Registered NDIS Provider NSW — Disability Support Services",
 description: "Ruhil Care is a registered NDIS provider in Greater Western Sydney offering SIL, personal care, community participation, nursing, day programs and Core Supports. Call 1300 011 500.",
 keywords: "NDIS provider NSW, registered NDIS provider, disability support services, SIL group home, personal care NDIS, community participation, home care NDIS, Cecil Park",
 ogType: "website",
 schema: ["Organization", "LocalBusiness", "WebSite", "FAQPage"],
 heroAlt: "Ruhil Care disability support workers assisting NDIS participants in NSW",
 highlights: ["registered NDIS provider", "disability support services", "Greater Western Sydney", "Supported Independent Living", "Core Supports"],
 faq: [
 { q: "Is Ruhil Care a registered NDIS provider?", a: "Yes. Ruhil Care is a fully registered NDIS provider delivering disability support services across Greater Western Sydney and NSW, including SIL, personal care, community participation, nursing and Core Supports." },
 { q: "What NDIS services does Ruhil Care provide?", a: "Ruhil Care provides Group Home SIL, short-term accommodation, centre-based day programs, home care support, community participation, nursing, NDIS personal care, life skills development, high-intensity support and Core Supports." },
 { q: "Where is Ruhil Care located?", a: "Ruhil Care is headquartered at 225-231 Wallgrove Road, Cecil Park NSW 2178, and supports NDIS participants across Greater Western Sydney and wider NSW." },
 { q: "How do I start NDIS supports with Ruhil Care?", a: "Register your interest online or call 1300 011 500. Our team offers a free, no-obligation consultation to review your NDIS plan and recommend the right supports." },
 ],
 },
 "pages/about.html": {
 title: "About Ruhil Care | Registered NDIS Provider in Greater Western Sydney",
 description: "Discover Ruhil Care's story, mission and person-centred approach. 7+ years supporting NDIS participants across NSW from our Cecil Park social hub.",
 keywords: "about Ruhil Care, NDIS provider story, disability support team NSW, person-centred care, Cecil Park NDIS hub",
 ogType: "website",
 schema: ["Organization", "AboutPage", "BreadcrumbList"],
 heroAlt: "Ruhil Care team providing compassionate NDIS disability support in NSW",
 highlights: ["person-centred care", "registered NDIS provider", "Cecil Park social hub", "7+ years experience"],
 },
 "pages/services.html": {
 title: "NDIS Services NSW | SIL, Nursing, Day Programs & Home Care — Ruhil Care",
 description: "Explore Ruhil Care's full NDIS service range: Group Home SIL, STA, day programs, home care, community participation, nursing and Core Supports across NSW.",
 keywords: "NDIS services NSW, SIL provider, day program NDIS, home care support, community participation, nursing NDIS, disability services",
 ogType: "website",
 schema: ["Service", "ItemList", "BreadcrumbList", "FAQPage"],
 heroAlt: "Ruhil Care NDIS supported living and disability services across NSW",
 highlights: ["NDIS services", "Supported Independent Living", "community participation", "registered NDIS provider"],
 },
 "pages/core-supports.html": {
 title: "NDIS Core Supports | Personal Care, Life Skills & Community — Ruhil Care",
 description: "NDIS Core Supports at Ruhil Care: personal care, life skills, community participation, high-intensity daily activities, domestic assistance and transport across NSW.",
 keywords: "NDIS Core Supports, personal care NDIS, life skills development, community participation, high-intensity support, domestic assistance NDIS",
 ogType: "website",
 schema: ["Service", "FAQPage", "BreadcrumbList"],
 heroAlt: "NDIS Core Supports including personal care and community participation with Ruhil Care",
 highlights: ["Core Supports", "personal care", "life skills", "community participation"],
 },
 "pages/ndis.html": {
 title: "NDIS Explained | Funding, Plans & Supports — Ruhil Care Provider Guide",
 description: "Understand the NDIS with Ruhil Care: plan funding, Core and Capacity Building supports, eligibility and how our registered provider helps participants across NSW.",
 keywords: "NDIS explained, NDIS funding, NDIS plan supports, registered NDIS provider guide, disability insurance Australia",
 ogType: "article",
 schema: ["Article", "FAQPage", "BreadcrumbList"],
 heroAlt: "NDIS participants learning about disability support funding with Ruhil Care",
 highlights: ["NDIS funding", "registered NDIS provider", "disability support", "NSW"],
 },
 "pages/price-guide.html": {
 title: "NDIS Price Guide 2025-26 | Transparent Rates — Ruhil Care",
 description: "Ruhil Care NDIS price guide: official 2025-26 price limits for personal care, SIL, community participation and Core Supports. No hidden fees — PAPL compliant billing.",
 keywords: "NDIS price guide, NDIS price limits 2025, personal care rates, SIL rates NSW, PAPL pricing, NDIS cost estimate",
 ogType: "article",
 schema: ["Article", "FAQPage", "BreadcrumbList"],
 heroAlt: "NDIS pricing and transparent disability support rates at Ruhil Care",
 highlights: ["NDIS price limits", "transparent pricing", "PAPL compliant", "Core Supports rates"],
 },
 "pages/register-interest.html": {
 title: "Register Interest | Start NDIS Supports — Ruhil Care",
 description: "Register your interest with Ruhil Care. Our registered NDIS team will contact you to discuss SIL, personal care, community participation and Core Supports across NSW.",
 keywords: "register NDIS supports, contact NDIS provider, start disability services, Ruhil Care enquiry",
 ogType: "website",
 schema: ["WebPage", "BreadcrumbList"],
 heroAlt: "Contact Ruhil Care to register interest in NDIS disability support services",
 highlights: ["register interest", "NDIS provider", "free consultation"],
 },
 "pages/feedback.html": {
 title: "Feedback & Compliments | Ruhil Care NDIS Provider",
 description: "Share feedback or a compliment with Ruhil Care. We use participant and family input to improve our NDIS disability support services across NSW.",
 keywords: "NDIS provider feedback, Ruhil Care complaints, disability service review",
 ogType: "website",
 schema: ["WebPage", "BreadcrumbList"],
 highlights: ["participant feedback", "NDIS provider", "quality improvement"],
 },
 "pages/careers.html": {
 title: "Careers | Disability Support Jobs NSW — Join Ruhil Care",
 description: "Join Ruhil Care — hiring disability support workers, nurses, SIL team leaders and coordinators across Greater Western Sydney. Make a difference in NDIS care.",
 keywords: "NDIS jobs NSW, disability support worker jobs, SIL careers, nursing jobs NDIS, Ruhil Care careers",
 ogType: "website",
 schema: ["WebPage", "JobPosting"],
 heroAlt: "Careers at Ruhil Care registered NDIS disability support provider",
 highlights: ["disability support jobs", "NDIS careers", "Greater Western Sydney"],
 },
 "pages/blog.html": {
 title: "NDIS Blog & Guides | Disability Support Articles — Ruhil Care",
 description: "Expert NDIS articles on SIL, home care, community inclusion, provider selection and independent living. Guides from Ruhil Care's registered NDIS team.",
 keywords: "NDIS blog, disability support articles, SIL guide, choose NDIS provider, home care NDIS tips",
 ogType: "website",
 schema: ["Blog", "BreadcrumbList"],
 heroAlt: "NDIS and disability support articles from Ruhil Care",
 highlights: ["NDIS guides", "disability support", "community inclusion"],
 },
 "pages/services/group-home-sil.html": {
 title: "Group Home SIL NSW | Supported Independent Living — Ruhil Care",
 description: "NDIS Group Home SIL with 24/7 support in a welcoming shared home near Penrith NSW. Registered provider Ruhil Care — person-centred Supported Independent Living.",
 keywords: "Group Home SIL, Supported Independent Living NSW, SIL provider Penrith, NDIS accommodation, shared living disability",
 ogType: "website",
 schema: ["Service", "BreadcrumbList", "FAQPage"],
 heroAlt: "Ruhil Care Group Home SIL supported independent living exterior in NSW",
 serviceName: "Group Home Supported Independent Living (SIL)",
 highlights: ["Supported Independent Living", "Group Home SIL", "24/7 disability support"],
 },
 "pages/services/short-term-accommodation.html": {
 title: "Short-Term Accommodation NDIS | STA & Respite — Ruhil Care NSW",
 description: "NDIS short-term accommodation and respite across Western Sydney. Personal care, meals, activities and 24/7 support from registered provider Ruhil Care.",
 keywords: "short-term accommodation NDIS, STA respite NSW, NDIS respite provider, disability respite care",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS short-term accommodation and respite stay with Ruhil Care",
 serviceName: "Short-Term Accommodation (STA)",
 highlights: ["short-term accommodation", "NDIS respite", "Western Sydney"],
 },
 "pages/services/center-base-day-program.html": {
 title: "Centre-Based Day Program NDIS | Activities & Life Skills — Ruhil Care",
 description: "Structured NDIS day programs in Western Sydney — arts, cooking, life skills and community outings. Registered disability support provider Ruhil Care.",
 keywords: "NDIS day program, centre-based program NSW, disability day activities, life skills program NDIS",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS centre-based day program art and life skills activities at Ruhil Care",
 serviceName: "Centre-Based Day Program",
 highlights: ["day program", "life skills", "community outings"],
 },
 "pages/services/home-care-support.html": {
 title: "Home Care Support NDIS | Domestic Assistance NSW — Ruhil Care",
 description: "NDIS home care support across Western Sydney — cleaning, laundry, meal prep and household tasks. Registered provider helping participants live independently at home.",
 keywords: "home care NDIS, domestic assistance disability, cleaning support NDIS, household help NDIS NSW",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS home care and domestic assistance support worker at participant home",
 serviceName: "Home Care Support",
 highlights: ["home care", "domestic assistance", "independent living"],
 },
 "pages/services/community-participation.html": {
 title: "Community Participation NDIS | Social & Community Access — Ruhil Care",
 description: "NDIS community participation across Western Sydney — social outings, clubs, events and 1:1 community access with matched support workers from Ruhil Care.",
 keywords: "community participation NDIS, social support disability, community access NSW, NDIS outings",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS community participation outing with Ruhil Care support worker",
 serviceName: "Community Participation",
 highlights: ["community participation", "social inclusion", "NDIS outings"],
 },
 "pages/services/nursing.html": {
 title: "NDIS Nursing Services NSW | Clinical Care at Home — Ruhil Care",
 description: "NDIS nursing and clinical care across Western Sydney — medication management, wound care, complex health monitoring. Registered NDIS provider Ruhil Care.",
 keywords: "NDIS nursing, disability nursing NSW, clinical care NDIS, medication management NDIS, wound care disability",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "Registered nurse providing NDIS clinical disability care at home",
 serviceName: "Nursing & Clinical Care",
 highlights: ["NDIS nursing", "clinical care", "medication management"],
 },
 "pages/services/ndis-life-skills.html": {
 title: "NDIS Life Skills Development | Independence Coaching — Ruhil Care",
 description: "Build everyday independence with NDIS Life Skills and Development — cooking, budgeting, travel training and self-care coaching across NSW from Ruhil Care.",
 keywords: "NDIS life skills, skills development disability, independence training NDIS, daily living skills NSW",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS life skills development coaching for independence with Ruhil Care",
 serviceName: "NDIS Life Skills and Development",
 highlights: ["life skills", "independence", "Core Supports"],
 },
 "pages/services/ndis-community-participation.html": {
 title: "NDIS Community Participation Core Supports | Social Access — Ruhil Care",
 description: "NDIS Core Supports community participation across Western Sydney — door-to-door social outings, clubs and events with Ruhil Care support workers.",
 keywords: "NDIS community participation Core Supports, social access disability, community inclusion NSW",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS Core Supports community participation with Ruhil Care in NSW",
 serviceName: "NDIS Community Participation",
 highlights: ["community participation", "Core Supports", "social inclusion"],
 },
 "pages/services/ndis-personal-care.html": {
 title: "NDIS Personal Care NSW | Dignified Daily Living Support — Ruhil Care",
 description: "Respectful NDIS personal care across NSW — bathing, dressing, mobility, mealtime and continence support delivered with dignity at home by Ruhil Care.",
 keywords: "NDIS personal care, personal activities disability, daily living support NSW, dignified personal care NDIS",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "Respectful NDIS personal care and daily living support from Ruhil Care",
 serviceName: "NDIS Personal Care",
 highlights: ["personal care", "daily living", "Core Supports"],
 },
 "pages/services/high-intensity-support.html": {
 title: "High-Intensity NDIS Support NSW | Complex Care — Ruhil Care",
 description: "NDIS high-intensity daily personal activities — complex bowel care, PEG feeding, seizure management, tracheostomy and ventilator support across NSW.",
 keywords: "high-intensity NDIS support, complex disability care, PEG feeding NDIS, seizure management support NSW",
 ogType: "website",
 schema: ["Service", "BreadcrumbList"],
 heroAlt: "NDIS high-intensity complex disability support from trained Ruhil Care workers",
 serviceName: "High-Intensity Support",
 highlights: ["high-intensity support", "complex care", "Core Supports"],
 },
 };

 return {
 SITE: SITE,
 PRIMARY_KEYWORDS: PRIMARY_KEYWORDS,
 pages: pages,
 getPageKey: function () {
 var path = (window.location.pathname || "").replace(/\\/g, "/").replace(/^\//, "").toLowerCase();
 if (!path || path === "") return "index.html";
 if (path.endsWith("/")) path += "index.html";
 return path;
 },
 getPage: function (key) {
 return pages[key] || null;
 },
 absoluteUrl: function (relativePath) {
 var base = SITE.baseUrl.replace(/\/$/, "");
 var path = relativePath.replace(/^\//, "");
 if (path === "index.html") return base + "/";
 return base + "/" + path;
 },
 };
})();
