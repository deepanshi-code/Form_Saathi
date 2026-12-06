// Checked against these official documents:
//  - "Loan Application Form for Agricultural Credit for PM-KISAN Beneficiaries", the one-page form devised by the Indian
//    Banks' Association (IBA), Annexure-II to the circular below; linked as "Download KCC Form" on the PM-KISAN portal:
//    https://pmkisan.gov.in/Documents/Kcc.pdf (scanned PDF, last modified 07-02-2020; no newer version found there)
//  - Department of Agriculture, Cooperation and Farmers Welfare circular No. 1-20/2018-Credit-I (Part) dated 06-02-2020,
//    "Campaign for saturation of all PM KISAN beneficiaries with Kisan Credit Cards (KCC)", on the PM-KISAN portal:
//    https://pmkisan.gov.in/Documents/finalKCCCircular.pdf
//  - RBI Master Circular - Kisan Credit Card (KCC) Scheme, RBI/2018-19/10, FIDD.CO.FSD.BC.No.6/05.05.010/2018-19,
//    dated 04-07-2018 (rbi.org.in, Id=11325): still the rule for KCC loans sanctioned before 01-01-2027
//  - RBI "Credit Flow to Agriculture - Collateral free agricultural loans", RBI/2024-25/96,
//    FIDD.CO.FSD.BC.No.10/05.05.010/2024-25, dated 06-12-2024 (limit Rs 1.6 lakh -> Rs 2 lakh, by 01-01-2025)
//  - Reserve Bank of India [Commercial Banks - Kisan Credit Card (KCC) Scheme] Directions, 2026, RBI/FIDD/2026-27/402,
//    FIDD.CO.FSD.BC.No.04/05.05.010/2026-27, dated 19-06-2026, for loans sanctioned from 01-01-2027
//    (https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13522); the matching RRB (No.403/404) and Rural
//    Co-operative Bank (No.405) Directions of the same date were also read for scope.
//  - RBI "Modified Interest Subvention Scheme (MISS) for short term loans for agriculture and allied activities availed
//    through KCC during FY 2025-26", RBI/2025-26/193, FIDD.CO.FSD.BC.No.10/05.02.001/2025-26, dated 13-01-2026
//    (https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13270). No MISS circular for FY 2026-27 was found
//    on rbi.org.in by 03-12-2026.
//  - Current PMSBY / PMJJBY premiums, for the consent boxes: PMSBY Rules with effect from 01-06-2022 (Rs 20) and the
//    Department of Financial Services PMJJBY FAQ / PIB release of 09-05-2026 (Rs 436), as already read for this site's
//    pmsby and pmjjby guides.
// Every statement below comes from one of those documents. If something is not stated in them, the guide says
// "ask your bank branch" instead of guessing. pib.gov.in and the Department of Agriculture website could not be
// reached on 03-12-2026.

window.FORMS.push({
  id: "kisan-credit-card",
  verified: true,
  source: {
    title: "IBA one-page Loan Application Form for Agricultural Credit for PM-KISAN Beneficiaries (Annexure-II to DAC&FW circular No. 1-20/2018-Credit-I (Part) of 06-02-2020), on pmkisan.gov.in, checked with RBI KCC rules up to the KCC Directions, 2026 (19-06-2026)",
    url: "https://pmkisan.gov.in/Documents/Kcc.pdf"
  },
  caution: {
    en: "This one-page form is from February 2020 and, as the 2020 circular says, it is only for PM-KISAN beneficiaries. Farmers who do not get PM-KISAN use their bank's own KCC application form. Some printed figures are now out of date: the PMSBY premium is ₹20 a year (not ₹12) since 1 June 2022 and the PMJJBY premium is ₹436 (not ₹330), and the collateral-free limit is ₹2 lakh (not ₹1.6 lakh) since 1 January 2025. New RBI KCC Directions apply to loans sanctioned from 1 January 2027. Ask your bank branch whether they still accept this form.",
    hi: "यह एक पन्ने का फॉर्म फ़रवरी 2020 का है और 2020 के सर्कुलर के अनुसार सिर्फ़ पीएम-किसान लाभार्थियों के लिए है। जिन किसानों को पीएम-किसान नहीं मिलता, वे अपने बैंक का KCC आवेदन फॉर्म भरते हैं। कुछ छपे आँकड़े अब पुराने हैं: 1 जून 2022 से PMSBY का प्रीमियम ₹20 साल है (₹12 नहीं) और PMJJBY का ₹436 (₹330 नहीं), और 1 जनवरी 2025 से बिना गारंटी (कोलैटरल) वाली सीमा ₹2 लाख है (₹1.6 लाख नहीं)। 1 जनवरी 2027 से मंज़ूर होने वाले लोन पर RBI के नए KCC निर्देश लागू होंगे। अपनी बैंक शाखा से पूछें कि क्या वे अभी भी यह फॉर्म लेते हैं।"
  },
  lastChecked: "2026-12-03",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "Kisan Credit Card (KCC) Application Form", hi: "किसान क्रेडिट कार्ड (KCC) आवेदन फॉर्म" },
  about: {
    en: "A Kisan Credit Card is a bank credit limit for farming: crop costs, post-harvest and household needs, upkeep of farm assets, allied activities like dairy and fisheries, and farm investment. RBI rules allow owner cultivators, tenant farmers, oral lessees, sharecroppers, and self-help or joint liability groups of farmers, as well as animal husbandry farmers and fishers. This one-page form was made by the Indian Banks' Association in 2020 for PM-KISAN beneficiaries, who apply at the branch where their PM-KISAN money comes. The crop limit is worked out by the bank from the Scale of Finance for your crop multiplied by your area, plus 10% for post-harvest and household needs, 20% for repairs and upkeep of farm assets, and insurance premiums. Banks must not ask for collateral security or margin for farm loans up to ₹2 lakh per borrower (from 1 January 2025), or up to ₹3 lakh where the bank has a tie-up for recovery. Under the Government's interest subvention scheme for 2025-26, short-term KCC loans up to ₹3 lakh are given at 7% a year, and farmers who repay on time get 3% more off, so they pay 4%. No interest subvention circular for 2026-27 was found on the RBI website by 3 December 2026, so ask your bank about the current rate.",
    hi: "किसान क्रेडिट कार्ड खेती के लिए बैंक की उधार सीमा है: फ़सल का ख़र्च, कटाई के बाद और घर की ज़रूरतें, खेती के सामान की देखभाल, डेयरी और मछली पालन जैसे सहायक काम, और खेती में निवेश। RBI के नियमों के अनुसार ज़मीन के मालिक किसान, किराएदार (टेनेंट) किसान, मौखिक पट्टे वाले, बटाईदार, और किसानों के स्वयं सहायता समूह या संयुक्त देयता समूह, साथ ही पशुपालक और मछुआरे इसे ले सकते हैं। यह एक पन्ने का फॉर्म भारतीय बैंक संघ (IBA) ने 2020 में पीएम-किसान लाभार्थियों के लिए बनाया था, जो उसी शाखा में आवेदन करते हैं जहाँ उनका पीएम-किसान का पैसा आता है। फ़सल की सीमा बैंक तय करता है: आपकी फ़सल का स्केल ऑफ़ फ़ाइनेंस गुणा आपकी ज़मीन, उसमें 10% कटाई के बाद और घर की ज़रूरतों के लिए, 20% खेती के सामान की मरम्मत और देखभाल के लिए, और बीमा प्रीमियम जोड़कर। 1 जनवरी 2025 से हर उधारकर्ता के ₹2 लाख तक के खेती के लोन पर बैंक कोलैटरल (गारंटी में संपत्ति) या मार्जिन नहीं माँग सकते, और जहाँ बैंक का वसूली के लिए टाई-अप हो वहाँ ₹3 लाख तक। सरकार की 2025-26 की ब्याज सहायता योजना में ₹3 लाख तक के छोटी अवधि के KCC लोन 7% सालाना पर मिलते हैं, और समय पर चुकाने वाले किसानों को 3% और छूट मिलती है, यानी वे 4% देते हैं। 3 दिसंबर 2026 तक RBI की वेबसाइट पर 2026-27 का ब्याज सहायता सर्कुलर नहीं मिला, इसलिए अभी की ब्याज दर अपने बैंक से पूछें।"
  },

  fields: [
    {
      label: { en: "Name of Bank, Branch, and \"To: The Branch Manager\"", hi: "बैंक का नाम, शाखा, और \"सेवा में: शाखा प्रबंधक\"" },
      quick: { en: "Bank and branch where your PM-KISAN money comes", hi: "वह बैंक और शाखा जहाँ पीएम-किसान का पैसा आता है" },
      meaning: {
        en: "The bank and branch you are applying to, written at the top and in the address line below \"The Branch Manager\".",
        hi: "जिस बैंक और शाखा में आवेदन कर रहे हैं, ऊपर और \"The Branch Manager\" के नीचे वाली लाइन में।"
      },
      write: {
        en: "Write the bank's name and branch. The 2020 circular asks PM-KISAN beneficiaries to approach the branch where they have their PM-KISAN account. It also says the form can be filled through Common Service Centres (CSC).",
        hi: "बैंक का नाम और शाखा लिखें। 2020 के सर्कुलर में पीएम-किसान लाभार्थियों से कहा गया है कि वे उसी शाखा में जाएँ जहाँ उनका पीएम-किसान वाला खाता है। उसमें यह भी लिखा है कि यह फॉर्म कॉमन सर्विस सेंटर (CSC) से भी भरा जा सकता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Applying at a different bank from the one where PM-KISAN money is received"],
        hi: ["पीएम-किसान का पैसा जिस बैंक में आता है, उससे अलग बैंक में आवेदन करना"]
      }
    },
    {
      label: { en: "B. Type of KCC / Amount of loan required", hi: "B. KCC का प्रकार / लोन की ज़रूरी रक़म" },
      quick: { en: "Tick fresh, enhancement or activation; write amount needed", hi: "नया, सीमा बढ़ाना या चालू करना टिक करें; रक़म लिखें" },
      meaning: {
        en: "Tick one: Issue of fresh KCC, Enhancement of existing limit, or Activation of inoperative KCC account. Then write the amount of loan you need.",
        hi: "एक पर टिक करें: नया KCC, मौजूदा सीमा बढ़ाना, या बंद पड़े KCC खाते को चालू करना। फिर जितना लोन चाहिए वह रक़म लिखें।"
      },
      write: {
        en: "Tick \"Issue of fresh KCC\" if you have never had one. The bank works out the actual limit from the Scale of Finance fixed by the district/state technical committee for each crop and your area, so the amount you write is your request. For marginal farmers the RBI rules allow a flexible limit of ₹10,000 to ₹50,000 (Flexi KCC) without linking it to land value. Under the current RBI rules the limit is set for five years; for loans sanctioned from 1 January 2027 it is six years.",
        hi: "अगर पहले कभी KCC नहीं लिया तो \"Issue of fresh KCC\" पर टिक करें। असली सीमा बैंक तय करता है, ज़िला/राज्य तकनीकी समिति के तय किए हर फ़सल के स्केल ऑफ़ फ़ाइनेंस और आपकी ज़मीन से, इसलिए आप जो रक़म लिखते हैं वह आपकी माँग है। सीमांत किसानों के लिए RBI नियमों में ₹10,000 से ₹50,000 तक की लचीली सीमा (फ़्लेक्सी KCC) है, जो ज़मीन की क़ीमत से नहीं जुड़ी। अभी के RBI नियमों में सीमा पाँच साल के लिए तय होती है; 1 जनवरी 2027 से मंज़ूर होने वाले लोन में छह साल के लिए।"
      },
      changed: {
        en: "RBI KCC Directions, 2026 (19 June 2026): for loans sanctioned from 1 January 2027, the KCC is a composite limit with a six-year tenure instead of five years.",
        hi: "RBI KCC निर्देश 2026 (19 जून 2026): 1 जनवरी 2027 से मंज़ूर होने वाले लोन में KCC पाँच की जगह छह साल की अवधि वाली संयुक्त सीमा होगी।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking more than one box", "Leaving the amount blank"],
        hi: ["एक से ज़्यादा खानों पर टिक करना", "रक़म ख़ाली छोड़ना"]
      }
    },
    {
      label: { en: "C. Name of the Applicant", hi: "C. आवेदक का नाम" },
      quick: { en: "Name exactly as in PM-KISAN and land records", hi: "नाम बिल्कुल पीएम-किसान और ज़मीन के काग़ज़ जैसा" },
      meaning: {
        en: "The farmer's full name. The form says \"applicant(s)\", so more than one borrower can apply.",
        hi: "किसान का पूरा नाम। फॉर्म में \"applicant(s)\" लिखा है, यानी एक से ज़्यादा उधारकर्ता भी आवेदन कर सकते हैं।"
      },
      write: {
        en: "Write the name as it appears in the PM-KISAN bank account and the land record. If you are applying jointly, ask the branch how to write the other names.",
        hi: "नाम वैसा ही लिखें जैसा पीएम-किसान वाले बैंक खाते और ज़मीन के रिकॉर्ड में है। अगर संयुक्त आवेदन है, तो बाक़ी नाम कैसे लिखें यह शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Name spelt differently from the land record"],
        hi: ["ज़मीन के रिकॉर्ड से अलग स्पेलिंग में नाम"]
      }
    },
    {
      label: { en: "C. Account No (PM Kisan Beneficiary *)", hi: "C. खाता नंबर (पीएम-किसान लाभार्थी *)" },
      quick: { en: "Bank account number where PM-KISAN money is credited", hi: "वह बैंक खाता नंबर जिसमें पीएम-किसान का पैसा आता है" },
      meaning: {
        en: "Your bank account in which the PM-KISAN instalments are received. The note under the table says \"The KYC and other details of the applicant will be accessed from this account\".",
        hi: "आपका वह बैंक खाता जिसमें पीएम-किसान की क़िस्तें आती हैं। तालिका के नीचे लिखा है कि आवेदक की KYC और बाक़ी जानकारी इसी खाते से ली जाएगी।"
      },
      write: {
        en: "Write the account number carefully, digit by digit, from your passbook. Because the bank uses this account's KYC, make sure your KYC there is up to date. The RBI's interest subvention circular for 2025-26 says Aadhaar seeding and authentication are mandatory for the interest benefit, so check that Aadhaar is linked to this account.",
        hi: "पासबुक देखकर खाता नंबर ध्यान से, एक-एक अंक लिखें। बैंक इसी खाते की KYC इस्तेमाल करता है, इसलिए देख लें कि वहाँ आपकी KYC अपडेट है। RBI के 2025-26 के ब्याज सहायता सर्कुलर के अनुसार ब्याज के फ़ायदे के लिए आधार जोड़ना (सीडिंग) और उसकी पुष्टि ज़रूरी है, इसलिए देखें कि इस खाते से आधार जुड़ा है।"
      },
      documents: { en: ["Passbook of the PM-KISAN bank account", "Aadhaar (linked to the account)"], hi: ["पीएम-किसान वाले बैंक खाते की पासबुक", "आधार (खाते से जुड़ा हुआ)"] },
      mistakes: {
        en: ["Writing a different account from the one receiving PM-KISAN", "Aadhaar not linked to the account"],
        hi: ["पीएम-किसान वाले खाते की जगह कोई दूसरा खाता लिखना", "खाते से आधार न जुड़ा होना"]
      }
    },
    {
      label: { en: "C. Consent for PMSBY and PMJJBY auto debit", hi: "C. PMSBY और PMJJBY के ऑटो डेबिट की सहमति" },
      quick: { en: "Tick Yes or No for each insurance scheme", hi: "हर बीमा योजना के लिए Yes या No पर टिक करें" },
      meaning: {
        en: "If you are not already covered by Pradhan Mantri Suraksha Bima Yojana (accident cover) and Pradhan Mantri Jeevan Jyoti Bima Yojana (life cover), you can agree to have the premium auto-debited from your PM-KISAN account. Both pay ₹2 lakh.",
        hi: "अगर आप पहले से प्रधानमंत्री सुरक्षा बीमा योजना (दुर्घटना बीमा) और प्रधानमंत्री जीवन ज्योति बीमा योजना (जीवन बीमा) में नहीं हैं, तो प्रीमियम पीएम-किसान खाते से अपने-आप कटने की सहमति दे सकते हैं। दोनों में ₹2 लाख मिलते हैं।"
      },
      write: {
        en: "Tick Yes or No for each. The form prints ₹12 for PMSBY and ₹330 for PMJJBY, but those are old: PMSBY is ₹20 a year (Rules from 1 June 2022) and PMJJBY is ₹436 a year. PMSBY is for ages 18 to 70 and PMJJBY for 18 to 50, through one account only. The RBI KCC Directions say that if any insurance premium is to be paid from your account, the bank must take your explicit consent at the application stage itself.",
        hi: "हर एक के लिए Yes या No पर टिक करें। फॉर्म में PMSBY के ₹12 और PMJJBY के ₹330 छपे हैं, पर ये पुराने हैं: PMSBY ₹20 साल (1 जून 2022 के नियम) और PMJJBY ₹436 साल है। PMSBY 18 से 70 साल और PMJJBY 18 से 50 साल वालों के लिए है, सिर्फ़ एक खाते से। RBI के KCC निर्देशों के अनुसार अगर कोई बीमा प्रीमियम आपके खाते से कटना है, तो बैंक को आवेदन के समय ही आपकी साफ़ सहमति लेनी होगी।"
      },
      changed: {
        en: "Premiums changed on 1 June 2022: PMSBY ₹12 → ₹20 and PMJJBY ₹330 → ₹436 a year. The form was not reprinted.",
        hi: "1 जून 2022 से प्रीमियम बदले: PMSBY ₹12 → ₹20 और PMJJBY ₹330 → ₹436 साल। फॉर्म दोबारा नहीं छपा।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking Yes when already enrolled through another account", "Leaving both Yes and No blank"],
        hi: ["किसी दूसरे खाते से पहले से जुड़े होने पर भी Yes पर टिक करना", "Yes और No दोनों ख़ाली छोड़ना"]
      }
    },
    {
      label: { en: "D. Details of existing loans, if any", hi: "D. चल रहे लोन की जानकारी, अगर हो" },
      quick: { en: "Every farm loan you already have, with outstanding amounts", hi: "पहले से चल रहे हर खेती लोन की जानकारी, बकाया के साथ" },
      meaning: {
        en: "Loans you already have from banks, co-operative banks or other sources: branch, type of facility (KCC or ATL, agricultural term loan), amount outstanding and any overdue amount.",
        hi: "बैंक, सहकारी बैंक या दूसरी जगह से पहले से लिए लोन: शाखा, सुविधा का प्रकार (KCC या ATL यानी खेती का टर्म लोन), बकाया रक़म और अगर कोई रक़म समय पर नहीं चुकी (ओवरड्यू)।"
      },
      write: {
        en: "Write each existing loan in a row. If you have none, ask the branch whether to write \"NIL\". The declaration at the end says you have not taken a KCC from any other bank branch, so an existing KCC elsewhere must be mentioned and discussed with the branch.",
        hi: "हर चल रहे लोन को एक लाइन में लिखें। कोई न हो तो शाखा से पूछें कि \"NIL\" लिखना है या नहीं। आख़िर की घोषणा में आप कहते हैं कि किसी दूसरी बैंक शाखा से KCC नहीं लिया है, इसलिए कहीं और चल रहा KCC ज़रूर लिखें और शाखा से बात करें।"
      },
      documents: { en: ["Latest statement or passbook of any existing loan"], hi: ["चल रहे लोन का ताज़ा स्टेटमेंट या पासबुक"] },
      mistakes: {
        en: ["Hiding a co-operative society or other bank loan"],
        hi: ["सहकारी समिति या दूसरे बैंक का लोन छिपाना"]
      }
    },
    {
      label: { en: "E. Land holdings: Village, Survey/Khasra No., Title (Owned/Leased/Share Cropper), Area in acres", hi: "E. ज़मीन: गाँव, सर्वे/खसरा नंबर, मालिकाना (अपनी/पट्टे पर/बटाई), रक़बा एकड़ में" },
      quick: { en: "Village, khasra number, tick title, area in acres", hi: "गाँव, खसरा नंबर, मालिकाने पर टिक, रक़बा एकड़ में" },
      meaning: {
        en: "Details of all the land you cultivate: village, survey or khasra number, whether you own it, lease it or are a sharecropper, and area in acres.",
        hi: "जिस ज़मीन पर आप खेती करते हैं उसकी जानकारी: गाँव, सर्वे या खसरा नंबर, ज़मीन अपनी है, पट्टे (लीज़) पर है या बटाई पर, और रक़बा एकड़ में।"
      },
      write: {
        en: "Copy the village and khasra/survey number from your land record and write the area in acres (not bigha or hectare). The 2020 circular says PM-KISAN beneficiaries apply by submitting a copy of the land record and details of crops sown. RBI rules ask for a one-time land record, tenancy certificate or equivalent at the first application. Sharecroppers and oral lessees can give a certificate from the local administration or panchayat; where that is hard to get, banks may accept an affidavit for loans up to ₹50,000.",
        hi: "गाँव और खसरा/सर्वे नंबर ज़मीन के रिकॉर्ड से लिखें और रक़बा एकड़ में लिखें (बीघा या हेक्टेयर में नहीं)। 2020 के सर्कुलर के अनुसार पीएम-किसान लाभार्थी ज़मीन के रिकॉर्ड की कॉपी और बोई गई फ़सल की जानकारी देकर आवेदन करते हैं। RBI नियमों में पहली बार आवेदन पर एक बार ज़मीन का रिकॉर्ड, किरायेदारी (टेनेंसी) प्रमाण पत्र या उसके बराबर काग़ज़ लिया जाता है। बटाईदार और मौखिक पट्टे वाले स्थानीय प्रशासन या पंचायत का प्रमाण पत्र दे सकते हैं; वह मिलना मुश्किल हो तो ₹50,000 तक के लोन के लिए बैंक हलफ़नामा (एफ़िडेविट) ले सकते हैं।"
      },
      documents: {
        en: ["Copy of land record", "Tenancy certificate or lease, if leased", "Certificate from local administration or panchayat, or affidavit (up to ₹50,000), if a sharecropper or oral lessee"],
        hi: ["ज़मीन के रिकॉर्ड की कॉपी", "पट्टे पर हो तो किरायेदारी प्रमाण पत्र या लीज़", "बटाईदार या मौखिक पट्टे वाले हों तो स्थानीय प्रशासन या पंचायत का प्रमाण पत्र, या हलफ़नामा (₹50,000 तक)"]
      },
      mistakes: {
        en: ["Writing area in bigha or hectare under \"Area in acres\"", "Ticking \"Owned\" for land that is in a parent's name"],
        hi: ["\"Area in acres\" में बीघा या हेक्टेयर लिखना", "माता-पिता के नाम वाली ज़मीन के लिए \"Owned\" पर टिक करना"]
      }
    },
    {
      label: { en: "E. Name of crop to be grown (Kharif, Rabi, Other)", hi: "E. उगाई जाने वाली फ़सल (ख़रीफ़, रबी, अन्य)" },
      quick: { en: "Crops planned for kharif, rabi and other seasons", hi: "ख़रीफ़, रबी और दूसरे मौसम की फ़सलें" },
      meaning: {
        en: "The crops you plan to grow in each season on the land listed.",
        hi: "ऊपर लिखी ज़मीन पर हर मौसम में आप जो फ़सलें उगाने वाले हैं।"
      },
      write: {
        en: "Write the crop names under Kharif, Rabi and Other Crops. The bank uses them with the Scale of Finance to work out your limit. The RBI 2026 Directions say crops not covered by a Scale of Finance fall outside the KCC, and if your cropping pattern changes the limit is worked out again; at each yearly review you declare the crops you plan.",
        hi: "ख़रीफ़, रबी और अन्य फ़सल के नीचे फ़सलों के नाम लिखें। बैंक इन्हीं और स्केल ऑफ़ फ़ाइनेंस से आपकी सीमा तय करता है। RBI के 2026 निर्देशों के अनुसार जो फ़सल स्केल ऑफ़ फ़ाइनेंस में नहीं है वह KCC में नहीं आती, और फ़सल बदलने पर सीमा फिर से तय होती है; हर साल की समीक्षा में आप आगे की फ़सलें बताते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving a season blank when you do grow a crop then"],
        hi: ["जिस मौसम में फ़सल उगाते हैं, उसे ख़ाली छोड़ना"]
      }
    },
    {
      label: { en: "F. KCC to Fisheries and Animal Husbandry Farmers", hi: "F. मछली पालन और पशुपालन किसानों के लिए KCC" },
      quick: { en: "Village; number of animals or fisheries details, if any", hi: "गाँव; पशुओं की संख्या या मछली पालन की जानकारी, अगर हो" },
      meaning: {
        en: "For allied activities: village, numbers of productive dairy animals, sheep and goats, pigs, poultry and others, and details of inland fisheries/aquaculture or marine fisheries/mariculture.",
        hi: "सहायक कामों के लिए: गाँव, दूध देने वाले पशु, भेड़-बकरी, सूअर, मुर्ग़ी और दूसरे पशुओं की संख्या, और अंतर्देशीय मछली पालन/जलीय खेती या समुद्री मछली पालन की जानकारी।"
      },
      write: {
        en: "Fill only what applies to you; leave the rest blank. Under the 2025-26 interest subvention scheme, farmers in only allied activities (animal husbandry, dairy, fisheries, bee keeping) get the benefit up to ₹2 lakh, within the overall ₹3 lakh, with crop loans counted first.",
        hi: "सिर्फ़ वही भरें जो आप पर लागू हो; बाक़ी ख़ाली छोड़ें। 2025-26 की ब्याज सहायता योजना में सिर्फ़ सहायक काम (पशुपालन, डेयरी, मछली पालन, मधुमक्खी पालन) करने वाले किसानों को ₹2 लाख तक फ़ायदा मिलता है, कुल ₹3 लाख के अंदर, और पहले फ़सल लोन गिना जाता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Counting calves or non-milking animals as productive dairy animals"],
        hi: ["बछड़ों या दूध न देने वाले पशुओं को दूध देने वाले पशुओं में गिनना"]
      }
    },
    {
      label: { en: "G. Security proposed to be offered (Primary; Collateral where applicable)", hi: "G. दी जाने वाली ज़मानत (प्राथमिक; जहाँ लागू हो वहाँ कोलैटरल)" },
      quick: { en: "Primary: crops/assets financed; collateral only above ₹2 lakh", hi: "प्राथमिक: फ़सल/ख़रीदा सामान; कोलैटरल सिर्फ़ ₹2 लाख से ऊपर" },
      meaning: {
        en: "Primary security is what the loan pays for, such as the crops (hypothecation). Collateral security is extra security like a mortgage of land.",
        hi: "प्राथमिक ज़मानत वह है जिसके लिए लोन लिया जा रहा है, जैसे फ़सल (हाइपोथिकेशन)। कोलैटरल ज़मानत अलग से दी जाने वाली ज़मानत है, जैसे ज़मीन गिरवी (मॉर्गेज)।"
      },
      write: {
        en: "Ask the branch what to write as primary security. RBI says banks must waive collateral security and margin for farm loans, including allied activities, up to ₹2 lakh per borrower (from 1 January 2025), and may waive collateral up to ₹3 lakh where loans against crop hypothecation have a tie-up for recovery. Above that, collateral depends on the bank's policy. The 2020 circular said a limit above the collateral-free level is sanctioned only after mortgage formalities are completed.",
        hi: "प्राथमिक ज़मानत में क्या लिखें, यह शाखा से पूछें। RBI के अनुसार 1 जनवरी 2025 से हर उधारकर्ता के ₹2 लाख तक के खेती लोन (सहायक कामों समेत) पर बैंक को कोलैटरल और मार्जिन नहीं माँगना है, और जहाँ फ़सल गिरवी वाले लोन की वसूली का टाई-अप हो वहाँ ₹3 लाख तक कोलैटरल छोड़ सकते हैं। इससे ऊपर कोलैटरल बैंक की नीति पर निर्भर है। 2020 के सर्कुलर में लिखा था कि बिना कोलैटरल वाली सीमा से ऊपर की रक़म गिरवी की औपचारिकता पूरी होने पर ही मंज़ूर होती है।"
      },
      changed: {
        en: "RBI circular of 6 December 2024: the collateral-free limit rose from ₹1.6 lakh to ₹2 lakh per borrower, to be applied by 1 January 2025. The 2020 circular and older forms still say ₹1.6 lakh. The RBI KCC Directions, 2026 keep ₹2 lakh and ₹3 lakh.",
        hi: "RBI का 6 दिसंबर 2024 का सर्कुलर: बिना कोलैटरल वाली सीमा हर उधारकर्ता के लिए ₹1.6 लाख से बढ़कर ₹2 लाख हुई, 1 जनवरी 2025 तक लागू करनी थी। 2020 के सर्कुलर और पुराने फॉर्म में अभी भी ₹1.6 लाख लिखा है। RBI के KCC निर्देश 2026 में ₹2 लाख और ₹3 लाख ही हैं।"
      },
      documents: { en: ["Land documents for mortgage, only if your limit is above the collateral-free level"], hi: ["गिरवी के लिए ज़मीन के काग़ज़, सिर्फ़ अगर सीमा बिना कोलैटरल वाली सीमा से ऊपर हो"] },
      mistakes: {
        en: ["Offering land mortgage for a loan under ₹2 lakh because you were not told it is not needed"],
        hi: ["₹2 लाख से कम के लोन के लिए ज़मीन गिरवी रख देना, क्योंकि किसी ने बताया नहीं कि ज़रूरत नहीं है"]
      }
    },
    {
      label: { en: "H. Declaration and Signature / Thumb impression of Borrowers", hi: "H. घोषणा और उधारकर्ताओं के हस्ताक्षर / अंगूठे का निशान" },
      quick: { en: "Read the declaration, then sign or give thumb impression", hi: "घोषणा पढ़ें, फिर हस्ताक्षर करें या अंगूठा लगाएँ" },
      meaning: {
        en: "You declare that everything is true, that you will follow the bank's terms and tell the bank if you acquire other assets during the loan, and that you have not taken a KCC from any other bank branch.",
        hi: "आप घोषणा करते हैं कि सारी जानकारी सही है, आप बैंक की शर्तें मानेंगे और लोन के दौरान कोई और संपत्ति लेने पर बैंक को बताएँगे, और आपने किसी दूसरी बैंक शाखा से KCC नहीं लिया है।"
      },
      write: {
        en: "Every borrower signs or gives a thumb impression. The form has no date line in this part, so ask the branch whether to write the date beside your signature.",
        hi: "हर उधारकर्ता हस्ताक्षर करे या अंगूठा लगाए। इस हिस्से में तारीख़ की लाइन नहीं है, इसलिए शाखा से पूछें कि हस्ताक्षर के पास तारीख़ लिखनी है या नहीं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Signing while holding a KCC at another bank", "Only one of the joint borrowers signing"],
        hi: ["दूसरे बैंक में KCC होते हुए हस्ताक्षर कर देना", "संयुक्त उधारकर्ताओं में से सिर्फ़ एक का हस्ताक्षर करना"]
      }
    },
    {
      label: { en: "A. For office use, and Acknowledgement", hi: "A. कार्यालय के इस्तेमाल के लिए, और पावती" },
      quick: { en: "Leave blank; get the signed acknowledgement with date", hi: "ख़ाली छोड़ें; तारीख़ के साथ हस्ताक्षर वाली पावती लें" },
      meaning: {
        en: "At the top the bank writes the application serial number and category (SF small farmer, MF marginal farmer, Others). At the bottom the bank officer signs an acknowledgement that your KCC application was received, with your name, residence and date.",
        hi: "ऊपर बैंक आवेदन का क्रम नंबर और श्रेणी (SF छोटे किसान, MF सीमांत किसान, अन्य) लिखता है। नीचे बैंक अधिकारी पावती पर हस्ताक्षर करते हैं कि आपका KCC आवेदन मिला, आपके नाम, पते और तारीख़ के साथ।"
      },
      write: {
        en: "Don't write in these parts. Ask the officer to fill and sign the acknowledgement and keep it. The 2020 circular says banks were told to issue the KCC within 14 days (two weeks) of receiving a completed application, and that IBA had waived processing, documentation, inspection and ledger folio charges for KCC loans up to ₹3 lakh. The RBI 2026 Directions leave charges to the bank's policy, so ask the branch about charges and the expected time.",
        hi: "इन हिस्सों में कुछ न लिखें। अधिकारी से पावती भरवाकर हस्ताक्षर करवाएँ और संभालकर रखें। 2020 के सर्कुलर के अनुसार बैंकों से कहा गया था कि पूरा आवेदन मिलने के 14 दिन (दो हफ़्ते) में KCC जारी करें, और IBA ने ₹3 लाख तक के KCC लोन पर प्रोसेसिंग, काग़ज़ी कार्रवाई, निरीक्षण और लेजर फ़ोलियो शुल्क माफ़ किए थे। RBI के 2026 निर्देशों में शुल्क बैंक की नीति पर छोड़ा गया है, इसलिए शुल्क और लगने वाला समय शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving without the signed acknowledgement"],
        hi: ["हस्ताक्षर वाली पावती लिए बिना लौट आना"]
      }
    }
  ]
});
