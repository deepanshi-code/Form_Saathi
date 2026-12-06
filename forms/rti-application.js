// Checked against these official texts (read 06-12-2026):
// 1. The Right to Information Act, 2005 (Act No. 22 of 2005), "as modified up to" 2011, English text hosted by the
//    Central Information Commission: https://cic.gov.in/sites/default/files/RTI-Act_English.pdf
//    (sections 3, 5(2), 6, 7, 8(1)(j), 11, 19 and 24).
// 2. The Right to Information Rules, 2012, Department of Personnel and Training notification G.S.R. 603(E) dated
//    31-07-2012 (Gazette of India, Extraordinary), with its Appendix "Format of Appeal", from the CIC's
//    "RTI Notifications" page: https://cic.gov.in/sites/default/files/RTI/RTIRules2012.pdf (rules 3 to 6, 8 to 10, 12).
//    The same Gazette text is also on niti.gov.in ("RTI Rules Final PDF", 2025-07). The 2019 rules listed on the CIC
//    page are about the Information Commissioners' term and salaries, not about applications or fees.
// 3. The Digital Personal Data Protection Act, 2023 (No. 22 of 2023), section 44(3), from MeitY:
//    https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf
//    and MeitY notification G.S.R. 843(E) dated 13-11-2025 (Gazette of India, Extraordinary) bringing section 44(3)
//    into force from its publication: https://egazette.gov.in/WriteReadData/2025/267647.pdf
// 4. "User Manual, Right To Information (RTI), Citizen Module" of DoPT and NIC for https://rtionline.gov.in
//    (PDF dated 16-01-2024), read from the Government of India copy on nacin.gov.in:
//    https://nacin.gov.in/Documents/RTI/Voluntary%20Disclosure/(Annexure%203.2)%20User%20Manual%20RTI(Citizen%20Module).pdf
//    rtionline.gov.in itself showed "RTI Online portal is under maintenance" on 06-12-2026, so its live guidelines
//    page could not be read.
// Not found: any official application form. The RTI Rules, 2012 give no format for the application (only for the
// second appeal), so this guide explains what the Act and Rules ask the application to contain. Every statement
// below comes from those documents; where they are silent the guide says "ask the CPIO's office".

window.FORMS.push({
  id: "rti-application",
  verified: true,
  source: {
    title: "Right to Information Act, 2005 (CIC copy) and Right to Information Rules, 2012 (DoPT G.S.R. 603(E), 31-07-2012); DPDP Act 2023 section 44(3) in force from 13-11-2025 (G.S.R. 843(E)); RTI Online citizen user manual (DoPT/NIC, January 2024)",
    url: "https://cic.gov.in/sites/default/files/RTI/RTIRules2012.pdf"
  },
  caution: {
    en: "There is no official RTI application form. The application is a plain letter (or the online form on rtionline.gov.in), and this guide follows what the RTI Act, 2005 and the RTI Rules, 2012 ask for. These are the Central Government rules, for central ministries, departments and other central public authorities. State departments, municipalities and state universities follow their State's own RTI rules, so the fee and payment method can be different there. From 13 November 2025 the exemption for personal information (section 8(1)(j)) was changed by the Digital Personal Data Protection Act, 2023. The online portal was under maintenance when this guide was checked, so its screens are described from the official user manual of January 2024.",
    hi: "RTI आवेदन का कोई सरकारी फॉर्म नहीं है। आवेदन एक सादा पत्र होता है (या rtionline.gov.in पर ऑनलाइन फॉर्म), और यह गाइड वही बताती है जो RTI अधिनियम, 2005 और RTI नियम, 2012 में माँगा गया है। ये केंद्र सरकार के नियम हैं, यानी केंद्रीय मंत्रालयों, विभागों और दूसरे केंद्रीय सार्वजनिक प्राधिकरणों के लिए। राज्य के विभाग, नगर निगम और राज्य के विश्वविद्यालय अपने राज्य के RTI नियम मानते हैं, इसलिए वहाँ फ़ीस और भुगतान का तरीक़ा अलग हो सकता है। 13 नवंबर 2025 से निजी जानकारी वाली छूट (धारा 8(1)(j)) डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 से बदल गई है। जाँच के समय ऑनलाइन पोर्टल रखरखाव (maintenance) में था, इसलिए उसकी स्क्रीन जनवरी 2024 के सरकारी यूज़र मैनुअल के आधार पर बताई गई हैं।"
  },
  lastChecked: "2026-12-06",

  category: { en: "Government", hi: "सरकारी" },
  name: { en: "RTI Application (Central Government)", hi: "RTI आवेदन (केंद्र सरकार)" },
  about: {
    en: "Under the Right to Information Act, 2005, every citizen of India can ask a public authority for information it holds. You write a request to the Central Public Information Officer (CPIO) of the office, pay a fee of ₹10 (no fee if you are below the poverty line), and describe the information you want. You do not have to give any reason. The CPIO must reply within 30 days. If you get no reply or are not satisfied, you can file a first appeal within 30 days to a senior officer in the same office, and then a second appeal within 90 days to the Central Information Commission (CIC). For central ministries and departments you can also apply online at rtionline.gov.in.",
    hi: "सूचना का अधिकार अधिनियम, 2005 के तहत भारत का हर नागरिक किसी सार्वजनिक प्राधिकरण (सरकारी दफ़्तर) से उसके पास मौजूद जानकारी माँग सकता है। आप दफ़्तर के केंद्रीय जन सूचना अधिकारी (CPIO) को आवेदन लिखते हैं, ₹10 फ़ीस देते हैं (गरीबी रेखा से नीचे वालों के लिए फ़ीस नहीं), और बताते हैं कि कौन-सी जानकारी चाहिए। कोई कारण बताना ज़रूरी नहीं है। CPIO को 30 दिन के अंदर जवाब देना होता है। जवाब न मिले या आप संतुष्ट न हों, तो 30 दिन के अंदर उसी दफ़्तर के बड़े अधिकारी को पहली अपील, और फिर 90 दिन के अंदर केंद्रीय सूचना आयोग (CIC) में दूसरी अपील कर सकते हैं। केंद्रीय मंत्रालयों और विभागों के लिए rtionline.gov.in पर ऑनलाइन भी आवेदन कर सकते हैं।"
  },

  fields: [
    {
      label: { en: "To: the CPIO of the office", hi: "किसको: दफ़्तर के CPIO को" },
      quick: { en: "\"The Central Public Information Officer\", office name and full address", hi: "\"केंद्रीय जन सूचना अधिकारी\", दफ़्तर का नाम और पूरा पता" },
      meaning: {
        en: "The application goes to the Central Public Information Officer (CPIO) of the public authority that holds the information. You may also give it to the Central Assistant Public Information Officer (CAPIO), who passes it on. Rule 3 counts the CPIO's address as part of the application.",
        hi: "आवेदन उस सार्वजनिक प्राधिकरण के केंद्रीय जन सूचना अधिकारी (CPIO) को जाता है जिसके पास जानकारी है। आप इसे केंद्रीय सहायक जन सूचना अधिकारी (CAPIO) को भी दे सकते हैं, जो इसे आगे भेजते हैं। नियम 3 के अनुसार CPIO का पता आवेदन का हिस्सा माना जाता है।"
      },
      write: {
        en: "Write \"To, The Central Public Information Officer\", then the name of the ministry, department or office, and its full postal address with PIN code. If you know the CPIO's name, you can add it, but the post is enough. If you send it to the wrong office, the Act says that office must transfer it (or the right part of it) to the correct office within 5 days and tell you.",
        hi: "\"सेवा में, केंद्रीय जन सूचना अधिकारी\" लिखें, फिर मंत्रालय, विभाग या दफ़्तर का नाम और पिन कोड के साथ उसका पूरा डाक पता। CPIO का नाम पता हो तो लिख सकते हैं, पर पद लिखना काफ़ी है। अगर गलत दफ़्तर में चला जाए, तो क़ानून के अनुसार वह दफ़्तर 5 दिन के अंदर उसे (या उसका सही हिस्सा) सही दफ़्तर को भेजेगा और आपको बताएगा।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Sending a central RTI to a State department (it follows State rules and fees)", "Addressing it to the Minister or Secretary instead of the CPIO"],
        hi: ["केंद्र वाला RTI राज्य के विभाग को भेजना (वहाँ राज्य के नियम और फ़ीस लगती है)", "CPIO की जगह मंत्री या सचिव के नाम आवेदन लिखना"]
      }
    },
    {
      label: { en: "Your name and address", hi: "आपका नाम और पता" },
      quick: { en: "Your full name and postal address; phone or email optional", hi: "आपका पूरा नाम और डाक पता; फ़ोन या ईमेल चाहें तो" },
      meaning: {
        en: "Only citizens of India have the right to information under the Act. You need to give only the details needed to contact you; the Act says no other personal details can be asked. Rule 3 counts your address as part of the application.",
        hi: "क़ानून के तहत सूचना का अधिकार सिर्फ़ भारत के नागरिकों को है। आपको सिर्फ़ वही जानकारी देनी है जिससे आपसे संपर्क हो सके; क़ानून कहता है कि इसके अलावा कोई निजी जानकारी नहीं माँगी जा सकती। नियम 3 के अनुसार आपका पता आवेदन का हिस्सा माना जाता है।"
      },
      write: {
        en: "Write your full name and a postal address where the reply can reach you, with PIN code. A mobile number or email helps, but is not required by the Act. On rtionline.gov.in, the fields marked * are compulsory; if you give a mobile number you get SMS alerts.",
        hi: "अपना पूरा नाम और ऐसा डाक पता लिखें जहाँ जवाब पहुँच सके, पिन कोड के साथ। मोबाइल नंबर या ईमेल देने से मदद मिलती है, पर क़ानून में ज़रूरी नहीं है। rtionline.gov.in पर * वाले खाने ज़रूरी हैं; मोबाइल नंबर देने पर SMS अलर्ट आते हैं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Giving an incomplete address so the reply comes back undelivered", "Adding Aadhaar, caste or other details nobody asked for"],
        hi: ["अधूरा पता देना, जिससे जवाब वापस लौट जाए", "बिना माँगे आधार, जाति या दूसरी निजी जानकारी लिख देना"]
      }
    },
    {
      label: { en: "Information you want", hi: "आपको कौन-सी जानकारी चाहिए" },
      quick: { en: "Clear numbered points; ordinarily within 500 words; no reason needed", hi: "साफ़ नंबर वाले बिंदु; आम तौर पर 500 शब्दों तक; कारण ज़रूरी नहीं" },
      meaning: {
        en: "The main part of the application: the particulars of the information you want. You may write in English, Hindi or the official language of the area. You do not have to say why you want it. Rule 3 says the application should ordinarily not be more than 500 words (not counting annexures and the two addresses), but it cannot be rejected only because it is longer.",
        hi: "आवेदन का मुख्य हिस्सा: आपको जो जानकारी चाहिए उसका ब्यौरा। आप अंग्रेज़ी, हिंदी या उस इलाक़े की सरकारी भाषा में लिख सकते हैं। आपको यह बताना ज़रूरी नहीं कि जानकारी क्यों चाहिए। नियम 3 कहता है कि आवेदन आम तौर पर 500 शब्दों से ज़्यादा न हो (संलग्न काग़ज़ और दोनों पते गिनती में नहीं), पर सिर्फ़ ज़्यादा लंबा होने से आवेदन ख़ारिज नहीं किया जा सकता।"
      },
      write: {
        en: "List what you want in short numbered points, for example \"1. Copy of ... dated ...\", and mention the period, file number or date where you know it. Ask for records and facts the office holds. If you cannot write, the CPIO must help you put your oral request into writing.",
        hi: "जो चाहिए उसे छोटे नंबर वाले बिंदुओं में लिखें, जैसे \"1. ... दिनांक ... की कॉपी\", और जहाँ पता हो वहाँ अवधि, फ़ाइल नंबर या तारीख़ लिखें। दफ़्तर के पास मौजूद रिकॉर्ड और तथ्य माँगें। अगर आप लिख नहीं सकते, तो CPIO को आपकी बोलकर बताई माँग लिखवाने में मदद करनी होती है।"
      },
      changed: {
        en: "Changed: from 13 November 2025 (DPDP Act, 2023, section 44(3), notification G.S.R. 843(E)), section 8(1)(j) of the RTI Act now simply exempts \"information which relates to personal information\". The old words about public activity or interest and larger public interest were removed from that clause. Section 8(2) (disclosure when public interest outweighs the harm) is unchanged. So requests for other people's personal details are more likely to be refused.",
        hi: "बदलाव: 13 नवंबर 2025 से (DPDP अधिनियम, 2023 की धारा 44(3), अधिसूचना G.S.R. 843(E)) RTI अधिनियम की धारा 8(1)(j) अब सीधे \"निजी जानकारी से जुड़ी जानकारी\" को छूट देती है। उस खंड से सार्वजनिक गतिविधि या हित और बड़े जनहित वाले शब्द हटा दिए गए। धारा 8(2) (जब जनहित नुकसान से बड़ा हो तो जानकारी देना) नहीं बदली। इसलिए दूसरे लोगों की निजी जानकारी वाली माँग ख़ारिज होने की संभावना ज़्यादा है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Asking \"why\" questions or for opinions instead of records", "Mixing many unrelated subjects in one application", "Asking for another person's personal details"],
        hi: ["रिकॉर्ड की जगह \"क्यों\" वाले सवाल या राय पूछना", "एक ही आवेदन में कई अलग-अलग विषय मिला देना", "किसी दूसरे व्यक्ति की निजी जानकारी माँगना"]
      }
    },
    {
      label: { en: "How you want the information", hi: "जानकारी किस रूप में चाहिए" },
      quick: { en: "Say: photocopies, inspection of records, or electronic copy", hi: "लिखें: फ़ोटोकॉपी, रिकॉर्ड देखना (निरीक्षण), या इलेक्ट्रॉनिक कॉपी" },
      meaning: {
        en: "The Act says information should ordinarily be given in the form you ask for, unless that would take too much of the office's resources or harm the record. You can ask for copies or to inspect the records yourself.",
        hi: "क़ानून कहता है कि जानकारी आम तौर पर उसी रूप में दी जाए जिसमें आपने माँगी है, जब तक इससे दफ़्तर पर बहुत ज़्यादा बोझ न पड़े या रिकॉर्ड को नुकसान न हो। आप कॉपी माँग सकते हैं या ख़ुद रिकॉर्ड देखने (निरीक्षण) की माँग कर सकते हैं।"
      },
      write: {
        en: "Write one line such as \"Please give photocopies\" or \"I wish to inspect the file\". Rule 4 fees for this: ₹2 per page (A3 or smaller); actual cost for larger paper, samples or models; publication price or ₹2 per page for extracts; inspection free for the first hour and ₹5 for each later hour; postage only beyond ₹50. The CPIO will tell you the exact extra fee in writing before giving the copies.",
        hi: "एक लाइन लिखें, जैसे \"कृपया फ़ोटोकॉपी दें\" या \"मैं फ़ाइल का निरीक्षण करना चाहता/चाहती हूँ\"। नियम 4 की फ़ीस: हर पेज ₹2 (A3 या छोटा); बड़े काग़ज़, नमूने या मॉडल का असली ख़र्च; प्रकाशन की तय क़ीमत या अंश के लिए ₹2 प्रति पेज; निरीक्षण पहले एक घंटे मुफ़्त और उसके बाद हर घंटे ₹5; डाक ख़र्च सिर्फ़ ₹50 से ऊपर का। कॉपी देने से पहले CPIO लिखकर बताएँगे कि कितनी अतिरिक्त फ़ीस देनी है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Not saying the form, then getting something you did not want", "Ignoring the CPIO's letter asking for the extra copying fee"],
        hi: ["रूप न लिखना, और फिर ऐसी जानकारी मिलना जो आप नहीं चाहते थे", "अतिरिक्त कॉपी फ़ीस माँगने वाले CPIO के पत्र को अनदेखा करना"]
      }
    },
    {
      label: { en: "Life or liberty (only if true)", hi: "जीवन या स्वतंत्रता का मामला (सिर्फ़ अगर सच हो)" },
      quick: { en: "Only if urgent: \"concerns the life or liberty of a person\"", hi: "सिर्फ़ ज़रूरी मामले में: \"किसी व्यक्ति के जीवन या स्वतंत्रता से जुड़ा\"" },
      meaning: {
        en: "If the information concerns the life or liberty of a person, the Act says it must be given within 48 hours of the request, instead of 30 days.",
        hi: "अगर जानकारी किसी व्यक्ति के जीवन या स्वतंत्रता से जुड़ी हो, तो क़ानून के अनुसार उसे 30 दिन की जगह आवेदन मिलने के 48 घंटे के अंदर देना होता है।"
      },
      write: {
        en: "Write this at the top only when it is really so, and say briefly whose life or liberty is involved. Leave it out for ordinary requests. How the office checks such a claim is not stated in the Act or Rules; ask the CPIO's office.",
        hi: "यह सबसे ऊपर तभी लिखें जब सच में ऐसा हो, और थोड़े में बताएँ कि किसके जीवन या स्वतंत्रता की बात है। आम आवेदनों में यह न लिखें। दफ़्तर ऐसे दावे को कैसे जाँचता है, यह क़ानून या नियमों में नहीं लिखा; CPIO के दफ़्तर से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing \"life or liberty\" on an ordinary request just to get a faster reply"],
        hi: ["जल्दी जवाब पाने के लिए आम आवेदन पर \"जीवन या स्वतंत्रता\" लिख देना"]
      }
    },
    {
      label: { en: "Application fee ₹10", hi: "आवेदन फ़ीस ₹10" },
      quick: { en: "₹10 by IPO/DD/banker's cheque to \"Accounts Officer\", cash, or online", hi: "₹10: IPO/DD/बैंकर्स चेक \"Accounts Officer\" के नाम, नकद, या ऑनलाइन" },
      meaning: {
        en: "Rule 3 fixes the application fee at ₹10 for central public authorities. Rule 6 allows three ways to pay: cash to the public authority or its CAPIO against a proper receipt; a demand draft, banker's cheque or Indian Postal Order payable to the Accounts Officer of the public authority; or electronically to the Accounts Officer if the office has that facility.",
        hi: "नियम 3 के अनुसार केंद्रीय सार्वजनिक प्राधिकरणों के लिए आवेदन फ़ीस ₹10 है। नियम 6 में भुगतान के तीन तरीक़े हैं: सार्वजनिक प्राधिकरण या उसके CAPIO को नकद, सही रसीद लेकर; डिमांड ड्राफ़्ट, बैंकर्स चेक या भारतीय पोस्टल ऑर्डर (IPO), जो उस प्राधिकरण के Accounts Officer के नाम देय हो; या दफ़्तर में सुविधा हो तो Accounts Officer को इलेक्ट्रॉनिक तरीक़े से।"
      },
      write: {
        en: "Write in the letter how you paid, for example \"Fee of ₹10 paid by IPO No. ... dated ...\", and attach the IPO or DD. Write \"Accounts Officer, (name of the office)\" as the payee. Keep a photocopy and the receipt. On rtionline.gov.in, the ₹10 is paid by internet banking, debit/credit card (Visa, MasterCard, RuPay) or UPI.",
        hi: "पत्र में लिखें कि फ़ीस कैसे दी, जैसे \"₹10 फ़ीस IPO नंबर ... दिनांक ... से दी गई\", और IPO या DD साथ लगाएँ। पाने वाले में \"Accounts Officer, (दफ़्तर का नाम)\" लिखें। फ़ोटोकॉपी और रसीद संभालकर रखें। rtionline.gov.in पर ₹10 इंटरनेट बैंकिंग, डेबिट/क्रेडिट कार्ड (Visa, MasterCard, RuPay) या UPI से दिए जाते हैं।"
      },
      documents: { en: ["Indian Postal Order, demand draft or banker's cheque of ₹10 (if paying that way)"], hi: ["₹10 का भारतीय पोस्टल ऑर्डर, डिमांड ड्राफ़्ट या बैंकर्स चेक (अगर इस तरीक़े से दे रहे हैं)"] },
      mistakes: {
        en: ["Making the IPO or DD payable to the CPIO by name instead of the Accounts Officer", "Using the State fee or payment rules for a central office", "Paying cash without getting a proper receipt"],
        hi: ["IPO या DD, Accounts Officer की जगह CPIO के नाम बनवाना", "केंद्रीय दफ़्तर के लिए राज्य की फ़ीस या भुगतान नियम मानना", "नकद देकर सही रसीद न लेना"]
      }
    },
    {
      label: { en: "Below poverty line (no fee)", hi: "गरीबी रेखा से नीचे (फ़ीस नहीं)" },
      quick: { en: "BPL: attach copy of government BPL certificate; pay nothing", hi: "BPL: सरकारी BPL प्रमाण पत्र की कॉपी लगाएँ; कोई फ़ीस नहीं" },
      meaning: {
        en: "Rule 5: no application fee and no fee for copies or inspection is charged from a person below the poverty line, if a copy of the BPL certificate issued by the appropriate Government is sent with the application.",
        hi: "नियम 5: गरीबी रेखा से नीचे (BPL) के व्यक्ति से न आवेदन फ़ीस ली जाती है, न कॉपी या निरीक्षण की फ़ीस, अगर आवेदन के साथ सरकार का जारी किया BPL प्रमाण पत्र की कॉपी लगाई जाए।"
      },
      write: {
        en: "Write \"I belong to the Below Poverty Line category; a copy of my BPL certificate is attached\" and attach the copy. On rtionline.gov.in, choose \"Yes\" for \"Is the Applicant Below Poverty Line?\" and upload the BPL card or certificate as a PDF of up to 1 MB; then you submit without paying.",
        hi: "लिखें \"मैं गरीबी रेखा से नीचे (BPL) की श्रेणी में हूँ; मेरे BPL प्रमाण पत्र की कॉपी संलग्न है\" और कॉपी लगाएँ। rtionline.gov.in पर \"Is the Applicant Below Poverty Line?\" में \"Yes\" चुनें और BPL कार्ड या प्रमाण पत्र 1 MB तक की PDF में अपलोड करें; फिर बिना भुगतान के जमा करें।"
      },
      documents: { en: ["Copy of the BPL certificate issued by the government"], hi: ["सरकार के जारी किए BPL प्रमाण पत्र की कॉपी"] },
      mistakes: {
        en: ["Claiming BPL without attaching the certificate copy", "Uploading a scan larger than 1 MB or not in PDF on the portal"],
        hi: ["BPL बताना पर प्रमाण पत्र की कॉपी न लगाना", "पोर्टल पर 1 MB से बड़ी या PDF के अलावा फ़ाइल अपलोड करना"]
      }
    },
    {
      label: { en: "Sending it on paper", hi: "काग़ज़ पर आवेदन भेजना" },
      quick: { en: "Post or hand it to the CPIO or CAPIO; keep a copy", hi: "CPIO या CAPIO को डाक से भेजें या हाथ से दें; कॉपी रखें" },
      meaning: {
        en: "A written application can be given to the CPIO of the office or to a CAPIO. If you give it to a CAPIO, the Act adds 5 days to the reply time.",
        hi: "लिखित आवेदन दफ़्तर के CPIO को या किसी CAPIO को दिया जा सकता है। CAPIO को देने पर क़ानून के अनुसार जवाब के समय में 5 दिन जुड़ जाते हैं।"
      },
      write: {
        en: "Sign and date the letter, attach the fee (or BPL certificate copy) and any annexures, and keep a full photocopy. When handing it in, ask for a receipt. Whether a particular office takes applications by hand at a counter is not stated in the Rules; ask the CPIO's office.",
        hi: "पत्र पर हस्ताक्षर और तारीख़ डालें, फ़ीस (या BPL प्रमाण पत्र की कॉपी) और दूसरे संलग्न काग़ज़ लगाएँ, और पूरी फ़ोटोकॉपी अपने पास रखें। हाथ से देते समय रसीद माँगें। कोई दफ़्तर काउंटर पर हाथ से आवेदन लेता है या नहीं, यह नियमों में नहीं लिखा; CPIO के दफ़्तर से पूछें।"
      },
      documents: { en: ["Photocopy of the full application and fee for your records"], hi: ["अपने पास रखने के लिए पूरे आवेदन और फ़ीस की फ़ोटोकॉपी"] },
      mistakes: {
        en: ["Not keeping a copy, which you will need for an appeal", "Not noting the date it was sent or received"],
        hi: ["कॉपी न रखना, जबकि अपील में इसकी ज़रूरत पड़ेगी", "भेजने या मिलने की तारीख़ नोट न करना"]
      }
    },
    {
      label: { en: "Filing online at rtionline.gov.in", hi: "rtionline.gov.in पर ऑनलाइन आवेदन" },
      quick: { en: "Pick ministry/department; text up to 3000 characters; pay ₹10", hi: "मंत्रालय/विभाग चुनें; 3000 अक्षरों तक लिखें; ₹10 दें" },
      meaning: {
        en: "RTI Online (rtionline.gov.in) is the DoPT/NIC portal for central ministries, departments and apex bodies. The application reaches the Nodal Officer of that ministry, who sends it to the right CPIO. The manual says applications for State Government offices, including the Government of NCT of Delhi, are returned without refund.",
        hi: "RTI Online (rtionline.gov.in) केंद्रीय मंत्रालयों, विभागों और शीर्ष संस्थाओं के लिए DoPT/NIC का पोर्टल है। आवेदन उस मंत्रालय के नोडल अधिकारी के पास पहुँचता है, जो उसे सही CPIO को भेजते हैं। मैनुअल के अनुसार राज्य सरकार के दफ़्तरों (दिल्ली सरकार समेत) के आवेदन बिना पैसे लौटाए वापस कर दिए जाते हैं।"
      },
      write: {
        en: "Click Submit Request, tick that you have read the guidelines, and select the ministry or department. Type the request in \"Text for RTI Request application\", up to 3000 characters, using only letters, numbers and the characters , . - _ ( ) / @ : & \\ %. If it is longer, upload it as a PDF of up to 1 MB. Pay and note the registration number shown; you also get an email and SMS. Use View Status with that number to follow it.",
        hi: "Submit Request पर क्लिक करें, गाइडलाइन पढ़ने वाले बॉक्स पर टिक करें, और मंत्रालय या विभाग चुनें। आवेदन \"Text for RTI Request application\" में 3000 अक्षरों तक लिखें, सिर्फ़ अक्षर, अंक और , . - _ ( ) / @ : & \\ % चिह्न इस्तेमाल करें। लंबा हो तो 1 MB तक की PDF अपलोड करें। भुगतान करें और दिखने वाला रजिस्ट्रेशन नंबर नोट करें; ईमेल और SMS भी आता है। उसी नंबर से View Status में स्थिति देखें।"
      },
      documents: { en: ["Longer application or annexures as one PDF, up to 1 MB (optional)"], hi: ["लंबा आवेदन या संलग्न काग़ज़ एक PDF में, 1 MB तक (ज़रूरत हो तो)"] },
      mistakes: {
        en: ["Filing for a State department on the central portal and losing the fee", "Using characters the box does not allow, like quotation marks", "Losing the registration number"],
        hi: ["राज्य के विभाग का आवेदन केंद्र के पोर्टल पर करना और फ़ीस गँवाना", "ऐसे चिह्न इस्तेमाल करना जो बॉक्स में नहीं चलते, जैसे उद्धरण चिह्न (\")", "रजिस्ट्रेशन नंबर खो देना"]
      }
    },
    {
      label: { en: "Reply time and extra fee", hi: "जवाब का समय और अतिरिक्त फ़ीस" },
      quick: { en: "Reply due within 30 days; no reply means deemed refusal", hi: "30 दिन में जवाब ज़रूरी; जवाब न आए तो इनकार माना जाता है" },
      meaning: {
        en: "The CPIO must give the information or reject the request (giving reasons under sections 8 or 9) within 30 days of receiving it. Add 5 days if given to a CAPIO. If a third party's confidential information is involved, the CPIO decides within 40 days. If there is no decision in time, the request is treated as refused. If the office misses the time limit, the information must be given free of charge. For a rejection, the CPIO must tell you the reasons, the time for appeal and the appellate officer's details.",
        hi: "CPIO को आवेदन मिलने के 30 दिन के अंदर जानकारी देनी होती है या (धारा 8 या 9 के कारण बताकर) आवेदन ख़ारिज करना होता है। CAPIO को दिया हो तो 5 दिन और जोड़ें। किसी तीसरे पक्ष की गोपनीय जानकारी हो तो CPIO 40 दिन में फ़ैसला करते हैं। समय पर फ़ैसला न हो तो आवेदन ख़ारिज माना जाता है। दफ़्तर समय सीमा चूक जाए तो जानकारी मुफ़्त देनी होती है। ख़ारिज करने पर CPIO को कारण, अपील का समय और अपील अधिकारी का ब्यौरा बताना होता है।"
      },
      write: {
        en: "Count the days from the date the office received your application. If the CPIO asks for an extra fee for copies, the letter must show the calculation; the days between that letter and your payment are not counted in the 30 days. Pay it the same way as the application fee, or online through \"Make Payment\" in View Status on the portal.",
        hi: "दिन उस तारीख़ से गिनें जिस दिन दफ़्तर को आपका आवेदन मिला। अगर CPIO कॉपी के लिए अतिरिक्त फ़ीस माँगें, तो पत्र में हिसाब लिखा होना चाहिए; उस पत्र और आपके भुगतान के बीच के दिन 30 दिन में नहीं गिने जाते। इसे आवेदन फ़ीस वाले तरीक़े से दें, या पोर्टल पर View Status में \"Make Payment\" से ऑनलाइन।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Counting from the date you wrote the letter instead of the date it was received", "Waiting months before appealing after getting no reply"],
        hi: ["मिलने की तारीख़ की जगह पत्र लिखने की तारीख़ से दिन गिनना", "जवाब न आने पर अपील करने से पहले महीनों इंतज़ार करना"]
      }
    },
    {
      label: { en: "First appeal (to the First Appellate Authority)", hi: "पहली अपील (प्रथम अपील अधिकारी को)" },
      quick: { en: "Within 30 days to the senior officer named in the reply", hi: "जवाब में लिखे बड़े अधिकारी को 30 दिन के अंदर" },
      meaning: {
        en: "If you get no decision in time, or are unhappy with the CPIO's decision, you can appeal within 30 days to the First Appellate Authority, an officer senior to the CPIO in the same office. A late appeal can be admitted if there was sufficient cause. The appeal should be decided within 30 days, or at most 45 days with written reasons. The online manual says no fee is to be paid for a first appeal.",
        hi: "अगर समय पर फ़ैसला न मिले, या CPIO के फ़ैसले से आप संतुष्ट न हों, तो 30 दिन के अंदर प्रथम अपील अधिकारी को अपील कर सकते हैं, जो उसी दफ़्तर में CPIO से बड़े पद के अधिकारी होते हैं। सही कारण हो तो देर से आई अपील भी ली जा सकती है। अपील का फ़ैसला 30 दिन में, या लिखित कारण के साथ ज़्यादा से ज़्यादा 45 दिन में होना चाहिए। ऑनलाइन मैनुअल के अनुसार पहली अपील की कोई फ़ीस नहीं है।"
      },
      write: {
        en: "Write to the First Appellate Authority named in the CPIO's reply. Give your application's date (or registration number), the reply's date, and say clearly what is wrong and what you want. Attach copies of the application and the reply. Online: click Submit First Appeal, enter the request registration number and email, choose the ground for appeal, and write up to 3000 characters. If the application was split among several CPIOs, appeal against the specific registration number (for example .../1).",
        hi: "CPIO के जवाब में जिस प्रथम अपील अधिकारी का नाम है, उन्हें लिखें। अपने आवेदन की तारीख़ (या रजिस्ट्रेशन नंबर), जवाब की तारीख़ दें, और साफ़ लिखें कि क्या गलत है और आप क्या चाहते हैं। आवेदन और जवाब की कॉपी लगाएँ। ऑनलाइन: Submit First Appeal पर क्लिक करें, रजिस्ट्रेशन नंबर और ईमेल डालें, अपील का कारण चुनें, और 3000 अक्षरों तक लिखें। अगर आवेदन कई CPIO में बँटा हो, तो उसी ख़ास रजिस्ट्रेशन नंबर (जैसे .../1) पर अपील करें।"
      },
      documents: { en: ["Copy of your RTI application", "Copy of the CPIO's reply, if any"], hi: ["आपके RTI आवेदन की कॉपी", "CPIO के जवाब की कॉपी, अगर मिला हो"] },
      mistakes: {
        en: ["Going straight to the CIC without a first appeal", "Appealing against the main registration number when the reply came under a sub-number"],
        hi: ["पहली अपील किए बिना सीधे CIC जाना", "जवाब उप-नंबर से आया हो पर मुख्य रजिस्ट्रेशन नंबर पर अपील करना"]
      }
    },
    {
      label: { en: "Second appeal (to the Central Information Commission)", hi: "दूसरी अपील (केंद्रीय सूचना आयोग को)" },
      quick: { en: "Within 90 days to the CIC, in the Rules' 11-point format", hi: "90 दिन के अंदर CIC को, नियमों के 11 बिंदु वाले प्रारूप में" },
      meaning: {
        en: "If the First Appellate Authority's order does not satisfy you, or it does not decide within 45 days, you can file a second appeal with the Central Information Commission within 90 days. The CIC can admit it later if there was sufficient cause. The CIC hears an appeal only after the first appeal remedy is used. You are told the hearing date at least 7 clear days before, and can attend in person, through a representative, or by video conference where available. The Rules list no fee for a second appeal.",
        hi: "अगर प्रथम अपील अधिकारी के आदेश से आप संतुष्ट न हों, या वे 45 दिन में फ़ैसला न करें, तो 90 दिन के अंदर केंद्रीय सूचना आयोग (CIC) में दूसरी अपील कर सकते हैं। सही कारण हो तो CIC देर से भी अपील ले सकता है। CIC पहली अपील हो जाने के बाद ही अपील सुनता है। सुनवाई की तारीख़ कम से कम 7 पूरे दिन पहले बताई जाती है, और आप ख़ुद, किसी प्रतिनिधि के ज़रिए, या सुविधा हो तो वीडियो कॉन्फ़्रेंस से शामिल हो सकते हैं। नियमों में दूसरी अपील की कोई फ़ीस नहीं लिखी है।"
      },
      write: {
        en: "Use the format in the Appendix of the RTI Rules, 2012: 1 your name and address; 2 CPIO the application was addressed to; 3 CPIO who replied; 4 First Appellate Authority who decided; 5 particulars of the application; 6 particulars of the order appealed against; 7 brief facts; 8 prayer or relief sought; 9 grounds; 10 any other relevant information; 11 your verification. Attach the rule 8 documents, each authenticated and verified by you. An appeal missing them may be returned. For the CIC's postal address or online filing, see cic.gov.in.",
        hi: "RTI नियम, 2012 के परिशिष्ट वाला प्रारूप अपनाएँ: 1 आपका नाम और पता; 2 जिस CPIO को आवेदन भेजा; 3 जिस CPIO ने जवाब दिया; 4 जिस प्रथम अपील अधिकारी ने फ़ैसला किया; 5 आवेदन का ब्यौरा; 6 जिस आदेश के ख़िलाफ़ अपील है उसका ब्यौरा; 7 संक्षेप में तथ्य; 8 आप क्या राहत चाहते हैं; 9 उसके आधार; 10 कोई और ज़रूरी जानकारी; 11 आपका सत्यापन। नियम 8 वाले काग़ज़ लगाएँ, हर एक पर आपका सत्यापन हो। ये न हों तो अपील वापस की जा सकती है। CIC का डाक पता या ऑनलाइन अपील के लिए cic.gov.in देखें।"
      },
      documents: {
        en: ["Copy of the RTI application", "Copy of the CPIO's reply, if any", "Copy of the first appeal", "Copy of the First Appellate Authority's order, if any", "Copies of other documents you rely on", "Index of the documents"],
        hi: ["RTI आवेदन की कॉपी", "CPIO के जवाब की कॉपी, अगर मिला हो", "पहली अपील की कॉपी", "प्रथम अपील अधिकारी के आदेश की कॉपी, अगर मिला हो", "जिन दूसरे काग़ज़ों पर आप भरोसा कर रहे हैं उनकी कॉपी", "काग़ज़ों की सूची (इंडेक्स)"]
      },
      mistakes: {
        en: ["Leaving out the index or a copy of the first appeal", "Not signing the verification", "Missing the 90-day limit without explaining the delay"],
        hi: ["इंडेक्स या पहली अपील की कॉपी न लगाना", "सत्यापन पर हस्ताक्षर न करना", "देरी का कारण बताए बिना 90 दिन की सीमा चूक जाना"]
      }
    }
  ]
});
