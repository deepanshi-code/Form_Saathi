// Checked against these official documents from jansuraksha.gov.in (Department of Financial Services, Ministry of Finance):
//   1. "Pradhan Mantri Suraksha Bima Yojana - Consent-cum-Declaration Form" (English), 3 pages, PDF dated 01-06-2022:
//      https://jansuraksha.gov.in/Files/PMSBY/English/ApplicationForm.pdf
//      (Hindi version, PDF dated 07-11-2022: https://jansuraksha.gov.in/Files/PMSBY/Hindi/ApplicationForm.pdf)
//   2. "Rules for the Pradhan Mantri Suraksha Bima Yojana (With effect from 1.6.2022)", PDF dated 01-06-2022:
//      https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/Rules.pdf
//   3. "FAQs on Pradhan Mantri Suraksha Bima Yojana (PMSBY)", PDF dated 07-07-2022:
//      https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf
//      and the older FAQ (PDF dated 23-02-2016, premium Rs 12): https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ-old.pdf
//   4. Department of Financial Services PMSBY page (Last Updated 05.02.2026):
//      https://financialservices.gov.in/pradhan-mantri-suraksha-bima-yojana-pmsby
// Every statement below comes from those documents. If something is not stated in them, the guide says
// "ask your bank branch or post office" instead of guessing. No change to premium, cover or age was found
// for 2025-2026 on these official pages.

window.FORMS.push({
  id: "pmsby",
  verified: true,
  source: {
    title: "PMSBY Consent-cum-Declaration Form (English), jansuraksha.gov.in, PDF dated 01-06-2022, with PMSBY Rules w.e.f. 1.6.2022",
    url: "https://jansuraksha.gov.in/Files/PMSBY/English/ApplicationForm.pdf"
  },
  caution: {
    en: "This is the model form published on jansuraksha.gov.in in June 2022. Each bank or post office prints its own copy with the insurance company's name and logo and the Master Policy number, so the layout you get may look a little different, but the boxes are the same. The premium of Rs 20 a year is from the Scheme Rules effective 1 June 2022; the Rules say it can be revised, so check the amount with your branch.",
    hi: "यह jansuraksha.gov.in पर जून 2022 में डाला गया नमूना फॉर्म है। हर बैंक या डाकघर इसकी अपनी कॉपी छापता है, जिसमें बीमा कंपनी का नाम, लोगो और मास्टर पॉलिसी नंबर होता है, इसलिए आपको मिला फॉर्म थोड़ा अलग दिख सकता है, पर खाने वही होते हैं। ₹20 सालाना प्रीमियम 1 जून 2022 से लागू योजना नियमों के अनुसार है; नियमों में लिखा है कि यह बदल सकता है, इसलिए रकम अपनी शाखा से पक्की कर लें।"
  },
  lastChecked: "2026-12-03",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "PMSBY Accident Insurance Form (Pradhan Mantri Suraksha Bima Yojana)", hi: "PMSBY दुर्घटना बीमा फॉर्म (प्रधानमंत्री सुरक्षा बीमा योजना)" },
  about: {
    en: "Pradhan Mantri Suraksha Bima Yojana is a Government accident insurance scheme that you join through your savings account. It is a one-year cover from 1 June to 31 May, renewed every year by auto-debit. Under the Rules effective 1 June 2022, the premium is Rs 20 a year. It pays Rs 2 lakh on death or total permanent disability due to an accident, and Rs 1 lakh on permanent partial disability. Any individual account holder (single or joint) of a participating bank or post office aged 18 (completed) to 70 can join, through one account only. You give this consent-cum-declaration form at your branch. Boxes marked ** are checked by the bank against its records. Hospital expenses are not reimbursed under this scheme.",
    hi: "प्रधानमंत्री सुरक्षा बीमा योजना सरकार की दुर्घटना बीमा योजना है, जिसमें आप अपने बचत खाते से जुड़ते हैं। यह 1 जून से 31 मई तक एक साल का बीमा है, जो हर साल ऑटो-डेबिट से नया होता है। 1 जून 2022 से लागू नियमों के अनुसार प्रीमियम ₹20 सालाना है। दुर्घटना से मृत्यु या पूरी स्थायी विकलांगता पर ₹2 लाख, और स्थायी आंशिक विकलांगता पर ₹1 लाख मिलते हैं। भाग लेने वाले बैंक या डाकघर का कोई भी व्यक्तिगत खाताधारक (अकेला या संयुक्त), जिसकी उम्र 18 (पूरे) से 70 साल हो, सिर्फ़ एक खाते से जुड़ सकता है। यह सहमति-सह-घोषणा फॉर्म अपनी शाखा में दें। ** वाले खाने बैंक अपने रिकॉर्ड से मिलाता है। अस्पताल के ख़र्च का पैसा इसमें नहीं मिलता।"
  },

  fields: [
    {
      label: { en: "Consent and auto-debit authorisation (page 1)", hi: "सहमति और ऑटो-डेबिट की अनुमति (पेज 1)" },
      quick: { en: "Read it; insurer and policy number come pre-printed", hi: "ध्यान से पढ़ें; बीमा कंपनी और पॉलिसी नंबर पहले से छपे होते हैं" },
      meaning: {
        en: "By signing the form you agree to join PMSBY with the insurer named, and allow the branch to debit Rs 20 now and every year \"after 25th May and not later than on 1st of June\" until you tell them to stop, or any revised amount they inform you of.",
        hi: "फॉर्म पर साइन करके आप बताई गई बीमा कंपनी के साथ PMSBY में जुड़ने की सहमति देते हैं, और शाखा को अभी ₹20 और फिर हर साल 25 मई के बाद और 1 जून से पहले तक पैसे काटने की अनुमति देते हैं, जब तक आप मना न करें; रकम बदले तो बताई गई नई रकम।"
      },
      write: {
        en: "You do not write anything here: the insurer's name and Master Policy number are \"To be pre-printed\" by the bank. Read the notes: \"accident\" means a sudden, unforeseen and involuntary event caused by external, violent and visible means, and the risk cover starts from the date the premium is auto-debited. You also declare you have not authorised any other bank or post office for this scheme. The FAQ says natural calamities and murder are covered, but suicide is not, and hospital expenses are not paid.",
        hi: "यहाँ आपको कुछ नहीं लिखना है: बीमा कंपनी का नाम और मास्टर पॉलिसी नंबर बैंक पहले से छापता है। नोट पढ़ें: \"दुर्घटना\" का मतलब है बाहरी, हिंसक और दिखाई देने वाले कारण से अचानक, अनचाही और अनजानी घटना, और बीमा उसी दिन से शुरू होता है जिस दिन प्रीमियम खाते से कटता है। आप यह भी घोषणा करते हैं कि इस योजना के लिए किसी और बैंक या डाकघर को अनुमति नहीं दी है। FAQ के अनुसार प्राकृतिक आपदा और हत्या से मृत्यु शामिल है, पर आत्महत्या नहीं, और अस्पताल का ख़र्च नहीं मिलता।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Joining through two accounts: cover stays only Rs 2 lakh and the extra premium can be forfeited", "Thinking the cover starts the day you sign, not the day of debit"],
        hi: ["दो खातों से जुड़ना: बीमा फिर भी सिर्फ़ ₹2 लाख रहेगा और ज़्यादा दिया प्रीमियम ज़ब्त हो सकता है", "यह समझना कि बीमा साइन करने के दिन से शुरू होता है, जबकि यह पैसा कटने के दिन से शुरू होता है"]
      },
      changed: {
        en: "Changed: the premium was revised from Rs 12 a year (older official FAQ, 2016) to Rs 20 a year, under the Scheme Rules with effect from 1 June 2022. Old forms printed with Rs 12 are out of date.",
        hi: "बदलाव: प्रीमियम पहले ₹12 सालाना था (2016 का पुराना आधिकारिक FAQ), जो 1 जून 2022 से लागू योजना नियमों में ₹20 सालाना हो गया। ₹12 छपे पुराने फॉर्म अब पुराने हैं।"
      }
    },
    {
      label: { en: "Name of the account holder** and Father's / husband's name**", hi: "खाताधारक का नाम** और पिता / पति का नाम**" },
      quick: { en: "Your name and father's or husband's name, as in bank", hi: "अपना और पिता या पति का नाम, बैंक रिकॉर्ड जैसा" },
      meaning: {
        en: "Your name and your father's or husband's name. Both have ** so the bank checks them against your account records.",
        hi: "आपका नाम और आपके पिता या पति का नाम। दोनों पर ** है, यानी बैंक इन्हें आपके खाते के रिकॉर्ड से मिलाएगा।"
      },
      write: {
        en: "Write your name exactly as in your bank or post office account. Write your father's name, or your husband's name if you are a married woman and prefer that.",
        hi: "अपना नाम वैसा ही लिखें जैसा बैंक या डाकघर खाते में है। पिता का नाम लिखें, या विवाहित महिला हैं और चाहें तो पति का नाम।"
      },
      documents: { en: ["Passbook"], hi: ["पासबुक"] },
      mistakes: {
        en: ["Name spelling different from the bank account"],
        hi: ["बैंक खाते से अलग स्पेलिंग में नाम लिखना"]
      }
    },
    {
      label: { en: "Address of the account holder, City / town / village, District, State, Pin Code", hi: "खाताधारक का पता, शहर / कस्बा / गाँव, ज़िला, राज्य, पिन कोड" },
      quick: { en: "Your full address with district, state and PIN", hi: "ज़िला, राज्य और पिन सहित पूरा पता" },
      meaning: {
        en: "Your postal address split into address, city/town/village, district, state and PIN code.",
        hi: "आपका डाक पता, जो पता, शहर/कस्बा/गाँव, ज़िला, राज्य और पिन कोड में बँटा है।"
      },
      write: {
        en: "Write your current address. The form does not say it must match a particular document; writing the address your bank has avoids confusion. If you have moved, ask the branch.",
        hi: "अपना अभी का पता लिखें। फॉर्म में यह नहीं लिखा कि पता किसी ख़ास दस्तावेज़ से मिलना चाहिए; बैंक में दर्ज पता लिखने से उलझन नहीं होती। पता बदल गया हो तो शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving out the PIN code"],
        hi: ["पिन कोड न लिखना"]
      }
    },
    {
      label: { en: "Mobile number of account holder", hi: "खाताधारक का मोबाइल नंबर" },
      quick: { en: "Your own 10-digit mobile number", hi: "अपना 10 अंकों का मोबाइल नंबर" },
      meaning: {
        en: "Your mobile number.",
        hi: "आपका मोबाइल नंबर।"
      },
      write: {
        en: "Write a number you use yourself. The form does not say what messages are sent to it; ask the branch if you want to know.",
        hi: "वह नंबर लिखें जो आप ख़ुद चलाते हैं। फॉर्म में यह नहीं लिखा कि इस पर कौन-से संदेश आएँगे; जानना हो तो शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing a wrong or old number"],
        hi: ["ग़लत या पुराना नंबर लिखना"]
      }
    },
    {
      label: { en: "Bank / Post Office Account No.** and IFSC Code of Bank Branch**", hi: "बैंक / डाकघर खाता नंबर** और शाखा का IFSC कोड**" },
      quick: { en: "Savings account number and branch IFSC, from passbook", hi: "पासबुक से बचत खाता नंबर और शाखा का IFSC" },
      meaning: {
        en: "The account from which the Rs 20 premium will be auto-debited every year, and your branch's IFSC code.",
        hi: "वह खाता जिससे हर साल ₹20 प्रीमियम ऑटो-डेबिट होगा, और आपकी शाखा का IFSC कोड।"
      },
      write: {
        en: "Copy both from your passbook or cheque book. You can join through only one account, even if you have accounts in many banks. Keep enough balance around 25 May to 1 June every year: the Rules say cover ends if the account is closed or the balance is not enough. If the cover stops, it can be restarted by paying the full annual premium, subject to conditions.",
        hi: "दोनों पासबुक या चेकबुक से लिखें। कई बैंकों में खाते हों, तब भी सिर्फ़ एक खाते से जुड़ सकते हैं। हर साल 25 मई से 1 जून के आसपास खाते में पैसे रखें: नियमों के अनुसार खाता बंद होने या पैसे कम होने पर बीमा ख़त्म हो जाता है। बीमा रुक जाए तो पूरा सालाना प्रीमियम देकर, शर्तों के साथ, फिर शुरू हो सकता है।"
      },
      documents: { en: ["Passbook or cheque book"], hi: ["पासबुक या चेकबुक"] },
      mistakes: {
        en: ["Wrong digit in the account number", "Empty account on the debit date, so the cover lapses"],
        hi: ["खाता नंबर का कोई अंक ग़लत लिखना", "कटौती के दिन खाता ख़ाली रहना, जिससे बीमा रुक जाता है"]
      }
    },
    {
      label: { en: "Name of the KYC document submitted, KYC Id number, and \"I hereby enclose a copy of my ...\"", hi: "जमा किए KYC दस्तावेज़ का नाम, KYC आईडी नंबर, और \"मैं अपनी ... की कॉपी लगा रहा/रही हूँ\"" },
      quick: { en: "Name one ID, e.g. AADHAAR, its number; attach copy", hi: "एक पहचान पत्र का नाम, जैसे आधार, उसका नंबर; कॉपी लगाएँ" },
      meaning: {
        en: "Which identity document you are giving as KYC, and its number. The same document name goes in the blank of the line \"I hereby enclose a copy of my ---- as proof of my identity (KYC)\" below the table.",
        hi: "KYC के लिए आप कौन-सा पहचान दस्तावेज़ दे रहे हैं, और उसका नंबर। यही नाम तालिका के नीचे वाली लाइन \"मैं अपनी पहचान के सबूत (KYC) के लिए ---- की कॉपी लगा रहा/रही हूँ\" की खाली जगह में भी लिखें।"
      },
      write: {
        en: "The form accepts any one of: Aadhaar card, Electoral Photo Identity Card (voter ID), MGNREGA card, Driving Licence, PAN card or Passport. The Rules say Aadhaar is the primary KYC for the account. Write the document's name, its number, and attach a copy.",
        hi: "फॉर्म के अनुसार इनमें से कोई एक चलेगा: आधार कार्ड, वोटर आईडी (EPIC), मनरेगा कार्ड, ड्राइविंग लाइसेंस, PAN कार्ड या पासपोर्ट। नियमों के अनुसार खाते के लिए आधार मुख्य KYC है। दस्तावेज़ का नाम, उसका नंबर लिखें और कॉपी लगाएँ।"
      },
      documents: { en: ["Copy of one of: Aadhaar, voter ID, MGNREGA card, Driving Licence, PAN card, Passport"], hi: ["इनमें से एक की कॉपी: आधार, वोटर आईडी, मनरेगा कार्ड, ड्राइविंग लाइसेंस, PAN कार्ड, पासपोर्ट"] },
      mistakes: {
        en: ["Leaving the blank in the \"I hereby enclose\" line empty", "Writing one document's name but attaching another"],
        hi: ["\"मैं ... की कॉपी लगा रहा हूँ\" वाली खाली जगह न भरना", "एक दस्तावेज़ का नाम लिखकर दूसरे की कॉपी लगाना"]
      }
    },
    {
      label: { en: "PAN Number, if available** and AADHAAR Number, if available**", hi: "PAN नंबर, अगर हो** और आधार नंबर, अगर हो**" },
      quick: { en: "PAN and Aadhaar numbers if you have them", hi: "PAN और आधार नंबर, अगर हों" },
      meaning: {
        en: "Your PAN and Aadhaar numbers. The form says \"if available\", so you leave a box blank only if you do not have that card.",
        hi: "आपका PAN और आधार नंबर। फॉर्म में लिखा है \"अगर हो\", इसलिए कोई खाना तभी खाली छोड़ें जब वह कार्ड आपके पास न हो।"
      },
      write: {
        en: "Write the 10-character PAN and the 12-digit Aadhaar number if you have them.",
        hi: "PAN हो तो 10 अक्षरों वाला PAN और आधार हो तो 12 अंकों वाला आधार नंबर लिखें।"
      },
      documents: { en: ["PAN card and Aadhaar card, if you have them"], hi: ["PAN कार्ड और आधार कार्ड, अगर हों"] },
      mistakes: {
        en: ["Mixing up O and 0 in the PAN"],
        hi: ["PAN में O और 0 में गड़बड़ करना"]
      }
    },
    {
      label: { en: "Date of birth** and E-mail Id**", hi: "जन्म तिथि** और ईमेल**" },
      quick: { en: "Date of birth (18 to 70) and your email", hi: "जन्म तिथि (18 से 70 साल) और अपना ईमेल" },
      meaning: {
        en: "Your date of birth, which shows you are in the allowed age, and your email address.",
        hi: "आपकी जन्म तिथि, जिससे पता चलता है कि आपकी उम्र सही सीमा में है, और आपका ईमेल।"
      },
      write: {
        en: "The Rules allow people aged 18 years (completed) to 70 years (age nearer birthday), and the cover ends at age 70. Write the full date with a four-digit year. If you have no email, ask the branch what to write.",
        hi: "नियमों के अनुसार 18 साल (पूरे) से 70 साल (नज़दीकी जन्मदिन के हिसाब से) तक के लोग जुड़ सकते हैं, और 70 साल पर बीमा ख़त्म होता है। पूरी तारीख़, चार अंकों के साल के साथ लिखें। ईमेल न हो तो शाखा से पूछें कि क्या लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Applying before completing 18 years", "Writing a date of birth different from the bank record"],
        hi: ["18 साल पूरे होने से पहले आवेदन करना", "बैंक रिकॉर्ड से अलग जन्म तिथि लिखना"]
      }
    },
    {
      label: { en: "Whether suffering from any disability; If yes, details thereof", hi: "क्या कोई विकलांगता है; अगर हाँ, तो उसका ब्यौरा" },
      quick: { en: "Write NO, or YES with short details", hi: "\"नहीं\" लिखें, या \"हाँ\" के साथ छोटा ब्यौरा" },
      meaning: {
        en: "Whether you already have any disability, and if so, what it is.",
        hi: "क्या आपको पहले से कोई विकलांगता है, और है तो कौन-सी।"
      },
      write: {
        en: "Answer honestly. The declaration says that if any information is found untrue, your membership is treated as cancelled. The form does not say how an existing disability affects claims; ask the branch.",
        hi: "सच-सच लिखें। घोषणा में लिखा है कि कोई जानकारी ग़लत निकली तो सदस्यता रद्द मानी जाएगी। पहले से मौजूद विकलांगता का दावे पर क्या असर होगा, यह फॉर्म में नहीं लिखा; शाखा से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving it blank instead of writing NO"],
        hi: ["\"नहीं\" लिखने के बजाय खाली छोड़ देना"]
      }
    },
    {
      label: { en: "Name and address of nominee, Date of Birth of nominee, Relationship with the account holder", hi: "नॉमिनी का नाम और पता, नॉमिनी की जन्म तिथि, खाताधारक से रिश्ता" },
      quick: { en: "Nominee's name, address, date of birth and relation", hi: "नॉमिनी का नाम, पता, जन्म तिथि और रिश्ता" },
      meaning: {
        en: "The person who gets the Rs 2 lakh if you die in an accident.",
        hi: "वह व्यक्ति जिसे दुर्घटना में आपकी मृत्यु होने पर ₹2 लाख मिलेंगे।"
      },
      write: {
        en: "Write the nominee's full name and address, date of birth, and relationship to you (for example MOTHER). The FAQ says a death claim is paid into the bank account of the nominee, or of the legal heirs if there is no nomination, so naming a nominee makes things easier for your family. A disability claim is paid into your own account.",
        hi: "नॉमिनी का पूरा नाम और पता, जन्म तिथि और आपसे रिश्ता (जैसे माँ) लिखें। FAQ के अनुसार मृत्यु का दावा नॉमिनी के बैंक खाते में, और नॉमिनी न हो तो क़ानूनी वारिसों के खाते में जाता है, इसलिए नॉमिनी बनाने से परिवार को आसानी होती है। विकलांगता का दावा आपके अपने खाते में आता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the nominee blank", "Not writing the nominee's date of birth"],
        hi: ["नॉमिनी खाली छोड़ना", "नॉमिनी की जन्म तिथि न लिखना"]
      }
    },
    {
      label: { en: "Name and address of Guardian / appointee (if nominee is minor) and relationship with the nominee", hi: "अभिभावक / नियुक्त व्यक्ति का नाम और पता (नॉमिनी नाबालिग हो तो) और नॉमिनी से रिश्ता" },
      quick: { en: "Only if nominee is under 18: guardian's details", hi: "सिर्फ़ नॉमिनी 18 से कम हो तो: अभिभावक की जानकारी" },
      meaning: {
        en: "If your nominee is a child, an adult (guardian or appointee) who will receive the claim for the child.",
        hi: "अगर नॉमिनी बच्चा है, तो एक बालिग व्यक्ति (अभिभावक या नियुक्त व्यक्ति) जो बच्चे की ओर से दावे की रकम लेगा।"
      },
      write: {
        en: "Fill only when the nominee is a minor: guardian's name, address and relationship with the nominee. If your nominee is an adult, leave it blank.",
        hi: "सिर्फ़ तब भरें जब नॉमिनी नाबालिग हो: अभिभावक का नाम, पता और नॉमिनी से रिश्ता। नॉमिनी बालिग है तो खाली छोड़ें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Naming a minor nominee without a guardian"],
        hi: ["नाबालिग नॉमिनी के साथ अभिभावक का नाम न लिखना"]
      }
    },
    {
      label: { en: "Mobile number and Email id of nominee and of guardian / appointee", hi: "नॉमिनी और अभिभावक / नियुक्त व्यक्ति का मोबाइल नंबर और ईमेल" },
      quick: { en: "Nominee's mobile and email; guardian's only if minor", hi: "नॉमिनी का मोबाइल और ईमेल; अभिभावक का सिर्फ़ नाबालिग होने पर" },
      meaning: {
        en: "Contact details of the nominee, and of the guardian if there is one.",
        hi: "नॉमिनी का, और अगर अभिभावक है तो उसका, संपर्क।"
      },
      write: {
        en: "Write the nominee's mobile number and email if they have them. Fill the guardian's columns only if you named a guardian.",
        hi: "नॉमिनी का मोबाइल नंबर और ईमेल (हो तो) लिखें। अभिभावक वाले खाने तभी भरें जब आपने अभिभावक का नाम लिखा हो।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing your own number in the nominee's box"],
        hi: ["नॉमिनी के खाने में अपना ही नंबर लिख देना"]
      }
    },
    {
      label: { en: "Declaration: Date and Signature", hi: "घोषणा: तारीख़ और हस्ताक्षर" },
      quick: { en: "Date and sign as in your bank records", hi: "तारीख़ लिखें और बैंक रिकॉर्ड जैसे साइन करें" },
      meaning: {
        en: "You declare everything is true and that, if anything is found untrue, your membership is treated as cancelled.",
        hi: "आप घोषणा करते हैं कि सब जानकारी सही है, और कुछ ग़लत निकला तो आपकी सदस्यता रद्द मानी जाएगी।"
      },
      write: {
        en: "Write the date and sign. The bank verifies your signature against its records, so sign the same way as on your account. The cover year runs 1 June to 31 May; the Rules say you can join later in the year by paying the full annual premium, and cover starts from the debit date.",
        hi: "तारीख़ लिखें और साइन करें। बैंक आपके साइन अपने रिकॉर्ड से मिलाता है, इसलिए खाते जैसा ही साइन करें। बीमा का साल 1 जून से 31 मई तक है; नियमों के अनुसार साल के बीच में भी पूरा सालाना प्रीमियम देकर जुड़ सकते हैं, और बीमा पैसा कटने के दिन से शुरू होता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Signature not matching the bank record"],
        hi: ["साइन बैंक के रिकॉर्ड से न मिलना"]
      }
    },
    {
      label: { en: "Bank / Post Office verification (official's signature and stamp) and Acknowledgement slip", hi: "बैंक / डाकघर की जाँच (अधिकारी के साइन और मुहर) और पावती पर्ची" },
      quick: { en: "Leave blank; collect the acknowledgement-cum-certificate slip", hi: "खाली छोड़ें; पावती-सह-बीमा प्रमाणपत्र पर्ची ले लें" },
      meaning: {
        en: "The bank official confirms your details and signature from their records, then signs and stamps. Page 3 of the form is the \"Acknowledgement slip cum Certificate of Insurance\" and agent/BC details, also filled by the bank.",
        hi: "बैंक अधिकारी अपने रिकॉर्ड से आपकी जानकारी और साइन की पुष्टि करके साइन और मुहर लगाता है। फॉर्म का पेज 3 \"पावती पर्ची-सह-बीमा प्रमाणपत्र\" और एजेंट/BC की जानकारी है, जिसे भी बैंक भरता है।"
      },
      write: {
        en: "Do not write here. Ask for the signed acknowledgement slip with your name, account number and Master Policy number, and keep it. To stop the yearly debit later, tell your branch; the authorisation runs \"until further instructions\".",
        hi: "यहाँ कुछ न लिखें। अपने नाम, खाता नंबर और मास्टर पॉलिसी नंबर वाली साइन की हुई पावती पर्ची माँगें और सँभालकर रखें। बाद में सालाना कटौती बंद करनी हो तो शाखा को बताएँ; अनुमति \"अगले निर्देश तक\" चलती है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Not taking the acknowledgement slip"],
        hi: ["पावती पर्ची न लेना"]
      }
    }
  ]
});
