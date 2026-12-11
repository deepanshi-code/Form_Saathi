// Page images: (1-3) "Pradhan Mantri Jeevan Jyoti Bima Yojana - Consent-cum-Declaration Form" with the
// Acknowledgement Slip cum Certificate of Insurance (3 pages, PDF created 01-06-2022), linked as
// "PMJJBY Application Form" on the JanSuraksha portal: https://www.jansuraksha.in/assets/PDF/ApplicationForm_PMJJBY.pdf
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["pmjjby"] = {
  pages: ["forms/img/pmjjby-1.webp", "forms/img/pmjjby-2.webp", "forms/img/pmjjby-3.webp"],
  spots: [
    [{ page: 0, x: 9.0, y: 6.0, w: 84.2, h: 21.6 }, { page: 0, x: 9.0, y: 57.0, w: 80.0, h: 3.9 }],   // Insurer, bank, master policy number
    [{ page: 0, x: 9.0, y: 28.3, w: 80.0, h: 11.1 }, { page: 0, x: 9.0, y: 62.0, w: 80.0, h: 19.2 }],   // Premium amount and yearly auto-debit
    [{ page: 0, x: 9.0, y: 39.7, w: 80.0, h: 15.9 }],   // One bank only; 30-day lien period
    [{ page: 1, x: 10.65, y: 6.0, w: 76.13, h: 3.54 }],   // Name of account holder, father's / husband's name
    [{ page: 1, x: 10.65, y: 9.54, w: 76.13, h: 5.29 }, { page: 1, x: 10.65, y: 14.83, w: 38.26, h: 3.52 }],   // Address, city, district, state, PIN
    [{ page: 1, x: 48.91, y: 14.83, w: 37.87, h: 3.52 }, { page: 1, x: 48.91, y: 28.9, w: 37.87, h: 3.52 }],   // Mobile number and e-mail
    [{ page: 1, x: 10.65, y: 18.35, w: 76.13, h: 3.52 }],   // Account number and IFSC
    [{ page: 1, x: 10.65, y: 21.87, w: 76.13, h: 3.51 }, { page: 1, x: 9.0, y: 51.8, w: 81.0, h: 9.2 }],   // KYC document and number; "I hereby enclose"
    [{ page: 1, x: 10.65, y: 25.38, w: 76.13, h: 3.52 }],   // PAN and Aadhaar
    [{ page: 1, x: 10.65, y: 28.9, w: 38.26, h: 3.52 }],   // Date of birth
    [{ page: 1, x: 10.65, y: 32.42, w: 76.13, h: 5.28 }, { page: 1, x: 10.65, y: 42.96, w: 38.26, h: 7.04 }],   // Nominee
    [{ page: 1, x: 10.65, y: 37.7, w: 76.13, h: 5.26 }, { page: 1, x: 48.91, y: 42.96, w: 37.87, h: 7.04 }],   // Guardian / appointee
    [{ page: 1, x: 9.0, y: 62.2, w: 81.0, h: 9.4 }],   // Declaration, date, signature
    [{ page: 1, x: 9.0, y: 72.3, w: 81.0, h: 14.6 }, { page: 2, x: 10.38, y: 9.6, w: 76.7, h: 9.4 }],   // Bank official's check and office use (agent / BC)
    [{ page: 2, x: 9.0, y: 24.0, w: 81.0, h: 26.6 }]    // Acknowledgement slip cum certificate of insurance
  ]
};
