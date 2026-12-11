// Page images: (1-3) SBI "Customer Request Form" (English, 3 pages; Word file dated 21-06-2019, uploaded to
// sbi.bank.in 14-11-2025), linked as "Customer Request Form-English" on SBI's "Forms and Applications in Multiple
// Languages" page. Item 17 is the account closure request.
// https://sbi.bank.in/documents/53471/263971/Customer+Request+Form-English.pdf/073e1162-e578-b106-eba6-d8145997ece3?t=1763105099808
// One row of spots per field, in the same order as the form's `fields`. Positions in % of the page.
window.LAYOUT = window.LAYOUT || {};
window.LAYOUT["sbi-account-closure"] = {
  pages: ["forms/img/sbi-account-closure-1.webp", "forms/img/sbi-account-closure-2.webp", "forms/img/sbi-account-closure-3.webp"],
  spots: [
    [{ page: 0, x: 9.0, y: 12.6, w: 72.0, h: 2.2 }],   // Bank, Branch, Date
    [{ page: 0, x: 9.0, y: 15.6, w: 78.5, h: 3.0 }],   // 1st and 2nd applicant's name
    [{ page: 0, x: 9.0, y: 18.55, w: 78.5, h: 1.7 }],   // Account number, Mobile number
    [{ page: 1, x: 9.0, y: 7.3, w: 52.0, h: 2.1 }, { page: 0, x: 9.0, y: 21.4, w: 84.5, h: 3.1 }],   // Item 17 tick and closure request
    [{ page: 1, x: 60.8, y: 7.3, w: 26.0, h: 2.1 }],   // Pay the balance by Cash / Credit to account no.
    [{ page: 0, x: 9.0, y: 71.3, w: 74.0, h: 4.2 }],   // Item 13: inoperative / dormant account
    [{ page: 0, x: 9.0, y: 25.6, w: 86.0, h: 45.4 }, { page: 0, x: 9.0, y: 75.8, w: 86.0, h: 17.6 }, { page: 1, x: 9.0, y: 9.7, w: 86.0, h: 84.0 }, { page: 2, x: 9.0, y: 6.0, w: 86.5, h: 57.0 }],   // All other items: leave unticked
    [{ page: 2, x: 9.0, y: 63.2, w: 87.5, h: 8.9 }],   // Declaration and number of requests
    [{ page: 2, x: 9.4, y: 72.3, w: 52.0, h: 5.0 }],   // Account holders' signatures
    [{ page: 2, x: 71.0, y: 72.3, w: 21.6, h: 5.0 }],   // Branch official's signature
    [{ page: 2, x: 9.0, y: 80.7, w: 82.0, h: 10.9 }]    // Acknowledgement
  ]
};
