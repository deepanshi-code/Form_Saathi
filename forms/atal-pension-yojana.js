// Checked against these official documents:
//   1. "Atal Pension Yojana (APY) Subscriber Registration Form - English", PFRDA, 4 pages
//      (page 1 = registration form, pages 2-4 = FATCA/CRS self-certification). PDF file dated 04-01-2018,
//      listed on pfrda.org.in/web/pfrda/forms (APY Subscriber Form) with date 27-06-2025:
//      https://pfrda.org.in/documents/33652/252002/APY+Subscriber+Registration+Form+-+English.pdf
//      (The Hindi version is at .../APY+Subscriber+Registration+Form+-+Hindi.pdf on the same page.)
//   2. PFRDA "Atal Pension Yojana (APY)" scheme page: https://pfrda.org.in/schemes/atal-pension-yojana-apy
//   3. PFRDA APY FAQs: https://pfrda.org.in/w/faqs/atal-pension-yojana
//   4. "Atal Pension Yojana (APY) - Details of the Scheme" with Annex-1 contribution chart, jansuraksha.gov.in
//      (Department of Financial Services), PDF dated 30-11-2023: https://jansuraksha.gov.in/Files/APY/ENGLISH/APY.pdf
//   5. Department of Financial Services APY page (Last Updated 05.01.2026): https://financialservices.gov.in/atal-pension-yojana
//   6. Gazette of India notification F. No. 16/1/2015-PR dated 10 August 2022 (income-tax payers not eligible
//      from 1 October 2022), read as enclosed with Department of Posts letter F. No. FS-10/24/2022-FS-DOP
//      dated 30-09-2022, and PFRDA's APY brochure (file dated 28-10-2022).
// Every statement below comes from those documents. If something is not stated in them, the guide says
// "ask your bank branch or post office" instead of guessing.

window.FORMS.push({
  id: "atal-pension-yojana",
  verified: true,
  source: {
    title: "Atal Pension Yojana (APY) Subscriber Registration Form - English, PFRDA (PDF dated 04-01-2018, listed on pfrda.org.in on 27-06-2025)",
    url: "https://pfrda.org.in/documents/33652/252002/APY+Subscriber+Registration+Form+-+English.pdf"
  },
  caution: {
    en: "The newest official APY form on the PFRDA website is from January 2018. It is older than the rule of 1 October 2022 that stops income-tax payers from joining, so the form does not explain that rule; this guide does. Your bank or post office may give you its own newer version of the form, or let you join online (eAPY or net banking). Use the form they give you.",
    hi: "PFRDA की वेबसाइट पर APY का सबसे नया आधिकारिक फॉर्म जनवरी 2018 का है। यह 1 अक्टूबर 2022 वाले नियम से पुराना है, जिसके बाद आयकर देने वाले लोग APY में नहीं जुड़ सकते, इसलिए फॉर्म में यह नियम समझाया नहीं गया है; यह गाइड उसे समझाती है। आपका बैंक या डाकघर अपना नया फॉर्म दे सकता है, या ऑनलाइन (eAPY या नेट बैंकिंग) से जुड़ने देता है। जो फॉर्म वे दें, वही भरें।"
  },
  lastChecked: "2026-12-03",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "Atal Pension Yojana (APY) Registration Form", hi: "अटल पेंशन योजना (APY) रजिस्ट्रेशन फॉर्म" },
  about: {
    en: "Atal Pension Yojana is a Government of India pension scheme run by PFRDA, started from 1 June 2015. You choose a monthly pension of Rs 1000, 2000, 3000, 4000 or 5000 that you get after age 60, for life. You pay a fixed amount by auto-debit from your savings account until you turn 60. After you, your spouse gets the same pension, and after both of you, the nominee gets the money saved till your age 60. Who can join: an Indian citizen aged 18 to 40 with a savings account in a bank or post office. From 1 October 2022, anyone who is or has been an income-tax payer cannot join. Only one APY account is allowed per person. You fill this form at the branch or post office where your savings account is. Fill it in English and BLOCK letters; boxes marked * are mandatory.",
    hi: "अटल पेंशन योजना भारत सरकार की पेंशन योजना है, जिसे PFRDA चलाता है और जो 1 जून 2015 से शुरू हुई। आप ₹1000, 2000, 3000, 4000 या 5000 की मासिक पेंशन चुनते हैं, जो 60 साल के बाद जीवन भर मिलती है। 60 साल पूरे होने तक आपके बचत खाते से तय रकम ऑटो-डेबिट से कटती है। आपके बाद पति/पत्नी को वही पेंशन मिलती है, और दोनों के बाद नॉमिनी को आपकी 60 साल की उम्र तक जमा हुई रकम मिलती है। कौन जुड़ सकता है: 18 से 40 साल का भारतीय नागरिक, जिसका बैंक या डाकघर में बचत खाता हो। 1 अक्टूबर 2022 से जो व्यक्ति आयकर देता है या पहले दे चुका है, वह नहीं जुड़ सकता। एक व्यक्ति का सिर्फ़ एक APY खाता हो सकता है। यह फॉर्म उसी शाखा या डाकघर में भरें जहाँ आपका बचत खाता है। फॉर्म अंग्रेज़ी में और बड़े (कैपिटल) अक्षरों में भरें; * वाले खाने ज़रूरी हैं।"
  },

  fields: [
    {
      label: { en: "To the Branch Manager: Branch and Bank / Dept. of Post", hi: "शाखा प्रबंधक के नाम: शाखा और बैंक / डाक विभाग" },
      quick: { en: "Your branch name and your bank or post office", hi: "अपनी शाखा का नाम और बैंक या डाकघर" },
      meaning: {
        en: "The first line addresses the form to your branch. The two blanks are the branch name and the name of the bank (or \"Dept. of Post\" if your account is in a post office).",
        hi: "पहली लाइन में फॉर्म आपकी शाखा के नाम लिखा जाता है। दो खाली जगहों में शाखा का नाम और बैंक का नाम (या खाता डाकघर में है तो \"डाक विभाग\") आता है।"
      },
      write: {
        en: "Write the branch where your savings account is, and the bank's name. PFRDA's FAQ says to approach the bank branch or post office where your savings account is held, or open a savings account first if you do not have one.",
        hi: "वह शाखा लिखें जहाँ आपका बचत खाता है, और बैंक का नाम। PFRDA के FAQ के अनुसार उसी बैंक शाखा या डाकघर में जाएँ जहाँ आपका बचत खाता है; खाता न हो तो पहले बचत खाता खुलवाएँ।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Giving the form at a branch where you have no savings account"],
        hi: ["ऐसी शाखा में फॉर्म देना जहाँ आपका बचत खाता ही नहीं है"]
      }
    },
    {
      label: { en: "1. Bank Details: Bank A/c Number*, Bank Name*, Bank Branch*", hi: "1. बैंक की जानकारी: बैंक खाता नंबर*, बैंक का नाम*, शाखा*" },
      quick: { en: "Savings account number, bank name, branch, from passbook", hi: "पासबुक से बचत खाता नंबर, बैंक का नाम, शाखा" },
      meaning: {
        en: "The savings account from which your APY contribution will be auto-debited. One digit per box for the account number.",
        hi: "वह बचत खाता जिससे आपका APY अंशदान ऑटो-डेबिट होगा। खाता नंबर में हर डिब्बे में एक अंक।"
      },
      write: {
        en: "Copy the account number exactly from your passbook. The official FAQ says a savings bank account or post office savings account is mandatory; you cannot open APY without one. Contributions are collected only by auto-debit from this account.",
        hi: "खाता नंबर पासबुक से बिल्कुल वैसा ही लिखें। आधिकारिक FAQ के अनुसार बैंक या डाकघर का बचत खाता ज़रूरी है; इसके बिना APY नहीं खुलता। अंशदान सिर्फ़ इसी खाते से ऑटो-डेबिट होता है।"
      },
      documents: { en: ["Savings account passbook"], hi: ["बचत खाते की पासबुक"] },
      mistakes: {
        en: ["Missing or swapping a digit in the account number", "Giving an account that usually has low balance on the debit date"],
        hi: ["खाता नंबर का कोई अंक छूट जाना या आगे-पीछे हो जाना", "ऐसा खाता देना जिसमें कटौती के दिन अक्सर पैसे कम रहते हैं"]
      }
    },
    {
      label: { en: "2. Name of Applicant in full* (Shri / Smt. / Kumari, Full Name*)", hi: "2. आवेदक का पूरा नाम* (श्री / श्रीमती / कुमारी, पूरा नाम*)" },
      quick: { en: "Tick Shri, Smt. or Kumari; full name as in bank", hi: "श्री, श्रीमती या कुमारी पर टिक; बैंक रिकॉर्ड वाला पूरा नाम" },
      meaning: {
        en: "Tick one title box (Shri for a man, Smt. for a married woman, Kumari for an unmarried woman) and write your full name.",
        hi: "एक संबोधन पर टिक करें (पुरुष के लिए श्री, विवाहित महिला के लिए श्रीमती, अविवाहित महिला के लिए कुमारी) और अपना पूरा नाम लिखें।"
      },
      write: {
        en: "Write your full name in BLOCK letters. The form does not say which document the name must match; writing it the same way as in your bank account and Aadhaar avoids mismatch. If they differ, ask the branch.",
        hi: "पूरा नाम बड़े अक्षरों में लिखें। फॉर्म में यह नहीं लिखा कि नाम किस दस्तावेज़ से मिलना चाहिए; बैंक खाते और आधार में जैसा है वैसा ही लिखने से गड़बड़ी नहीं होती। दोनों में फ़र्क हो तो शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Not ticking any title box", "Writing a short or nickname instead of the full name"],
        hi: ["कोई संबोधन टिक न करना", "पूरे नाम की जगह छोटा या घर का नाम लिखना"]
      }
    },
    {
      label: { en: "Date of Birth* and Age", hi: "जन्म तिथि* और उम्र" },
      quick: { en: "DOB as dd/mm/yyyy and age; must be 18 to 40", hi: "जन्म तिथि dd/mm/yyyy और उम्र; 18 से 40 के बीच" },
      meaning: {
        en: "Your date of birth in the dd/mm/yyyy boxes, and your present age. Your age at joining decides how much you pay every month.",
        hi: "dd/mm/yyyy वाले डिब्बों में आपकी जन्म तिथि, और आपकी अभी की उम्र। जुड़ते समय की उम्र से तय होता है कि हर महीने कितना देना है।"
      },
      write: {
        en: "The minimum age to join is 18 and the maximum is 40. PFRDA's FAQ says you can join till your 40th birthday: for example, a person who turns 40 on 1 January 2023 can join till 1 January 2023, not from 2 January 2023. A minor cannot open an APY account. You pay until age 60, so joining earlier means a smaller amount for the same pension.",
        hi: "जुड़ने की कम से कम उम्र 18 और ज़्यादा से ज़्यादा 40 साल है। PFRDA के FAQ के अनुसार आप अपने 40वें जन्मदिन तक जुड़ सकते हैं: जैसे जो व्यक्ति 1 जनवरी 2023 को 40 का हुआ, वह 1 जनवरी 2023 तक जुड़ सकता था, 2 जनवरी 2023 से नहीं। नाबालिग APY खाता नहीं खोल सकता। आपको 60 साल तक पैसे देने होते हैं, इसलिए जल्दी जुड़ने पर उसी पेंशन के लिए कम रकम देनी पड़ती है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing the year in two digits", "Applying after the 40th birthday"],
        hi: ["साल सिर्फ़ दो अंकों में लिखना", "40वें जन्मदिन के बाद आवेदन करना"]
      }
    },
    {
      label: { en: "Mobile No, Email ID and Aadhaar*", hi: "मोबाइल नंबर, ईमेल और आधार*" },
      quick: { en: "Your mobile, email if any, and 12-digit Aadhaar", hi: "अपना मोबाइल, ईमेल (हो तो) और 12 अंकों का आधार" },
      meaning: {
        en: "Your mobile number and email, and your Aadhaar number. Aadhaar has a * on the form.",
        hi: "आपका मोबाइल नंबर और ईमेल, और आपका आधार नंबर। फॉर्म पर आधार के साथ * लगा है।"
      },
      write: {
        en: "Give a mobile number you use: PFRDA's FAQ says updates on your APY account (PRAN activation, balance, contribution credits) come by SMS to the registered mobile. On Aadhaar, the form note says APY is under Section 7 of the Aadhaar Act and all new registrations must give proof of Aadhaar or enrol for it. PFRDA's FAQ says giving Aadhaar at enrolment is \"desirable (not mandatory)\" but it must be given later if not given now. Best is to write it; if you do not have Aadhaar yet, ask the branch. By signing, you also let PFRDA use your Aadhaar to verify you.",
        hi: "जो मोबाइल नंबर आप चलाते हैं वही दें: PFRDA के FAQ के अनुसार APY खाते की जानकारी (PRAN चालू होना, बैलेंस, जमा) रजिस्टर्ड मोबाइल पर SMS से आती है। आधार के बारे में फॉर्म के नोट में लिखा है कि APY आधार क़ानून की धारा 7 में आता है और हर नए रजिस्ट्रेशन में आधार का सबूत देना या आधार बनवाना होगा। PFRDA के FAQ में लिखा है कि जुड़ते समय आधार देना \"अच्छा है (ज़रूरी नहीं)\", पर अभी न दें तो बाद में देना होगा। बेहतर है अभी लिख दें; आधार अभी नहीं है तो शाखा से पूछें। साइन करके आप PFRDA को आधार से अपनी पहचान जाँचने की अनुमति भी देते हैं।"
      },
      documents: { en: ["Aadhaar card"], hi: ["आधार कार्ड"] },
      mistakes: {
        en: ["Giving a parent's mobile number you do not see messages on", "Wrong Aadhaar digit"],
        hi: ["माता-पिता का ऐसा मोबाइल नंबर देना जिसके SMS आप नहीं देखते", "आधार का कोई अंक ग़लत लिखना"]
      }
    },
    {
      label: { en: "Married (Yes / No), Name of Spouse and spouse's Aadhaar", hi: "विवाहित (हाँ / नहीं), पति/पत्नी का नाम और उनका आधार" },
      quick: { en: "Tick Yes or No; if married, spouse name is a must", hi: "हाँ या नहीं टिक करें; विवाहित हैं तो पति/पत्नी का नाम ज़रूरी" },
      meaning: {
        en: "Whether you are married. The form says: \"If married, spouse name is mandatory. Spouse will be the default nominee under APY.\"",
        hi: "आप विवाहित हैं या नहीं। फॉर्म में लिखा है: विवाहित हैं तो पति/पत्नी का नाम ज़रूरी है, और APY में पति/पत्नी ही अपने-आप नॉमिनी होंगे।"
      },
      write: {
        en: "Most 18-year-olds will tick No and leave the spouse line blank. If married, tick Yes and write your spouse's name; the Aadhaar box next to it is optional, though the FAQ says spouse and nominee Aadhaar \"may be provided\". After your death your spouse gets the same pension for life. If you marry later, the FAQ says you must give spouse details after marriage.",
        hi: "ज़्यादातर 18 साल वाले \"नहीं\" पर टिक करेंगे और पति/पत्नी वाली लाइन खाली छोड़ेंगे। विवाहित हैं तो \"हाँ\" पर टिक करके पति/पत्नी का नाम लिखें; बगल का आधार वाला खाना ज़रूरी नहीं है, पर FAQ के अनुसार पति/पत्नी और नॉमिनी का आधार दिया जा सकता है। आपकी मृत्यु के बाद पति/पत्नी को जीवन भर वही पेंशन मिलती है। बाद में शादी हो तो FAQ के अनुसार पति/पत्नी की जानकारी देनी होगी।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking Yes but leaving the spouse name blank", "Forgetting to update spouse details after marriage"],
        hi: ["\"हाँ\" पर टिक करके पति/पत्नी का नाम खाली छोड़ना", "शादी के बाद पति/पत्नी की जानकारी अपडेट न कराना"]
      }
    },
    {
      label: { en: "Nominee's Name*, Aadhaar and relationship with the subscriber", hi: "नॉमिनी का नाम*, आधार और आपसे रिश्ता" },
      quick: { en: "Nominee's full name and relation, e.g. MOTHER", hi: "नॉमिनी का पूरा नाम और रिश्ता, जैसे माँ" },
      meaning: {
        en: "The person who gets the money saved in your APY account after the death of both you and your spouse. Nominee's name is mandatory.",
        hi: "वह व्यक्ति जिसे आपकी और आपके पति/पत्नी, दोनों की मृत्यु के बाद APY खाते में जमा रकम मिलती है। नॉमिनी का नाम ज़रूरी है।"
      },
      write: {
        en: "The official FAQ says nominee details are mandatory. If you are married, your spouse is the default nominee. If you are unmarried, you can nominate any other person, such as a parent. Write the nominee's full name, their Aadhaar if you have it, and how they are related to you.",
        hi: "आधिकारिक FAQ के अनुसार नॉमिनी की जानकारी देना ज़रूरी है। विवाहित हैं तो पति/पत्नी अपने-आप नॉमिनी हैं। अविवाहित हैं तो किसी और को, जैसे माता या पिता को, नॉमिनी बना सकते हैं। नॉमिनी का पूरा नाम, आधार (हो तो) और आपसे रिश्ता लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the nominee blank", "Not writing the relationship"],
        hi: ["नॉमिनी खाली छोड़ देना", "रिश्ता न लिखना"]
      }
    },
    {
      label: { en: "Additional details if nominee is a minor: Date of Birth*, Guardian's Name*", hi: "नॉमिनी नाबालिग हो तो: जन्म तिथि*, अभिभावक का नाम*" },
      quick: { en: "Only if nominee is under 18: their DOB, guardian", hi: "सिर्फ़ नॉमिनी 18 से कम हो तो: जन्म तिथि, अभिभावक" },
      meaning: {
        en: "If your nominee is a child, write the child's date of birth and the name of a guardian who will receive the money for the child.",
        hi: "अगर नॉमिनी बच्चा है, तो बच्चे की जन्म तिथि और उस अभिभावक का नाम लिखें जो बच्चे के लिए रकम लेगा।"
      },
      write: {
        en: "Fill this only when the nominee is a minor; both boxes are then mandatory. If your nominee is an adult (like a parent), leave this part blank.",
        hi: "यह हिस्सा सिर्फ़ तब भरें जब नॉमिनी नाबालिग हो; तब दोनों खाने ज़रूरी हैं। नॉमिनी बालिग है (जैसे माता-पिता), तो यह हिस्सा खाली छोड़ें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Filling this part for an adult nominee"],
        hi: ["बालिग नॉमिनी के लिए भी यह हिस्सा भर देना"]
      }
    },
    {
      label: { en: "Whether beneficiary of other statutory social security schemes (Yes / No)", hi: "क्या आप किसी दूसरी वैधानिक सामाजिक सुरक्षा योजना के लाभार्थी हैं (हाँ / नहीं)" },
      quick: { en: "Tick Yes or No; ask branch if unsure", hi: "हाँ या नहीं टिक करें; पक्का न हो तो शाखा से पूछें" },
      meaning: {
        en: "Whether you are already covered by another social security scheme made under a law.",
        hi: "क्या आप पहले से किसी क़ानून के तहत बनी दूसरी सामाजिक सुरक्षा योजना में शामिल हैं।"
      },
      write: {
        en: "Tick Yes or No. The form does not list which schemes count. This question was linked to the Government co-contribution, which was only for people who joined between 1 June 2015 and 31 March 2016 and were not covered by any statutory social security scheme. Today it does not stop you from joining: the FAQ says government and PSU employees and NPS subscribers can also join. If you are unsure, ask the branch.",
        hi: "हाँ या नहीं पर टिक करें। फॉर्म में यह नहीं लिखा कि कौन-सी योजनाएँ गिनी जाती हैं। यह सवाल सरकारी सह-अंशदान से जुड़ा था, जो सिर्फ़ उन लोगों को मिला जो 1 जून 2015 से 31 मार्च 2016 के बीच जुड़े और किसी वैधानिक सामाजिक सुरक्षा योजना में नहीं थे। आज इससे जुड़ने पर रोक नहीं है: FAQ के अनुसार सरकारी/PSU कर्मचारी और NPS वाले भी जुड़ सकते हैं। पक्का न हो तो शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving both boxes empty"],
        hi: ["दोनों खाने खाली छोड़ देना"]
      }
    },
    {
      label: { en: "Whether Income Tax Payer (Yes / No)", hi: "क्या आप आयकर देते हैं (हाँ / नहीं)" },
      quick: { en: "Must be No to join now; tick truthfully", hi: "अभी जुड़ने के लिए \"नहीं\" होना चाहिए; सच टिक करें" },
      meaning: {
        en: "Whether you pay, or have ever paid, income tax.",
        hi: "क्या आप आयकर देते हैं, या कभी दिया है।"
      },
      write: {
        en: "From 1 October 2022, any citizen who is or has been an income-tax payer cannot join APY. The notification says an income-tax payer means a person liable to pay income tax under the Income-tax Act. Only people who are not income-tax payers on the date of application can be registered. If your income is below the taxable limit, you can join. If you later start paying tax, your APY account continues. But if someone who joined on or after 1 October 2022 is later found to have been an income-tax payer on or before the application date, the account is closed and the money saved till then is returned (PFRDA says no penalty).",
        hi: "1 अक्टूबर 2022 से जो नागरिक आयकर देता है या पहले दे चुका है, वह APY में नहीं जुड़ सकता। अधिसूचना के अनुसार आयकर-दाता वह है जिस पर आयकर क़ानून के तहत आयकर देने की देनदारी हो। सिर्फ़ वही लोग रजिस्टर हो सकते हैं जो आवेदन की तारीख़ पर आयकर नहीं देते। आपकी आमदनी टैक्स वाली सीमा से कम है तो आप जुड़ सकते हैं। बाद में टैक्स देने लगें तो APY खाता चलता रहेगा। पर 1 अक्टूबर 2022 या उसके बाद जुड़ने वाला कोई व्यक्ति अगर बाद में आवेदन की तारीख़ तक आयकर देने वाला पाया जाए, तो खाता बंद होगा और तब तक जमा रकम वापस मिलेगी (PFRDA के अनुसार कोई जुर्माना नहीं)।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking No when you have paid income tax before", "Ticking Yes only because you have a PAN; the notification means a person liable to pay income tax"],
        hi: ["पहले आयकर देने के बाद भी \"नहीं\" पर टिक करना", "सिर्फ़ PAN होने की वजह से \"हाँ\" टिक करना; अधिसूचना में आयकर-दाता का मतलब है जिस पर आयकर देने की देनदारी हो"]
      },
      changed: {
        en: "Changed: since 1 October 2022 (Gazette notification of the Department of Financial Services dated 10 August 2022), income-tax payers cannot join APY. Before that, this box did not stop anyone from joining. People who joined on or before 30 September 2022 can continue.",
        hi: "बदलाव: 1 अक्टूबर 2022 से (वित्तीय सेवाएँ विभाग की 10 अगस्त 2022 की गज़ट अधिसूचना) आयकर देने वाले APY में नहीं जुड़ सकते। पहले इस खाने से किसी के जुड़ने पर रोक नहीं थी। 30 सितंबर 2022 तक जुड़े लोग खाता चालू रख सकते हैं।"
      }
    },
    {
      label: { en: "Is FATCA/CRS* applicable (Yes / No) and FATCA/CRS Declaration (pages 2-4)", hi: "क्या FATCA/CRS* लागू है (हाँ / नहीं) और FATCA/CRS घोषणा (पेज 2-4)" },
      quick: { en: "Tick No if you are Indian-born, Indian tax resident only", hi: "सिर्फ़ भारत में जन्मे और टैक्स निवासी हैं तो \"नहीं\"" },
      meaning: {
        en: "FATCA/CRS are foreign tax reporting rules. The form says they apply to US persons and tax residents of countries other than India.",
        hi: "FATCA/CRS विदेशी टैक्स जानकारी के नियम हैं। फॉर्म के अनुसार ये अमेरिकी व्यक्तियों और भारत के अलावा दूसरे देशों के टैक्स निवासियों पर लागू होते हैं।"
      },
      write: {
        en: "Tick No if your country of birth, citizenship and residence for tax are all India and you are not a US person. Tick Yes if you are a US person, or any of those countries is not India; then you must also fill and sign the FATCA/CRS self-certification on pages 2-4 (countries, TIN, declaration).",
        hi: "अगर आपका जन्म, नागरिकता और टैक्स वाला निवास, तीनों भारत हैं और आप अमेरिकी व्यक्ति नहीं हैं, तो \"नहीं\" पर टिक करें। अगर आप अमेरिकी व्यक्ति हैं या इनमें से कोई देश भारत नहीं है, तो \"हाँ\" पर टिक करें; तब पेज 2-4 पर FATCA/CRS स्व-प्रमाणन (देश, TIN, घोषणा) भी भरकर साइन करना होगा।"
      },
      documents: { en: ["Only if Yes: TIN of the other country, or one ID proof listed on page 4 (Passport, Election ID, PAN, Driving Licence, UIDAI letter, NREGA job card or Govt ID card)"], hi: ["सिर्फ़ \"हाँ\" होने पर: दूसरे देश का TIN, या पेज 4 में दिया कोई पहचान प्रमाण (पासपोर्ट, वोटर आईडी, PAN, ड्राइविंग लाइसेंस, UIDAI पत्र, नरेगा जॉब कार्ड या सरकारी पहचान पत्र)"] },
      mistakes: {
        en: ["Leaving this mandatory box blank", "Ticking Yes without filling the declaration pages"],
        hi: ["यह ज़रूरी खाना खाली छोड़ना", "\"हाँ\" पर टिक करके घोषणा वाले पेज न भरना"]
      }
    },
    {
      label: { en: "3. Frequency of Contribution* (Monthly / Quarterly / Half Yearly)", hi: "3. अंशदान कितनी बार* (मासिक / तिमाही / छमाही)" },
      quick: { en: "Tick how often the bank should debit you", hi: "टिक करें कि बैंक कितने समय पर पैसे काटे" },
      meaning: {
        en: "How often your contribution is auto-debited: every month, every quarter or every half year.",
        hi: "आपका अंशदान कितने समय पर ऑटो-डेबिट होगा: हर महीने, हर तिमाही या हर छमाही।"
      },
      write: {
        en: "Tick one. Choose what matches when you get money. Quarters are April-June, July-September, October-December and January-March; half years are April-September and October-March. The FAQ says the debit happens on any date in the month (monthly) or in the first month of the quarter or half year. When you join, you pay the full amount for the current quarter or half year. You can change the frequency once a year.",
        hi: "एक पर टिक करें। वह चुनें जो आपकी कमाई के समय से मेल खाए। तिमाही: अप्रैल-जून, जुलाई-सितंबर, अक्टूबर-दिसंबर और जनवरी-मार्च; छमाही: अप्रैल-सितंबर और अक्टूबर-मार्च। FAQ के अनुसार पैसा महीने की किसी भी तारीख़ को (मासिक में) या तिमाही/छमाही के पहले महीने में कटता है। जुड़ते समय चालू तिमाही या छमाही की पूरी रकम देनी होती है। यह विकल्प साल में एक बार बदला जा सकता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking more than one box", "Choosing monthly when your account often has no money mid-month"],
        hi: ["एक से ज़्यादा खाने टिक करना", "मासिक चुनना जबकि महीने के बीच खाते में अक्सर पैसे नहीं रहते"]
      }
    },
    {
      label: { en: "Pension Amount* (1000 / 2000 / 3000 / 4000 / 5000) and Contribution Amount (filled by bank)", hi: "पेंशन राशि* (1000 / 2000 / 3000 / 4000 / 5000) और अंशदान राशि (बैंक भरेगा)" },
      quick: { en: "Tick monthly pension wanted; bank writes contribution amount", hi: "चाहिए वाली मासिक पेंशन टिक करें; अंशदान बैंक लिखेगा" },
      meaning: {
        en: "The monthly pension you want after age 60. The contribution amount box is \"To be filled by the Bank\": it depends on your age, the pension and the frequency. Next to it you authorise the bank to debit your account till age 60.",
        hi: "60 साल के बाद आपको कितनी मासिक पेंशन चाहिए। अंशदान राशि वाला खाना \"बैंक द्वारा भरा जाएगा\": यह आपकी उम्र, पेंशन और कितनी बार पैसे देने हैं, इस पर निर्भर है। बगल में आप बैंक को 60 साल तक खाते से पैसे काटने की अनुमति देते हैं।"
      },
      write: {
        en: "Tick one pension amount. From the official contribution chart (Annex-1, jansuraksha.gov.in, dated November 2023), monthly contribution if you join at age 18: Rs 42 (for Rs 1000 pension), 84 (2000), 126 (3000), 168 (4000), 210 (5000). At 18, quarterly is Rs 125 and half-yearly Rs 248 for Rs 1000 pension. If you join at 40: Rs 291, 582, 873, 1164, 1454 a month. Check the bank's figure against the chart for your age. If the debit fails, you pay overdue interest of Re 1 for every Rs 100 per month of delay. You can raise or lower the pension once a financial year (Rs 50 fee).",
        hi: "एक पेंशन राशि पर टिक करें। आधिकारिक अंशदान तालिका (Annex-1, jansuraksha.gov.in, नवंबर 2023) के अनुसार 18 साल में जुड़ने पर हर महीने: ₹42 (₹1000 पेंशन के लिए), 84 (2000), 126 (3000), 168 (4000), 210 (5000)। 18 साल पर ₹1000 पेंशन के लिए तिमाही ₹125 और छमाही ₹248। 40 साल में जुड़ें तो हर महीने ₹291, 582, 873, 1164, 1454। बैंक की लिखी रकम अपनी उम्र के हिसाब से तालिका से मिला लें। पैसा न कटे तो देरी के हर महीने हर ₹100 पर ₹1 ब्याज देना पड़ता है। पेंशन राशि वित्त वर्ष में एक बार बढ़ा या घटा सकते हैं (₹50 फ़ीस)।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing an amount in the contribution box yourself", "Picking a pension whose contribution you cannot keep paying till 60"],
        hi: ["अंशदान वाले खाने में ख़ुद रकम लिख देना", "ऐसी पेंशन चुनना जिसका अंशदान 60 साल तक नहीं दे पाएँगे"]
      }
    },
    {
      label: { en: "Declaration & Authorization: Date, Place, Signature/Thumb Impression*", hi: "घोषणा और अनुमति: तारीख़, जगह, हस्ताक्षर/अँगूठे का निशान*" },
      quick: { en: "Date, place, and sign in the box", hi: "तारीख़, जगह लिखें और खाने में साइन करें" },
      meaning: {
        en: "By signing you declare you meet the eligibility rules, the details are true, you have no other APY account, and you allow PFRDA to verify your identity with Aadhaar.",
        hi: "साइन करके आप घोषणा करते हैं कि आप पात्र हैं, जानकारी सही है, आपका कोई दूसरा APY खाता नहीं है, और PFRDA आधार से आपकी पहचान जाँच सकता है।"
      },
      write: {
        en: "Write the date (dd/mm/yyyy) and place, and sign in the box. If you cannot sign, give a thumb impression: the form says left thumb (LTI) for a male and right thumb (RTI) for a female. Only one APY account is allowed per person; you are liable for any false information.",
        hi: "तारीख़ (dd/mm/yyyy) और जगह लिखें, और खाने में साइन करें। साइन नहीं कर सकते तो अँगूठा लगाएँ: फॉर्म के अनुसार पुरुष बाएँ अँगूठे (LTI) और महिला दाएँ अँगूठे (RTI) का निशान लगाएँ। एक व्यक्ति का सिर्फ़ एक APY खाता हो सकता है; ग़लत जानकारी की ज़िम्मेदारी आपकी है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Signing differently from your bank signature", "Applying again when you already have an APY account"],
        hi: ["बैंक वाले हस्ताक्षर से अलग साइन करना", "पहले से APY खाता होते हुए फिर आवेदन करना"]
      }
    },
    {
      label: { en: "Acknowledgement (to be filled by the Bank)", hi: "पावती (बैंक भरेगा)" },
      quick: { en: "Leave blank; bank fills and returns this slip", hi: "खाली छोड़ें; बैंक भरकर यह पर्ची लौटाएगा" },
      meaning: {
        en: "The bottom part is your receipt. The bank fills in your name, PRAN number, pension amount, frequency, contribution amount, branch, officer's name and date, and stamps it.",
        hi: "नीचे का हिस्सा आपकी रसीद है। बैंक इसमें आपका नाम, PRAN नंबर, पेंशन राशि, कितनी बार, अंशदान राशि, शाखा, अधिकारी का नाम और तारीख़ लिखकर मुहर लगाता है।"
      },
      write: {
        en: "Do not write here. Ask for the stamped acknowledgement and keep it safe. PRAN is your APY account number (different from any NPS PRAN). You can check your account in the \"APY and NPS Lite\" app.",
        hi: "यहाँ कुछ न लिखें। मुहर लगी पावती माँगें और सँभालकर रखें। PRAN आपका APY खाता नंबर है (NPS वाले PRAN से अलग)। खाता \"APY and NPS Lite\" ऐप में देख सकते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the branch without the stamped acknowledgement"],
        hi: ["मुहर लगी पावती लिए बिना शाखा से चले जाना"]
      }
    }
  ]
});
