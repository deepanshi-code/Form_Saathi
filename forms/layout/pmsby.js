// Page images: PMSBY Consent-cum-Declaration Form (English), pages 1 and 2 of the official PDF on jansuraksha.gov.in
// (https://jansuraksha.gov.in/Files/PMSBY/English/ApplicationForm.pdf, file dated 01-06-2022).
// Page 3 (acknowledgement slip and agent/BC details) is filled by the bank and is not shown.
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["pmsby"] = {
  pages: ["forms/img/pmsby-1.webp", "forms/img/pmsby-2.webp"],
  spots: [
    [{ page: 0, x: 8.6, y: 20.6, w: 80.0, h: 37.4 }],   // Consent and auto-debit authorisation
    [{ page: 1, x: 10.0, y: 1.55, w: 77.1, h: 3.51 }],   // Name and father's / husband's name
    [{ page: 1, x: 10.0, y: 5.06, w: 77.1, h: 5.29 }, { page: 1, x: 10.0, y: 10.35, w: 38.3, h: 3.52 }],   // Address, city, district, state, PIN
    [{ page: 1, x: 48.3, y: 10.35, w: 38.8, h: 3.52 }],   // Mobile number of account holder
    [{ page: 1, x: 10.0, y: 13.87, w: 77.1, h: 3.51 }],   // Account number and IFSC
    [{ page: 1, x: 10.0, y: 17.38, w: 77.1, h: 3.52 }, { page: 1, x: 8.8, y: 53.8, w: 80.4, h: 9.0 }],   // KYC document and number, enclosure line
    [{ page: 1, x: 10.0, y: 20.9, w: 77.1, h: 3.53 }],   // PAN and Aadhaar
    [{ page: 1, x: 10.0, y: 24.43, w: 77.1, h: 3.51 }],   // Date of birth and email
    [{ page: 1, x: 10.0, y: 27.94, w: 77.1, h: 3.52 }],   // Disability
    [{ page: 1, x: 10.0, y: 31.46, w: 77.1, h: 7.03 }],   // Nominee
    [{ page: 1, x: 10.0, y: 38.49, w: 77.1, h: 5.26 }],   // Guardian / appointee
    [{ page: 1, x: 10.0, y: 43.75, w: 77.1, h: 7.03 }],   // Mobile and email of nominee / guardian
    [{ page: 1, x: 8.8, y: 63.5, w: 80.4, h: 13.4 }],   // Declaration, date, signature
    [{ page: 1, x: 8.8, y: 77.2, w: 80.4, h: 15.0 }]    // Bank / post office verification
  ]
};
