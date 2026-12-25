/* AL MANARAH — site configuration. Edit here; no build step needed.
   SECURITY: never put API keys, secret keys or passwords in this file — it is public. */
window.SITE_CONFIG = {
  whatsappMain: "2250506122337",   // +225 05 06 12 23 37 (main)
  whatsappAlt:  "2250544127112",   // +225 05 44 12 71 12
  email: "almanarahglobalservices@gmail.com",

  // CRM (Google Apps Script) — forms send enquiries here
  formEndpoint: "https://script.google.com/macros/s/AKfycbxpLogcLawjr_4SmuXgOMjzMxWCsCwNOX1sSw-1bPSHMxNTTMu52Opm853wJ9wai7ntjQ/exec",

  // Promotion shown on every page (floating card + top bar). Set on: false to hide.
  promo: {
    on: true,
    float: false,
    id: "ramadan2027",
    title: "Ramadan Umrah 2027", titleFr: "Omra du Ramadan 2027", titleAr: "عمرة رمضان 2027",
    upcoming: true,                  // announced without dates or price: only the top bar with "Get a quote" is shown
    upcomingUntil: "2027-03-01"      // the bar disappears by itself from this date
    // When dates and price are fixed: remove "upcoming" and add dates/datesFr, from/fromFr, price, currency, departure, endsOn
  },

  // Online payment by mobile money (customers pay, then upload their receipt on pay.html)
  payments: {
    name: "MUHAMMAD JAMIU ISMAIL",
    mtn: "+225 05 06 12 23 37",      // MTN Mobile Money
    wave: "+225 05 06 12 23 37",     // Wave
    items: [                          // fixed prices (FCFA). "until": hide from this date (YYYY-MM-DD)
      { id: "dec2026", service: "umrah", price: 1650000, until: "2026-12-13", en: "December Umrah 2026 (26 Dec – 4 Jan)", fr: "Omra de décembre 2026 (26 déc. – 4 janv.)" },
      { id: "visa-umrah-ng", service: "visa", price: 300000, en: "Umrah visa only — Nigerian passport", fr: "Visa Omra seul — passeport nigérian" },
      { id: "visa-umrah-ci", service: "visa", price: 230000, en: "Umrah visa only — Ivorian passport", fr: "Visa Omra seul — passeport ivoirien" }
    ]
  },

  turnstileSiteKey: ""
};
