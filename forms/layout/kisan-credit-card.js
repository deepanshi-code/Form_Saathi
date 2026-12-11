// Page image: the one-page "Loan Application Form for Agricultural Credit for PM-KISAN Beneficiaries" devised by IBA
// (Annexure-II to the Department of Agriculture, Cooperation and Farmers Welfare circular No. 1-20/2018-Credit-I (Part)
// dated 06-02-2020), linked as "Download KCC Form" on the PM-KISAN portal: https://pmkisan.gov.in/Documents/Kcc.pdf
// (scanned PDF, last modified 07-02-2020). The PDF has no text layer, so boxes were placed from the scan's ruled lines.
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["kisan-credit-card"] = {
  pages: ["forms/img/kisan-credit-card-1.webp"],
  spots: [
    [{ page: 0, x: 43.48, y: 3.2, w: 14.35, h: 2.65 }, { page: 0, x: 7.39, y: 5.66, w: 13.91, h: 3.69 }],   // Name of Bank, Branch; To the Branch Manager
    [{ page: 0, x: 9.74, y: 18.58, w: 83.74, h: 4.8 }],   // B. Type of KCC, Amount of loan required
    [{ page: 0, x: 9.74, y: 25.72, w: 83.74, h: 1.97 }],   // C. Name of the Applicant
    [{ page: 0, x: 9.74, y: 27.69, w: 83.74, h: 2.03 }, { page: 0, x: 9.13, y: 41.42, w: 48.7, h: 1.29 }],   // C. Account No (PM Kisan beneficiary) and its footnote
    [{ page: 0, x: 9.74, y: 29.72, w: 83.74, h: 11.69 }],   // C. PMSBY / PMJJBY consent
    [{ page: 0, x: 9.39, y: 43.88, w: 83.83, h: 5.23 }],   // D. Existing loans
    [{ page: 0, x: 9.39, y: 50.15, w: 53.91, h: 6.46 }],   // E. Land: village, survey/khasra, title, area
    [{ page: 0, x: 63.3, y: 51.38, w: 29.74, h: 5.23 }],   // E. Crops to be grown
    [{ page: 0, x: 9.39, y: 57.54, w: 83.65, h: 6.65 }],   // F. Fisheries and animal husbandry
    [{ page: 0, x: 8.96, y: 65.11, w: 84.09, h: 4.12 }],   // G. Security proposed
    [{ page: 0, x: 6.78, y: 70.15, w: 86.7, h: 11.38 }],   // H. Declaration and signature / thumb impression
    [{ page: 0, x: 9.57, y: 13.23, w: 83.91, h: 4.0 }, { page: 0, x: 6.52, y: 83.69, w: 86.96, h: 11.08 }]    // A. For office use; Acknowledgement
  ]
};
