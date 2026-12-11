// Page images: pages 1-2 of India Post's "Application Form For Opening of Post Office Savings Bank Account"
// (SB-AOF, "Application for Opening of Account/Purchase of Certificate"; PDF created 29-10-2020, listed on the
// indiapost.gov.in Forms page dated 16-08-2025), https://www.indiapost.gov.in/api/documents/file/100a9s52rrrl01hcp05npx04p3a01eko0s5lh3hhl73a0qr09vcx3ifwm05mh2
// The same page images are used by the Sukanya Samriddhi guide, because PPF uses the same common form.
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["ppf-account"] = {
  pages: ["forms/img/sukanya-samriddhi-1.webp", "forms/img/sukanya-samriddhi-2.webp"],
  spots: [
    [{ page: 0, x: 32.92, y: 15.68, w: 55.94, h: 9.03 }],   // Photographs
    [{ page: 0, x: 3.36, y: 15.8, w: 25.53, h: 6.3 }, { page: 0, x: 3.36, y: 26.37, w: 91.72, h: 4.99 }],   // To the Postmaster; I/We apply under ... scheme
    [{ page: 0, x: 3.7, y: 31.12, w: 90.88, h: 5.11 }],   // (i) Additional facilities (Savings Account only)
    [{ page: 0, x: 3.36, y: 36.7, w: 78.95, h: 3.09 }],   // (ii) Account holder type, (iii) Account type
    [{ page: 0, x: 3.36, y: 39.67, w: 92.22, h: 9.38 }],   // 1. Minor's details and proof of age (only for a minor's account)
    [{ page: 0, x: 3.36, y: 48.94, w: 88.19, h: 3.21 }],   // 2. Initial deposit
    [{ page: 0, x: 3.53, y: 52.26, w: 92.56, h: 8.67 }],   // Particulars: name, parent/spouse, gender, date of birth
    [{ page: 0, x: 3.53, y: 60.81, w: 92.56, h: 4.63 }],   // Aadhaar, PAN, CIF ID
    [{ page: 0, x: 3.53, y: 65.33, w: 92.56, h: 10.81 }],   // Addresses, telephone/mobile, email
    [{ page: 0, x: 3.53, y: 76.02, w: 92.56, h: 16.03 }],   // ID proof, address proof
    [{ page: 0, x: 3.36, y: 92.17, w: 65.85, h: 7.6 }],   // Specimen signatures
    [{ page: 1, x: 3.36, y: 0.95, w: 91.72, h: 17.7 }],   // 3. Declarations (General 1-5)
    [{ page: 1, x: 3.3, y: 22.6, w: 91.9, h: 7.7 }, { page: 1, x: 3.36, y: 42.88, w: 91.72, h: 1.9 }],   // PPF declaration tick, date and signature
    [{ page: 1, x: 3.36, y: 45.97, w: 92.05, h: 16.03 }],   // 4. Nomination
    [{ page: 1, x: 3.36, y: 62.0, w: 91.72, h: 17.58 }],   // Minor nominee appointee, witnesses, place, date, signature
    [{ page: 0, x: 2.69, y: 7.36, w: 93.4, h: 6.41 }, { page: 1, x: 2.69, y: 79.34, w: 93.06, h: 14.97 }]    // For use of Post Office
  ]
};
