/**
 * Ruhil Care — SEO engine (meta tags, canonical, Open Graph, JSON-LD for SEO/GEO/AEO)
 */
(function () {
 "use strict";

 function upsertMeta(attr, key, content) {
 if (!content) return;
 var sel = "meta[" + attr + '="' + key + '"]';
 var el = document.querySelector(sel);
 if (!el) {
 el = document.createElement("meta");
 el.setAttribute(attr, key);
 document.head.appendChild(el);
 }
 el.setAttribute("content", content);
 }

 function upsertLink(rel, href) {
 if (!href) return;
 var el = document.querySelector('link[rel="' + rel + '"]');
 if (!el) {
 el = document.createElement("link");
 el.setAttribute("rel", rel);
 document.head.appendChild(el);
 }
 el.setAttribute("href", href);
 }

 function upsertJsonLd(id, data) {
 var el = document.getElementById(id);
 if (!el) {
 el = document.createElement("script");
 el.type = "application/ld+json";
 el.id = id;
 document.head.appendChild(el);
 }
 el.textContent = JSON.stringify(data);
 }

 function orgSchema(data) {
 var s = data.SITE;
 return {
 "@context": "https://schema.org",
 "@type": "Organization",
 "@id": data.absoluteUrl("") + "#organization",
 name: s.name,
 legalName: s.legalName,
 url: s.baseUrl,
 logo: data.absoluteUrl(s.logo),
 slogan: s.tagline,
 email: s.email,
 telephone: s.phone,
 areaServed: s.areaServed.map(function (a) {
 return { "@type": "AdministrativeArea", name: a };
 }),
 sameAs: [
 "https://www.facebook.com/",
 "https://www.instagram.com/",
 "https://www.linkedin.com/",
 ],
 knowsAbout: data.PRIMARY_KEYWORDS,
 };
 }

 function localBusinessSchema(data) {
 var s = data.SITE;
 return {
 "@context": "https://schema.org",
 "@type": "LocalBusiness",
 "@id": data.absoluteUrl("") + "#localbusiness",
 name: s.name,
 image: data.absoluteUrl(s.defaultOgImage),
 url: s.baseUrl,
 telephone: s.phone,
 email: s.email,
 priceRange: "$$",
 address: {
 "@type": "PostalAddress",
 streetAddress: s.address.street,
 addressLocality: s.address.suburb,
 addressRegion: s.address.state,
 postalCode: s.address.postcode,
 addressCountry: s.address.country,
 },
 geo: {
 "@type": "GeoCoordinates",
 latitude: s.geo.lat,
 longitude: s.geo.lng,
 },
 openingHoursSpecification: {
 "@type": "OpeningHoursSpecification",
 dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
 opens: "00:00",
 closes: "23:59",
 },
 areaServed: s.areaServed,
 description: "Registered NDIS provider delivering disability support services including SIL, personal care, community participation, nursing and Core Supports across NSW.",
 };
 }

 function websiteSchema(data) {
 return {
 "@context": "https://schema.org",
 "@type": "WebSite",
 "@id": data.absoluteUrl("") + "#website",
 name: data.SITE.name,
 url: data.SITE.baseUrl,
 description: "Registered NDIS disability support provider in Greater Western Sydney, NSW.",
 publisher: { "@id": data.absoluteUrl("") + "#organization" },
 inLanguage: "en-AU",
 potentialAction: {
 "@type": "SearchAction",
 target: data.SITE.baseUrl + "/pages/services.html?q={search_term_string}",
 "query-input": "required name=search_term_string",
 },
 };
 }

 function webPageSchema(data, page, url, title, description) {
 return {
 "@context": "https://schema.org",
 "@type": "WebPage",
 "@id": url + "#webpage",
 url: url,
 name: title,
 description: description,
 isPartOf: { "@id": data.absoluteUrl("") + "#website" },
 about: { "@id": data.absoluteUrl("") + "#organization" },
 inLanguage: "en-AU",
 speakable: {
 "@type": "SpeakableSpecification",
 cssSelector: ["h1", ".seo-speakable", "meta[name='description']"],
 },
 };
 }

 function faqSchema(faq) {
 if (!faq || !faq.length) return null;
 return {
 "@context": "https://schema.org",
 "@type": "FAQPage",
 mainEntity: faq.map(function (item) {
 return {
 "@type": "Question",
 name: item.q,
 acceptedAnswer: { "@type": "Answer", text: item.a },
 };
 }),
 };
 }

 function serviceSchema(data, page, url) {
 return {
 "@context": "https://schema.org",
 "@type": "Service",
 name: page.serviceName || document.title.split("—")[0].trim(),
 description: page.description,
 url: url,
 provider: { "@id": data.absoluteUrl("") + "#organization" },
 areaServed: data.SITE.areaServed.map(function (a) {
 return { "@type": "AdministrativeArea", name: a };
 }),
 serviceType: "NDIS Disability Support",
 category: "Health and Disability Services",
 };
 }

 function breadcrumbSchema(data, crumbs) {
 return {
 "@context": "https://schema.org",
 "@type": "BreadcrumbList",
 itemListElement: crumbs.map(function (c, i) {
 return {
 "@type": "ListItem",
 position: i + 1,
 name: c.name,
 item: c.url,
 };
 }),
 };
 }

 function buildBreadcrumbs(data, pageKey) {
 var base = data.SITE.baseUrl;
 var crumbs = [{ name: "Home", url: base + "/" }];
 var parts = pageKey.split("/");
 var acc = "";
 var labels = {
 "pages": "Pages",
 "services": "Services",
 "blog": "Blog",
 "about.html": "About Us",
 "services.html": "NDIS Services",
 "core-supports.html": "Core Supports",
 "ndis.html": "NDIS Guide",
 "price-guide.html": "Price Guide",
 "register-interest.html": "Register Interest",
 "feedback.html": "Feedback",
 "careers.html": "Careers",
 "blog.html": "Blog",
 "group-home-sil.html": "Group Home SIL",
 "short-term-accommodation.html": "Short-Term Accommodation",
 "center-base-day-program.html": "Day Program",
 "home-care-support.html": "Home Care Support",
 "community-participation.html": "Community Participation",
 "nursing.html": "Nursing",
 "ndis-life-skills.html": "Life Skills",
 "ndis-community-participation.html": "Community Participation",
 "ndis-personal-care.html": "Personal Care",
 "high-intensity-support.html": "High-Intensity Support",
 };
 parts.forEach(function (part, idx) {
 acc += (idx ? "/" : "") + part;
 if (part === "pages" || part === "index.html") return;
 crumbs.push({
 name: labels[part] || part.replace(/-/g, " ").replace(/\.html$/, ""),
 url: data.absoluteUrl(acc),
 });
 });
 return crumbs;
 }

 function applyHeroAlt(heroAlt) {
 if (!heroAlt) return;
 document.querySelectorAll("main img[alt=''], main section:first-of-type img[alt='']").forEach(function (img, i) {
 if (i === 0 || img.closest("section")) img.setAttribute("alt", heroAlt);
 });
 var hero = document.querySelector("main .absolute.inset-0 img[alt=''], main section img[alt='']");
 if (hero) hero.setAttribute("alt", heroAlt);
 }

 function applyPageSeo() {
 var data = window.RuhilSeoData;
 if (!data) return;

 var pageKey = data.getPageKey();
 var page = data.getPage(pageKey);
 var url = data.absoluteUrl(pageKey === "index.html" ? "" : pageKey);

 var title = page ? page.title : document.title;
 var description = page ? page.description : document.querySelector('meta[name="description"]')?.content || "";
 var keywords = page ? page.keywords : data.PRIMARY_KEYWORDS.join(", ");
 var ogImage = data.absoluteUrl((page && page.ogImage) || data.SITE.defaultOgImage);
 var ogType = (page && page.ogType) || "website";

 document.title = title;

 upsertMeta("name", "description", description);
 upsertMeta("name", "keywords", keywords);
 upsertMeta("name", "author", data.SITE.name);
 upsertMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1");
 upsertMeta("name", "googlebot", "index, follow");
 upsertMeta("name", "geo.region", "AU-NSW");
 upsertMeta("name", "geo.placename", "Cecil Park, Greater Western Sydney");
 upsertMeta("name", "geo.position", data.SITE.geo.lat + ";" + data.SITE.geo.lng);
 upsertMeta("name", "ICBM", data.SITE.geo.lat + ", " + data.SITE.geo.lng);

 upsertLink("canonical", url);

 upsertMeta("property", "og:title", title);
 upsertMeta("property", "og:description", description);
 upsertMeta("property", "og:url", url);
 upsertMeta("property", "og:type", ogType);
 upsertMeta("property", "og:image", ogImage);
 upsertMeta("property", "og:site_name", data.SITE.name);
 upsertMeta("property", "og:locale", "en_AU");

 upsertMeta("name", "twitter:card", "summary_large_image");
 upsertMeta("name", "twitter:title", title);
 upsertMeta("name", "twitter:description", description);
 upsertMeta("name", "twitter:image", ogImage);

 upsertJsonLd("seo-schema-org", orgSchema(data));
 upsertJsonLd("seo-schema-local", localBusinessSchema(data));
 upsertJsonLd("seo-schema-website", websiteSchema(data));
 upsertJsonLd("seo-schema-webpage", webPageSchema(data, page || {}, url, title, description));

 if (page && page.faq) {
 var faq = faqSchema(page.faq);
 if (faq) upsertJsonLd("seo-schema-faq", faq);
 }

 if (page && page.schema && page.schema.indexOf("Service") !== -1) {
 upsertJsonLd("seo-schema-service", serviceSchema(data, page, url));
 }

 if (pageKey !== "index.html") {
 upsertJsonLd("seo-schema-breadcrumb", breadcrumbSchema(data, buildBreadcrumbs(data, pageKey)));
 }

 if (page && page.heroAlt) applyHeroAlt(page.heroAlt);
 }

 function initBlogArticleSeo() {
 var slug = document.body.dataset.blogSlug;
 if (!slug || !window.RuhilBlog) return;

 var data = window.RuhilSeoData;
 if (!data) return;

 var post = RuhilBlog.posts.find(function (p) { return p.slug === slug; });
 var content = RuhilBlog.content[slug];
 if (!post || !content) return;

 var url = data.absoluteUrl("pages/blog/" + slug + ".html");
 var title = post.title + " | NDIS Guide — Ruhil Care";
 var description = post.excerpt;
 var keywords = "NDIS, disability support, " + post.title.toLowerCase().replace(/[^a-z0-9 ]/g, "") + ", Ruhil Care NSW";

 document.title = title;
 upsertMeta("name", "description", description);
 upsertMeta("name", "keywords", keywords);
 upsertLink("canonical", url);
 upsertMeta("property", "og:title", title);
 upsertMeta("property", "og:description", description);
 upsertMeta("property", "og:url", url);
 upsertMeta("property", "og:type", "article");
 upsertMeta("property", "og:image", data.absoluteUrl("/assets/images/" + post.image));
 upsertMeta("property", "article:published_time", content.date);
 upsertMeta("property", "article:author", content.author);
 upsertMeta("name", "twitter:card", "summary_large_image");
 upsertMeta("name", "twitter:title", title);
 upsertMeta("name", "twitter:description", description);

 upsertJsonLd("seo-schema-article", {
 "@context": "https://schema.org",
 "@type": "Article",
 headline: post.title,
 description: description,
 image: data.absoluteUrl("/assets/images/" + post.image),
 datePublished: content.date,
 dateModified: content.date,
 author: {
 "@type": "Person",
 name: content.author,
 jobTitle: content.role,
 worksFor: { "@id": data.absoluteUrl("") + "#organization" },
 },
 publisher: {
 "@type": "Organization",
 name: data.SITE.name,
 logo: { "@type": "ImageObject", url: data.absoluteUrl(data.SITE.logo) },
 },
 mainEntityOfPage: { "@type": "WebPage", "@id": url },
 speakable: {
 "@type": "SpeakableSpecification",
 cssSelector: ["h1", "article p", ".seo-speakable"],
 },
 keywords: keywords,
 articleSection: "NDIS Disability Support",
 inLanguage: "en-AU",
 });

 upsertJsonLd("seo-schema-breadcrumb", breadcrumbSchema(data, [
 { name: "Home", url: data.SITE.baseUrl + "/" },
 { name: "Blog", url: data.absoluteUrl("pages/blog.html") },
 { name: post.title, url: url },
 ]));
 }

 function initSeo() {
 applyPageSeo();
 initBlogArticleSeo();
 }

 window.RuhilSiteSeo = { initSeo, applyPageSeo, initBlogArticleSeo };
})();
