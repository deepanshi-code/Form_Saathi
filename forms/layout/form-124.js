// Page images: Form No. 124 [See rule 205], Income-tax Rules, 2026 (earlier Form 12BB), pages 1-2 of the
// official PDF (https://www.incometaxindia.gov.in/documents/d/guest/form-no-124, file dated 16-03-2026).
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page,
// taken from the PDF's own table lines.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["form-124"] = {
  pages: ["forms/img/form-124-1.webp", "forms/img/form-124-2.webp"],
  spots: [
    [{ page: 0, x: 30.20, y: 21.12, w: 48.10, h: 2.18 }],   // A1 Name
    [{ page: 0, x: 30.20, y: 23.30, w: 48.10, h: 2.17 }],   // A2 Address
    [{ page: 0, x: 30.20, y: 25.47, w: 48.10, h: 2.17 }],   // A3 PAN
    [{ page: 0, x: 30.20, y: 27.64, w: 48.10, h: 6.52 }],   // A4 Email, A5 Contact number
    [{ page: 0, x: 30.20, y: 34.16, w: 48.10, h: 2.17 }],   // A6 Tax Year
    [{ page: 0, x: 26.37, y: 44.02, w: 54.70, h: 13.04 }],  // B1 HRA (i)-(v) landlord details
    [{ page: 0, x: 26.37, y: 57.06, w: 54.70, h: 4.35 }],   // B1 (vi) Rent paid + repeat row
    [{ page: 0, x: 26.37, y: 61.41, w: 54.70, h: 2.17 }],   // B2 Leave travel
    [{ page: 0, x: 26.37, y: 63.58, w: 54.70, h: 15.22 }],  // B3 (i)-(iii) lender details
    [{ page: 0, x: 26.37, y: 78.80, w: 54.70, h: 4.35 }],   // B3 (iv) Interest + repeat row
    [{ page: 0, x: 26.37, y: 83.15, w: 54.70, h: 7.87 },
     { page: 1, x: 26.37, y: 8.55, w: 54.70, h: 5.70 }],    // B4 (i)(a) Section 123, lines A-C
    [{ page: 1, x: 26.37, y: 14.25, w: 54.70, h: 1.85 }],   // B4 (b) Section 124
    [{ page: 1, x: 26.37, y: 16.10, w: 54.70, h: 3.75 }],   // B4 (c) Section 130, (d) Section 131
    [{ page: 1, x: 26.37, y: 19.85, w: 54.70, h: 10.81 }],  // B4 (e) Other sections
    [{ page: 1, x: 26.37, y: 30.66, w: 54.70, h: 2.17 }],   // B5 Annexures
    [{ page: 1, x: 14.80, y: 35.90, w: 70.60, h: 11.60 }]   // Declaration
  ]
};
