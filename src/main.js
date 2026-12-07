import { KONTAK } from "./kontak.js";

const set = (selector, href) =>
  document.querySelectorAll(selector).forEach((a) => {
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
  });

if (/^62\d{8,}$/.test(KONTAK.wa)) {
  set(".kontak-wa", `https://wa.me/${KONTAK.wa}?text=${encodeURIComponent("Halo Navera, saya ingin konsultasi.")}`);
}
if (KONTAK.email.includes("@") && !KONTAK.email.includes("contoh.com")) {
  document.querySelectorAll(".kontak-email").forEach((a) => (a.href = `mailto:${KONTAK.email}`));
}
