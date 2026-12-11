/* =====================================================================
   COMPANY DETAILS – edit this one file. Every page reads from here.
   Leave a value as "" and the site shows a highlighted
   "[… – to be added]" note in its place, so nothing is forgotten.
   ===================================================================== */
var SITE = {
  brand: "VOnextGen",
  legalName: "",        // e.g. "VOnextGen Technologies Private Limited" or "VOnextGen Solutions LLP"
  regNo: "",            // CIN (Pvt Ltd) or LLPIN (LLP), e.g. "U62099TG2026PTC123456"
  gstin: "",            // e.g. "36ABCDE1234F1Z5"
  address: "",          // registered office address, one line
  city: "Hyderabad, Telangana, India",
  email: "hello@vonextgen.com",
  phone: "",            // shown on the site, e.g. "+91 98765 43210"
  whatsapp: "",         // digits only with country code, e.g. "919876543210" (button stays hidden until set)
  whatsappText: "Hi VOnextGen, I would like to know more about your products.",
  grievanceName: "",    // Grievance Officer (privacy complaints), e.g. "A. Kumar"
  grievanceEmail: "",   // e.g. "privacy@vonextgen.com"
  founder: "",
  cofounder: "",
  playUrl: "",          // Google Play link when published
  appUrl: "",           // App Store link when published
  refundDays: "",       // days after payment for a full refund on annual plans, e.g. "7"
  cancelNoticeDays: "", // notice needed to cancel a subscription, e.g. "30"
  founded: "2026",      // year the company started; footer shows "© 2026–<current year>" automatically
  updated: "10 December 2026"
};

(function () {
  var LABEL = {
    legalName: "registered company name", regNo: "CIN / LLPIN", gstin: "GSTIN", address: "registered office address",
    phone: "phone number", grievanceName: "Grievance Officer name", grievanceEmail: "Grievance Officer email",
    founder: "Founder name", cofounder: "Co-Founder name", refundDays: "number of days", cancelNoticeDays: "number of days"
  };
  function val(k) { return (SITE[k] || "").trim(); }
  function fill() {
    document.querySelectorAll("[data-co]").forEach(function (el) {
      var k = el.getAttribute("data-co"), v = val(k);
      if (v) { el.textContent = v; el.classList.remove("todo"); }
      else { el.textContent = "[" + (LABEL[k] || k) + " – to be added]"; el.classList.add("todo"); }
    });
    document.querySelectorAll("[data-co-href]").forEach(function (el) {
      var k = el.getAttribute("data-co-href"), v = val(k);
      if (!v) { el.removeAttribute("href"); return; }
      el.href = k === "phone" ? "tel:" + v.replace(/[^+\d]/g, "") : "mailto:" + v;
    });
    var y = new Date().getFullYear(), f = parseInt(SITE.founded, 10);
    var yr = f && f < y ? f + "–" + y : String(y);
    document.querySelectorAll(".yr").forEach(function (el) { el.textContent = yr; });
    var wa = document.getElementById("wa"), n = val("whatsapp").replace(/\D/g, "");
    if (wa && n) {
      wa.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(SITE.whatsappText || "");
      wa.hidden = false;
      document.documentElement.classList.add("has-wa");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
})();
