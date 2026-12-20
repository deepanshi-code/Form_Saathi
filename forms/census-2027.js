// Checked against these official texts (read 20-12-2026):
// 1. "Census of India 2027 (Population Enumeration) Household Schedule for Self-Enumeration (SE) Portal", 7 pages,
//    shown as "PE Question" on the official Self-Enumeration portal https://se.census.gov.in
//    (file: https://se.census.gov.in/self-enumeration/public/api/v1/files/PE_Schedule_for_SE_Portal.pdf).
//    All 40 questions and every answer choice below are taken from it.
// 2. Gazette of India notification S.O. 4505(E) dated 14-08-2026 (Office of the Registrar General, India): the 40 items
//    of the Household Schedule. From censusindia.gov.in, catalog 47163 (GAZ_NOTIFICATION_15.pdf).
// 3. Gazette of India notification S.O. 5913(E) dated 30-10-2026: Phase II dates for all States/UTs except Manipur
//    (till further declaration), Goa, Uttar Pradesh, Punjab, Uttarakhand, Ladakh and the snow-bound non-synchronous areas
//    of Himachal Pradesh and Jammu & Kashmir. From censusindia.gov.in, catalog 47179 (GAZ_NOTIFICATION_20.pdf).
// 4. The censusindia.gov.in home page ("नवीनतम जानकारी", read 20-12-2026) and the SE portal's notice and FAQ
//    (se.census.gov.in, /locales/en/faq.json): dates for Uttar Pradesh, Punjab, Goa and the non-snow-bound areas of
//    Uttarakhand, the SE ID, the enumerator's visit, and the answers to tricky cases quoted below.
// Not read: the Gazette notification of 05-09-2026 for those four States (catalog 47171), so their reference date is
// not given here. Where the official texts are silent, the guide says "ask the enumerator / call 1855".

window.FORMS.push({
  id: "census-2027",
  verified: true,
  source: {
    title: "Census of India 2027 (Population Enumeration) Household Schedule for Self-Enumeration (SE) Portal (ORGI, se.census.gov.in); Gazette notifications S.O. 4505(E) of 14-08-2026 (40 items) and S.O. 5913(E) of 30-10-2026 (dates); SE portal FAQ",
    url: "https://se.census.gov.in/self-enumeration/public/api/v1/files/PE_Schedule_for_SE_Portal.pdf"
  },
  caution: {
    en: "This is Phase II of Census 2027 (population count, called “janganana”). Dates depend on your State. Uttar Pradesh, Punjab, Goa and the non-snow-bound areas of Uttarakhand: self-enumeration was 16–30 November 2026, house-to-house counting is 1 December 2026 to 4 January 2027, and the revision round is 5–9 January 2027. Most other States and UTs: self-enumeration 10–24 January 2027, house-to-house counting 25 January to 28 February 2027, revision round 1–5 March 2027, reference date 00:00 hours on 1 March 2027. Manipur, Ladakh and the snow-bound areas of Himachal Pradesh and Jammu & Kashmir have their own dates: check censusindia.gov.in. Self-enumeration is optional; the enumerator visits every household anyway. No documents are uploaded or collected. Census helpline: 1855 or 1800-180-1855.",
    hi: "यह जनगणना 2027 का दूसरा चरण है (जनसंख्या गणना)। तारीख़ें आपके राज्य पर निर्भर हैं। उत्तर प्रदेश, पंजाब, गोवा और उत्तराखंड के बर्फ़ से मुक्त इलाक़े: स्व-गणना 16–30 नवंबर 2026 तक थी, घर-घर गणना 1 दिसंबर 2026 से 4 जनवरी 2027 तक है, और संशोधन चरण 5–9 जनवरी 2027 है। ज़्यादातर दूसरे राज्य और केंद्र शासित प्रदेश: स्व-गणना 10–24 जनवरी 2027, घर-घर गणना 25 जनवरी से 28 फ़रवरी 2027, संशोधन चरण 1–5 मार्च 2027, संदर्भ तिथि 1 मार्च 2027 रात 00:00 बजे। मणिपुर, लद्दाख और हिमाचल प्रदेश व जम्मू-कश्मीर के बर्फ़ वाले इलाक़ों की तारीख़ें अलग हैं: censusindia.gov.in देखें। स्व-गणना अपनी मर्ज़ी से है; प्रगणक (enumerator) हर घर आता ही है। कोई दस्तावेज़ अपलोड नहीं होता, न लिया जाता है। जनगणना हेल्पलाइन: 1855 या 1800-180-1855।"
  },
  lastChecked: "2026-12-20",

  category: { en: "Government", hi: "सरकारी" },
  name: { en: "Census 2027: Household Schedule (population count)", hi: "जनगणना 2027: परिवार अनुसूची (जनसंख्या गणना)" },
  about: {
    en: "In the Census, 40 questions are asked about every person in your household: name, age, education, work, migration, children and ID numbers. Usually the enumerator (census worker) visits your home and fills the answers on a phone. Before that, the head of household or any responsible adult can fill the same questions online at se.census.gov.in (self-enumeration) for all members with one login, and gets an SE ID to show the enumerator. No document is needed or uploaded: you answer as per your knowledge and belief. This guide explains each question and its answer choices, so you can collect the answers for your family in advance.",
    hi: "जनगणना में आपके परिवार के हर व्यक्ति के बारे में 40 सवाल पूछे जाते हैं: नाम, उम्र, पढ़ाई, काम, प्रवास (कहीं और से आना), बच्चे और पहचान नंबर। आम तौर पर प्रगणक (जनगणना कर्मचारी) घर आकर फ़ोन पर जवाब भरता है। उससे पहले परिवार का मुखिया या कोई भी ज़िम्मेदार वयस्क se.census.gov.in पर एक ही लॉगिन से सभी सदस्यों के यही सवाल ऑनलाइन भर सकता है (स्व-गणना), और उसे एक SE ID मिलती है जो प्रगणक को दिखानी होती है। कोई दस्तावेज़ नहीं चाहिए, न अपलोड होता है: आप अपनी जानकारी के अनुसार जवाब देते हैं। यह गाइड हर सवाल और उसके विकल्प समझाती है, ताकि आप पहले से परिवार के जवाब तैयार रख सकें।"
  },

  fields: [
    {
      label: { en: "Who to count in your household", hi: "परिवार में किसे गिनना है" },
      quick: { en: "Everyone who normally lives here, including those temporarily away", hi: "जो आम तौर पर यहाँ रहते हैं, कुछ समय के लिए बाहर गए लोग भी" },
      meaning: {
        en: "The questions are asked for every member, one by one, starting with the head of household. The official FAQ explains who belongs: people who normally live in the household but are temporarily away and expected to return by the end of the enumeration period are included. Visitors staying with you are included only if they will be away from their own usual home for the whole enumeration period.",
        hi: "सवाल हर सदस्य के लिए, एक-एक करके, परिवार के मुखिया से शुरू करके पूछे जाते हैं। आधिकारिक FAQ के अनुसार: जो लोग आम तौर पर इस परिवार में रहते हैं पर कुछ समय के लिए बाहर हैं और गणना की अवधि ख़त्म होने तक लौट आएँगे, उन्हें शामिल करें। आपके घर ठहरे मेहमान तभी शामिल होंगे जब वे पूरी गणना अवधि में अपने घर से दूर रहेंगे।"
      },
      write: {
        en: "Make a list of all members before you start. If the usual head is away for the whole enumeration period and is not counted in this household, the person now managing the household is recorded as the head. On the portal, the system asks whether all members have been added; use “Add More” for anyone left out before final submission.",
        hi: "शुरू करने से पहले सभी सदस्यों की सूची बना लें। अगर आम मुखिया पूरी गणना अवधि में बाहर हैं और इस परिवार में नहीं गिने जा रहे, तो जो व्यक्ति अभी घर चला रहा है उसे मुखिया लिखा जाता है। पोर्टल पूछता है कि क्या सभी सदस्य जुड़ गए; अंतिम सबमिट से पहले छूटे हुए व्यक्ति को “Add More” से जोड़ें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving out a member who is away for a short time and will return", "Counting a guest who will go back home during the enumeration period"],
        hi: ["थोड़े समय के लिए बाहर गए और लौटने वाले सदस्य को छोड़ देना", "ऐसे मेहमान को गिनना जो गणना अवधि में अपने घर लौट जाएगा"]
      }
    },
    {
      label: { en: "1–2. Name and relationship to head", hi: "1–2. नाम और मुखिया से रिश्ता" },
      quick: { en: "Full name of each member; head of household first", hi: "हर सदस्य का पूरा नाम; पहले परिवार का मुखिया" },
      meaning: {
        en: "Question 1 is the person's name, starting with the head of household. Question 2 is the person's relationship to the head, chosen from a list on the portal.",
        hi: "सवाल 1 व्यक्ति का नाम है, परिवार के मुखिया से शुरू करके। सवाल 2 मुखिया से उस व्यक्ति का रिश्ता है, जो पोर्टल पर सूची से चुना जाता है।"
      },
      write: {
        en: "Write the name in full (up to 100 characters). Only if a name is too long may it be shortened, as the person prefers. No document is needed to prove the name. Then choose how each person is related to the head (for example, the head's wife, son or mother).",
        hi: "नाम पूरा लिखें (100 अक्षर तक)। सिर्फ़ बहुत लंबा नाम हो तो व्यक्ति की पसंद से छोटा कर सकते हैं। नाम साबित करने के लिए कोई दस्तावेज़ नहीं चाहिए। फिर हर व्यक्ति का मुखिया से रिश्ता चुनें (जैसे मुखिया की पत्नी, बेटा या माँ)।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing only a nickname or initials", "Choosing the relationship to yourself instead of to the head"],
        hi: ["सिर्फ़ घर का नाम या शुरुआती अक्षर लिखना", "मुखिया की जगह अपने से रिश्ता चुन लेना"]
      }
    },
    {
      label: { en: "3. Sex", hi: "3. लिंग" },
      quick: { en: "One of: Male, Female, Transgender person", hi: "इनमें से एक: Male, Female, Transgender person" },
      meaning: {
        en: "The choices on the official schedule are Male, Female and Transgender person.",
        hi: "आधिकारिक सूची में विकल्प हैं: Male (पुरुष), Female (महिला) और Transgender person (ट्रांसजेंडर व्यक्ति)।"
      },
      write: {
        en: "Choose one option for each person from the list.",
        hi: "हर व्यक्ति के लिए सूची से एक विकल्प चुनें।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Leaving it unselected for a child or elderly member"], hi: ["बच्चे या बुज़ुर्ग सदस्य के लिए विकल्प न चुनना"] }
    },
    {
      label: { en: "4. Date of birth and age", hi: "4. जन्म तिथि और उम्र" },
      quick: { en: "Date of birth as DD-MM-YYYY; age in completed years", hi: "जन्म तिथि DD-MM-YYYY में; उम्र पूरे सालों में" },
      meaning: {
        en: "4(a) is the date of birth by the English calendar, written day-month-year. 4(b) is the age in completed years, as on the last birthday.",
        hi: "4(a) अंग्रेज़ी कैलेंडर के अनुसार जन्म तिथि है, दिन-महीना-साल में। 4(b) पूरे सालों में उम्र है, पिछले जन्मदिन के अनुसार।"
      },
      write: {
        en: "Enter the date as DD-MM-YYYY, for example 05-08-1975. Age is in completed years, so someone who is 34 years and 11 months is 34. A child under one year is age 0. If a person does not remember the date and has no document, the official FAQ says age may be worked out from things like a Kundli, Janampatri, Tamra-patra or a well-known historical event; if you give the age, the year of birth is calculated.",
        hi: "तारीख़ DD-MM-YYYY में लिखें, जैसे 05-08-1975। उम्र पूरे सालों में होती है, यानी 34 साल 11 महीने का व्यक्ति 34 का है। एक साल से छोटे बच्चे की उम्र 0 है। अगर किसी को तारीख़ याद नहीं और कोई दस्तावेज़ नहीं है, तो आधिकारिक FAQ के अनुसार उम्र कुंडली, जन्मपत्री, ताम्र-पत्र या किसी बड़ी ऐतिहासिक घटना से अंदाज़ लगाई जा सकती है; उम्र देने पर जन्म का साल अपने-आप निकल जाता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing month first (08-05-1975 for 5 August)", "Rounding age up to the next birthday"],
        hi: ["महीना पहले लिखना (5 अगस्त के लिए 08-05-1975)", "उम्र अगले जन्मदिन तक बढ़ाकर लिखना"]
      }
    },
    {
      label: { en: "5–7. Marital status, age at marriage, spouse", hi: "5–7. वैवाहिक स्थिति, शादी की उम्र, पति/पत्नी" },
      quick: { en: "Never married, currently married, widowed, separated or divorced", hi: "अविवाहित, विवाहित, विधवा/विधुर, अलग रह रहे या तलाक़शुदा" },
      meaning: {
        en: "Question 5 choices: Never Married, Currently Married, Widowed, Separated, Divorced. Question 6 is the age at marriage in completed years. Question 7 is the spouse's name: if the spouse is a member of the household, choose them from the list; otherwise write the name.",
        hi: "सवाल 5 के विकल्प: Never Married (कभी शादी नहीं), Currently Married (अभी विवाहित), Widowed (विधवा/विधुर), Separated (अलग रह रहे), Divorced (तलाक़शुदा)। सवाल 6 शादी के समय की उम्र है, पूरे सालों में। सवाल 7 पति/पत्नी का नाम है: अगर वे इसी परिवार में हैं तो सूची से चुनें, वरना नाम लिखें।"
      },
      write: {
        en: "The official FAQ says: living apart without a legal divorce is “Separated”; “Divorced” only after a legal divorce. A person married by custom or law is “Currently Married” even if the couple has not started living together or the Gauna has not happened. For someone married twice, give the age at the first marriage.",
        hi: "आधिकारिक FAQ के अनुसार: क़ानूनी तलाक़ के बिना अलग रहना “Separated” है; “Divorced” सिर्फ़ क़ानूनी तलाक़ के बाद। रीति-रिवाज़ या क़ानून से शादीशुदा व्यक्ति “Currently Married” है, भले ही दंपति साथ रहना शुरू न किया हो या गौना न हुआ हो। दो बार शादी हुई हो तो पहली शादी की उम्र लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Choosing “Divorced” without a legal divorce", "Giving the age at the second marriage"],
        hi: ["क़ानूनी तलाक़ के बिना “Divorced” चुनना", "दूसरी शादी की उम्र लिखना"]
      }
    },
    {
      label: { en: "8–9. Nationality and religion", hi: "8–9. राष्ट्रीयता और धर्म" },
      quick: { en: "Nationality as declared; religion from the list, or Other", hi: "बताई गई राष्ट्रीयता; धर्म सूची से, या Other" },
      meaning: {
        en: "Question 8 is nationality as declared by the person; if another country is chosen, its name is entered. Question 9 choices: Hindu, Muslim, Christian, Sikh, Buddhist, Jain, Other. With “Other”, write the religion's name in full.",
        hi: "सवाल 8 व्यक्ति द्वारा बताई गई राष्ट्रीयता है; कोई दूसरा देश चुनें तो उसका नाम लिखें। सवाल 9 के विकल्प: Hindu, Muslim, Christian, Sikh, Buddhist, Jain, Other। “Other” चुनें तो धर्म का पूरा नाम लिखें।"
      },
      write: {
        en: "Answer for each person separately. The official FAQ says a person who follows no religion can choose “Other” and write “No Religion”, “Atheist” or “Agnostic”.",
        hi: "हर व्यक्ति के लिए अलग जवाब दें। आधिकारिक FAQ के अनुसार जो व्यक्ति कोई धर्म नहीं मानता, वह “Other” चुनकर “No Religion”, “Atheist” या “Agnostic” लिख सकता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Choosing “Other” and leaving the name blank"], hi: ["“Other” चुनकर नाम खाली छोड़ देना"] }
    },
    {
      label: { en: "10. Scheduled Caste, Scheduled Tribe or caste", hi: "10. अनुसूचित जाति, अनुसूचित जनजाति या जाति" },
      quick: { en: "SC? If not, ST? If neither, caste name or an option", hi: "SC? नहीं तो ST? दोनों नहीं तो जाति का नाम या विकल्प" },
      meaning: {
        en: "10(a): Is this person Scheduled Caste (SC)? Yes/No; if Yes, choose the caste name. 10(b), if No in 10(a): Scheduled Tribe (ST)? Yes/No; if Yes, choose the tribe. 10(c), if No to both: “Enter Name of the Caste”, or “Does not want to declare Caste”, or “No Caste”. The schedule notes that SC can be only among Hindus, Sikhs and Buddhists, while ST can be from any religion.",
        hi: "10(a): क्या व्यक्ति अनुसूचित जाति (SC) से है? हाँ/नहीं; हाँ तो जाति का नाम चुनें। 10(b), अगर 10(a) में नहीं: अनुसूचित जनजाति (ST)? हाँ/नहीं; हाँ तो जनजाति चुनें। 10(c), दोनों में नहीं: “Enter Name of the Caste” (जाति का नाम लिखें), या “Does not want to declare Caste” (जाति नहीं बताना चाहते), या “No Caste” (कोई जाति नहीं)। सूची में लिखा है कि SC सिर्फ़ हिंदू, सिख और बौद्ध में हो सकते हैं, जबकि ST किसी भी धर्म के हो सकते हैं।"
      },
      write: {
        en: "Answered for every member. For SC or ST, the official FAQ says the caste or tribe name must match your State's official list on the portal; general words like “Dalit” or “Adivasi” are not enough. If you don't want to give a caste, choose “Does not want to declare Caste”.",
        hi: "हर सदस्य के लिए पूछा जाता है। SC या ST के लिए आधिकारिक FAQ कहता है कि जाति या जनजाति का नाम पोर्टल पर आपके राज्य की आधिकारिक सूची से मिलना चाहिए; “दलित” या “आदिवासी” जैसे आम शब्द काफ़ी नहीं हैं। जाति नहीं बताना चाहते तो “Does not want to declare Caste” चुनें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing “Dalit” or “Adivasi” instead of the exact caste or tribe name", "Marking SC for a person whose religion is not Hindu, Sikh or Buddhist"],
        hi: ["सही जाति/जनजाति के नाम की जगह “दलित” या “आदिवासी” लिखना", "हिंदू, सिख या बौद्ध के अलावा धर्म वाले व्यक्ति को SC बताना"]
      }
    },
    {
      label: { en: "11–12. Father's and mother's details", hi: "11–12. पिता और माता की जानकारी" },
      quick: { en: "Name, date of birth, place of birth, religion of each parent", hi: "हर माता-पिता का नाम, जन्म तिथि, जन्म स्थान, धर्म" },
      meaning: {
        en: "For each person, four details of the father and of the mother: (a) name, (b) date of birth (day-month-year), (c) place of birth (State/District/Village or Town with locality, or the country if outside India), (d) religion. If the parent lives in the household, choose them from the list instead.",
        hi: "हर व्यक्ति के लिए पिता और माता की चार जानकारियाँ: (a) नाम, (b) जन्म तिथि (दिन-महीना-साल), (c) जन्म स्थान (राज्य/ज़िला/गाँव या कस्बा और मोहल्ला, या भारत से बाहर हो तो देश), (d) धर्म। अगर माता या पिता इसी परिवार में रहते हैं, तो उन्हें सूची से चुनें।"
      },
      write: {
        en: "The official FAQ says both parents' details are needed even if they have died, as far as you know them. Ask elders in advance about grandparents' birth dates and places, because the head's own parents' details are asked too.",
        hi: "आधिकारिक FAQ के अनुसार माता-पिता की जानकारी देनी है, भले ही उनका देहांत हो गया हो, जितनी आपको पता है। मुखिया के अपने माता-पिता की जानकारी भी पूछी जाती है, इसलिए दादा-दादी/नाना-नानी की जन्म तिथि और जगह पहले से बड़ों से पूछ लें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Skipping a parent who has died", "Typing the parent again instead of choosing them when they live in the household"],
        hi: ["देहांत हो चुके माता या पिता की जानकारी छोड़ देना", "इसी परिवार में रहने वाले माता-पिता को सूची से चुनने के बजाय दोबारा लिखना"]
      }
    },
    {
      label: { en: "13. Disability", hi: "13. दिव्यांगता" },
      quick: { en: "Any disability? If yes, up to 3 types", hi: "कोई दिव्यांगता? हाँ तो अधिकतम 3 प्रकार" },
      meaning: {
        en: "13(a): Does this person have any disability? Yes/No. 13(b), if Yes, choose up to 3: In Seeing, In Hearing, In Speech, In Mobility, Intellectual disability, Mental illness, Due to acid attack, Due to chronic neurological disease, Due to blood disorder.",
        hi: "13(a): क्या व्यक्ति को कोई दिव्यांगता है? हाँ/नहीं। 13(b), हाँ तो अधिकतम 3 चुनें: देखने में, सुनने में, बोलने में, चलने-फिरने में, बौद्धिक दिव्यांगता, मानसिक बीमारी, एसिड हमले से, पुरानी तंत्रिका (neurological) बीमारी से, रक्त विकार (blood disorder) से।"
      },
      write: {
        en: "No certificate or medical document is needed. If a person has more than one, choose up to three in order of severity, the most serious first.",
        hi: "कोई प्रमाणपत्र या मेडिकल दस्तावेज़ नहीं चाहिए। एक से ज़्यादा हों तो गंभीरता के क्रम में अधिकतम तीन चुनें, सबसे गंभीर पहले।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Listing more than three types"], hi: ["तीन से ज़्यादा प्रकार चुनना"] }
    },
    {
      label: { en: "14. Mother tongue and other languages", hi: "14. मातृभाषा और दूसरी भाषाएँ" },
      quick: { en: "Mother tongue, then two other languages best known", hi: "मातृभाषा, फिर सबसे अच्छी आने वाली दो और भाषाएँ" },
      meaning: {
        en: "14(a) is the mother tongue. 14(b) and 14(c) are two other languages the person knows, in order of how well they know them, not counting the mother tongue. Names are written in full.",
        hi: "14(a) मातृभाषा है। 14(b) और 14(c) दो और भाषाएँ हैं जो व्यक्ति जानता है, जितनी अच्छी आती हैं उस क्रम में, मातृभाषा को छोड़कर। नाम पूरे लिखें।"
      },
      write: {
        en: "Answer for each member; family members may have different mother tongues. Write language names in full (for example “Garhwali”, not an abbreviation).",
        hi: "हर सदस्य के लिए जवाब दें; परिवार के लोगों की मातृभाषा अलग हो सकती है। भाषा का पूरा नाम लिखें (जैसे “गढ़वाली”, छोटा रूप नहीं)।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Repeating the mother tongue in 14(b) or 14(c)"], hi: ["14(b) या 14(c) में फिर से मातृभाषा लिखना"] }
    },
    {
      label: { en: "15–17. Literacy, study and education", hi: "15–17. साक्षरता, पढ़ाई और शिक्षा" },
      quick: { en: "Literate? Digitally literate? Studying now? Highest level and stream", hi: "साक्षर? डिजिटल साक्षर? अभी पढ़ रहे? सबसे ऊँची पढ़ाई और विषय" },
      meaning: {
        en: "15(a), for age 7 and above: Literate or Illiterate. 15(b), only if literate: digitally literate? Yes/No. 16: Attending (School, College, Vocational, Professional, Special Institution for disabled, Literacy Centre, Other Institution) or Not attending (Attended before, Never attended). 17(a) highest level: Pre-primary, Class 1–12, I.T.I., Diploma/certificate, Bachelor/undergraduate, PG Diploma, Masters/Post graduate, M. Phil, Doctorate & above. 17(b), for Class 11 or higher, the stream: Arts/Social science, Science, Commerce, Engineering & Technology, IT & Computer, Language, Medical science, Education, Management, Law, Agriculture & allied activity, Other.",
        hi: "15(a), 7 साल और उससे ऊपर: साक्षर (Literate) या निरक्षर (Illiterate)। 15(b), सिर्फ़ साक्षर हो तो: डिजिटल साक्षर? हाँ/नहीं। 16: पढ़ रहे हैं (स्कूल, कॉलेज, व्यावसायिक, प्रोफ़ेशनल, दिव्यांगों की विशेष संस्था, साक्षरता केंद्र, अन्य संस्था) या नहीं पढ़ रहे (पहले पढ़े थे, कभी नहीं पढ़े)। 17(a) सबसे ऊँची पढ़ाई: प्री-प्राइमरी, कक्षा 1–12, ITI, डिप्लोमा/सर्टिफ़िकेट, स्नातक, PG डिप्लोमा, स्नातकोत्तर, M.Phil, डॉक्टरेट और ऊपर। 17(b), कक्षा 11 या ऊपर के लिए विषय: कला/सामाजिक विज्ञान, विज्ञान, वाणिज्य, इंजीनियरिंग, IT और कंप्यूटर, भाषा, चिकित्सा, शिक्षा, प्रबंधन, क़ानून, कृषि, अन्य।"
      },
      write: {
        en: "The official FAQ says digital literacy is only for literate persons, and making phone calls alone is not enough: the person should be able to use a phone, tablet or computer, send messages or email, search the internet, use online services and make digital or UPI payments.",
        hi: "आधिकारिक FAQ के अनुसार डिजिटल साक्षरता सिर्फ़ साक्षर व्यक्ति के लिए है, और सिर्फ़ फ़ोन पर बात करना काफ़ी नहीं: व्यक्ति फ़ोन, टैबलेट या कंप्यूटर चला सके, मैसेज या ईमेल भेज सके, इंटरनेट पर खोज सके, ऑनलाइन सेवाएँ और डिजिटल/UPI भुगतान कर सके।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Marking someone digitally literate only because they make calls", "Giving the course being studied now as the highest level already completed"],
        hi: ["सिर्फ़ फ़ोन करने वाले को डिजिटल साक्षर बताना", "अभी चल रही पढ़ाई को पूरी हो चुकी सबसे ऊँची पढ़ाई बताना"]
      }
    },
    {
      label: { en: "18–19. Work in the last year", hi: "18–19. पिछले एक साल में काम" },
      quick: { en: "Worked last year? Main, marginal or semi-marginal; type of work", hi: "पिछले साल काम किया? मुख्य, सीमांत या अर्ध-सीमांत; काम का प्रकार" },
      meaning: {
        en: "18: Worked any time during last year? Yes: Main worker (6 months or more), Marginal worker (3 months or more but less than 6), Semi-marginal worker (less than 3 months). No: Non-worker. 19, for workers: Cultivator, Agricultural Labourer, Worker in household industry, or Other worker in plantation/livestock/forestry/fishing, manufacturing, construction, services or other activities.",
        hi: "18: पिछले एक साल में कभी काम किया? हाँ: मुख्य कामगार (6 महीने या ज़्यादा), सीमांत (3 महीने या ज़्यादा पर 6 से कम), अर्ध-सीमांत (3 महीने से कम)। नहीं: ग़ैर-कामगार। 19, कामगार के लिए: किसान (Cultivator), खेतिहर मज़दूर, घरेलू उद्योग में कामगार, या दूसरे काम: बागान/पशुपालन/वन/मछली, विनिर्माण, निर्माण, सेवाएँ या अन्य।"
      },
      write: {
        en: "Count the months of work in the last one year. The official FAQ says a student who also works part-time is generally treated as a worker.",
        hi: "पिछले एक साल में काम के महीने गिनें। आधिकारिक FAQ के अनुसार जो छात्र पार्ट-टाइम काम भी करता है, उसे आम तौर पर कामगार माना जाता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Marking a student with a part-time job as a non-worker"], hi: ["पार्ट-टाइम काम करने वाले छात्र को ग़ैर-कामगार बताना"] }
    },
    {
      label: { en: "20–22. Occupation, industry, class of worker", hi: "20–22. पेशा, उद्योग और कामगार की श्रेणी" },
      quick: { en: "Actual work done; where; employer, employee, single or family worker", hi: "असली काम; कहाँ; मालिक, कर्मचारी, अकेले या परिवार में" },
      meaning: {
        en: "For workers in household industry or other work. 20 Occupation: a description of the actual work. 21 Nature of industry, trade or service where the person works or is self-employed. 22 Class of worker: Employer, Employee, Single worker, Family worker.",
        hi: "घरेलू उद्योग या दूसरे काम वाले कामगारों के लिए। 20 पेशा: असली काम का विवरण। 21 उद्योग, व्यापार या सेवा का प्रकार जहाँ व्यक्ति काम करता है या स्व-रोज़गार है। 22 कामगार की श्रेणी: Employer (मालिक जो दूसरों को काम पर रखे), Employee (कर्मचारी), Single worker (अकेले अपना काम), Family worker (परिवार के काम में)।"
      },
      write: {
        en: "Occupation means the actual work done during the last one year (for example “mobile phone repair”, not just “service”). The portal suggests words as you type.",
        hi: "पेशा मतलब पिछले एक साल में किया गया असली काम (जैसे “मोबाइल फ़ोन रिपेयर”, सिर्फ़ “सर्विस” नहीं)। टाइप करते समय पोर्टल शब्द सुझाता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Writing a vague word like “job” or “private” as the occupation"], hi: ["पेशे में “नौकरी” या “प्राइवेट” जैसे अधूरे शब्द लिखना"] }
    },
    {
      label: { en: "23–25. Non-workers, looking for work, travel to work", hi: "23–25. ग़ैर-कामगार, काम की तलाश, काम पर जाना" },
      quick: { en: "Student, household duties, etc.; seeking work; distance and travel mode", hi: "छात्र, घरेलू काम आदि; काम की तलाश; दूरी और साधन" },
      meaning: {
        en: "23, for marginal, semi-marginal and non-workers: Student, Household duties, Dependent, Pensioner, Rentier, Other. 24 Seeking or available for work: Yes (full time or part time) or No. 25, for other workers: one-way distance in km and travel time from home to work, and the mode: On foot, Bicycle, Moped/Scooter/Motor Cycle, Car/Jeep/Van, Tempo/Autorickshaw/Taxi, Bus, Train/Metro rail, Water Transport, Any other, No Travel.",
        hi: "23, सीमांत, अर्ध-सीमांत और ग़ैर-कामगार के लिए: छात्र, घरेलू काम, आश्रित, पेंशनभोगी, किराए की आय वाले (Rentier), अन्य। 24 काम ढूँढ रहे या उपलब्ध: हाँ (पूरा समय या पार्ट-टाइम) या नहीं। 25, दूसरे कामगारों के लिए: घर से काम तक एक तरफ़ की दूरी (किमी) और समय, और साधन: पैदल, साइकिल, मोपेड/स्कूटर/मोटरसाइकिल, कार/जीप/वैन, टेम्पो/ऑटो/टैक्सी, बस, ट्रेन/मेट्रो, जल परिवहन, अन्य, कोई यात्रा नहीं।"
      },
      write: {
        en: "Give the one-way distance and time, not the round trip. Someone who works from home chooses “No Travel”.",
        hi: "एक तरफ़ की दूरी और समय लिखें, आना-जाना मिलाकर नहीं। घर से काम करने वाला “No Travel” चुने।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Giving the round-trip distance"], hi: ["आने-जाने की कुल दूरी लिखना"] }
    },
    {
      label: { en: "26–30. Birth place, migration, permanent address", hi: "26–30. जन्म स्थान, प्रवास और स्थायी पता" },
      quick: { en: "Born elsewhere? Last residence, reason, years here; permanent address", hi: "कहीं और जन्मे? पिछला निवास, कारण, यहाँ कितने साल; स्थायी पता" },
      meaning: {
        en: "26 Birth place, for a person born outside this village/town: State, District and Village/Town, or the country. 27–29, for a person who came here from elsewhere: place of last residence and whether it was Rural or Urban then; reason (Work/Employment, Business, Education, Marriage, Moved after birth, Moved with Household, Natural Calamities, Any Other); and years stayed here since then (“00” if less than a year). 30 Permanent residential address: tick if it is the same as the present address or the same as the head's; otherwise give State, District, Town/Village, House Number & Locality.",
        hi: "26 जन्म स्थान, अगर व्यक्ति इस गाँव/कस्बे के बाहर जन्मा: राज्य, ज़िला और गाँव/कस्बा, या देश। 27–29, जो व्यक्ति कहीं और से यहाँ आया: पिछला निवास और तब वह ग्रामीण था या शहरी; कारण (काम/नौकरी, व्यापार, पढ़ाई, शादी, जन्म के बाद आए, परिवार के साथ आए, प्राकृतिक आपदा, अन्य); और तब से यहाँ कितने साल (“00” अगर एक साल से कम)। 30 स्थायी पता: अगर अभी के पते जैसा है या मुखिया के पते जैसा है तो टिक करें; नहीं तो राज्य, ज़िला, कस्बा/गाँव, मकान नंबर और मोहल्ला लिखें।"
      },
      write: {
        en: "Use the present names of places (the portal suggests them as you type). A wife who moved here after marriage usually answers 27–29 with her earlier home and “Marriage” as the reason.",
        hi: "जगहों के आज के नाम लिखें (टाइप करते समय पोर्टल सुझाता है)। शादी के बाद यहाँ आई पत्नी आम तौर पर 27–29 में अपना पहले का घर और कारण “Marriage” (शादी) लिखती है।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Using an old name of a district that has been renamed or split"], hi: ["बदले या बँटे हुए ज़िले का पुराना नाम लिखना"] }
    },
    {
      label: { en: "31–33. Children (women only)", hi: "31–33. बच्चे (सिर्फ़ महिलाओं के लिए)" },
      quick: { en: "Daughters and sons: living now, ever born alive, born last year", hi: "बेटियाँ और बेटे: अभी जीवित, कभी जीवित जन्मे, पिछले साल जन्मे" },
      meaning: {
        en: "31 and 32 are asked only of currently married, widowed, divorced and separated women: number of daughters and sons surviving now, and number ever born alive. 33 is asked only of currently married women: daughters and sons born alive during the last one year.",
        hi: "31 और 32 सिर्फ़ अभी विवाहित, विधवा, तलाक़शुदा और अलग रह रही महिलाओं से पूछे जाते हैं: अभी जीवित बेटियाँ और बेटे, और कभी भी जीवित जन्मे बच्चों की संख्या। 33 सिर्फ़ अभी विवाहित महिलाओं से: पिछले एक साल में जीवित जन्मी बेटियाँ और बेटे।"
      },
      write: {
        en: "Count all children born alive to the woman, including those living elsewhere and, for question 32, those who have since died. Daughters and sons are entered separately.",
        hi: "महिला के सभी जीवित जन्मे बच्चे गिनें, जो कहीं और रहते हैं वे भी, और सवाल 32 में वे भी जिनकी बाद में मृत्यु हो गई। बेटियाँ और बेटे अलग-अलग लिखे जाते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: { en: ["Counting only children who live in the house now"], hi: ["सिर्फ़ घर में रहने वाले बच्चों को गिनना"] }
    },
    {
      label: { en: "34–40. Vaccination, bank accounts and ID numbers", hi: "34–40. टीका, बैंक खाते और पहचान नंबर" },
      quick: { en: "Covid vaccine place; bank accounts; mobile, Aadhaar, voter ID, passport, licence", hi: "कोविड टीके की जगह; बैंक खाते; मोबाइल, आधार, वोटर आईडी, पासपोर्ट, लाइसेंस" },
      meaning: {
        en: "34 Covid-19 vaccination taken? Yes/No; if yes, the State and District (or country) where. 35 Total number of bank accounts (0, 1, 2…). 36–38: mobile number, Aadhaar number and Voter ID number, each “if available” (Yes/No, then the number). 39 Passport number, only for Indian passport holders. 40 Driving licence: only Yes/No; the number is not asked.",
        hi: "34 कोविड-19 का टीका लगा? हाँ/नहीं; हाँ तो किस राज्य और ज़िले (या देश) में। 35 कुल बैंक खातों की संख्या (0, 1, 2…)। 36–38: मोबाइल नंबर, आधार नंबर और वोटर आईडी नंबर, हर एक “अगर हो तो” (हाँ/नहीं, फिर नंबर)। 39 पासपोर्ट नंबर, सिर्फ़ भारतीय पासपोर्ट वालों के लिए। 40 ड्राइविंग लाइसेंस: सिर्फ़ हाँ/नहीं; नंबर नहीं पूछा जाता।"
      },
      write: {
        en: "Keep everyone's ID cards nearby to read the numbers correctly; nothing is uploaded or handed over. The bank account question asks only how many accounts, not account numbers or balances. If a person doesn't have a document, answer “No”.",
        hi: "सबके पहचान पत्र पास रखें ताकि नंबर सही पढ़ सकें; कुछ भी अपलोड या जमा नहीं होता। बैंक खाते वाले सवाल में सिर्फ़ खातों की संख्या पूछी जाती है, खाता नंबर या बैलेंस नहीं। किसी के पास दस्तावेज़ न हो तो “No” चुनें।"
      },
      documents: {
        en: ["Nothing is uploaded; keep handy to read numbers: Aadhaar, voter ID and passport of each member who has them"],
        hi: ["कुछ अपलोड नहीं होता; नंबर पढ़ने के लिए पास रखें: जिन सदस्यों के पास हों उनके आधार, वोटर आईडी और पासपोर्ट"]
      },
      mistakes: {
        en: ["Telling anyone your bank account number or OTP for the Census (the schedule asks only the number of accounts)", "Mistyping a 12-digit Aadhaar number"],
        hi: ["जनगणना के नाम पर किसी को बैंक खाता नंबर या OTP बताना (सूची में सिर्फ़ खातों की संख्या पूछी जाती है)", "12 अंकों का आधार नंबर गलत टाइप करना"]
      }
    },
    {
      label: { en: "Self-enumeration online and the SE ID", hi: "ऑनलाइन स्व-गणना और SE ID" },
      quick: { en: "Optional; fill on se.census.gov.in, keep the SE ID for the enumerator", hi: "मर्ज़ी से; se.census.gov.in पर भरें, SE ID प्रगणक के लिए रखें" },
      meaning: {
        en: "Self-enumeration means the household fills the same questions itself on the official portal se.census.gov.in, only during the self-enumeration days for your State. It is optional. The enumerator still visits every household.",
        hi: "स्व-गणना मतलब परिवार ख़ुद आधिकारिक पोर्टल se.census.gov.in पर यही सवाल भरता है, सिर्फ़ आपके राज्य की स्व-गणना की तारीख़ों में। यह अपनी मर्ज़ी से है। प्रगणक फिर भी हर घर आता है।"
      },
      write: {
        en: "Choose your State/UT and language, then log in with the mobile number of the head or any member. If that number was given in the first phase (house-listing), your location appears for confirmation. One adult fills for all members with one login; the portal saves a draft and you can edit until you finally submit or the self-enumeration period ends. After submitting you get an 11-digit SE ID starting with “P” on screen and by SMS. Give it to the enumerator, who confirms your data. After submission or after the period ends, only the enumerator can make changes. A household should self-enumerate only once.",
        hi: "अपना राज्य/केंद्र शासित प्रदेश और भाषा चुनें, फिर मुखिया या किसी भी सदस्य के मोबाइल नंबर से लॉगिन करें। अगर यह नंबर पहले चरण (मकान सूचीकरण) में दिया गया था, तो आपकी जगह पुष्टि के लिए दिखेगी। एक वयस्क एक लॉगिन से सभी सदस्यों के लिए भरता है; पोर्टल ड्राफ़्ट सेव करता है और अंतिम सबमिट या स्व-गणना की अवधि ख़त्म होने तक आप बदलाव कर सकते हैं। सबमिट करने पर स्क्रीन और SMS पर “P” से शुरू होने वाली 11 अंकों की SE ID मिलती है। यह प्रगणक को दें, जो आपका डेटा पक्का करेगा। सबमिट के बाद या अवधि ख़त्म होने पर बदलाव सिर्फ़ प्रगणक कर सकता है। एक परिवार सिर्फ़ एक बार स्व-गणना करे।"
      },
      documents: { en: ["A mobile phone to receive the OTP"], hi: ["OTP पाने के लिए मोबाइल फ़ोन"] },
      mistakes: {
        en: ["Using an unofficial website or app instead of se.census.gov.in", "Losing the SE ID (it can be found again on the portal with the same mobile number)", "Two family members each self-enumerating the same household"],
        hi: ["se.census.gov.in की जगह किसी अनौपचारिक वेबसाइट या ऐप का इस्तेमाल", "SE ID खो देना (उसी मोबाइल नंबर से पोर्टल पर फिर मिल सकती है)", "परिवार के दो लोगों का एक ही परिवार की अलग-अलग स्व-गणना करना"]
      }
    }
  ]
});
