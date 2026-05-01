/* Replace these URLs with your real destinations */
const LINKS = {
  website: "https://zaynod.care/",
  instagram: "https://instagram.com/zaynod_app",
  tiktok: "https://www.tiktok.com/@zaynasolution?_r=1&_t=ZS-960UJ96iIwX",
  whatsapp: "https://wa.me/966556150786"
};

const bindLink = (key) => {
  const el = document.querySelector(`[data-link="${key}"]`);
  if (!el) return;

  const url = (LINKS[key] || "").trim();
  if (!url) {
    el.classList.add("is-disabled");
    el.removeAttribute("target");
    el.removeAttribute("rel");
    el.href = "#";
    return;
  }

  el.href = url;
};

["website", "instagram", "tiktok", "whatsapp"].forEach(bindLink);
