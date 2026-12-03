// Checked against these official documents (read 03-12-2026):
// 1. "Pradhan Mantri Jeevan Jyoti Bima Yojana - Consent-cum-Declaration Form" with "For Office Use" and
//    "Acknowledgement Slip cum Certificate of Insurance" (3 pages, PDF created 01-06-2022), linked as
//    "PMJJBY Application Form" on the JanSuraksha portal:
//    https://www.jansuraksha.in/assets/PDF/ApplicationForm_PMJJBY.pdf
// 2. Department of Financial Services (Ministry of Finance) PMJJBY page with the scheme FAQ
//    (https://financialservices.gov.in/pmjjby, posted 24 December 2025, "Last Updated On: 05.01.2026"):
//    cover, premium and pro-rata premium, age 18 to 50, one account only, 30-day lien period, cover year
//    1 June to 31 May, cover ends at age 55, joint accounts, NRIs.
// 3. PIB release "Three Jan Suraksha Schemes ... complete 11 years of providing social security cover"
//    (Ministry of Finance, 09 May 2026, PRID 2259251): premium Rs 436, Rs 2 lakh cover, 30-day lien period,
//    online enrolment through the Jan Suraksha portal.
// 4. DFS Annual Report 2022-23 (financialservices.gov.in/sites/default/files/2026-01/DFS-Annual-report-2022-23-Eng.pdf),
//    page 246: premium revised from Rs 330 to Rs 436 a year, with a grace period up to 30 June 2022 for
//    debiting the enhanced premium at the 2022 renewal.
// Every statement below comes from those documents. Anything they do not answer is left as "ask your bank".

window.FORMS.push({
  id: "pmjjby",
  verified: true,
  source: {
    title: "Department of Financial Services PMJJBY page and FAQ (updated 05.01.2026), with the PMJJBY Consent-cum-Declaration Form (June 2022) and PIB release of 09-05-2026",
    url: "https://financialservices.gov.in/pmjjby"
  },
  caution: {
    en: "This is the common model form from the JanSuraksha portal (made in June 2022, when the premium became Rs 436). Each bank or post office prints its own copy with its insurer's name, logo and master policy number, so your copy may look a little different. The premium of Rs 436 a year is confirmed by the Finance Ministry's FAQ (January 2026) and PIB (May 2026). Ask your bank if anything has changed since.",
    hi: "यह JanSuraksha पोर्टल का साझा मॉडल फॉर्म है (जून 2022 में बना, जब प्रीमियम 436 रुपये हुआ)। हर बैंक या डाकघर इसकी अपनी कॉपी छापता है, जिसमें बीमा कंपनी का नाम, लोगो और मास्टर पॉलिसी नंबर होता है, इसलिए आपकी कॉपी थोड़ी अलग दिख सकती है। 436 रुपये सालाना प्रीमियम की पुष्टि वित्त मंत्रालय के FAQ (जनवरी 2026) और PIB (मई 2026) से होती है। उसके बाद कुछ बदला हो तो अपने बैंक से पूछें।"
  },
  lastChecked: "2026-12-03",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "PMJJBY Life Insurance Form (Jeevan Jyoti Bima)", hi: "पीएमजेजेबीवाई जीवन बीमा फॉर्म (जीवन ज्योति बीमा)" },
  about: {
    en: "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) is a one-year life insurance cover, renewed every year, run through your bank or post office account. Rs 2 lakh is paid to your nominee if you die due to any cause. The premium is Rs 436 a year, taken from your account by auto-debit. Anyone aged 18 to 50 with an individual bank or post office account can join, through ONE account only. The cover year runs from 1 June to 31 May, and the cover ends at age 55. For the first 30 days after joining (lien period), death other than by accident is not covered. You fill this consent-cum-declaration form at your bank or post office branch; the PIB release says you can also enrol online through the Jan Suraksha portal. Keep the acknowledgement slip they give back.",
    hi: "प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY) एक साल का जीवन बीमा है, जो हर साल रिन्यू होता है और आपके बैंक या डाकघर खाते से चलता है। किसी भी कारण से मृत्यु होने पर आपके नॉमिनी को 2 लाख रुपये मिलते हैं। प्रीमियम 436 रुपये साल है, जो ऑटो-डेबिट से आपके खाते से कटता है। 18 से 50 साल का कोई भी व्यक्ति, जिसका बैंक या डाकघर में खाता है, जुड़ सकता है, लेकिन सिर्फ़ एक खाते से। बीमा साल 1 जून से 31 मई तक चलता है, और 55 साल की उम्र पर बीमा ख़त्म हो जाता है। जुड़ने के बाद पहले 30 दिन (लियन पीरियड) में दुर्घटना के अलावा किसी और कारण से मृत्यु पर पैसा नहीं मिलता। यह सहमति-सह-घोषणा फॉर्म अपनी बैंक या डाकघर ब्रांच में भरें; PIB के अनुसार Jan Suraksha पोर्टल से ऑनलाइन भी जुड़ सकते हैं। ब्रांच से मिली पावती पर्ची संभालकर रखें।"
  },

  fields: [
    {
      label: { en: "Name of Insurer, Bank / Post Office and Master Policy No. (top of page 1)", hi: "बीमा कंपनी, बैंक / डाकघर का नाम और मास्टर पॉलिसी नंबर (पेज 1 पर ऊपर)" },
      quick: { en: "Pre-printed by your bank; check the insurer's name", hi: "बैंक पहले से छापता है; बीमा कंपनी का नाम देख लें" },
      meaning: {
        en: "The top of the form has the insurer's name and logo, the bank or post office name and logo, and the Master Policy No. The first paragraph says you agree to join PMJJBY of that insurer, run by your bank or post office. A later line lets the bank send your details to that insurer.",
        hi: "फॉर्म के ऊपर बीमा कंपनी का नाम और लोगो, बैंक या डाकघर का नाम और लोगो, और मास्टर पॉलिसी नंबर होता है। पहले पैराग्राफ़ में आप उस बीमा कंपनी की PMJJBY में जुड़ने की सहमति देते हैं, जिसे आपका बैंक या डाकघर चलाता है। आगे की एक लाइन में आप बैंक को अपनी जानकारी उस बीमा कंपनी को भेजने की अनुमति देते हैं।"
      },
      write: {
        en: "Usually nothing. The form says the Master Policy No. is \"To be pre-printed\". The DFS FAQ says the scheme is run by LIC and other life insurers, and each bank or post office chooses its own insurer. If the insurer's name is blank on your copy, ask the branch to fill it.",
        hi: "आमतौर पर कुछ नहीं लिखना। फॉर्म पर लिखा है कि मास्टर पॉलिसी नंबर पहले से छपा होगा। DFS के FAQ के अनुसार यह योजना LIC और दूसरी जीवन बीमा कंपनियाँ चलाती हैं, और हर बैंक या डाकघर अपनी बीमा कंपनी ख़ुद चुनता है। आपकी कॉपी में बीमा कंपनी का नाम खाली हो, तो ब्रांच से भरवा लें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing your own name in the insurer's blank", "Using another bank's printed form at your branch"],
        hi: ["बीमा कंपनी वाली खाली जगह में अपना नाम लिख देना", "अपनी ब्रांच में किसी दूसरे बैंक का छपा फॉर्म देना"]
      }
    },
    {
      label: { en: "Premium amount \"Rs. ____\" and yearly auto-debit (#premium table)", hi: "प्रीमियम की रक़म \"Rs. ____\" और हर साल ऑटो-डेबिट (# प्रीमियम तालिका)" },
      quick: { en: "Rs 436, 342, 228 or 114, by joining month", hi: "जुड़ने के महीने के हिसाब से 436, 342, 228 या 114 रुपये" },
      meaning: {
        en: "You allow the branch to debit the first premium now, and then every year after 25 May and not later than 1 June, Rs 436 (or any revised amount they inform you of) to renew the cover.",
        hi: "आप ब्रांच को अभी पहला प्रीमियम काटने की अनुमति देते हैं, और फिर हर साल 25 मई के बाद और 1 जून से पहले, कवर रिन्यू करने के लिए 436 रुपये (या जो नई रक़म बताई जाए) काटने की।"
      },
      write: {
        en: "Write the amount for the month you join, from the table on the form: June, July, August Rs 436; September, October, November Rs 342; December, January, February Rs 228; March, April, May Rs 114. From the next 1 June the full Rs 436 is taken every year. Keep enough balance: the DFS FAQ says cover ends if the account is closed or has too little balance. The premium became Rs 436 (from Rs 330) at the June 2022 renewal (DFS Annual Report 2022-23), and is still Rs 436 per PIB (9 May 2026).",
        hi: "जिस महीने में जुड़ रहे हैं, उसकी रक़म फॉर्म की तालिका से लिखें: जून, जुलाई, अगस्त 436 रुपये; सितंबर, अक्टूबर, नवंबर 342 रुपये; दिसंबर, जनवरी, फ़रवरी 228 रुपये; मार्च, अप्रैल, मई 114 रुपये। अगली 1 जून से हर साल पूरे 436 रुपये कटेंगे। खाते में पैसे रखें: DFS के FAQ के अनुसार खाता बंद होने या बैलेंस कम होने पर बीमा ख़त्म हो जाता है। प्रीमियम जून 2022 के रिन्यूअल से 330 से बढ़कर 436 रुपये हुआ (DFS वार्षिक रिपोर्ट 2022-23), और PIB (9 मई 2026) के अनुसार अब भी 436 रुपये है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing Rs 436 when joining in, say, December (Rs 228 applies)", "Keeping too little balance around 25 May to 1 June, so the renewal fails"],
        hi: ["जैसे दिसंबर में जुड़ते समय 436 लिख देना (तब 228 रुपये लगते हैं)", "25 मई से 1 जून के आसपास खाते में कम पैसे रखना, जिससे रिन्यूअल न हो"]
      }
    },
    {
      label: { en: "One account only, and the 30-day lien period (declaration paragraphs)", hi: "सिर्फ़ एक खाता, और 30 दिन का लियन पीरियड (घोषणा वाले पैराग्राफ़)" },
      quick: { en: "Read: join through one account only; 30-day waiting", hi: "पढ़ें: सिर्फ़ एक खाते से जुड़ें; 30 दिन इंतज़ार" },
      meaning: {
        en: "You confirm you have not allowed any other bank or post office to debit PMJJBY premium. If you enrol more than once, the cover is still only Rs 2 lakh and the extra premium can be forfeited. You also accept that for the first 30 days after joining or re-joining (lien period), death other than by accident is not covered.",
        hi: "आप पुष्टि करते हैं कि आपने किसी दूसरे बैंक या डाकघर को PMJJBY का प्रीमियम काटने की अनुमति नहीं दी है। एक से ज़्यादा बार जुड़ने पर भी बीमा सिर्फ़ 2 लाख का रहेगा और ज़्यादा भरा प्रीमियम ज़ब्त हो सकता है। आप यह भी मानते हैं कि जुड़ने या दोबारा जुड़ने के पहले 30 दिन (लियन पीरियड) में दुर्घटना के अलावा किसी और कारण से मृत्यु पर दावा नहीं मिलेगा।"
      },
      write: {
        en: "Nothing to write; read these before you sign. If you already have PMJJBY through another bank, do not join again. The DFS FAQ says the cover runs 1 June to 31 May, and the risk starts from the date the premium is auto-debited.",
        hi: "कुछ नहीं लिखना; हस्ताक्षर से पहले इन्हें पढ़ लें। अगर किसी दूसरे बैंक से पहले से PMJJBY है, तो दोबारा न जुड़ें। DFS के FAQ के अनुसार बीमा 1 जून से 31 मई तक चलता है, और बीमा उस दिन से शुरू होता है जिस दिन प्रीमियम ऑटो-डेबिट होता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Joining from a second bank account (you pay twice but get Rs 2 lakh only)"],
        hi: ["दूसरे बैंक खाते से भी जुड़ जाना (पैसे दो बार कटेंगे पर बीमा 2 लाख ही रहेगा)"]
      }
    },
    {
      label: { en: "Name of the account holder** and Father's / husband's name**", hi: "खाताधारक का नाम** और पिता / पति का नाम**" },
      quick: { en: "Your name and father's/husband's name as in bank records", hi: "बैंक रिकॉर्ड जैसा अपना और पिता/पति का नाम" },
      meaning: {
        en: "Your name as the account holder, and your father's or husband's name. Boxes marked ** are checked by the bank official against the bank's records (or your KYC document).",
        hi: "खाताधारक के रूप में आपका नाम, और आपके पिता या पति का नाम। ** वाले खाने बैंक अधिकारी बैंक के रिकॉर्ड (या आपके KYC काग़ज़) से मिलाते हैं।"
      },
      write: {
        en: "Write your name exactly as it is in your bank or post office account. In a joint account, the DFS FAQ says every holder can join if eligible, each paying the premium; ask the branch whether each holder fills a separate form.",
        hi: "अपना नाम बिल्कुल वैसा लिखें जैसा बैंक या डाकघर खाते में है। DFS के FAQ के अनुसार संयुक्त खाते में हर योग्य खाताधारक अपना प्रीमियम देकर जुड़ सकता है; क्या हर खाताधारक अलग फॉर्म भरेगा, यह ब्रांच से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Spelling the name differently from the bank account"],
        hi: ["नाम की स्पेलिंग बैंक खाते से अलग लिखना"]
      }
    },
    {
      label: { en: "Address of the account holder, City / town / village, District, State, Pin Code", hi: "खाताधारक का पता, शहर / कस्बा / गाँव, ज़िला, राज्य, पिन कोड" },
      quick: { en: "Your full address with district, state and PIN", hi: "ज़िला, राज्य और पिन के साथ पूरा पता" },
      meaning: {
        en: "Your address, split into address, city/town/village, district, state and PIN code.",
        hi: "आपका पता, जो पता, शहर/कस्बा/गाँव, ज़िला, राज्य और पिन कोड में बँटा है।"
      },
      write: {
        en: "Write your present address. The form does not say it must match a document; if unsure, use the address in your bank records or ask the branch.",
        hi: "अपना अभी का पता लिखें। फॉर्म में यह नहीं लिखा कि पता किसी काग़ज़ से मिलना चाहिए; शक हो तो बैंक रिकॉर्ड वाला पता लिखें या ब्रांच से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the PIN code or district blank"],
        hi: ["पिन कोड या ज़िला खाली छोड़ना"]
      }
    },
    {
      label: { en: "Mobile number of account holder and E-mail Id**", hi: "खाताधारक का मोबाइल नंबर और ईमेल आईडी**" },
      quick: { en: "Your mobile number and email, if you have one", hi: "अपना मोबाइल नंबर, और ईमेल हो तो" },
      meaning: {
        en: "Your contact details. The mobile box is in the Pin Code row; the e-mail box is next to Date of birth.",
        hi: "आपसे संपर्क की जानकारी। मोबाइल का खाना पिन कोड वाली लाइन में है; ईमेल का खाना जन्म तिथि के बगल में है।"
      },
      write: {
        en: "Write a mobile number you use, preferably the one registered with the bank. The form gives no rule on whether e-mail is compulsory; if you have none, ask the branch what to write.",
        hi: "ऐसा मोबाइल नंबर लिखें जो आप चलाते हों, हो सके तो वही जो बैंक में दर्ज है। ईमेल ज़रूरी है या नहीं, फॉर्म में नहीं लिखा; ईमेल न हो तो ब्रांच से पूछें कि क्या लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing a parent's number without telling them"],
        hi: ["बिना बताए माता-पिता का नंबर लिख देना"]
      }
    },
    {
      label: { en: "Bank / Post office Account No.** and IFSC Code of Bank Branch**", hi: "बैंक / डाकघर खाता नंबर** और ब्रांच का IFSC कोड**" },
      quick: { en: "The one account the premium will be debited from", hi: "वही एक खाता जिससे प्रीमियम कटेगा" },
      meaning: {
        en: "The savings account from which the premium is auto-debited every year, and the IFSC of that branch.",
        hi: "वह बचत खाता जिससे हर साल प्रीमियम ऑटो-डेबिट होगा, और उस ब्रांच का IFSC।"
      },
      write: {
        en: "Copy the account number and IFSC from your passbook or cheque book. The DFS FAQ says institutional accounts are not eligible; NRIs with an eligible account at a branch in India can join, and any claim is paid only in Indian rupees.",
        hi: "खाता नंबर और IFSC पासबुक या चेक बुक से देखकर लिखें। DFS के FAQ के अनुसार संस्थाओं के खाते योग्य नहीं हैं; भारत की ब्रांच में योग्य खाते वाले NRI जुड़ सकते हैं, और दावे का पैसा सिर्फ़ भारतीय रुपये में मिलता है।"
      },
      documents: { en: ["Passbook or cheque book (to copy the account number and IFSC)"], hi: ["पासबुक या चेक बुक (खाता नंबर और IFSC देखने के लिए)"] },
      mistakes: {
        en: ["One wrong digit in the account number", "Giving an account that will be closed soon (cover stops when the account closes)"],
        hi: ["खाता नंबर का एक अंक भी ग़लत लिखना", "ऐसा खाता देना जो जल्दी बंद होने वाला है (खाता बंद होते ही बीमा रुक जाता है)"]
      }
    },
    {
      label: { en: "Name of the KYC document submitted and KYC Id number (and \"I hereby enclose a copy of my ...\")", hi: "जमा किए गए KYC काग़ज़ का नाम और KYC आईडी नंबर (और \"मैं ... की कॉपी लगा रहा/रही हूँ\")" },
      quick: { en: "e.g. Aadhaar, Voter ID, PAN; its number; attach copy", hi: "जैसे आधार, वोटर आईडी, पैन; उसका नंबर; कॉपी लगाएँ" },
      meaning: {
        en: "The identity document you give as KYC, and its number. Below the table you write the same document's name in \"I hereby enclose a copy of my ...\".",
        hi: "पहचान के लिए जो KYC काग़ज़ दे रहे हैं, उसका नाम और नंबर। तालिका के नीचे \"I hereby enclose a copy of my ...\" में उसी काग़ज़ का नाम लिखते हैं।"
      },
      write: {
        en: "The form accepts any one of: Aadhaar card, Electoral Photo Identity Card (EPIC / Voter ID), MGNREGA card, Driving Licence, PAN card or Passport. Write its name and number in both places and attach a copy. The bank official checks your details from bank records, or from this KYC document if the bank does not have them.",
        hi: "फॉर्म के अनुसार इनमें से कोई एक चलेगा: आधार कार्ड, वोटर आईडी (EPIC), मनरेगा कार्ड, ड्राइविंग लाइसेंस, पैन कार्ड या पासपोर्ट। दोनों जगह उसका नाम और नंबर लिखें और कॉपी लगाएँ। बैंक अधिकारी आपकी जानकारी बैंक रिकॉर्ड से मिलाते हैं, या बैंक के पास न हो तो इसी KYC काग़ज़ से।"
      },
      documents: {
        en: ["Copy of one KYC document: Aadhaar, Voter ID (EPIC), MGNREGA card, Driving Licence, PAN card or Passport"],
        hi: ["एक KYC काग़ज़ की कॉपी: आधार, वोटर आईडी (EPIC), मनरेगा कार्ड, ड्राइविंग लाइसेंस, पैन कार्ड या पासपोर्ट"]
      },
      mistakes: {
        en: ["Naming one document in the table and a different one in the \"enclose\" line", "Forgetting to attach the copy"],
        hi: ["तालिका में एक काग़ज़ और \"enclose\" वाली लाइन में दूसरा काग़ज़ लिखना", "कॉपी लगाना भूल जाना"]
      }
    },
    {
      label: { en: "PAN Number, if available** and AADHAAR Number, if available**", hi: "पैन नंबर, अगर हो** और आधार नंबर, अगर हो**" },
      quick: { en: "PAN and Aadhaar numbers, if you have them", hi: "पैन और आधार नंबर, अगर हों" },
      meaning: {
        en: "Your PAN and Aadhaar numbers. The form says \"if available\" for both.",
        hi: "आपका पैन और आधार नंबर। फॉर्म पर दोनों के साथ \"अगर हो\" लिखा है।"
      },
      write: {
        en: "Copy the numbers carefully from your cards. If you do not have one, leave it blank or ask the branch.",
        hi: "नंबर कार्ड से ध्यान से देखकर लिखें। कोई कार्ड न हो तो खाली छोड़ें या ब्रांच से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Mixing up digits of the 12-digit Aadhaar number"],
        hi: ["12 अंकों के आधार नंबर के अंक आगे-पीछे कर देना"]
      }
    },
    {
      label: { en: "Date of birth**", hi: "जन्म तिथि**" },
      quick: { en: "Your date of birth; you must be 18 to 50", hi: "आपकी जन्म तिथि; उम्र 18 से 50 होनी चाहिए" },
      meaning: {
        en: "Your date of birth. It decides whether you can join: the DFS FAQ allows joining only from 18 to 50 years.",
        hi: "आपकी जन्म तिथि। इसी से तय होता है कि आप जुड़ सकते हैं या नहीं: DFS के FAQ के अनुसार 18 से 50 साल की उम्र में ही जुड़ सकते हैं।"
      },
      write: {
        en: "Write the date as on your KYC document or bank records. If you join by 50 and keep renewing, the cover continues till age 55 (age nearest birthday), then ends.",
        hi: "जन्म तिथि वैसी ही लिखें जैसी KYC काग़ज़ या बैंक रिकॉर्ड में है। 50 साल तक जुड़कर हर साल रिन्यू करते रहें, तो बीमा 55 साल (नज़दीकी जन्मदिन के हिसाब से) तक चलता है, फिर ख़त्म हो जाता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Applying before your 18th birthday", "Date of birth different from your KYC document"],
        hi: ["18वें जन्मदिन से पहले आवेदन करना", "जन्म तिथि KYC काग़ज़ से अलग लिखना"]
      }
    },
    {
      label: { en: "Nominee: Name and address, Date of Birth, Relationship, Mobile number, Email id", hi: "नॉमिनी: नाम और पता, जन्म तिथि, रिश्ता, मोबाइल नंबर, ईमेल" },
      quick: { en: "Who gets Rs 2 lakh: name, address, DOB, relation, contact", hi: "2 लाख किसे मिलें: नाम, पता, जन्म तिथि, रिश्ता, संपर्क" },
      meaning: {
        en: "The person who will receive the Rs 2 lakh if you die. The DFS FAQ says the benefit is paid only to the nominee.",
        hi: "वह व्यक्ति जिसे आपकी मृत्यु पर 2 लाख रुपये मिलेंगे। DFS के FAQ के अनुसार पैसा सिर्फ़ नॉमिनी को मिलता है।"
      },
      write: {
        en: "Write the nominee's full name and address, date of birth, relationship to you (for example mother, father), and their mobile number and email. These are in three places in the table: the nominee row, and the left boxes of the last two rows.",
        hi: "नॉमिनी का पूरा नाम और पता, जन्म तिथि, आपसे रिश्ता (जैसे माँ, पिता), और उनका मोबाइल नंबर और ईमेल लिखें। ये तालिका में तीन जगह हैं: नॉमिनी वाली लाइन, और आख़िरी दो लाइनों के बाएँ खाने।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the nominee blank", "Not telling the nominee that they are your nominee"],
        hi: ["नॉमिनी खाली छोड़ देना", "नॉमिनी को यह न बताना कि वे आपके नॉमिनी हैं"]
      }
    },
    {
      label: { en: "Guardian / appointee (if nominee is minor): Name and address, Relationship with nominee, Mobile, Email", hi: "अभिभावक / अपॉइंटी (अगर नॉमिनी नाबालिग हो): नाम और पता, नॉमिनी से रिश्ता, मोबाइल, ईमेल" },
      quick: { en: "Only if nominee is under 18; else leave blank", hi: "सिर्फ़ तब जब नॉमिनी 18 से कम हो; वरना खाली" },
      meaning: {
        en: "If your nominee is a minor, an adult guardian (appointee) who will receive the money on the nominee's behalf.",
        hi: "अगर नॉमिनी नाबालिग है, तो एक बालिग अभिभावक (अपॉइंटी), जो नॉमिनी की ओर से पैसा लेगा।"
      },
      write: {
        en: "Fill this only if the nominee is a minor: the guardian's name and address, their relationship with the nominee, mobile and email (right boxes of the last two rows). The line below the table says \"Nominee being minor, his / her guardian is appointed as above\".",
        hi: "यह सिर्फ़ तब भरें जब नॉमिनी नाबालिग हो: अभिभावक का नाम और पता, नॉमिनी से उनका रिश्ता, मोबाइल और ईमेल (आख़िरी दो लाइनों के दाएँ खाने)। तालिका के नीचे लिखा है कि नॉमिनी नाबालिग होने पर ऊपर लिखे अभिभावक नियुक्त किए जाते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Naming a minor brother or sister as nominee and leaving the guardian blank"],
        hi: ["नाबालिग भाई-बहन को नॉमिनी बनाकर अभिभावक खाली छोड़ देना"]
      }
    },
    {
      label: { en: "Declaration, Date and Signature", hi: "घोषणा, तारीख़ और हस्ताक्षर" },
      quick: { en: "Read, then write the date and sign", hi: "पढ़कर तारीख़ लिखें और हस्ताक्षर करें" },
      meaning: {
        en: "You declare that everything is true, that it is the basis for your admission to the scheme, and that if anything is found untrue your membership will be treated as cancelled.",
        hi: "आप घोषणा करते हैं कि सारी जानकारी सही है, इसी के आधार पर आपको योजना में लिया जाएगा, और कुछ भी झूठ निकला तो आपकी सदस्यता रद्द मानी जाएगी।"
      },
      write: {
        en: "Write the date and sign as you sign for your bank account. The form does not say whether a thumb impression is accepted; ask the branch.",
        hi: "तारीख़ लिखें और वैसे ही हस्ताक्षर करें जैसे बैंक खाते में करते हैं। अंगूठे का निशान चलेगा या नहीं, फॉर्म में नहीं लिखा; ब्रांच से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Signature different from the one in bank records", "Forgetting the date"],
        hi: ["बैंक रिकॉर्ड से अलग हस्ताक्षर करना", "तारीख़ लिखना भूल जाना"]
      }
    },
    {
      label: { en: "Bank / Post Office official's check, and For Office Use (Agent / BC details)", hi: "बैंक / डाकघर अधिकारी की जाँच, और ऑफ़िस के लिए (एजेंट / BC की जानकारी)" },
      quick: { en: "Bank fills this; do not write here", hi: "यह बैंक भरेगा; यहाँ कुछ न लिखें" },
      meaning: {
        en: "The official confirms that your ** details and signature were checked with bank records (or your KYC document), then signs, dates and stamps it with the branch name and code. On page 3, \"For Office Use\" is for the name, code, bank account and signature of the agent or Banking Correspondent (BC) who enrolled you, if any.",
        hi: "अधिकारी पुष्टि करते हैं कि आपकी ** वाली जानकारी और हस्ताक्षर बैंक रिकॉर्ड (या KYC काग़ज़) से मिलाए गए, फिर हस्ताक्षर, तारीख़ और ब्रांच के नाम-कोड वाली मुहर लगाते हैं। पेज 3 पर \"For Office Use\" में उस एजेंट या बैंकिंग कॉरेस्पॉन्डेंट (BC) का नाम, कोड, बैंक खाता और हस्ताक्षर होते हैं जिसने आपको जोड़ा, अगर कोई हो।"
      },
      write: {
        en: "Leave it blank. If you join through a Banking Correspondent, they fill the office-use boxes.",
        hi: "खाली छोड़ें। अगर आप बैंकिंग कॉरेस्पॉन्डेंट के ज़रिए जुड़ रहे हैं, तो ऑफ़िस वाले खाने वे भरेंगे।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Filling the agent / BC boxes yourself"],
        hi: ["एजेंट / BC वाले खाने ख़ुद भर देना"]
      }
    },
    {
      label: { en: "Acknowledgement Slip cum Certificate of Insurance (tear-off)", hi: "पावती पर्ची सह बीमा प्रमाणपत्र (फाड़कर मिलने वाला हिस्सा)" },
      quick: { en: "Bank fills, signs and seals it; you keep it", hi: "बैंक भरकर मुहर लगाएगा; यह आप रखें" },
      meaning: {
        en: "The bottom part of page 3. The bank or post office acknowledges your form, with your name, account number, the insurer's name and the Master Policy No., and signs, dates and seals it. It works as your certificate of insurance.",
        hi: "पेज 3 का नीचे का हिस्सा। बैंक या डाकघर इसमें आपका नाम, खाता नंबर, बीमा कंपनी का नाम और मास्टर पॉलिसी नंबर लिखकर आपका फॉर्म मिलने की पावती देता है, और हस्ताक्षर, तारीख़ और मुहर लगाता है। यही आपका बीमा प्रमाणपत्र है।"
      },
      write: {
        en: "Do not fill it yourself. Ask the branch to complete, sign and seal it and give it to you. Keep it safely and tell your nominee where it is.",
        hi: "इसे ख़ुद न भरें। ब्रांच से इसे भरवाकर, हस्ताक्षर और मुहर लगवाकर ले लें। इसे संभालकर रखें और नॉमिनी को बताएँ कि यह कहाँ रखा है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the branch without the signed and sealed slip"],
        hi: ["हस्ताक्षर और मुहर वाली पर्ची लिए बिना ब्रांच से लौट आना"]
      }
    }
  ]
});
