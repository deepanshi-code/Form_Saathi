// Checked against these official documents:
//  - India Post, "Application Form For Opening of Post Office Savings Bank Account" (form code SB-AOF, "Application
//    for Opening of Account/Purchase of Certificate", 2 pages; PDF created 29-10-2020; listed on the indiapost.gov.in
//    Forms page with the date 16-08-2025). Its scheme list includes SCSS, page 1 has the row "For SCSS Account details
//    of proof of age" and page 2 has the "MIS/SCSS" declaration:
//    https://www.indiapost.gov.in/api/documents/file/100a9s52rrrl01hcp05npx04p3a01eko0s5lh3hhl73a0qr09vcx3ifwm05mh2
//    (indiapost.gov.in refused automated downloads on 03-12-2026 with "406 Not Acceptable", so the form was checked
//    against the page images already rendered from that PDF for this site: forms/img/sukanya-samriddhi-1.webp and -2.webp)
//  - Ministry of Finance (DEA) notification G.S.R. 916(E) dated 12-12-2019, the Senior Citizens' Savings Scheme, 2019,
//    with its Form-1 (Gazette copy hosted on thc.nic.in:
//    https://thc.nic.in/Central%20Governmental%20Schemes/Senior%20Citizens%E2%80%99%20Savings%20Scheme,2019.pdf)
//  - G.S.R. 240(E) dated 31-03-2023, Senior Citizens' Savings (Amendment) Scheme, 2023 (limit Rs 15 lakh -> Rs 30 lakh),
//    as circulated by Department of Posts SB Order No. 06/2023 dated 31-03-2023 with the Gazette copy:
//    https://utilities.cept.gov.in/dop/pdfbind.ashx?id=7731
//  - G.S.R. 829(E) dated 07-11-2023, Senior Citizen's Savings (Fourth Amendment) Scheme, 2023 (three months instead of
//    one month, death-in-harness spouse proviso, retirement-benefit definition, extension in blocks of three years),
//    as circulated by Department of Posts SB Order No. 22/2023 dated 14-11-2023 with the Gazette copy:
//    https://utilities.cept.gov.in/dop/pdfbind.ashx?id=9187
//  - Interest rate: Department of Posts SB Order No. 01/2026 (30-03-2026, Q1 FY 2026-27 unchanged,
//    https://utilities.cept.gov.in/dop/pdfbind.ashx?id=14728) and SB Order No. 07/2026 (30-06-2026, Q2 unchanged,
//    https://utilities.cept.gov.in/dop/pdfbind.ashx?id=15124), each enclosing the Ministry of Finance (DEA, Budget
//    Division) Office Memorandum F.No.1/4/2019-NS; and Indian Bank's "Interest Rates for Small Savings Schemes" page
//    (https://indianbank.bank.in/departments/interest-rates-for-small-savings-schemes/), which lists SCSS at 8.2% for
//    01.10.2026 to 31.12.2026 under OM F.No.1/4/2019-NS dated 30.09.2026. dea.gov.in could not be reached on 03-12-2026.
// Every statement below comes from one of those documents. If something is not stated in them, the guide says
// "ask the post office" instead of guessing.

window.FORMS.push({
  id: "scss-account",
  verified: true,
  source: {
    title: "India Post SB-AOF Application for Opening of Account (PDF created 29-10-2020, on the indiapost.gov.in Forms page dated 16-08-2025), checked with the Senior Citizens' Savings Scheme, 2019 (G.S.R. 916(E), 12-12-2019) as amended by G.S.R. 240(E) of 31-03-2023 and G.S.R. 829(E) of 07-11-2023",
    url: "https://www.indiapost.gov.in/api/documents/file/100a9s52rrrl01hcp05npx04p3a01eko0s5lh3hhl73a0qr09vcx3ifwm05mh2"
  },
  caution: {
    en: "Post offices open SCSS accounts on the common SB-AOF form; the copy on India Post's website was made in 2020 and no newer version was found (India Post's site blocked our automated check on 3 December 2026). The 2023 amendment asks people aged 55 to 60 to attach an employer certificate and proof of the date their retirement benefits were paid, but the form has no box for this, so ask the post office whether they want a separate sheet. The interest rate of 8.2% is for accounts opened from 1 October to 31 December 2026; the Government reviews it every quarter. Banks that offer SCSS use their own forms.",
    hi: "डाकघर SCSS खाता साझा SB-AOF फॉर्म पर खोलते हैं; इंडिया पोस्ट की वेबसाइट पर मिली कॉपी 2020 में बनी है और इससे नया वर्ज़न नहीं मिला (3 दिसंबर 2026 को इंडिया पोस्ट की साइट ने हमारी जाँच रोक दी)। 2023 के बदलाव में 55 से 60 साल वालों को नियोक्ता का प्रमाण पत्र और रिटायरमेंट का पैसा मिलने की तारीख़ का सबूत लगाना होता है, पर फॉर्म में इसका खाना नहीं है, इसलिए डाकघर से पूछें कि क्या अलग काग़ज़ चाहिए। 8.2% ब्याज 1 अक्टूबर से 31 दिसंबर 2026 के बीच खुलने वाले खातों के लिए है; सरकार हर तिमाही इसकी समीक्षा करती है। जो बैंक SCSS खोलते हैं, उनके अपने फॉर्म होते हैं।"
  },
  lastChecked: "2026-12-03",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "Senior Citizens' Savings Scheme (SCSS) Account Opening Form", hi: "वरिष्ठ नागरिक बचत योजना (SCSS) खाता खोलने का फॉर्म" },
  about: {
    en: "The Senior Citizens' Savings Scheme is a 5-year deposit for older people. At the post office you open it on the common form SB-AOF, writing \"SCSS\" as the scheme. Who can open it: anyone aged 60 or more; a person aged 55 to below 60 who has retired (on superannuation or otherwise, which includes voluntary retirement), if the account is opened within three months of receiving the retirement benefits; retired Defence Services personnel (not civilian Defence employees) from age 50; and, since 7 November 2023, the spouse of a Central or State government employee who died in service after reaching age 50. You make one deposit per account: at least ₹1,000, in multiples of ₹1,000, and all your SCSS accounts together may hold at most ₹30 lakh. Interest for accounts opened 1 October to 31 December 2026 is 8.2% a year, paid every quarter. The account matures after five years and can be extended in blocks of three years. This guide is for a parent or grandparent opening the account; a young person may be helping them fill it.",
    hi: "वरिष्ठ नागरिक बचत योजना बुज़ुर्गों के लिए 5 साल की जमा योजना है। डाकघर में यह साझा फॉर्म SB-AOF पर खुलती है, जिसमें योजना के नाम में \"SCSS\" लिखते हैं। कौन खोल सकता है: 60 साल या उससे ज़्यादा उम्र का कोई भी व्यक्ति; 55 से 60 साल से कम उम्र का रिटायर व्यक्ति (रिटायरमेंट उम्र पूरी होने पर या किसी और तरह, जिसमें स्वैच्छिक रिटायरमेंट भी है), अगर रिटायरमेंट का पैसा मिलने के तीन महीने के अंदर खाता खोले; रक्षा सेवाओं से रिटायर कर्मी (रक्षा के सिविलियन कर्मचारी नहीं) 50 साल से; और 7 नवंबर 2023 से, उस केंद्र या राज्य सरकारी कर्मचारी का पति/पत्नी जिसकी 50 साल की उम्र के बाद नौकरी में रहते मृत्यु हुई। हर खाते में एक ही बार पैसा जमा होता है: कम से कम ₹1,000, ₹1,000 के गुणक में, और आपके सभी SCSS खातों में मिलाकर ज़्यादा से ज़्यादा ₹30 लाख। 1 अक्टूबर से 31 दिसंबर 2026 के बीच खुलने वाले खातों पर ब्याज 8.2% सालाना है, जो हर तिमाही मिलता है। खाता पाँच साल में पूरा होता है और तीन-तीन साल के लिए बढ़ाया जा सकता है। यह गाइड माता-पिता या दादा-दादी के खाते के लिए है; हो सकता है घर का कोई युवा फॉर्म भरने में मदद कर रहा हो।"
  },

  fields: [
    {
      label: { en: "To the Postmaster, and \"I/We ... hereby apply ... under ... scheme\"", hi: "सेवा में पोस्टमास्टर, और \"मैं/हम ... योजना में खाता खोलने का आवेदन\"" },
      quick: { en: "Post office name; applicant's name; write \"SCSS\" as the scheme", hi: "डाकघर का नाम; आवेदक का नाम; योजना में \"SCSS\" लिखें" },
      meaning: {
        en: "At the top left you write which post office you are applying to. In the line \"I/We ... (Applicant/guardian) hereby apply for opening of an account under ... scheme\" you write the applicant's name and the scheme.",
        hi: "ऊपर बाईं ओर लिखें कि किस डाकघर में आवेदन कर रहे हैं। \"I/We ... (Applicant/guardian) hereby apply for opening of an account under ... scheme\" वाली लाइन में आवेदक का नाम और योजना का नाम लिखें।"
      },
      write: {
        en: "Write the post office name below \"The Postmaster\". After \"I/We\" write the applicant's name (both names for a joint account with the spouse). In the scheme gap write \"SCSS\" (the form's own list says Savings/RD/TD/MIS/SCSS/PPF/SSA/KVP/NSC). Use CAPITAL LETTERS, as the form's instructions say.",
        hi: "\"The Postmaster\" के नीचे डाकघर का नाम लिखें। \"I/We\" के बाद आवेदक का नाम लिखें (पति/पत्नी के साथ जॉइंट खाते में दोनों के नाम)। योजना वाली खाली जगह में \"SCSS\" लिखें (फॉर्म की अपनी सूची में Savings/RD/TD/MIS/SCSS/PPF/SSA/KVP/NSC है)। फॉर्म के निर्देश के अनुसार बड़े (कैपिटल) अक्षरों में लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing \"Senior Citizen\" loosely or a different scheme name", "Writing the helper's name instead of the applicant's"],
        hi: ["योजना का नाम अधूरा या कोई दूसरी योजना लिख देना", "आवेदक की जगह मदद करने वाले का नाम लिख देना"]
      }
    },
    {
      label: { en: "Photographs (\"Paste photograph of applicant/s\")", hi: "फ़ोटो (\"आवेदक/आवेदकों की फ़ोटो चिपकाएँ\")" },
      quick: { en: "Paste the applicant's photo; spouse's too if joint", hi: "आवेदक की फ़ोटो चिपकाएँ; जॉइंट हो तो पति/पत्नी की भी" },
      meaning: {
        en: "Three boxes for photographs of the applicants.",
        hi: "आवेदकों की फ़ोटो के लिए तीन खाने।"
      },
      write: {
        en: "Paste the first applicant's photo in the first box, and the spouse's photo in the second box for a joint account. SCSS allows a joint account only with the spouse, so the third box stays empty. The form does not state the photo size, so ask the post office.",
        hi: "पहले खाने में पहले आवेदक की फ़ोटो चिपकाएँ, और जॉइंट खाते में दूसरे खाने में पति/पत्नी की। SCSS में जॉइंट खाता सिर्फ़ पति/पत्नी के साथ खुलता है, इसलिए तीसरा खाना ख़ाली रहेगा। फॉर्म में फ़ोटो का साइज़ नहीं लिखा, इसलिए डाकघर से पूछें।"
      },
      documents: { en: ["Recent photograph of each applicant"], hi: ["हर आवेदक की हाल की फ़ोटो"] },
      mistakes: {
        en: ["Adding a son or daughter as a joint holder (only the spouse is allowed)"],
        hi: ["बेटे या बेटी को जॉइंट खाताधारक बना देना (सिर्फ़ पति/पत्नी की अनुमति है)"]
      }
    },
    {
      label: { en: "(ii) Account Holder Type and (iii) Account Type", hi: "(ii) खाताधारक का प्रकार और (iii) खाते का प्रकार" },
      quick: { en: "Tick \"Self\"; tick \"Single\", or Joint only with spouse", hi: "\"Self\" पर टिक; \"Single\" या सिर्फ़ पति/पत्नी के साथ जॉइंट" },
      meaning: {
        en: "Who holds the account (Self, Minor through Guardian, Person of unsound mind through guardian) and whether it is Single, Joint B (Either or Survivor) or Joint A (All or Survivor).",
        hi: "खाता किसका है (ख़ुद, अभिभावक के ज़रिए नाबालिग, अभिभावक के ज़रिए मानसिक रूप से अस्वस्थ व्यक्ति) और खाता सिंगल है, जॉइंट B (कोई एक या जीवित) या जॉइंट A (सभी या जीवित)।"
      },
      write: {
        en: "Tick \"Self\". Tick \"Single\", or one of the Joint types if you open it with your spouse. The Scheme says a joint account is only with the spouse, the first holder's age decides eligibility, there is no age limit for the second holder, and the whole deposit counts as the first holder's. Which joint type (A or B) the post office uses for SCSS is not stated in the Scheme, so ask the post office. Leave part (i) Additional Facilities and section 1 (minor / person of unsound mind) blank; they are for other accounts.",
        hi: "\"Self\" पर टिक करें। \"Single\" पर टिक करें, या पति/पत्नी के साथ खोल रहे हों तो किसी एक जॉइंट प्रकार पर। योजना के अनुसार जॉइंट खाता सिर्फ़ पति/पत्नी के साथ हो सकता है, योग्यता पहले खाताधारक की उम्र से तय होती है, दूसरे के लिए कोई उम्र सीमा नहीं है, और पूरी जमा राशि पहले खाताधारक की मानी जाती है। SCSS में जॉइंट A या B में से कौन-सा, यह योजना में नहीं लिखा, इसलिए डाकघर से पूछें। भाग (i) अतिरिक्त सुविधाएँ और खंड 1 (नाबालिग / मानसिक रूप से अस्वस्थ व्यक्ति) ख़ाली छोड़ें; ये दूसरे खातों के लिए हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Making the younger spouse the first holder when only the older one is eligible", "Ticking the minor or guardian options"],
        hi: ["जब सिर्फ़ बड़ी उम्र वाला योग्य हो, तब छोटी उम्र वाले पति/पत्नी को पहला खाताधारक बना देना", "नाबालिग या अभिभावक वाले विकल्प पर टिक करना"]
      }
    },
    {
      label: { en: "2. Initial deposit (\"I/We tender herewith Rs ... in cash/DD/Cheque\")", hi: "2. शुरुआती जमा (\"मैं/हम ... रुपये नकद/डीडी/चेक से दे रहे हैं\")" },
      quick: { en: "Amount in multiples of ₹1,000; words; cash/DD/cheque number and date", hi: "₹1,000 के गुणक में रक़म; शब्दों में; नकद/डीडी/चेक नंबर और तारीख़" },
      meaning: {
        en: "The one deposit you are putting into this SCSS account, in figures and in words, and how you are paying it.",
        hi: "इस SCSS खाते में आप जो एक बार पैसा जमा कर रहे हैं, अंकों और शब्दों में, और किस तरह दे रहे हैं।"
      },
      write: {
        en: "Write the amount in figures and in words, and strike off what does not apply among cash/DD/Cheque, with the number and date. The Scheme rules: minimum ₹1,000 and only multiples of ₹1,000; only one deposit per account; all your SCSS accounts together at most ₹30 lakh (raised from ₹15 lakh on 31 March 2023). If you qualify as a retiree aged 55 to 60, the deposit cannot be more than the retirement benefits you received. Any excess is refunded with Post Office Savings Account interest. The form notes that under the PMLA, if your balance or investment in all accounts is ₹10 lakh or more, you must give a copy of a document showing where the money came from. Whether cash is accepted for a large amount is not stated, so ask the post office.",
        hi: "रक़म अंकों और शब्दों में लिखें, और नकद/डीडी/चेक में से जो लागू न हो उसे काटें, साथ में नंबर और तारीख़ लिखें। योजना के नियम: कम से कम ₹1,000 और सिर्फ़ ₹1,000 के गुणक में; हर खाते में सिर्फ़ एक बार जमा; आपके सभी SCSS खातों में मिलाकर ज़्यादा से ज़्यादा ₹30 लाख (31 मार्च 2023 को ₹15 लाख से बढ़ाया गया)। अगर आप 55 से 60 साल वाले रिटायर व्यक्ति के तौर पर योग्य हैं, तो जमा राशि मिले हुए रिटायरमेंट लाभ से ज़्यादा नहीं हो सकती। ज़्यादा जमा हुआ पैसा डाकघर बचत खाते के ब्याज के साथ लौटा दिया जाता है। फॉर्म में लिखा है कि PMLA के तहत अगर सभी खातों में आपकी जमा या निवेश ₹10 लाख या ज़्यादा है, तो पैसे का स्रोत बताने वाले काग़ज़ की कॉपी देनी होगी। बड़ी रक़म नकद चलेगी या नहीं, यह नहीं लिखा, इसलिए डाकघर से पूछें।"
      },
      changed: {
        en: "Since 31 March 2023 (G.S.R. 240(E)) the upper limit is ₹30 lakh instead of ₹15 lakh.",
        hi: "31 मार्च 2023 (G.S.R. 240(E)) से ऊपरी सीमा ₹15 लाख की जगह ₹30 लाख है।"
      },
      documents: {
        en: ["Cheque or DD, if not paying cash", "Proof of source of funds, if your total in all accounts is ₹10 lakh or more"],
        hi: ["चेक या डीडी, अगर नकद नहीं दे रहे", "पैसे के स्रोत का सबूत, अगर सभी खातों में कुल ₹10 लाख या ज़्यादा है"]
      },
      mistakes: {
        en: ["An amount like ₹2,50,500 that is not a multiple of ₹1,000", "Going over ₹30 lakh across all SCSS accounts", "Planning to add money later (only one deposit is allowed)"],
        hi: ["₹2,50,500 जैसी रक़म जो ₹1,000 का गुणक नहीं", "सभी SCSS खातों में मिलाकर ₹30 लाख से ज़्यादा", "बाद में और पैसा डालने की सोचना (सिर्फ़ एक बार जमा होता है)"]
      }
    },
    {
      label: { en: "Particulars: Name, Husband/Father/Mother, Gender, Date of Birth (and in words)", hi: "विवरण: नाम, पति/पिता/माता, लिंग, जन्म तिथि (और शब्दों में)" },
      quick: { en: "Applicant in 1st column, spouse in 2nd; DOB with words", hi: "पहले कॉलम में आवेदक, दूसरे में पति/पत्नी; जन्म तिथि शब्दों में भी" },
      meaning: {
        en: "The table \"My/Our particulars are as under\" has columns for the 1st, 2nd and 3rd applicant. Date of birth must be written as DD/MM/YYYY and also in words; the form marks the words as mandatory.",
        hi: "\"मेरा/हमारा विवरण इस प्रकार है\" वाली तालिका में पहले, दूसरे और तीसरे आवेदक के कॉलम हैं। जन्म तिथि DD/MM/YYYY में और शब्दों में भी लिखनी है; फॉर्म में शब्दों में लिखना ज़रूरी बताया गया है।"
      },
      write: {
        en: "1st Applicant column: the account holder's name, husband's/father's/mother's name, gender (M/F/O) and date of birth. For a joint account, fill the 2nd Applicant column for the spouse. The date of birth decides whether the person is 60, 55 or 50 on the day the account opens, so copy it exactly from the age proof.",
        hi: "पहले आवेदक वाले कॉलम में: खाताधारक का नाम, पति/पिता/माता का नाम, लिंग (M/F/O) और जन्म तिथि। जॉइंट खाते में दूसरे आवेदक वाला कॉलम पति/पत्नी के लिए भरें। खाता खुलने के दिन व्यक्ति की उम्र 60, 55 या 50 है या नहीं, यह जन्म तिथि से तय होता है, इसलिए इसे उम्र के सबूत से हूबहू लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Skipping the date of birth in words", "Date of birth different from the age proof"],
        hi: ["जन्म तिथि शब्दों में न लिखना", "जन्म तिथि उम्र के सबूत से अलग होना"]
      }
    },
    {
      label: { en: "Aadhaar Number, PAN Number *, CIF ID", hi: "आधार नंबर, पैन नंबर *, CIF ID" },
      quick: { en: "Aadhaar and PAN of each applicant; CIF ID if existing customer", hi: "हर आवेदक का आधार और पैन; पुराना ग्राहक हो तो CIF ID" },
      meaning: {
        en: "Aadhaar number, PAN (marked * on the form) and the CIF ID, which is the customer number of people who already have a post office account.",
        hi: "आधार नंबर, पैन (फॉर्म पर * लगा है) और CIF ID, यानी जिनका पहले से डाकघर में खाता है उनका ग्राहक नंबर।"
      },
      write: {
        en: "Write the 12-digit Aadhaar and the 10-character PAN for each applicant. Write the CIF ID only if the person already has a post office account (it is printed on the passbook; if unsure, ask the counter). The form does not say what to do if someone has no PAN; under the Income-tax Rules, 2026 the old Form 60 has been replaced by Form 97 from 1 April 2026, so ask the post office which declaration they accept.",
        hi: "हर आवेदक का 12 अंकों का आधार और 10 अक्षरों का पैन लिखें। CIF ID तभी लिखें जब व्यक्ति का पहले से डाकघर में खाता हो (यह पासबुक पर छपा होता है; पक्का न हो तो काउंटर पर पूछें)। पैन न होने पर क्या करें, यह फॉर्म में नहीं लिखा; आयकर नियम 2026 में 1 अप्रैल 2026 से पुराने फॉर्म 60 की जगह फॉर्म 97 आ गया है, इसलिए डाकघर से पूछें कि वे कौन-सी घोषणा लेते हैं।"
      },
      changed: {
        en: "From 1 April 2026, Form 60 (for people without PAN) is replaced by Form 97 under the Income-tax Rules, 2026.",
        hi: "1 अप्रैल 2026 से, बिना पैन वालों का फॉर्म 60, आयकर नियम 2026 के तहत फॉर्म 97 से बदल गया है।"
      },
      documents: { en: ["Aadhaar card", "PAN card"], hi: ["आधार कार्ड", "पैन कार्ड"] },
      mistakes: {
        en: ["Leaving PAN blank (it is marked *)", "Writing a new CIF ID guess for a first-time customer"],
        hi: ["पैन ख़ाली छोड़ना (यह * वाला है)", "नए ग्राहक के लिए अंदाज़े से CIF ID लिख देना"]
      }
    },
    {
      label: { en: "Present and Permanent Address, Telephone/Mobile No. *, E-mail ID", hi: "वर्तमान और स्थायी पता, टेलीफ़ोन/मोबाइल नंबर *, ईमेल" },
      quick: { en: "Both addresses with PIN; mobile number; email if any", hi: "दोनों पते पिन के साथ; मोबाइल नंबर; ईमेल हो तो" },
      meaning: {
        en: "Present address and permanent address (house, locality/village, post office, city, district, state, PIN), phone or mobile number (marked *) and email.",
        hi: "वर्तमान पता और स्थायी पता (मकान, मोहल्ला/गाँव, डाकघर, शहर, ज़िला, राज्य, पिन), फ़ोन या मोबाइल नंबर (* वाला) और ईमेल।"
      },
      write: {
        en: "Write both addresses in full. If they are the same, write it in both places, or ask the counter whether \"same as above\" is accepted. Give a mobile number the account holder actually uses.",
        hi: "दोनों पते पूरे लिखें। अगर एक ही हैं तो दोनों जगह लिखें, या काउंटर पर पूछें कि \"ऊपर जैसा\" लिखना चलेगा या नहीं। वही मोबाइल नंबर दें जो खाताधारक सच में इस्तेमाल करते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Giving the helper's mobile number instead of the account holder's", "Address different from the address proof"],
        hi: ["खाताधारक की जगह मदद करने वाले का मोबाइल नंबर देना", "पता, पते के प्रमाण से अलग होना"]
      }
    },
    {
      label: { en: "ID Proof and Address Proof (Document No./Date of Issue/Issuing Authority)", hi: "पहचान और पते का प्रमाण (दस्तावेज़ नंबर/जारी करने की तारीख़/जारी करने वाला)" },
      quick: { en: "Document number, issue date and issuing office for each", hi: "हर दस्तावेज़ का नंबर, जारी होने की तारीख़ और जारी करने वाला" },
      meaning: {
        en: "Details of the documents you attach as proof of identity and of address.",
        hi: "पहचान और पते के सबूत के रूप में लगाए गए दस्तावेज़ों की जानकारी।"
      },
      write: {
        en: "For each document write its number, date of issue and the issuing authority. The form says that if an Aadhaar card or proof of Aadhaar enrolment is not given, these are accepted for identity and address: Passport, Driving licence, Voter's ID card, MGNREGA job card signed by a State Government officer, or a National Population Register letter with name and address. Attach self-attested copies, as the form's instructions say.",
        hi: "हर दस्तावेज़ का नंबर, जारी होने की तारीख़ और जारी करने वाला दफ़्तर लिखें। फॉर्म के अनुसार अगर आधार कार्ड या आधार नामांकन का सबूत नहीं दे रहे, तो पहचान और पते के लिए ये चलते हैं: पासपोर्ट, ड्राइविंग लाइसेंस, वोटर आईडी कार्ड, राज्य सरकार के अधिकारी के हस्ताक्षर वाला मनरेगा जॉब कार्ड, या नाम और पते वाला राष्ट्रीय जनसंख्या रजिस्टर (NPR) का पत्र। फॉर्म के निर्देश के अनुसार स्व-सत्यापित (ख़ुद हस्ताक्षर की हुई) कॉपी लगाएँ।"
      },
      documents: {
        en: ["Self-attested copy of identity proof", "Self-attested copy of address proof", "Originals, to show at the counter"],
        hi: ["पहचान प्रमाण की स्व-सत्यापित कॉपी", "पते के प्रमाण की स्व-सत्यापित कॉपी", "काउंटर पर दिखाने के लिए असली"]
      },
      mistakes: {
        en: ["Writing only the document name without its number", "Forgetting to sign the photocopies"],
        hi: ["सिर्फ़ दस्तावेज़ का नाम लिखना, नंबर नहीं", "फ़ोटोकॉपी पर हस्ताक्षर करना भूल जाना"]
      }
    },
    {
      label: { en: "For SCSS Account: details of proof of age (and retirement papers)", hi: "SCSS खाते के लिए: उम्र के सबूत का विवरण (और रिटायरमेंट के काग़ज़)" },
      quick: { en: "Age proof's number, issue date, issuing authority; attach retirement papers", hi: "उम्र के सबूत का नंबर, तारीख़, जारी करने वाला; रिटायरमेंट के काग़ज़ लगाएँ" },
      meaning: {
        en: "This row is only for SCSS. You give the document number, date of issue and issuing authority of the proof of age (the Gazette Form-1 calls it \"proof of date of Birth\").",
        hi: "यह लाइन सिर्फ़ SCSS के लिए है। उम्र के सबूत (गज़ट के फॉर्म-1 में \"जन्म तिथि का सबूत\") का नंबर, जारी होने की तारीख़ और जारी करने वाला लिखें।"
      },
      write: {
        en: "Fill in the age-proof details. Which documents count as age proof is not listed, so ask the post office. If the applicant is 60 or more, that is all. If they are 55 to below 60 and retired (on superannuation or otherwise, including voluntary retirement), the account must be opened within three months of receiving the retirement benefits, and the Scheme asks you to attach proof of the date the benefits were paid plus a certificate from the employer showing the retirement, the retirement benefits, the post held and the period of service. Retired Defence Services personnel (not civilian Defence employees) can open from age 50, and the spouse of a government employee who died in service after age 50 can also open, subject to the other conditions. \"Retirement benefits\" include PF dues, gratuity, commuted pension, leave encashment, the savings part of group insurance, and ex-gratia under a voluntary retirement scheme.",
        hi: "उम्र के सबूत का विवरण भरें। उम्र के सबूत में कौन-से दस्तावेज़ चलेंगे, इसकी सूची नहीं दी गई, इसलिए डाकघर से पूछें। अगर आवेदक 60 या उससे ज़्यादा के हैं, तो इतना ही काफ़ी है। अगर वे 55 से 60 से कम के हैं और रिटायर हुए हैं (उम्र पूरी होने पर या किसी और तरह, स्वैच्छिक रिटायरमेंट भी), तो रिटायरमेंट का पैसा मिलने के तीन महीने के अंदर खाता खोलना होगा, और योजना के अनुसार पैसा मिलने की तारीख़ का सबूत और नियोक्ता का प्रमाण पत्र लगाना होगा, जिसमें रिटायरमेंट, रिटायरमेंट लाभ, पद और नौकरी की अवधि लिखी हो। रक्षा सेवाओं से रिटायर कर्मी (रक्षा के सिविलियन कर्मचारी नहीं) 50 साल से खोल सकते हैं, और जिस सरकारी कर्मचारी की 50 साल के बाद नौकरी में रहते मृत्यु हुई, उनके पति/पत्नी भी बाक़ी शर्तें पूरी होने पर खोल सकते हैं। \"रिटायरमेंट लाभ\" में पीएफ़, ग्रेच्युटी, पेंशन का कम्यूटेड हिस्सा, छुट्टी का नकद भुगतान, ग्रुप बीमा का बचत हिस्सा और स्वैच्छिक रिटायरमेंट योजना की अनुग्रह राशि आती है।"
      },
      changed: {
        en: "Since 7 November 2023 (G.S.R. 829(E)): retirees aged 55 to 60 get three months instead of one month after receiving retirement benefits, and the spouse of a government employee who died in service after age 50 can open an account.",
        hi: "7 नवंबर 2023 (G.S.R. 829(E)) से: 55 से 60 साल के रिटायर लोगों को रिटायरमेंट का पैसा मिलने के बाद एक महीने की जगह तीन महीने मिलते हैं, और 50 साल के बाद नौकरी में रहते जिस सरकारी कर्मचारी की मृत्यु हुई, उनके पति/पत्नी खाता खोल सकते हैं।"
      },
      documents: {
        en: ["Proof of age", "If aged 55 to 60 (or 50+ Defence): proof of the date retirement benefits were paid", "If aged 55 to 60 (or 50+ Defence): employer's certificate of retirement, benefits, post held and period of service"],
        hi: ["उम्र का सबूत", "अगर 55 से 60 (या 50+ रक्षा): रिटायरमेंट का पैसा मिलने की तारीख़ का सबूत", "अगर 55 से 60 (या 50+ रक्षा): रिटायरमेंट, लाभ, पद और नौकरी की अवधि वाला नियोक्ता का प्रमाण पत्र"]
      },
      mistakes: {
        en: ["A 57-year-old retiree applying more than three months after getting the benefits", "Depositing more than the retirement benefits actually received", "A civilian Defence employee applying at 50"],
        hi: ["57 साल के रिटायर व्यक्ति का पैसा मिलने के तीन महीने बाद आवेदन करना", "मिले हुए रिटायरमेंट लाभ से ज़्यादा जमा करना", "रक्षा के सिविलियन कर्मचारी का 50 की उम्र में आवेदन करना"]
      }
    },
    {
      label: { en: "Specimen Signatures (1, 2, 3 and Name)", hi: "नमूना हस्ताक्षर (1, 2, 3 और नाम)" },
      quick: { en: "Each applicant signs three times; write name below", hi: "हर आवेदक तीन बार हस्ताक्षर करे; नीचे नाम लिखें" },
      meaning: {
        en: "Three sample signatures of each applicant, which the post office will match whenever money is taken out.",
        hi: "हर आवेदक के तीन नमूना हस्ताक्षर, जिनसे डाकघर पैसा निकालते समय मिलान करेगा।"
      },
      write: {
        en: "The first applicant signs three times in the first column and writes their name; the spouse does the same in the second column for a joint account. Sign the way you will sign later. Whether a thumb impression is accepted here is not stated, so ask the post office.",
        hi: "पहले आवेदक पहले कॉलम में तीन बार हस्ताक्षर करें और नाम लिखें; जॉइंट खाते में पति/पत्नी दूसरे कॉलम में ऐसा ही करें। वैसे ही हस्ताक्षर करें जैसे आगे करेंगे। यहाँ अंगूठे का निशान चलेगा या नहीं, यह नहीं लिखा, इसलिए डाकघर से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Three signatures that do not match each other", "A family member signing for the applicant"],
        hi: ["तीनों हस्ताक्षर आपस में मेल न खाना", "आवेदक की जगह परिवार के किसी और का हस्ताक्षर करना"]
      }
    },
    {
      label: { en: "3. Declarations: General (1) to (5), including Standing Instruction", hi: "3. घोषणाएँ: सामान्य (1) से (5), स्थायी निर्देश सहित" },
      quick: { en: "Read; for interest to savings account, write standing instruction", hi: "पढ़ें; ब्याज बचत खाते में चाहिए तो स्थायी निर्देश लिखें" },
      meaning: {
        en: "(1) you will follow the scheme and the Government Savings Promotion General Rules, 2018; (2) you are a resident citizen of India and will report any change; (3) is for minor accounts; (4) is for an agent, if one helped; (5) is a standing instruction such as moving money to your savings account.",
        hi: "(1) आप योजना और सरकारी बचत संवर्धन सामान्य नियम 2018 मानेंगे; (2) आप भारत के निवासी नागरिक हैं और कोई बदलाव होने पर बताएँगे; (3) नाबालिग के खाते के लिए है; (4) अगर किसी एजेंट ने मदद की तो उसके लिए; (5) स्थायी निर्देश, जैसे पैसा आपके बचत खाते में भेजना।"
      },
      write: {
        en: "SCSS interest is paid every quarter, on the first working day of April, July, October and January. The Scheme says it can be credited to your savings account if you authorise it, and that interest you do not claim earns no extra interest. So in (5) write an instruction such as \"SCSS interest to SB account no. ...\" if you have a post office savings account; ask the counter for the exact wording they want. Fill (4) only if an SAS/MPKBY agent helped, with name, authority number and validity. Leave (3) and the TD box blank.",
        hi: "SCSS का ब्याज हर तिमाही, अप्रैल, जुलाई, अक्टूबर और जनवरी के पहले कामकाजी दिन मिलता है। योजना के अनुसार आप अनुमति दें तो यह आपके बचत खाते में जा सकता है, और जो ब्याज आप नहीं निकालते उस पर अलग से ब्याज नहीं मिलता। इसलिए अगर डाकघर में बचत खाता है तो (5) में \"SCSS interest to SB account no. ...\" जैसा निर्देश लिखें; सही शब्द काउंटर पर पूछ लें। (4) तभी भरें जब किसी SAS/MPKBY एजेंट ने मदद की हो, उसका नाम, ऑथॉरिटी नंबर और वैधता लिखें। (3) और TD वाला खाना ख़ाली छोड़ें।"
      },
      documents: { en: ["Post office savings account passbook, if giving a standing instruction"], hi: ["डाकघर बचत खाते की पासबुक, अगर स्थायी निर्देश दे रहे हैं"] },
      mistakes: {
        en: ["No instruction for interest, so it sits unclaimed and earns nothing more", "Ticking the TD box for an SCSS account"],
        hi: ["ब्याज का कोई निर्देश न देना, जिससे वह बिना निकाले पड़ा रहे और उस पर कुछ न मिले", "SCSS खाते के लिए TD वाले खाने पर टिक करना"]
      }
    },
    {
      label: { en: "MIS/SCSS declaration: existing accounts table, Date and Signature", hi: "MIS/SCSS घोषणा: मौजूदा खातों की तालिका, तारीख़ और हस्ताक्षर" },
      quick: { en: "Tick MIS/SCSS; list existing SCSS accounts anywhere; date and sign", hi: "MIS/SCSS पर टिक; कहीं भी चल रहे SCSS खाते लिखें; तारीख़, हस्ताक्षर" },
      meaning: {
        en: "You tick the MIS/SCSS box and declare all your existing accounts under these schemes in any post office or bank: scheme, date of opening, amount, CIF number, account number and post office/bank.",
        hi: "MIS/SCSS वाले खाने पर टिक करके, किसी भी डाकघर या बैंक में इन योजनाओं के अपने सभी चल रहे खातों की जानकारी देते हैं: योजना, खुलने की तारीख़, रक़म, CIF नंबर, खाता नंबर और डाकघर/बैंक।"
      },
      write: {
        en: "Tick the box and list every SCSS account the first applicant already has (in a joint account the whole deposit counts as the first holder's). This is how the ₹30 lakh total limit is checked. If you have more than two, the form says to attach a signed annexure with all of them. If there are none, ask the counter whether to write \"NIL\". Then write the date and sign below.",
        hi: "खाने पर टिक करें और पहले आवेदक के पहले से चल रहे हर SCSS खाते को लिखें (जॉइंट खाते की पूरी रक़म पहले खाताधारक की मानी जाती है)। इसी से ₹30 लाख की कुल सीमा जाँची जाती है। दो से ज़्यादा हों तो फॉर्म के अनुसार सबकी जानकारी वाला हस्ताक्षरित अलग काग़ज़ (annexure) लगाएँ। कोई न हो तो काउंटर पर पूछें कि \"NIL\" लिखना है या नहीं। फिर नीचे तारीख़ लिखें और हस्ताक्षर करें।"
      },
      documents: { en: ["Signed annexure, if you have more than two existing accounts"], hi: ["दो से ज़्यादा चल रहे खाते हों तो हस्ताक्षरित अलग काग़ज़"] },
      mistakes: {
        en: ["Leaving out an SCSS account held at a bank", "Not signing the attached annexure"],
        hi: ["बैंक में चल रहा SCSS खाता न लिखना", "लगाए गए अलग काग़ज़ पर हस्ताक्षर न करना"]
      }
    },
    {
      label: { en: "4. Nomination", hi: "4. नामांकन (नॉमिनी)" },
      quick: { en: "Your name; \"SCSS\"; up to four nominees with shares", hi: "आपका नाम; \"SCSS\"; हिस्से के साथ चार तक नॉमिनी" },
      meaning: {
        en: "Who will receive the money if the account holder dies. The table has four rows: name and relationship, address, Aadhaar (optional), date of birth if the nominee is a minor, share, and whether the nominee is trustee or owner.",
        hi: "खाताधारक की मृत्यु होने पर पैसा किसे मिलेगा। तालिका में चार लाइनें हैं: नाम और रिश्ता, पता, आधार (वैकल्पिक), नॉमिनी नाबालिग हो तो जन्म तिथि, हिस्सा, और नॉमिनी ट्रस्टी है या मालिक।"
      },
      write: {
        en: "Write your name after \"I/We\" and \"SCSS\" as the scheme name. Fill one row per nominee and make sure the shares add up to the whole. The Scheme says that if the account is joint, or the spouse is the sole nominee, the spouse can continue the account after the holder's death if the spouse is eligible for SCSS on that date. Otherwise the account is closed and paid to the nominee or legal heirs.",
        hi: "\"I/We\" के बाद अपना नाम और योजना के नाम में \"SCSS\" लिखें। हर नॉमिनी के लिए एक लाइन भरें और देखें कि हिस्से जोड़कर पूरे हों। योजना के अनुसार अगर खाता जॉइंट है, या पति/पत्नी अकेले नॉमिनी हैं, तो खाताधारक की मृत्यु के बाद पति/पत्नी खाता चालू रख सकते हैं, अगर उस दिन वे SCSS के लिए योग्य हों। नहीं तो खाता बंद होकर पैसा नॉमिनी या क़ानूनी वारिसों को मिलता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Shares that do not add up to 100%", "Leaving nomination blank, which makes claims harder for the family"],
        hi: ["हिस्से जोड़कर 100% न होना", "नामांकन ख़ाली छोड़ना, जिससे परिवार को क्लेम में मुश्किल होती है"]
      }
    },
    {
      label: { en: "Minor nominee's appointee, witnesses (if illiterate), Place, Date, Signature", hi: "नाबालिग नॉमिनी के लिए नियुक्त व्यक्ति, गवाह (अगर अनपढ़), जगह, तारीख़, हस्ताक्षर" },
      quick: { en: "Appointee only for minor nominee; two witnesses if thumb impression", hi: "नाबालिग नॉमिनी हो तभी नियुक्त व्यक्ति; अंगूठा लगाएँ तो दो गवाह" },
      meaning: {
        en: "If a nominee is a minor, you name an adult who will receive the money until the nominee grows up. If the applicant is illiterate, two witnesses sign with name and address. Then place, date and the applicant's signature or thumb impression.",
        hi: "अगर कोई नॉमिनी नाबालिग है, तो एक बालिग का नाम दें जो उसके बड़े होने तक पैसा लेगा। अगर आवेदक पढ़े-लिखे नहीं हैं, तो दो गवाह नाम और पते के साथ हस्ताक्षर करें। फिर जगह, तारीख़ और आवेदक के हस्ताक्षर या अंगूठे का निशान।"
      },
      write: {
        en: "Fill the appointee line only if a nominee is a minor: their serial number, the appointee's name, relation and address. If the applicant gives a thumb impression, two witnesses sign and write their names and addresses. Write the place and date and sign.",
        hi: "नियुक्त व्यक्ति वाली लाइन तभी भरें जब कोई नॉमिनी नाबालिग हो: उसका क्रम नंबर, नियुक्त व्यक्ति का नाम, रिश्ता और पता। अगर आवेदक अंगूठा लगाते हैं, तो दो गवाह हस्ताक्षर करें और अपना नाम-पता लिखें। जगह और तारीख़ लिखें और हस्ताक्षर करें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Forgetting the witnesses when using a thumb impression", "Forgetting the place and date"],
        hi: ["अंगूठा लगाने पर गवाह भूल जाना", "जगह और तारीख़ लिखना भूल जाना"]
      }
    },
    {
      label: { en: "For use of Post Office (top of page 1 and bottom of page 2)", hi: "डाकघर के इस्तेमाल के लिए (पहले पन्ने पर ऊपर और दूसरे पन्ने पर नीचे)" },
      quick: { en: "Leave blank; check the passbook details before leaving", hi: "ख़ाली छोड़ें; जाने से पहले पासबुक की जानकारी जाँचें" },
      meaning: {
        en: "Post office staff fill in the post office, transaction ID, SOL ID, maturity date, account number and CIF IDs at the top, and the approval, account details and stamps at the end.",
        hi: "डाकघर के कर्मचारी ऊपर डाकघर, ट्रांज़ैक्शन ID, SOL ID, परिपक्वता की तारीख़, खाता नंबर और CIF ID भरते हैं, और आख़िर में मंज़ूरी, खाते की जानकारी और मुहर।"
      },
      write: {
        en: "Don't write here. When you get the passbook, check the name, amount, date of opening and maturity date (five years later). To close the account early you later apply in Form-2: before one year, interest already paid is taken back; between one and two years, 1.5% of the deposit is cut; after two years, 1% is cut. To extend after maturity you apply in Form-4 within one year, for blocks of three years.",
        hi: "यहाँ कुछ न लिखें। पासबुक मिलने पर नाम, रक़म, खुलने की तारीख़ और परिपक्वता की तारीख़ (पाँच साल बाद) जाँच लें। खाता पहले बंद करने के लिए बाद में फॉर्म-2 भरते हैं: एक साल से पहले, दिया हुआ ब्याज वापस कटता है; एक से दो साल के बीच, जमा का 1.5% कटता है; दो साल के बाद, 1% कटता है। परिपक्वता के बाद बढ़ाने के लिए एक साल के अंदर फॉर्म-4 भरते हैं, तीन-तीन साल के लिए।"
      },
      changed: {
        en: "Since 7 November 2023 (G.S.R. 829(E)) an account can be extended again and again in blocks of three years, not only once.",
        hi: "7 नवंबर 2023 (G.S.R. 829(E)) से खाता सिर्फ़ एक बार नहीं, बार-बार तीन-तीन साल के लिए बढ़ाया जा सकता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving without checking the passbook entries"],
        hi: ["पासबुक की एंट्री जाँचे बिना लौट आना"]
      }
    }
  ]
});
