// Page images: PFRDA "National Pension System (NPS)-Subscriber Registration Form-Private Sector (For Common Schemes/
// Multiple Scheme Framework-MSF)", Subscriber Registration Form (SRF)-Annexure I to PFRDA circular PFRDA/2025/18/REG-POP/03
// dated 17 October 2025 (https://pfrda.org.in/documents/33652/154928/Quick+NPS+Digital+Onboarding+Circular.pdf):
// (1) page 6 of the PDF, the form itself; (2) page 7 of the PDF, instructions and Annexure I (FATCA/CRS).
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page image.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["nps-registration"] = {
  pages: ["forms/img/nps-registration-1.webp", "forms/img/nps-registration-2.webp"],
  spots: [
    [{ page: 0, x: 1.22, y: 3.90, w: 97.57, h: 7.52 }],   // Section 1: CKYC / bank account, RA code, category, PRAN card, email
    [{ page: 0, x: 1.22, y: 12.80, w: 97.57, h: 1.53 }],   // Applicant's name
    [{ page: 0, x: 1.22, y: 14.34, w: 97.57, h: 3.06 }],   // Father / spouse and mother
    [{ page: 0, x: 1.22, y: 17.40, w: 97.57, h: 2.64 }],   // Date of birth, gender, nationality
    [{ page: 0, x: 1.22, y: 20.04, w: 97.57, h: 4.18 }],   // Address
    [{ page: 0, x: 1.22, y: 24.22, w: 97.57, h: 1.53 }],   // PAN or Form 60
    [{ page: 0, x: 1.22, y: 25.75, w: 97.57, h: 1.46 }],   // Mobile
    [{ page: 0, x: 1.22, y: 27.21, w: 97.57, h: 2.99 }],   // OVD for identity and address
    [{ page: 0, x: 1.22, y: 31.59, w: 97.57, h: 4.45 }],   // Section 3: income and occupation
    [{ page: 0, x: 1.22, y: 37.44, w: 97.57, h: 5.98 }],   // Disability, place/country of birth, PEP, marital status
    [{ page: 0, x: 1.22, y: 43.42, w: 97.57, h: 4.38 }],   // Nominee, relationship, guardian
    [{ page: 0, x: 1.22, y: 47.81, w: 97.57, h: 6.05 }],   // CRA, pension fund and scheme for Tier I
    [{ page: 0, x: 1.22, y: 53.86, w: 97.57, h: 8.91 }],   // Tier II and MSF
    [{ page: 0, x: 1.22, y: 71.68, w: 97.57, h: 1.39 }, { page: 1, x: 1.30, y: 69.52, w: 97.48, h: 28.85 }],   // FATCA & CRS, Annexure I
    [{ page: 0, x: 1.22, y: 74.46, w: 97.57, h: 11.27 }],   // Photo, declaration, signature, date, place
    [{ page: 0, x: 1.22, y: 62.77, w: 97.57, h: 8.91 }, { page: 0, x: 1.22, y: 85.73, w: 97.57, h: 13.22 }]    // Section 5 employer and section 8 office use
  ]
};
