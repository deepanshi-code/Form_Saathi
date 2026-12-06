// Checked against these official documents:
//   1. PFRDA circular PFRDA/2025/18/REG-POP/03 dated 17 October 2025, "Guidelines on Subscriber Onboarding in
//      National Pension System (NPS) and Revised Subscriber Registration Form (SRF)", 10 pages. Page 6 is
//      Annexure I, "National Pension System (NPS)-Subscriber Registration Form-Private Sector (For Common
//      Schemes/Multiple Scheme Framework-MSF)"; page 7 has its instructions (section 9) and the FATCA/CRS
//      Annexure I; page 9-10 the quick digital onboarding steps (Annexure III):
//      https://pfrda.org.in/documents/33652/154928/Quick+NPS+Digital+Onboarding+Circular.pdf
//      (PFRDA's Forms page, read 06-12-2026, lists no newer subscriber registration form.)
//   2. PFRDA circular PFRDA/2026/47/REG-PF/10 dated 28.08.2026, "Standardised framework for classification and
//      presentation of Schemes under the NPS" (scheme types, Active Choice limits, change of scheme):
//      https://pfrda.org.in/documents/33652/154008/Standardised+framework+for+classification+and+presentation+of+Schemes+under+the+NPS.pdf
//      (the PFRDA web page lists it as PFRDA/2026/48/REG-PF/10; an amendment dated 02-11-2026 is listed there
//      but was not read).
//   3. PFRDA circular PFRDA/2026/46/REG-POP/08 dated 28.08.2026, "Charge structure applicable to PoPs for All
//      Schemes under NPS and NPS Lite" (PoP charges, minimum contribution), and PFRDA/2026/53/REG-POP/09 dated
//      26.10.2026 moving its start date to 01.12.2026:
//      https://www.pfrda.org.in/documents/33652/154928/2026-53-REG-POP-09+E+Signed.pdf
//   4. PFRDA "NPS All Citizen Model" page (eligibility, Tier I / Tier II), read 06-12-2026:
//      https://pfrda.org.in/schemes/national-pension-system/nps-for-all-citizen-models
//   5. PFRDA NPS Vatsalya FAQs (what happens at age 18), read 06-12-2026:
//      https://www.pfrda.org.in/web/pfrda/w/faqs/nps-vatsalya
//   6. PFRDA Unified Pension Scheme page (UPS is only for Central Government employees covered under NPS):
//      https://pfrda.org.in/schemes/national-pension-system/unified-pension-scheme
// Every statement below comes from those documents. If something is not stated in them, the guide says
// "ask the PoP (bank or office where you open the account)" instead of guessing.

window.FORMS.push({
  id: "nps-registration",
  verified: true,
  source: {
    title: "NPS Subscriber Registration Form-Private Sector (Common Schemes/MSF), Annexure I to PFRDA circular PFRDA/2025/18/REG-POP/03 dated 17-10-2025",
    url: "https://pfrda.org.in/documents/33652/154928/Quick+NPS+Digital+Onboarding+Circular.pdf"
  },
  caution: {
    en: "This is the newest official paper form (October 2025). Some words on it are already old: PFRDA's circular of 28-08-2026 replaced the name \"Common Scheme\" with \"Lifecycle based Schemes\" and \"Active Choice\", and puts all MSF schemes under one type called MSF. The boxes are the same, but your PoP (the bank or office where you open the account) may give you a newer printed form or ask you to apply online. Use the form they give you. Under the Income-tax Rules 2026 (from 1 April 2026), Form 60 is now Form 97; the form still says Form 60.",
    hi: "यह सबसे नया आधिकारिक कागज़ी फॉर्म (अक्टूबर 2025) है। इसके कुछ शब्द अब पुराने हो गए हैं: PFRDA के 28-08-2026 के सर्कुलर ने \"Common Scheme\" नाम की जगह \"Lifecycle based Schemes\" और \"Active Choice\" कर दिया है, और सभी MSF स्कीमों को एक ही प्रकार \"MSF\" में रखा है। खाने वही हैं, पर आपका PoP (वह बैंक या दफ़्तर जहाँ खाता खोल रहे हैं) नया छपा फॉर्म दे सकता है या ऑनलाइन आवेदन करने को कह सकता है। जो फॉर्म वे दें, वही भरें। आयकर नियम 2026 (1 अप्रैल 2026 से) में Form 60 अब Form 97 है; फॉर्म पर अभी भी Form 60 लिखा है।"
  },
  lastChecked: "2026-12-06",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "NPS Account Opening Form (All Citizen)", hi: "NPS खाता खोलने का फॉर्म (ऑल सिटीज़न)" },
  about: {
    en: "The National Pension System (NPS) is a voluntary pension savings scheme regulated by PFRDA. This form opens a new NPS account for an individual under the All Citizen model (the same form is used for the Corporate model). PFRDA's All Citizen page says you can join if you are an Indian citizen (resident or non-resident) or OCI aged 18 to 85; you cannot open an account for someone else. You get a PRAN (Permanent Retirement Account Number). Tier I is the main pension account, with tax benefits and withdrawal rules. Tier II is optional, needs an active Tier I, has no withdrawal restrictions and no tax benefit; NRIs and OCIs cannot open Tier II. As per PFRDA's circular of 28-08-2026, the minimum contribution is Rs 250 when you open the account and Rs 10 for each later contribution. PoP charges from 01-12-2026 (circular of 26-10-2026): a one-time onboarding charge of Rs 200 per PRAN (Rs 100 may apply for fully digital onboarding) and 0.20% a year of your money, plus GST; if you open and pay through eNPS (NPS Trust website) you pay no PoP charges. You can fill this paper form at a PoP, or apply online. The form has 4 parts for you: section 1 always; section 2 only if you do not give a CKYC number or savings account number (or do not give consent); section 3 if you give CKYC but no bank account, or neither; section 4 always. NPS Vatsalya (for children) and the Unified Pension Scheme (only for Central Government employees) are different and are not opened with this form.",
    hi: "नेशनल पेंशन सिस्टम (NPS) एक अपनी मर्ज़ी की पेंशन बचत योजना है, जिसे PFRDA नियंत्रित करता है। यह फॉर्म ऑल सिटीज़न मॉडल में किसी व्यक्ति का नया NPS खाता खोलता है (कॉर्पोरेट मॉडल में भी यही फॉर्म चलता है)। PFRDA के ऑल सिटीज़न पेज के अनुसार 18 से 85 साल का भारतीय नागरिक (भारत में या विदेश में रहने वाला) या OCI जुड़ सकता है; किसी और के नाम पर खाता नहीं खोल सकते। आपको PRAN (परमानेंट रिटायरमेंट अकाउंट नंबर) मिलता है। Tier I मुख्य पेंशन खाता है, जिसमें टैक्स छूट और निकासी के नियम हैं। Tier II ऐच्छिक है, इसके लिए चालू Tier I चाहिए, इसमें निकासी पर रोक नहीं और टैक्स छूट नहीं; NRI और OCI Tier II नहीं खोल सकते। PFRDA के 28-08-2026 के सर्कुलर के अनुसार खाता खोलते समय कम से कम ₹250 और बाद में हर बार कम से कम ₹10 जमा करने हैं। 01-12-2026 से PoP शुल्क (26-10-2026 का सर्कुलर): हर PRAN पर एक बार ₹200 (पूरी तरह डिजिटल तरीके से खुलने पर ₹100 हो सकता है) और आपकी जमा रकम का सालाना 0.20%, साथ में GST; eNPS (NPS ट्रस्ट की वेबसाइट) से खाता खोलकर वहीं से पैसे जमा करें तो PoP शुल्क नहीं लगता। यह कागज़ी फॉर्म PoP पर भरें, या ऑनलाइन आवेदन करें। फॉर्म में आपके लिए 4 हिस्से हैं: हिस्सा 1 हमेशा; हिस्सा 2 तभी जब CKYC नंबर या बचत खाता नंबर न दें (या सहमति न दें); हिस्सा 3 तब जब CKYC दें पर बैंक खाता नहीं, या दोनों में से कुछ न दें; हिस्सा 4 हमेशा। NPS वात्सल्य (बच्चों के लिए) और यूनिफ़ाइड पेंशन स्कीम (सिर्फ़ केंद्र सरकार के कर्मचारियों के लिए) अलग हैं और इस फॉर्म से नहीं खुलतीं।"
  },

  fields: [
    {
      label: { en: "Section 1: CKYC Identifier, Savings Account No., RA / Pension Agent Code, category, PRAN card, email", hi: "हिस्सा 1: CKYC नंबर, बचत खाता नंबर, RA / पेंशन एजेंट कोड, श्रेणी, PRAN कार्ड, ईमेल" },
      quick: { en: "CKYC number or same-bank account; tick All Citizen; choose PRAN card", hi: "CKYC नंबर या उसी बैंक का खाता; All Citizen और PRAN कार्ड चुनें" },
      meaning: {
        en: "CKYC Identifier is your 14-digit Central KYC number. Savings Account No. is your account in the same bank that is the PoP. RA Code and Pension Agent Code are for the agent or staff helping you. Category is Corporate or All Citizen. PRAN CARD is the type of card you want: ePRAN or physical PRAN, in Hindi or English. Email is optional.",
        hi: "CKYC Identifier आपका 14 अंकों का सेंट्रल KYC नंबर है। बचत खाता नंबर उसी बैंक का होना चाहिए जो PoP है। RA कोड और पेंशन एजेंट कोड मदद करने वाले एजेंट या कर्मचारी के लिए हैं। श्रेणी में Corporate या All Citizen है। PRAN CARD में चुनें कि कार्ड कैसा चाहिए: ePRAN या छपा हुआ PRAN, हिंदी या अंग्रेज़ी में। ईमेल ज़रूरी नहीं।"
      },
      write: {
        en: "If you have a CKYC number, write it; the PoP can then fetch your KYC details with your consent and you need not give KYC documents. If you do not know it, the instructions say you can see it on ckycindia.in (kyc/getkyccard), give a missed call to 7799022129, or use DigiLocker. Or write your savings account number if you have an account in that same bank. Both are optional. For a personal account tick \"All Citizen\". Tick one PRAN card option; the instructions say the card is issued as per the applicable charges, so ask the PoP. Leave RA Code and Pension Agent Code for the PoP unless an agent gives you a code. Write your email if you have one.",
        hi: "CKYC नंबर है तो लिखें; तब PoP आपकी सहमति से KYC जानकारी निकाल सकता है और KYC के कागज़ नहीं देने पड़ते। नंबर याद नहीं है तो निर्देशों के अनुसार ckycindia.in (kyc/getkyccard) पर देखें, 7799022129 पर मिस्ड कॉल दें, या DigiLocker में देखें। या अगर उसी बैंक में खाता है तो बचत खाता नंबर लिखें। दोनों ज़रूरी नहीं। अपने लिए खाता खोल रहे हैं तो \"All Citizen\" पर टिक करें। PRAN कार्ड का एक विकल्प टिक करें; निर्देशों के अनुसार कार्ड लागू शुल्क के हिसाब से मिलता है, इसलिए PoP से पूछें। RA कोड और पेंशन एजेंट कोड PoP के लिए छोड़ दें, जब तक एजेंट कोड न दे। ईमेल हो तो लिखें।"
      },
      documents: { en: ["CKYC number (optional)", "Savings account details of the same bank (optional)"], hi: ["CKYC नंबर (ज़रूरी नहीं)", "उसी बैंक के बचत खाते की जानकारी (ज़रूरी नहीं)"] },
      mistakes: {
        en: ["Ticking Corporate when you are opening a personal account", "Writing an account number of a different bank", "Ticking more than one PRAN card option"],
        hi: ["अपना निजी खाता खोलते समय Corporate पर टिक करना", "किसी दूसरे बैंक का खाता नंबर लिखना", "PRAN कार्ड के एक से ज़्यादा विकल्प टिक करना"]
      }
    },
    {
      label: { en: "Applicant's Name (First, Middle, Last)", hi: "आवेदक का नाम (पहला, बीच का, आख़िरी)" },
      quick: { en: "Your name as on your ID, one letter per box", hi: "पहचान पत्र जैसा नाम, हर डिब्बे में एक अक्षर" },
      meaning: {
        en: "Your full name split into First, Middle and Last name. Section 2 is mandatory only if you did not give a CKYC number or savings account number, or did not give consent.",
        hi: "आपका पूरा नाम, पहला, बीच का और आख़िरी नाम में बँटा हुआ। हिस्सा 2 तभी ज़रूरी है जब आपने CKYC नंबर या बचत खाता नंबर न दिया हो, या सहमति न दी हो।"
      },
      write: {
        en: "Write your name one letter per box, the same way as on the ID document (OVD) you give. Leave Middle blank if you have no middle name.",
        hi: "हर डिब्बे में एक अक्षर लिखें, ठीक वैसे जैसे आपके दिए पहचान दस्तावेज़ (OVD) पर है। बीच का नाम नहीं है तो वह खाना खाली छोड़ें।"
      },
      documents: { en: ["Your ID document (OVD)"], hi: ["आपका पहचान दस्तावेज़ (OVD)"] },
      mistakes: {
        en: ["Spelling the name differently from Aadhaar, PAN or passport", "Writing a nickname"],
        hi: ["आधार, PAN या पासपोर्ट से अलग स्पेलिंग लिखना", "घर का नाम लिखना"]
      }
    },
    {
      label: { en: "Name of the Father or Spouse, and Name of the Mother", hi: "पिता या पति/पत्नी का नाम, और माँ का नाम" },
      quick: { en: "Tick Father or Spouse, write that name; then mother's name", hi: "Father या Spouse टिक करें, नाम लिखें; फिर माँ का नाम" },
      meaning: {
        en: "The first line is for your father's or your spouse's name; you tick which one. The second line is your mother's name.",
        hi: "पहली लाइन पिता या पति/पत्नी के नाम के लिए है; किसका नाम लिख रहे हैं, वह टिक करें। दूसरी लाइन माँ के नाम के लिए है।"
      },
      write: {
        en: "Tick \"Father\" or \"Spouse\" and write that person's First, Middle and Last name. Write your mother's name on the next line. If you are unmarried, use your father's name.",
        hi: "\"Father\" या \"Spouse\" टिक करें और उनका पहला, बीच का और आख़िरी नाम लिखें। अगली लाइन में माँ का नाम लिखें। अविवाहित हैं तो पिता का नाम लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing a name without ticking Father or Spouse", "Ticking both boxes"],
        hi: ["Father या Spouse टिक किए बिना नाम लिखना", "दोनों खानों पर टिक करना"]
      }
    },
    {
      label: { en: "Date of Birth, Gender and Nationality", hi: "जन्म तिथि, लिंग और राष्ट्रीयता" },
      quick: { en: "DOB as ddmmyyyy; tick gender; write Indian", hi: "जन्म तिथि ddmmyyyy में; लिंग टिक करें; Indian लिखें" },
      meaning: {
        en: "Your date of birth in day, month, year boxes, your gender (Male, Female, Transgender) and your nationality.",
        hi: "दिन, महीना, साल वाले डिब्बों में आपकी जन्म तिथि, आपका लिंग (पुरुष, महिला, ट्रांसजेंडर) और आपकी राष्ट्रीयता।"
      },
      write: {
        en: "Write the date as on your ID, for example 05092008 for 5 September 2008. You must be between 18 and 85 years old (PFRDA All Citizen page). Tick one gender. Write your nationality, for example Indian.",
        hi: "पहचान पत्र जैसी तारीख़ लिखें, जैसे 5 सितंबर 2008 के लिए 05092008। PFRDA के ऑल सिटीज़न पेज के अनुसार उम्र 18 से 85 साल के बीच होनी चाहिए। एक लिंग टिक करें। राष्ट्रीयता लिखें, जैसे Indian।"
      },
      documents: { en: ["ID document showing date of birth"], hi: ["जन्म तिथि वाला पहचान दस्तावेज़"] },
      mistakes: {
        en: ["Writing month first (mmdd) instead of ddmm", "Applying before your 18th birthday"],
        hi: ["ddmm की जगह पहले महीना (mmdd) लिखना", "18 साल पूरे होने से पहले आवेदन करना"]
      }
    },
    {
      label: { en: "Address (Line 1, Line 2, City, District, State, PIN)", hi: "पता (लाइन 1, लाइन 2, शहर, ज़िला, राज्य, पिन)" },
      quick: { en: "Address exactly as on your address proof (OVD)", hi: "पता बिल्कुल पते के प्रमाण (OVD) जैसा" },
      meaning: {
        en: "Your address, split into two lines, City, District, State and PIN code.",
        hi: "आपका पता, दो लाइनों, शहर, ज़िला, राज्य और पिन कोड में बँटा हुआ।"
      },
      write: {
        en: "Write the address as on the OVD you give for address. If that OVD does not show your current address, the instructions allow some documents (for example a utility bill not older than two months, or a bank or post office passbook) as proof of address for a limited time, but you must give an OVD with the current address within three months.",
        hi: "पता वैसा लिखें जैसा पते के लिए दिए OVD पर है। अगर उस OVD पर आपका अभी का पता नहीं है, तो निर्देशों के अनुसार कुछ कागज़ (जैसे दो महीने से पुराना न हो ऐसा बिजली-पानी-फ़ोन का बिल, या बैंक या डाकघर की पासबुक) कुछ समय के लिए पते के प्रमाण चल सकते हैं, पर तीन महीने के अंदर नए पते वाला OVD देना होगा।"
      },
      documents: { en: ["Address proof (OVD)"], hi: ["पते का प्रमाण (OVD)"] },
      mistakes: {
        en: ["Missing the PIN code", "Writing a different address from the proof"],
        hi: ["पिन कोड छोड़ देना", "प्रमाण से अलग पता लिखना"]
      }
    },
    {
      label: { en: "PAN or Form 60", hi: "PAN या Form 60" },
      quick: { en: "Tick PAN and write it; else tick Form 60/97", hi: "PAN टिक करके लिखें; नहीं तो Form 60/97 टिक करें" },
      meaning: {
        en: "Your PAN, or a tick for Form 60 if you have no PAN. The form says giving PAN or Form 60 is mandatory.",
        hi: "आपका PAN, या PAN नहीं है तो Form 60 का टिक। फॉर्म पर लिखा है कि PAN या Form 60 देना ज़रूरी है।"
      },
      write: {
        en: "If you have a PAN, tick the PAN box and write the 10-character PAN. If you do not have a PAN, tick Form 60 and attach the form. From 1 April 2026 the Income-tax Rules 2026 replaced Form 60 with Form 97, so ask the PoP which form to attach.",
        hi: "PAN है तो PAN वाला खाना टिक करें और 10 अक्षरों वाला PAN लिखें। PAN नहीं है तो Form 60 टिक करें और फॉर्म लगाएँ। 1 अप्रैल 2026 से आयकर नियम 2026 में Form 60 की जगह Form 97 आया है, इसलिए PoP से पूछें कि कौन सा फॉर्म लगाना है।"
      },
      documents: { en: ["PAN card", "or Form 60 / Form 97 if you have no PAN"], hi: ["PAN कार्ड", "या PAN नहीं है तो Form 60 / Form 97"] },
      mistakes: {
        en: ["Leaving both PAN and Form 60 empty", "Mixing up 0 (zero) and O in the PAN"],
        hi: ["PAN और Form 60 दोनों खाली छोड़ना", "PAN में 0 (शून्य) और O में गड़बड़ करना"]
      },
      changed: {
        en: "Changed: under the Income-tax Rules 2026, from 1 April 2026 Form 60 is replaced by Form 97. This form, printed in October 2025, still says Form 60.",
        hi: "बदलाव: आयकर नियम 2026 के तहत 1 अप्रैल 2026 से Form 60 की जगह Form 97 है। अक्टूबर 2025 में छपे इस फॉर्म पर अभी भी Form 60 लिखा है।"
      }
    },
    {
      label: { en: "Mobile", hi: "मोबाइल" },
      quick: { en: "Your own 10-digit mobile after 91", hi: "91 के बाद अपना 10 अंकों का मोबाइल नंबर" },
      meaning: {
        en: "Your mobile number. The boxes already start with 91, the India code.",
        hi: "आपका मोबाइल नंबर। डिब्बों में पहले से 91 (भारत का कोड) छपा है।"
      },
      write: {
        en: "Write your own 10-digit mobile number after 91. Messages about your NPS account come on it. After the account opens you can add an alternate number online or with the S2 form.",
        hi: "91 के बाद अपना 10 अंकों का मोबाइल नंबर लिखें। NPS खाते के संदेश इसी पर आएँगे। खाता खुलने के बाद दूसरा नंबर ऑनलाइन या S2 फॉर्म से जोड़ सकते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing a parent's number that you do not use", "Writing 0 or +91 again before the number"],
        hi: ["माता-पिता का ऐसा नंबर लिखना जो आप इस्तेमाल नहीं करते", "नंबर से पहले फिर से 0 या +91 लिखना"]
      }
    },
    {
      label: { en: "Type of OVD (For Identity) and (For Address), OVD number, Expiry Date", hi: "OVD का प्रकार (पहचान के लिए) और (पते के लिए), OVD नंबर, समाप्ति तिथि" },
      quick: { en: "Name the ID and address documents, their numbers, expiry", hi: "पहचान और पते के कागज़ का नाम, नंबर, समाप्ति तिथि" },
      meaning: {
        en: "OVD means Officially Valid Document. The instructions list: Passport, Voter ID, Driving Licence, Aadhaar, NREGA Job Card and National Population Register (NPR) letter. You name one for identity and one for address.",
        hi: "OVD का मतलब है आधिकारिक रूप से मान्य दस्तावेज़। निर्देशों में ये हैं: पासपोर्ट, वोटर ID, ड्राइविंग लाइसेंस, आधार, नरेगा जॉब कार्ड और राष्ट्रीय जनसंख्या रजिस्टर (NPR) का पत्र। एक पहचान के लिए और एक पते के लिए लिखें।"
      },
      write: {
        en: "In each line write the type of document (for example Aadhaar or Passport), its number, and the expiry date as ddmmyyyy if it has one (passport, driving licence). The same document can be used for both if it shows your current address. The PoP checks the original and keeps a copy.",
        hi: "हर लाइन में दस्तावेज़ का प्रकार (जैसे आधार या पासपोर्ट), उसका नंबर, और अगर समाप्ति तिथि है (पासपोर्ट, ड्राइविंग लाइसेंस) तो ddmmyyyy में लिखें। अगर एक ही दस्तावेज़ पर आपका अभी का पता है तो वही दोनों के लिए चल सकता है। PoP असली दस्तावेज़ देखकर कॉपी रखता है।"
      },
      documents: { en: ["Original OVD and a copy (Passport, Voter ID, Driving Licence, Aadhaar, NREGA Job Card or NPR letter)"], hi: ["असली OVD और उसकी कॉपी (पासपोर्ट, वोटर ID, ड्राइविंग लाइसेंस, आधार, नरेगा जॉब कार्ड या NPR पत्र)"] },
      mistakes: {
        en: ["Giving an expired passport or driving licence", "Writing PAN as an OVD; PAN is not in the OVD list"],
        hi: ["ख़त्म हो चुका पासपोर्ट या ड्राइविंग लाइसेंस देना", "PAN को OVD में लिखना; PAN OVD की सूची में नहीं है"]
      }
    },
    {
      label: { en: "Section 3: Annual Income Range and Occupation", hi: "हिस्सा 3: सालाना आय सीमा और पेशा" },
      quick: { en: "Tick one income range and one occupation", hi: "एक आय सीमा और एक पेशा टिक करें" },
      meaning: {
        en: "Your yearly income range (Below 1 lakh up to Above 1 crore) and your occupation (Salaried or Pensioners, Self-Employed, Minors/Student/Homemakers, Other Salaried Employees, Business person, Professionals, Others). Fill this if you gave a CKYC number but not a savings account, or if you gave neither.",
        hi: "आपकी सालाना आय की सीमा (1 लाख से कम से लेकर 1 करोड़ से ज़्यादा तक) और आपका पेशा (नौकरी या पेंशन, स्वरोज़गार, नाबालिग/छात्र/गृहिणी, अन्य नौकरीपेशा, व्यापारी, प्रोफ़ेशनल, अन्य)। यह तब भरें जब आपने CKYC नंबर दिया हो पर बचत खाता नहीं, या दोनों में से कुछ न दिया हो।"
      },
      write: {
        en: "Tick one income box and one occupation box. A student with no income usually ticks \"Below 1 lakh\" and \"Minors/Student/Homemakers\".",
        hi: "आय का एक खाना और पेशे का एक खाना टिक करें। बिना आमदनी वाला छात्र आमतौर पर \"Below 1 lakh\" और \"Minors/Student/Homemakers\" टिक करता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking family income instead of your own", "Leaving it blank when you gave only a CKYC number"],
        hi: ["अपनी जगह परिवार की आय टिक करना", "सिर्फ़ CKYC नंबर देने पर भी यह खाली छोड़ना"]
      }
    },
    {
      label: { en: "Section 4: Disability, Place and Country of Birth, Politically Exposed Person, Marital Status", hi: "हिस्सा 4: दिव्यांगता, जन्म स्थान और देश, राजनीतिक रूप से जुड़े व्यक्ति, वैवाहिक स्थिति" },
      quick: { en: "Disability only if any; birthplace; PEP tick if applicable; marital status", hi: "दिव्यांगता हो तो; जन्म स्थान; PEP हो तो टिक; वैवाहिक स्थिति" },
      meaning: {
        en: "Section 4 must be filled by everyone. Type of Disability and % of Disability only if it applies. Place of Birth and Country of Birth. A tick if you are a Politically Exposed Person (PEP) or related to one; PEP has the meaning given in the PML Rules. Marital status: Unmarried, Married, Widowed, Divorced or Others.",
        hi: "हिस्सा 4 सबको भरना है। दिव्यांगता का प्रकार और प्रतिशत सिर्फ़ तब लिखें जब लागू हो। जन्म स्थान और जन्म का देश। अगर आप राजनीतिक रूप से जुड़े व्यक्ति (PEP) हैं या उनके रिश्तेदार हैं तो टिक करें; PEP का मतलब PML नियमों में दिया है। वैवाहिक स्थिति: अविवाहित, विवाहित, विधवा/विधुर, तलाक़शुदा या अन्य।"
      },
      write: {
        en: "Write disability type and percentage only if you have a disability. Write your place of birth (city or town) and country of birth. Tick a PEP box only if it applies to you; otherwise leave both empty. Tick one marital status.",
        hi: "दिव्यांगता है तभी उसका प्रकार और प्रतिशत लिखें। जन्म का शहर या कस्बा और देश लिखें। PEP वाला खाना तभी टिक करें जब आप पर लागू हो; वरना दोनों खाली छोड़ें। एक वैवाहिक स्थिति टिक करें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing your current city instead of your place of birth", "Ticking a PEP box without checking what PEP means"],
        hi: ["जन्म स्थान की जगह अभी का शहर लिखना", "PEP का मतलब जाने बिना उसका खाना टिक कर देना"]
      }
    },
    {
      label: { en: "Nominee, Relationship with the Nominee, Age / Date of Birth, Guardian's Name", hi: "नॉमिनी, नॉमिनी से रिश्ता, उम्र / जन्म तिथि, अभिभावक का नाम" },
      quick: { en: "One nominee's name, relation, age; guardian if minor", hi: "एक नॉमिनी का नाम, रिश्ता, उम्र; नाबालिग हो तो अभिभावक" },
      meaning: {
        en: "The person who gets your NPS money if you die. On this form you can give only one nominee. Date of Birth is needed if the nominee is a minor, and then the Guardian's Name is mandatory.",
        hi: "वह व्यक्ति जिसे आपकी मृत्यु होने पर NPS का पैसा मिलेगा। इस फॉर्म में सिर्फ़ एक नॉमिनी दे सकते हैं। नॉमिनी नाबालिग हो तो जन्म तिथि लिखनी है, और तब अभिभावक का नाम ज़रूरी है।"
      },
      write: {
        en: "Write the nominee's First, Middle and Last name, your relationship (for example Mother) and their age. If the nominee is under 18, write their date of birth and a guardian's name. After the account opens you can add up to three nominees or change them; the instructions say a fresh nomination must be made after your marriage.",
        hi: "नॉमिनी का पहला, बीच का और आख़िरी नाम, आपसे रिश्ता (जैसे माँ) और उम्र लिखें। नॉमिनी 18 साल से कम है तो उसकी जन्म तिथि और अभिभावक का नाम लिखें। खाता खुलने के बाद तीन तक नॉमिनी जोड़ या बदल सकते हैं; निर्देशों के अनुसार शादी के बाद नया नॉमिनेशन करना होगा।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the nominee blank", "Not giving a guardian for a minor nominee"],
        hi: ["नॉमिनी का खाना खाली छोड़ना", "नाबालिग नॉमिनी के लिए अभिभावक न लिखना"]
      }
    },
    {
      label: { en: "Central Recordkeeping Agency, Pension Fund for Tier-I, Common Scheme for Tier-I (Active / Auto)", hi: "सेंट्रल रिकॉर्डकीपिंग एजेंसी, Tier-I का पेंशन फ़ंड, Tier-I की स्कीम (Active / Auto)" },
      quick: { en: "Choose CRA, one pension fund, and Active or one Life Cycle", hi: "CRA, एक पेंशन फ़ंड, और Active या एक Life Cycle चुनें" },
      meaning: {
        en: "The CRA (Central Recordkeeping Agency) keeps your account records. The Pension Fund invests your money. Then choose how it is invested: Active, where you split it yourself among E (equity, up to 75% for Tier I), C (corporate bonds, up to 100%), G (government securities, up to 100%) and A (shown on the form up to 5%), totalling 100%; or Auto, one Life Cycle option (25-Low, 50-Moderate, 75-High, Aggressive) where the equity share goes down with age.",
        hi: "CRA (सेंट्रल रिकॉर्डकीपिंग एजेंसी) आपके खाते का रिकॉर्ड रखती है। पेंशन फ़ंड आपका पैसा निवेश करता है। फिर चुनें कि पैसा कैसे लगे: Active, जिसमें आप खुद E (शेयर, Tier I में 75% तक), C (कंपनी बॉन्ड, 100% तक), G (सरकारी प्रतिभूति, 100% तक) और A (फॉर्म पर 5% तक) में बाँटते हैं, कुल 100%; या Auto, एक Life Cycle विकल्प (25-Low, 50-Moderate, 75-High, Aggressive), जिसमें उम्र बढ़ने के साथ शेयर का हिस्सा घटता है।"
      },
      write: {
        en: "Write the name of the CRA and the Pension Fund you choose; the instructions say you can get the list from the PoP. Then either write percentages under Active that add up to 100, or tick one Life Cycle option under Auto, not both. PFRDA's 28-08-2026 circular lists only E, C and G for Active Choice, so ask the PoP whether A can still be chosen. You can change the pension fund or scheme later, up to two requests per account in a financial year (same circular).",
        hi: "जो CRA और पेंशन फ़ंड चुनें, उनका नाम लिखें; निर्देशों के अनुसार सूची PoP से मिलती है। फिर या तो Active में ऐसे प्रतिशत लिखें जिनका जोड़ 100 हो, या Auto में एक Life Cycle विकल्प टिक करें, दोनों नहीं। PFRDA के 28-08-2026 के सर्कुलर में Active Choice के लिए सिर्फ़ E, C और G हैं, इसलिए PoP से पूछें कि A अब भी चुन सकते हैं या नहीं। बाद में पेंशन फ़ंड या स्कीम बदल सकते हैं, एक वित्त वर्ष में हर खाते के लिए दो बार तक (उसी सर्कुलर के अनुसार)।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Active percentages that do not add up to 100", "Writing more than 75% in E for Tier I", "Filling both Active and Auto"],
        hi: ["Active के प्रतिशत का जोड़ 100 न होना", "Tier I में E में 75% से ज़्यादा लिखना", "Active और Auto दोनों भर देना"]
      },
      changed: {
        en: "Changed: PFRDA's circular of 28-08-2026 classifies schemes as Lifecycle based Schemes, Active Choice, NPS Sanchay, MSF and 4A Schemes (like NPS Vatsalya). \"Common Scheme (CS)\" on this form means the Active and Auto (Lifecycle) options. The circular does not apply to Government sector accounts.",
        hi: "बदलाव: PFRDA के 28-08-2026 के सर्कुलर में स्कीमें इस तरह बँटी हैं: Lifecycle based Schemes, Active Choice, NPS Sanchay, MSF और 4A स्कीमें (जैसे NPS वात्सल्य)। इस फॉर्म पर \"Common Scheme (CS)\" का मतलब Active और Auto (Lifecycle) विकल्प है। यह सर्कुलर सरकारी क्षेत्र के खातों पर लागू नहीं है।"
      }
    },
    {
      label: { en: "Activate my Tier-II account, Pension Fund and Scheme for Tier-II, Pension Fund and Scheme under MSF", hi: "Tier-II खाता चालू करें, Tier-II का पेंशन फ़ंड और स्कीम, MSF का पेंशन फ़ंड और स्कीम" },
      quick: { en: "Optional: tick Tier II same or different; MSF optional", hi: "ज़रूरी नहीं: Tier II वही या अलग टिक करें; MSF ज़रूरी नहीं" },
      meaning: {
        en: "Tier II is an optional savings account with no withdrawal restrictions and no tax benefit; NRIs and OCIs cannot open it. You can keep the same investment details as Tier I or choose different ones (for Tier II, E can go up to 100%). MSF (Multiple Scheme Framework) schemes are other schemes launched by pension funds with PFRDA approval.",
        hi: "Tier II एक ऐच्छिक बचत खाता है, जिसमें निकासी पर रोक नहीं और टैक्स छूट नहीं; NRI और OCI इसे नहीं खोल सकते। इसमें Tier I जैसी निवेश जानकारी रख सकते हैं या अलग चुन सकते हैं (Tier II में E 100% तक हो सकता है)। MSF (मल्टीपल स्कीम फ़्रेमवर्क) की स्कीमें पेंशन फ़ंड की वे दूसरी स्कीमें हैं जो PFRDA की मंज़ूरी से शुरू हुई हैं।"
      },
      write: {
        en: "Leave this part empty if you do not want Tier II or an MSF scheme. For Tier II, tick \"with Same Investment Details\", or tick \"with different Investment Details\" and fill the pension fund and Active or Auto choice below it. For MSF, write the pension fund and scheme name; the instructions say more MSF schemes can be added after you get your PRAN, so you may skip it now. The form does not state a minimum amount for Tier II; ask the PoP.",
        hi: "Tier II या MSF स्कीम नहीं चाहिए तो यह हिस्सा खाली छोड़ें। Tier II के लिए \"with Same Investment Details\" टिक करें, या \"with different Investment Details\" टिक करके नीचे पेंशन फ़ंड और Active या Auto विकल्प भरें। MSF के लिए पेंशन फ़ंड और स्कीम का नाम लिखें; निर्देशों के अनुसार PRAN मिलने के बाद भी और MSF स्कीमें जोड़ सकते हैं, इसलिए अभी छोड़ सकते हैं। फॉर्म में Tier II की न्यूनतम रकम नहीं लिखी; PoP से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking both Tier II options", "Activating Tier II as an NRI or OCI", "Thinking Tier II gives a tax benefit"],
        hi: ["Tier II के दोनों विकल्प टिक करना", "NRI या OCI होकर Tier II चालू करना", "यह समझना कि Tier II में टैक्स छूट मिलती है"]
      }
    },
    {
      label: { en: "6. FATCA & CRS Declaration, and Annexure I (only if not a tax resident of India)", hi: "6. FATCA और CRS घोषणा, और Annexure I (सिर्फ़ भारत के टैक्स निवासी न हों तो)" },
      quick: { en: "Tick \"tax resident of India\" if you are; else fill Annexure I", hi: "भारत के टैक्स निवासी हैं तो पहला टिक; नहीं तो Annexure I" },
      meaning: {
        en: "A declaration of which country you pay tax in. Annexure I asks if you are a US Person, and for each country of tax residence: address there, Tax Identification Number (TIN) and issuing country.",
        hi: "घोषणा कि आप किस देश में टैक्स के निवासी हैं। Annexure I में पूछा जाता है कि क्या आप US Person हैं, और हर टैक्स वाले देश के लिए वहाँ का पता, टैक्स पहचान नंबर (TIN) और उसे जारी करने वाला देश।"
      },
      write: {
        en: "If you are a tax resident only of India, tick \"I am a tax resident of India and not resident of any other country\" and skip Annexure I. Otherwise tick the second box and fill Annexure I for up to three countries.",
        hi: "अगर आप सिर्फ़ भारत के टैक्स निवासी हैं तो \"I am a tax resident of India and not resident of any other country\" टिक करें और Annexure I छोड़ दें। वरना दूसरा खाना टिक करें और तीन देशों तक Annexure I भरें।"
      },
      documents: { en: ["Foreign TIN and address proof, only if you are tax resident elsewhere"], hi: ["विदेश में टैक्स निवासी हों तभी वहाँ का TIN और पते का प्रमाण"] },
      mistakes: {
        en: ["Leaving both boxes unticked", "Filling Annexure I when you are only an Indian tax resident"],
        hi: ["दोनों खाने बिना टिक छोड़ना", "सिर्फ़ भारत के टैक्स निवासी होकर भी Annexure I भरना"]
      }
    },
    {
      label: { en: "7. Declaration by Applicant: Photograph, Date, Place, Signature / Thumb Impression", hi: "7. आवेदक की घोषणा: फ़ोटो, तारीख़, जगह, हस्ताक्षर / अँगूठे का निशान" },
      quick: { en: "Paste passport-size photo; sign, date and place", hi: "पासपोर्ट साइज़ फ़ोटो चिपकाएँ; हस्ताक्षर, तारीख़, जगह" },
      meaning: {
        en: "By signing you confirm the details are true, that you do not already have a PRAN with the chosen CRA, that you consent to fetching your KYC from CKYCR or the bank, and that your contribution comes from legal income (Prevention of Money Laundering Act, 2002).",
        hi: "हस्ताक्षर करके आप पुष्टि करते हैं कि जानकारी सही है, कि चुनी गई CRA में आपका पहले से कोई PRAN नहीं है, कि आप CKYCR या बैंक से KYC निकालने की सहमति देते हैं, और कि आपका पैसा क़ानूनी आमदनी से है (मनी लॉन्ड्रिंग रोकथाम क़ानून, 2002)।"
      },
      write: {
        en: "Paste a passport-size photograph in the box. Write the date (ddmmyyyy) and place, and sign in the box on the right. If you cannot sign, give a thumb impression: left thumb for males, right thumb for females; a toe impression if you have no hands. If you already had an NPS Vatsalya account, do not open a new one: PFRDA says it moves to a Tier I All Citizen account at 18 and you must do fresh KYC within three months; ask your PoP or CRA.",
        hi: "खाने में पासपोर्ट साइज़ फ़ोटो चिपकाएँ। तारीख़ (ddmmyyyy) और जगह लिखें, और दाईं ओर के खाने में हस्ताक्षर करें। हस्ताक्षर नहीं कर सकते तो अँगूठे का निशान दें: पुरुष बायाँ, महिला दायाँ; हाथ न हों तो पैर के अँगूठे का निशान। अगर आपका पहले से NPS वात्सल्य खाता था, तो नया न खोलें: PFRDA के अनुसार 18 साल पर वह ऑल सिटीज़न Tier I खाते में बदल जाता है और तीन महीने के अंदर नया KYC करना होता है; अपने PoP या CRA से पूछें।"
      },
      documents: { en: ["Passport-size photograph"], hi: ["पासपोर्ट साइज़ फ़ोटो"] },
      mistakes: {
        en: ["Signing differently from your usual signature", "Opening a second account with the same CRA", "Pasting an old or unclear photo"],
        hi: ["आम हस्ताक्षर से अलग हस्ताक्षर करना", "उसी CRA में दूसरा खाता खोलना", "पुरानी या धुँधली फ़ोटो चिपकाना"]
      }
    },
    {
      label: { en: "5. Employer Details and 8. For Office Use Only (leave blank)", hi: "5. नियोक्ता की जानकारी और 8. सिर्फ़ दफ़्तर के लिए (खाली छोड़ें)" },
      quick: { en: "Leave blank for All Citizen; PoP fills office part", hi: "ऑल सिटीज़न में खाली छोड़ें; दफ़्तर वाला हिस्सा PoP भरेगा" },
      meaning: {
        en: "Section 5 is only for the NPS Corporate model (date of retirement, employee ID, CHO and CBO registration numbers, employer signature). Section 8 is for the PoP: KYC check, PoP registration numbers, initial contribution amount and mode of payment (Cheque/DD, Debit Instruction Slip, Cash).",
        hi: "हिस्सा 5 सिर्फ़ NPS कॉर्पोरेट मॉडल के लिए है (रिटायरमेंट की तारीख़, कर्मचारी ID, CHO और CBO रजिस्ट्रेशन नंबर, नियोक्ता के हस्ताक्षर)। हिस्सा 8 PoP के लिए है: KYC जाँच, PoP रजिस्ट्रेशन नंबर, पहली जमा रकम और भुगतान का तरीक़ा (चेक/DD, डेबिट स्लिप, नकद)।"
      },
      write: {
        en: "For an All Citizen account, leave both sections blank. You pay the first contribution at the PoP; as per PFRDA's 28-08-2026 circular the minimum at opening is Rs 250. Ask the PoP which payment modes they accept, and keep the acknowledgement. In the online process PFRDA says the PRAN is shown after successful payment.",
        hi: "ऑल सिटीज़न खाते के लिए दोनों हिस्से खाली छोड़ें। पहली रकम PoP पर जमा करें; PFRDA के 28-08-2026 के सर्कुलर के अनुसार खाता खोलते समय कम से कम ₹250। PoP से पूछें कि भुगतान किस तरीक़े से लेते हैं, और पावती रख लें। ऑनलाइन तरीक़े में PFRDA के अनुसार भुगतान सफल होने के बाद PRAN दिखता है।"
      },
      documents: { en: ["First contribution (at least Rs 250)"], hi: ["पहली जमा रकम (कम से कम ₹250)"] },
      mistakes: {
        en: ["Filling employer details for a personal account", "Leaving without the acknowledgement"],
        hi: ["निजी खाते के लिए नियोक्ता की जानकारी भरना", "पावती लिए बिना चले जाना"]
      },
      changed: {
        en: "Changed: PFRDA circular of 28-08-2026 sets a minimum contribution of Rs 250 at onboarding and Rs 10 for later contributions. Its revised PoP charges start from 01-12-2026 (circular of 26-10-2026).",
        hi: "बदलाव: PFRDA के 28-08-2026 के सर्कुलर में खाता खोलते समय कम से कम ₹250 और बाद में हर बार कम से कम ₹10 तय है। इसके नए PoP शुल्क 01-12-2026 से लागू हैं (26-10-2026 का सर्कुलर)।"
      }
    }
  ]
});
