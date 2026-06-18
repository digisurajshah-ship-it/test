/**
 * Ruhil Care — shared floating widgets (accessibility, get in touch, back to top)
 */
(function () {
 "use strict";

 function getWidgetContext() {
 const path = (window.location.pathname || "").replace(/\\/g, "/").toLowerCase();
 let depth = 0;
 if (/\/pages\/(services|blog)\//.test(path)) depth = 2;
 else if (path.includes("/pages/")) depth = 1;

 const pages = depth === 2 ? "../" : depth === 1 ? "" : "pages/";
 return { depth, pages };
 }

 function contactHref() {
 if (document.getElementById("register-interest") || document.getElementById("register-interest-form")) {
 return "#register-interest";
 }
 const ctx = getWidgetContext();
 return `${ctx.pages}register-interest.html`;
 }

 function renderA11yDialog() {
 return `
 <div id="a11y-dialog" class="hidden fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Accessibility menu" aria-hidden="true">
 <div class="a11y-backdrop absolute inset-0 bg-black/30"></div>
 <div class="absolute bottom-5 right-5 w-[22rem] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
 <div class="flex items-center justify-between gap-2 bg-gradient-to-r from-primary to-accent px-4 py-3 text-white">
 <div class="flex items-center gap-2">
 <i data-lucide="accessibility" class="h-5 w-5"></i>
 <span class="font-semibold">Accessibility</span>
 <span class="ml-1 rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-medium tracking-wider">CTRL+F2</span>
 </div>
 <div class="flex items-center gap-1">
 <button type="button" data-a11y-reset aria-label="Reset accessibility settings" class="grid h-8 w-8 place-items-center rounded-md hover:bg-white/15">
 <i data-lucide="rotate-ccw" class="h-4 w-4"></i>
 </button>
 <button type="button" data-a11y-close aria-label="Close accessibility menu" class="grid h-8 w-8 place-items-center rounded-md hover:bg-white/15">
 <i data-lucide="x" class="h-4 w-4"></i>
 </button>
 </div>
 </div>
 <div class="max-h-[60vh] overflow-y-auto p-3">
 <div class="grid grid-cols-3 gap-2">
 <button type="button" data-a11y-btn="bigger" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="a-arrow-up" class="h-5 w-5"></i><span class="leading-tight">Bigger Text</span>
 </button>
 <button type="button" data-a11y-btn="smaller" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="a-arrow-down" class="h-5 w-5"></i><span class="leading-tight">Smaller Text</span>
 </button>
 <button type="button" data-a11y-btn="spacing" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="type" class="h-5 w-5"></i><span class="leading-tight">Text Spacing</span>
 </button>
 <button type="button" data-a11y-btn="lineHeight" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="align-justify" class="h-5 w-5"></i><span class="leading-tight">Line Height</span>
 </button>
 <button type="button" data-a11y-btn="dyslexia" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="brain" class="h-5 w-5"></i><span class="leading-tight">Dyslexia</span>
 </button>
 <button type="button" data-a11y-btn="adhd" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="focus" class="h-5 w-5"></i><span class="leading-tight">ADHD Mode</span>
 </button>
 <button type="button" data-a11y-btn="grayscale" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="droplet" class="h-5 w-5"></i><span class="leading-tight">Grayscale</span>
 </button>
 <button type="button" data-a11y-btn="dark" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="moon" class="h-5 w-5"></i><span class="leading-tight">Dark Mode</span>
 </button>
 <button type="button" data-a11y-btn="invert" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="eye" class="h-5 w-5"></i><span class="leading-tight">Invert</span>
 </button>
 <button type="button" data-a11y-btn="links" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="link" class="h-5 w-5"></i><span class="leading-tight">Links</span>
 </button>
 <button type="button" data-a11y-btn="readAloud" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="volume-2" class="h-5 w-5"></i><span class="leading-tight">Read Aloud</span>
 </button>
 <button type="button" data-a11y-btn="bigCursor" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="mouse-pointer-2" class="h-5 w-5"></i><span class="leading-tight">Big Cursor</span>
 </button>
 <button type="button" data-a11y-btn="stopMotion" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="pause" class="h-5 w-5"></i><span class="leading-tight">Stop Motion</span>
 </button>
 <button type="button" data-a11y-btn="hideImages" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="image-off" class="h-5 w-5"></i><span class="leading-tight">Hide Images</span>
 </button>
 </div>
 </div>
 </div>
 </div>`;
 }

 function renderSiteWidgets() {
 const existing = document.getElementById("site-widgets");
 if (existing) existing.remove();

 document.getElementById("a11y-open")?.remove();
 document.getElementById("a11y-dialog")?.remove();
 document.getElementById("site-contact-fab")?.remove();
 document.getElementById("back-to-top")?.remove();
 document.querySelector('a[aria-label="Get in touch with Ruhil Care"]')?.remove();

 const href = contactHref();
 const mount = document.createElement("div");
 mount.id = "site-widgets";
 mount.setAttribute("data-no-reveal", "");
 mount.innerHTML = `
 <a href="${href}" id="site-contact-fab" aria-label="Get in touch with Ruhil Care" class="site-widget-contact">
 <i data-lucide="message-circle" class="h-5 w-5"></i>
 <span class="site-widget-contact__label">Get in touch</span>
 </a>
 <button type="button" id="a11y-open" aria-label="Open accessibility menu" class="site-widget-a11y">
 <i data-lucide="accessibility" class="h-6 w-6 sm:h-7 sm:w-7"></i>
 </button>
 ${renderA11yDialog()}
 <button type="button" id="back-to-top" aria-label="Back to top" class="back-to-top grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30 hover:-translate-y-0.5">
 <i data-lucide="arrow-up" class="h-5 w-5"></i>
 </button>`;

 document.body.appendChild(mount);

 if (typeof lucide !== "undefined") lucide.createIcons();
 }

 window.RuhilSiteWidgets = { renderSiteWidgets, contactHref };
})();
