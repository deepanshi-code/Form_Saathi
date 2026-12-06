// Checked against these official U.S. government documents (read on 2026-12-06):
//  - U.S. Department of State, "Online Nonimmigrant Visa Application (DS-160)" screen-by-screen document
//    (73 pages, PDF dated 26-03-2018, modified 29-08-2018), the supporting "form" document filed with OMB for
//    information collection 1405-0182 (DS-160/DS-156). Downloaded in an earlier session as "DS-160.pdf"
//    from the OMB/GSA reginfo.gov ICR document server; it shows every DS-160 page, its questions and the
//    on-screen help text. It is the newest complete copy of the questions we could open.
//  - Federal Register notices for the same collection (federalregister.gov): 60-Day Notice 2021-17332
//    (13-08-2021) and 30-Day Notice 2022-18324 (25-08-2022), "Nonimmigrant Visa Application; Online
//    Nonimmigrant Visa Application", OMB 1405-0182 (how the DS-160 is submitted, barcode confirmation page,
//    paper DS-156 only in limited cases).
//  - Federal Register 2026-11513 (09-06-2026), Department of State temporary final rule: optional $750
//    expedited B1/B2 interview appointment, at selected posts only, 01-07-2026 to 31-12-2026.
//  - Federal Register 2026-14439 (17-07-2026), DHS final rule "Establishing a Fixed Time Period of Admission
//    ... for Nonimmigrant Academic Students ...", effective 15-09-2026 (F-1 admission until the I-20 program
//    end date, not more than 4 years, instead of "duration of status").
//  - U.S. Embassy & Consulates in India (in.usembassy.gov), pages read 2026-12-06: "Visas" (notices on
//    country of residence, social media privacy for F visas, DS-160 corrections, consular exchange rate
//    98 rupees from 25-05-2026, contact details), "Nonimmigrant Visas", "Apply for a Nonimmigrant Visa",
//    "Important Visa Information".
// travel.state.gov and ceac.state.gov could not be opened (the sites show a bot check to our client), so
// the live DS-160 screens, the current fee page and the 2025 interview-waiver notices were NOT read.
// No fee amounts are given for that reason. Where the documents do not answer something, the guide says
// to check the official page or ask the embassy instead of guessing.

window.FORMS.push({
  id: "us-visa-ds160",
  verified: false,
  source: {
    title: "Online Nonimmigrant Visa Application (DS-160), U.S. Department of State, Consular Electronic Application Center (OMB 1405-0182)",
    url: "https://ceac.state.gov/genniv/"
  },
  caution: {
    en: "Not fully verified. The DS-160 is an online form, and the official sites travel.state.gov and ceac.state.gov blocked our checks, so this guide follows the State Department's official screen-by-screen copy of the DS-160 (2018) and the U.S. Embassy in India pages read on 6 December 2026. The live form may have new or reworded questions; always follow what the live screen and its help text say. Fees and the visa integrity fee are not given here because we could not read the official fee page: check the fee shown on the official appointment website before you pay, and do not trust amounts from news sites or agents. The Embassy says the information on its website and on travel.state.gov is free and is the only accurate source.",
    hi: "पूरी तरह जाँचा नहीं गया। DS-160 एक ऑनलाइन फॉर्म है, और आधिकारिक साइटें travel.state.gov और ceac.state.gov हमारी जाँच के लिए नहीं खुलीं। इसलिए यह गाइड अमेरिकी विदेश विभाग की DS-160 की आधिकारिक स्क्रीन-दर-स्क्रीन कॉपी (2018) और 6 दिसंबर 2026 को पढ़े गए भारत में अमेरिकी दूतावास के पेजों पर आधारित है। लाइव फॉर्म में नए या बदले हुए सवाल हो सकते हैं; हमेशा वही मानें जो लाइव स्क्रीन और उसका help टेक्स्ट कहता है। फ़ीस और visa integrity fee यहाँ नहीं दी गई, क्योंकि आधिकारिक फ़ीस पेज हम नहीं पढ़ पाए: पैसे देने से पहले आधिकारिक अपॉइंटमेंट वेबसाइट पर दिखी फ़ीस देखें, और न्यूज़ साइट या एजेंट की बताई रक़म पर भरोसा न करें। दूतावास कहता है कि उसकी वेबसाइट और travel.state.gov की जानकारी मुफ़्त है और वही एकमात्र सही स्रोत है।"
  },
  lastChecked: "2026-12-06",

  category: { en: "International", hi: "विदेश" },
  name: { en: "US Visa Application DS-160 (B1/B2 visitor, F-1 student)", hi: "अमेरिकी वीज़ा आवेदन DS-160 (B1/B2 विज़िटर, F-1 स्टूडेंट)" },
  about: {
    en: "The DS-160 is the U.S. Department of State's online application for a nonimmigrant (temporary) visa, filled at ceac.state.gov. Indian applicants use it for a B1/B2 visa (business or tourism, for example visiting family or a holiday) and for an F-1 student visa. The form itself says that submitting the DS-160 is only the FIRST step: after it you follow your Embassy's steps: pay the non-refundable visa application fee and book your appointment on the Embassy's official online appointment system (the Embassy does not take appointment requests by email). The U.S. Embassy in India says applicants should book their interview at the Embassy or Consulate in their country of residence or nationality, and that visa fees cannot be refunded or transferred. In India there are visa sections in New Delhi, Mumbai, Chennai, Hyderabad and Kolkata. The State Department estimates about 90 minutes to fill the form. You must sign it electronically yourself, even if someone else typed it for you. F-1 students also need the Form I-20 from their U.S. school, because the form asks for the SEVIS ID printed on it. Embassy help desk: support-india@usvisascheduling.com, phone +91 20 69020000.",
    hi: "DS-160 अमेरिकी विदेश विभाग का ऑनलाइन फॉर्म है, जो नॉन-इमिग्रेंट (अस्थायी) वीज़ा के लिए ceac.state.gov पर भरा जाता है। भारतीय आवेदक इसे B1/B2 वीज़ा (बिज़नेस या घूमना, जैसे परिवार से मिलना या छुट्टी) और F-1 स्टूडेंट वीज़ा के लिए भरते हैं। फॉर्म ख़ुद कहता है कि DS-160 जमा करना सिर्फ़ पहला क़दम है: इसके बाद वीज़ा फ़ीस भरनी है और दूतावास के आधिकारिक ऑनलाइन अपॉइंटमेंट सिस्टम पर अपॉइंटमेंट लेना है (दूतावास ईमेल से अपॉइंटमेंट नहीं देता)। भारत में अमेरिकी दूतावास कहता है कि इंटरव्यू उसी देश के दूतावास/कॉन्सुलेट में बुक करें जहाँ आप रहते हैं या जिसके नागरिक हैं, और वीज़ा फ़ीस न लौटती है, न किसी और को दी जा सकती है। भारत में वीज़ा सेक्शन नई दिल्ली, मुंबई, चेन्नई, हैदराबाद और कोलकाता में हैं। विदेश विभाग के अनुसार फॉर्म भरने में लगभग 90 मिनट लगते हैं। फॉर्म पर इलेक्ट्रॉनिक साइन आपको ख़ुद करना है, चाहे किसी और ने टाइप किया हो। F-1 स्टूडेंट को अपने अमेरिकी कॉलेज/यूनिवर्सिटी का Form I-20 भी चाहिए, क्योंकि फॉर्म उस पर छपा SEVIS ID माँगता है। दूतावास हेल्प डेस्क: support-india@usvisascheduling.com, फ़ोन +91 20 69020000।"
  },

  fields: [
    {
      label: { en: "1. Getting started: location, Application ID, security question", hi: "1. शुरुआत: लोकेशन, Application ID, सुरक्षा सवाल" },
      quick: { en: "Pick your Indian consulate city; note the Application ID safely", hi: "भारत में अपना कॉन्सुलेट शहर चुनें; Application ID सँभालकर लिखें" },
      meaning: {
        en: "On the first page you choose the location where you will apply, then start a new application, upload a saved one, or retrieve one. The site gives you an Application ID (it looks like AA00...) and asks you to pick a security question and answer it. You need both the ID and the exact answer to come back later or to get your confirmation page again.",
        hi: "पहले पेज पर वह लोकेशन चुनते हैं जहाँ आवेदन करेंगे, फिर नया आवेदन शुरू करें, सेव किया हुआ अपलोड करें, या पुराना वापस खोलें। साइट एक Application ID देती है (AA00... जैसा दिखता है) और एक सुरक्षा सवाल चुनकर उसका जवाब लिखने को कहती है। बाद में लौटने या कन्फ़र्मेशन पेज फिर से निकालने के लिए ID और बिल्कुल वही जवाब, दोनों चाहिए।"
      },
      write: {
        en: "Select the U.S. Embassy or Consulate in India where you will have your appointment. Write down the Application ID (or use 'Print Application ID') and the security answer exactly as you typed it. Use the Save button often. The form says that if you will not finish within 30 days, you should save the application to your computer and later use 'Upload an Application', and warns not to save it on a shared or cyber-cafe computer.",
        hi: "भारत में वह अमेरिकी दूतावास या कॉन्सुलेट चुनें जहाँ आपका अपॉइंटमेंट होगा। Application ID लिख लें (या 'Print Application ID' दबाएँ) और सुरक्षा सवाल का जवाब बिल्कुल वैसा ही लिखकर रखें जैसा टाइप किया। बार-बार Save दबाते रहें। फॉर्म कहता है कि अगर 30 दिन में पूरा नहीं करेंगे तो आवेदन अपने कंप्यूटर पर सेव करें और बाद में 'Upload an Application' से खोलें; साझा या साइबर कैफ़े के कंप्यूटर पर सेव न करें।"
      },
      documents: { en: ["Your passport (keep it next to you for the whole form)"], hi: ["आपका पासपोर्ट (पूरे फॉर्म के दौरान पास रखें)"] },
      mistakes: {
        en: ["Losing the Application ID or forgetting the exact security answer", "Choosing a location outside India when you live in India", "Filling it on a cyber-cafe computer and leaving the file there"],
        hi: ["Application ID खो देना या सुरक्षा सवाल का सही जवाब भूल जाना", "भारत में रहते हुए भारत के बाहर की लोकेशन चुन लेना", "साइबर कैफ़े में भरकर फ़ाइल वहीं छोड़ देना"]
      },
      changed: {
        en: "Changed: the U.S. Embassy in India's visa page (read 6 December 2026) says nonimmigrant visa applicants should schedule their interview at the Embassy or Consulate in their country of residence or nationality. If you live in India, apply in India.",
        hi: "बदलाव: भारत में अमेरिकी दूतावास का वीज़ा पेज (6 दिसंबर 2026 को पढ़ा) कहता है कि नॉन-इमिग्रेंट वीज़ा आवेदक इंटरव्यू उसी देश के दूतावास/कॉन्सुलेट में बुक करें जहाँ वे रहते हैं या जिसके नागरिक हैं। भारत में रहते हैं तो भारत में ही आवेदन करें।"
      }
    },
    {
      label: { en: "2. Personal Information 1: name, sex, marital status, birth", hi: "2. पर्सनल जानकारी 1: नाम, लिंग, वैवाहिक स्थिति, जन्म" },
      quick: { en: "Surname and given names exactly as in passport; birth details", hi: "सरनेम और नाम बिल्कुल पासपोर्ट जैसा; जन्म की जानकारी" },
      meaning: {
        en: "Surnames, Given Names, Full Name in Native Alphabet, other names you have used (maiden, religious, professional, alias), telecode (only for some non-Roman scripts), sex, marital status, and date and place of birth (city, state/province, country). The page itself says the data must match your passport.",
        hi: "सरनेम, दिया गया नाम (Given Names), अपनी लिपि में पूरा नाम (Native Alphabet), पहले इस्तेमाल किए दूसरे नाम (शादी से पहले का, धार्मिक, पेशेवर, उपनाम), टेलीकोड (सिर्फ़ कुछ ग़ैर-रोमन लिपियों के लिए), लिंग, वैवाहिक स्थिति, और जन्म तिथि व जन्म स्थान (शहर, राज्य, देश)। पेज पर ही लिखा है कि जानकारी पासपोर्ट से मेल खानी चाहिए।"
      },
      write: {
        en: "Copy surname and given name exactly as printed in your passport. The help text says: if only one name is listed in your passport, enter it as the Surname; if your passport has no given name, enter FNU in Given Names. Full Name in Native Alphabet can be your name in Hindi or another Indian script, or tick 'Does Not Apply/Technology Not Available'. Answer Yes to 'other names' if you were ever known by another name (for example before marriage or a name change by gazette). Date format is DD-MMM-YYYY, as in your passport; if the passport shows a different birthplace spelling, use the passport's.",
        hi: "सरनेम और नाम ठीक वैसे लिखें जैसे पासपोर्ट में छपे हैं। help टेक्स्ट कहता है: पासपोर्ट में सिर्फ़ एक नाम हो तो उसे Surname में लिखें; पासपोर्ट में Given Name न हो तो Given Names में FNU लिखें। Native Alphabet में अपना नाम हिंदी या किसी और भारतीय लिपि में लिख सकते हैं, या 'Does Not Apply/Technology Not Available' पर टिक करें। अगर कभी किसी और नाम से जाने जाते थे (जैसे शादी से पहले या गज़ट से नाम बदलने से पहले), तो 'other names' में Yes चुनें। तारीख़ DD-MMM-YYYY में, पासपोर्ट जैसी; जन्म स्थान की स्पेलिंग भी पासपोर्ट वाली रखें।"
      },
      documents: { en: ["Passport", "Old passport or name-change gazette, if you had another name"], hi: ["पासपोर्ट", "पुराना पासपोर्ट या नाम बदलने का गज़ट, अगर पहले दूसरा नाम था"] },
      mistakes: {
        en: ["Putting the full name in one box instead of splitting surname and given name as in the passport", "Answering No to other names when your name changed", "Typing the date as month-day-year"],
        hi: ["पासपोर्ट की तरह सरनेम और नाम अलग करने की बजाय पूरा नाम एक खाने में लिखना", "नाम बदला होने पर भी other names में No चुनना", "तारीख़ महीना-दिन-साल के क्रम में लिखना"]
      }
    },
    {
      label: { en: "3. Personal Information 2: nationality and ID numbers", hi: "3. पर्सनल जानकारी 2: नागरिकता और ID नंबर" },
      quick: { en: "Nationality India; other nationality or PR only if true", hi: "नागरिकता India; दूसरी नागरिकता या PR तभी, जब सच में हो" },
      meaning: {
        en: "Country/Region of Origin (Nationality); whether you hold or held any other nationality (and that passport number); whether you are a permanent resident of another country; National Identification Number; U.S. Social Security Number; U.S. Taxpayer ID Number. Each ID box has a 'Does Not Apply' tick.",
        hi: "देश (नागरिकता); क्या आपके पास कोई दूसरी नागरिकता है या कभी थी (और उस पासपोर्ट का नंबर); क्या आप किसी दूसरे देश के स्थायी निवासी (permanent resident) हैं; राष्ट्रीय पहचान नंबर (National Identification Number); अमेरिकी Social Security Number; अमेरिकी Taxpayer ID। हर ID खाने के साथ 'Does Not Apply' का टिक है।"
      },
      write: {
        en: "Select India if you are an Indian citizen. The help text says to list all nationalities you hold now and any you held in the past. Answer the permanent resident question Yes only if another country has given you the right to live and work there without time limit. The help text describes the National Identification Number as a unique number your government gives you; the official pages we read do not say which Indian number to use, so read the live help text or ask the Embassy help desk, or tick 'Does Not Apply' if you have none. Most first-time Indian applicants have no U.S. SSN or Taxpayer ID: tick 'Does Not Apply'.",
        hi: "भारतीय नागरिक हैं तो India चुनें। help टेक्स्ट कहता है कि अभी की और पहले की सभी नागरिकताएँ लिखें। permanent resident वाले सवाल में Yes तभी चुनें जब किसी दूसरे देश ने आपको बिना समय सीमा वहाँ रहने और काम करने का हक़ दिया हो। help टेक्स्ट National Identification Number को सरकार का दिया अनोखा नंबर बताता है; हमने जो आधिकारिक पेज पढ़े, उनमें यह नहीं लिखा कि भारत का कौन-सा नंबर डालें, इसलिए लाइव help टेक्स्ट पढ़ें या दूतावास हेल्प डेस्क से पूछें, और कोई न हो तो 'Does Not Apply' चुनें। ज़्यादातर पहली बार वाले भारतीय आवेदकों के पास अमेरिकी SSN या Taxpayer ID नहीं होता: 'Does Not Apply' पर टिक करें।"
      },
      documents: { en: ["Passport", "Any other passport or residence card you hold"], hi: ["पासपोर्ट", "अगर कोई दूसरा पासपोर्ट या रेज़िडेंस कार्ड है"] },
      mistakes: {
        en: ["Hiding a past nationality or a foreign residence card", "Typing a random number in the SSN box instead of ticking 'Does Not Apply'"],
        hi: ["पुरानी नागरिकता या विदेशी रेज़िडेंस कार्ड छिपाना", "'Does Not Apply' की जगह SSN खाने में कोई भी नंबर डाल देना"]
      }
    },
    {
      label: { en: "4. Address, phone and email (with the last 5 years)", hi: "4. पता, फ़ोन और ईमेल (पिछले 5 साल समेत)" },
      quick: { en: "Home address, phone numbers and emails used in last 5 years", hi: "घर का पता, पिछले 5 साल के फ़ोन नंबर और ईमेल" },
      meaning: {
        en: "Home address, mailing address (if different), primary, secondary and work phone, then any other phone numbers you used in the last five years; your email address and any other email addresses you used in the last five years.",
        hi: "घर का पता, डाक का पता (अगर अलग हो), मुख्य, दूसरा और ऑफ़िस का फ़ोन, फिर पिछले पाँच साल में इस्तेमाल किए दूसरे फ़ोन नंबर; आपका ईमेल और पिछले पाँच साल में इस्तेमाल किए दूसरे ईमेल पते।"
      },
      write: {
        en: "Write your current home address in India with PIN code in Postal Zone/ZIP Code. The help text says the primary phone should be the number where you are most likely to be reached, and the email address must be one you can access securely because it will be used for correspondence. Answer Yes and add every other mobile number and email you used in the last five years (old SIMs, college email, and so on). Tick 'Does Not Apply' only where a box truly does not apply (for example no work phone).",
        hi: "भारत का अभी का घर का पता लिखें, PIN कोड Postal Zone/ZIP Code में। help टेक्स्ट कहता है कि मुख्य फ़ोन वह हो जिस पर आप सबसे आसानी से मिलें, और ईमेल ऐसा हो जिसे आप सुरक्षित रूप से खोल सकें, क्योंकि उसी पर पत्राचार होगा। Yes चुनकर पिछले पाँच साल में इस्तेमाल हर दूसरा मोबाइल नंबर और ईमेल जोड़ें (पुराने सिम, कॉलेज ईमेल वग़ैरह)। 'Does Not Apply' तभी चुनें जब सच में लागू न हो (जैसे ऑफ़िस फ़ोन नहीं है)।"
      },
      documents: { en: ["Address proof is not uploaded here, but keep the address the same as in your other papers"], hi: ["यहाँ पते का सबूत अपलोड नहीं होता, पर पता बाक़ी काग़ज़ों जैसा ही रखें"] },
      mistakes: {
        en: ["Listing only today's number and forgetting old numbers and emails from the last 5 years", "Using an agent's email instead of your own"],
        hi: ["सिर्फ़ आज का नंबर लिखना और पिछले 5 साल के पुराने नंबर व ईमेल भूल जाना", "अपने ईमेल की जगह एजेंट का ईमेल डालना"]
      }
    },
    {
      label: { en: "5. Social media (last 5 years)", hi: "5. सोशल मीडिया (पिछले 5 साल)" },
      quick: { en: "Every platform and username used in the last 5 years", hi: "पिछले 5 साल में इस्तेमाल हर प्लैटफ़ॉर्म और यूज़रनेम" },
      meaning: {
        en: "Social Media Provider/Platform and Social Media Identifier (your username or handle). The form asks you to select each listed platform you have used within the last five years and add each one separately; if you used none, select NONE. A further question asks if you wish to list your presence on other websites or apps used to create or share content.",
        hi: "सोशल मीडिया प्लैटफ़ॉर्म और Social Media Identifier (आपका यूज़रनेम या हैंडल)। फॉर्म कहता है कि सूची में से हर वह प्लैटफ़ॉर्म चुनें जो पिछले पाँच साल में इस्तेमाल किया, और हर एक अलग से जोड़ें; कोई इस्तेमाल नहीं किया तो NONE चुनें। एक और सवाल पूछता है कि क्या आप कंटेंट बनाने या शेयर करने वाली दूसरी वेबसाइट/ऐप पर अपनी मौजूदगी भी लिखना चाहते हैं।"
      },
      write: {
        en: "Choose the platform from the list and type your exact username or handle (not your password, never a password). If you have more than one account on the same platform, add each one with 'Add Another'. Include accounts you no longer use if you used them in the last five years. If you used none of the listed platforms, select NONE.",
        hi: "सूची से प्लैटफ़ॉर्म चुनें और अपना सही यूज़रनेम या हैंडल लिखें (पासवर्ड कभी नहीं)। एक ही प्लैटफ़ॉर्म पर एक से ज़्यादा अकाउंट हों तो हर एक 'Add Another' से जोड़ें। जो अकाउंट अब इस्तेमाल नहीं करते, पर पिछले पाँच साल में किए, वे भी लिखें। सूची का कोई प्लैटफ़ॉर्म इस्तेमाल नहीं किया तो NONE चुनें।"
      },
      documents: { en: ["A list of your social media usernames (make it before you start)"], hi: ["अपने सोशल मीडिया यूज़रनेम की सूची (शुरू करने से पहले बना लें)"] },
      mistakes: {
        en: ["Leaving out an old or second account", "Typing the display name instead of the username/handle", "Entering a password"],
        hi: ["पुराना या दूसरा अकाउंट छोड़ देना", "यूज़रनेम/हैंडल की जगह दिखने वाला नाम लिखना", "पासवर्ड डाल देना"]
      },
      changed: {
        en: "Changed: the U.S. Embassy in India's visa page (read 6 December 2026) tells applicants for F (student) visas, and several other categories, to set the privacy setting of ALL their social media accounts to 'public' so their identity and eligibility can be checked. The page does not list B1/B2 in that notice. The 'last five years' social media question itself is already in the State Department's DS-160 screens.",
        hi: "बदलाव: भारत में अमेरिकी दूतावास का वीज़ा पेज (6 दिसंबर 2026 को पढ़ा) F (स्टूडेंट) वीज़ा और कुछ दूसरी कैटेगरी के आवेदकों से कहता है कि अपने सभी सोशल मीडिया अकाउंट की प्राइवेसी सेटिंग 'public' रखें, ताकि पहचान और पात्रता की जाँच हो सके। इस नोटिस में B1/B2 का नाम नहीं है। 'पिछले पाँच साल' वाला सोशल मीडिया सवाल विदेश विभाग की DS-160 स्क्रीन में पहले से है।"
      }
    },
    {
      label: { en: "6. Passport information", hi: "6. पासपोर्ट की जानकारी" },
      quick: { en: "Passport type, number, book number, place, issue and expiry dates", hi: "पासपोर्ट का प्रकार, नंबर, बुक नंबर, जगह, जारी और समाप्ति तिथि" },
      meaning: {
        en: "Passport/Travel Document Type, Passport Number, Passport Book Number, issuing country, where it was issued (city, state, country), issuance date, expiration date, and whether you have ever lost a passport or had one stolen.",
        hi: "पासपोर्ट का प्रकार, पासपोर्ट नंबर, पासपोर्ट बुक नंबर, जारी करने वाला देश, कहाँ जारी हुआ (शहर, राज्य, देश), जारी होने की तारीख़, समाप्ति की तारीख़, और क्या कभी पासपोर्ट खोया या चोरी हुआ।"
      },
      write: {
        en: "Choose the type that matches your passport (an ordinary Indian passport is a regular passport). Copy the number and dates from the passport's photo page; place of issue is the city printed there (for example the passport office city). The help text says the Passport Book Number is often called the inventory control number and that some passports do not have one; if you cannot find it, ask the passport-issuing authority, or tick 'Does Not Apply' only if your passport truly has none. The help text also says that in most cases your passport must be valid for at least six months beyond the date of your visa application and/or arrival in the U.S. If you ever lost a passport, answer Yes and give its number if known and a short explanation.",
        hi: "अपने पासपोर्ट से मेल खाता प्रकार चुनें (साधारण भारतीय पासपोर्ट regular पासपोर्ट है)। नंबर और तारीख़ें पासपोर्ट के फ़ोटो वाले पन्ने से लिखें; जारी होने की जगह वही शहर है जो वहाँ छपा है। help टेक्स्ट कहता है कि Passport Book Number को अक्सर inventory control number कहते हैं और कुछ पासपोर्ट में यह होता ही नहीं; न मिले तो पासपोर्ट जारी करने वाले दफ़्तर से पूछें, और 'Does Not Apply' तभी चुनें जब सच में न हो। help टेक्स्ट यह भी कहता है कि ज़्यादातर मामलों में पासपोर्ट वीज़ा आवेदन और/या अमेरिका पहुँचने की तारीख़ के बाद कम से कम छह महीने वैध होना चाहिए। कभी पासपोर्ट खोया हो तो Yes चुनें, नंबर (अगर पता हो) और छोटी सी वजह लिखें।"
      },
      documents: { en: ["Current passport", "Old passport or police report, if a passport was lost or stolen"], hi: ["मौजूदा पासपोर्ट", "पुराना पासपोर्ट या पुलिस रिपोर्ट, अगर पासपोर्ट खोया/चोरी हुआ"] },
      mistakes: {
        en: ["Mixing up the letter O and the number 0 in the passport number", "Applying with a passport that expires soon after the trip", "Hiding a lost passport"],
        hi: ["पासपोर्ट नंबर में अक्षर O और अंक 0 में गड़बड़", "ऐसे पासपोर्ट से आवेदन जो यात्रा के तुरंत बाद ख़त्म हो रहा हो", "खोया हुआ पासपोर्ट छिपाना"]
      }
    },
    {
      label: { en: "7. Travel information and travel companions", hi: "7. यात्रा की जानकारी और साथ जाने वाले" },
      quick: { en: "Visa type B1/B2 or F-1, arrival date, stay, U.S. address, payer", hi: "वीज़ा B1/B2 या F-1, पहुँचने की तारीख़, ठहराव, US पता, ख़र्च कौन देगा" },
      meaning: {
        en: "Purpose of Trip to the U.S. and Specify (the visa type), intended date of arrival, intended length of stay, the address where you will stay in the U.S., and the person or entity paying for your trip. The next page asks whether other people are travelling with you, or whether you travel as part of a group or organization, and their names and relationship.",
        hi: "अमेरिका जाने का मक़सद और Specify (वीज़ा का प्रकार), पहुँचने की अनुमानित तारीख़, कितने दिन रुकेंगे, अमेरिका में ठहरने का पता, और यात्रा का ख़र्च देने वाला व्यक्ति या संस्था। अगला पेज पूछता है कि क्या कोई और आपके साथ जा रहा है, या आप किसी ग्रुप/संस्था के साथ जा रहे हैं, और उनके नाम व रिश्ता।"
      },
      write: {
        en: "For a visit choose TEMP. BUSINESS PLEASURE VISITOR (B), then BUSINESS & TOURISM (TEMPORARY VISITOR) (B1/B2). For study choose the student option (F) and then the F-1 student entry. The help text says that if you are unsure of your travel plans, give an estimate. For the U.S. address, write where you will stay (relative's home, hotel, or the school address or housing for students). In 'Person/Entity Paying' choose Self, or another person or company, and give their details. On the companions page answer Yes if you travel with family or as part of a tour, school or sports group; the help text says you need not list people travelling with you only because you work for the same employer.",
        hi: "घूमने/मिलने के लिए TEMP. BUSINESS PLEASURE VISITOR (B) चुनें, फिर BUSINESS & TOURISM (TEMPORARY VISITOR) (B1/B2)। पढ़ाई के लिए स्टूडेंट (F) विकल्प और फिर F-1 स्टूडेंट वाला विकल्प चुनें। help टेक्स्ट कहता है कि यात्रा पक्की न हो तो अंदाज़ा लिखें। अमेरिका का पता वह लिखें जहाँ रुकेंगे (रिश्तेदार का घर, होटल, या स्टूडेंट के लिए कॉलेज/हॉस्टल का पता)। 'Person/Entity Paying' में Self चुनें, या किसी दूसरे व्यक्ति/कंपनी को चुनकर उनकी जानकारी दें। साथ जाने वालों के पेज पर Yes तब चुनें जब परिवार के साथ या किसी टूर, स्कूल या खेल ग्रुप के साथ जा रहे हों; help टेक्स्ट के अनुसार सिर्फ़ एक ही कंपनी में काम करने की वजह से साथ जा रहे लोगों को लिखने की ज़रूरत नहीं।"
      },
      documents: { en: ["Invitation or host's U.S. address (visitors)", "Form I-20 from your U.S. school (F-1 students)", "Details of who is paying (bank papers, sponsor's details)"], hi: ["न्योता या मेज़बान का अमेरिकी पता (विज़िटर)", "अमेरिकी कॉलेज/यूनिवर्सिटी का Form I-20 (F-1 स्टूडेंट)", "ख़र्च कौन देगा उसकी जानकारी (बैंक काग़ज़, स्पॉन्सर की जानकारी)"] },
      mistakes: {
        en: ["Choosing B1/B2 when you are going to study full-time", "Leaving the U.S. address blank instead of giving the planned address", "Saying 'Self' when a parent or sponsor is actually paying"],
        hi: ["फुल-टाइम पढ़ाई के लिए जाते हुए B1/B2 चुन लेना", "अमेरिका का पता ख़ाली छोड़ना, जबकि योजना वाला पता देना था", "माता-पिता या स्पॉन्सर ख़र्च दे रहे हों फिर भी 'Self' लिखना"]
      }
    },
    {
      label: { en: "8. Previous U.S. travel", hi: "8. पहले की अमेरिका यात्राएँ" },
      quick: { en: "Past U.S. visits, visas, refusals: answer truthfully", hi: "पहले अमेरिका जाना, वीज़ा, रिजेक्शन: सच-सच बताएँ" },
      meaning: {
        en: "Have you ever been in the U.S.? Have you ever been issued a U.S. visa? Have you ever been refused a U.S. visa, or refused admission, or withdrawn your application for admission at the port of entry? Are you or have you ever been a U.S. legal permanent resident? Has anyone ever filed an immigrant petition for you with USCIS? A Yes opens more boxes (dates, visa number, explanation).",
        hi: "क्या आप कभी अमेरिका गए हैं? क्या कभी अमेरिकी वीज़ा मिला? क्या कभी अमेरिकी वीज़ा रिजेक्ट हुआ, या एयरपोर्ट/बॉर्डर पर प्रवेश से मना किया गया, या आपने वहाँ आवेदन वापस लिया? क्या आप कभी अमेरिका के स्थायी निवासी (green card) रहे? क्या किसी ने कभी USCIS में आपके लिए इमिग्रेंट पिटीशन डाली? Yes चुनने पर और खाने खुलते हैं (तारीख़ें, वीज़ा नंबर, कारण)।"
      },
      write: {
        en: "The page note says to give complete and accurate information to all questions that need an explanation. If you were refused a U.S. visa before, answer Yes and explain briefly, even if you later got a visa. If a relative once filed a petition for you, answer Yes. If you held an earlier U.S. visa, copy its details from the old passport.",
        hi: "पेज पर लिखा है कि जिन सवालों में कारण माँगा है, वहाँ पूरी और सही जानकारी दें। अगर पहले अमेरिकी वीज़ा रिजेक्ट हुआ था, तो Yes चुनें और छोटा सा कारण लिखें, भले ही बाद में वीज़ा मिल गया हो। किसी रिश्तेदार ने कभी आपके लिए पिटीशन डाली थी तो Yes चुनें। पहले अमेरिकी वीज़ा था तो उसकी जानकारी पुराने पासपोर्ट से लिखें।"
      },
      documents: { en: ["Old passports with earlier U.S. visas or stamps", "Any old refusal letter"], hi: ["पुराने पासपोर्ट जिनमें पहले के अमेरिकी वीज़ा या मोहर हैं", "पुराना रिजेक्शन लेटर, अगर हो"] },
      mistakes: {
        en: ["Answering No to 'ever refused' after an earlier refusal", "Forgetting a visit made as a child"],
        hi: ["पहले रिजेक्शन होने पर भी 'ever refused' में No लिखना", "बचपन में की गई यात्रा भूल जाना"]
      }
    },
    {
      label: { en: "9. U.S. point of contact", hi: "9. अमेरिका में संपर्क व्यक्ति" },
      quick: { en: "A person or organization in the U.S. who knows you", hi: "अमेरिका में कोई व्यक्ति या संस्था जो आपको जानती हो" },
      meaning: {
        en: "Contact person or organization in the United States, their relationship to you, and their U.S. address, phone and email.",
        hi: "अमेरिका में संपर्क व्यक्ति या संस्था, आपसे उनका रिश्ता, और उनका अमेरिकी पता, फ़ोन और ईमेल।"
      },
      write: {
        en: "The help text says the contact can be any person in the U.S. who knows you and can verify your identity if needed; if you do not personally know anyone there, you may give the name of the store, company or organization you plan to visit. Visitors often give the relative or friend they will stay with, or the hotel. Students can give the school (the screen shows 'School Official' as a relationship). Tick 'Do Not Know' for the person's name only when you give an organization instead.",
        hi: "help टेक्स्ट कहता है कि संपर्क अमेरिका में कोई भी ऐसा व्यक्ति हो सकता है जो आपको जानता हो और ज़रूरत पड़ने पर पहचान की पुष्टि कर सके; अगर वहाँ किसी को निजी तौर पर नहीं जानते, तो जिस दुकान, कंपनी या संस्था में जाना है उसका नाम दे सकते हैं। विज़िटर अक्सर वह रिश्तेदार/दोस्त या होटल लिखते हैं जहाँ रुकेंगे। स्टूडेंट अपना कॉलेज लिख सकते हैं (स्क्रीन पर रिश्ते में 'School Official' विकल्प दिखता है)। व्यक्ति के नाम में 'Do Not Know' तभी चुनें जब उसकी जगह संस्था का नाम दे रहे हों।"
      },
      documents: { en: ["Host's full U.S. address and phone, or the school's international office details"], hi: ["मेज़बान का पूरा अमेरिकी पता और फ़ोन, या कॉलेज के इंटरनेशनल ऑफ़िस की जानकारी"] },
      mistakes: {
        en: ["Giving a contact who does not know you or your trip", "Writing an Indian address in a U.S. address box"],
        hi: ["ऐसा संपर्क देना जो आपको या आपकी यात्रा को नहीं जानता", "अमेरिकी पते वाले खाने में भारत का पता लिखना"]
      }
    },
    {
      label: { en: "10. Family information", hi: "10. परिवार की जानकारी" },
      quick: { en: "Father's and mother's names, birth dates; relatives in U.S.", hi: "पिता और माता का नाम, जन्म तिथि; अमेरिका में रिश्तेदार" },
      meaning: {
        en: "Father's and mother's surnames, given names and dates of birth, whether each is in the U.S., whether you have immediate relatives in the U.S. (the help text says this means fiance/fiancee, spouse, child or sibling) and any other relatives there. If you are married, divorced or widowed, extra pages ask about your spouse or former spouse.",
        hi: "पिता और माता का सरनेम, नाम और जन्म तिथि, क्या वे अमेरिका में हैं, क्या अमेरिका में आपके नज़दीकी रिश्तेदार हैं (help टेक्स्ट के अनुसार मंगेतर, पति/पत्नी, बच्चा या भाई-बहन) और कोई दूसरे रिश्तेदार। शादीशुदा, तलाक़शुदा या विधवा/विधुर हों तो पति/पत्नी या पूर्व पति/पत्नी के लिए अलग पेज आते हैं।"
      },
      write: {
        en: "The page note says to give details of your biological parents, or your adoptive parents if you are adopted. Write names as they appear in their documents. If you do not know a detail, tick 'Do Not Know' instead of guessing. If a brother, sister or other relative lives in the U.S., answer Yes and give their status there.",
        hi: "पेज पर लिखा है कि अपने जैविक माता-पिता की जानकारी दें, और गोद लिए गए हों तो गोद लेने वाले माता-पिता की। नाम वैसे लिखें जैसे उनके काग़ज़ों में हैं। कोई जानकारी पता न हो तो अंदाज़ा लगाने की बजाय 'Do Not Know' पर टिक करें। भाई, बहन या कोई रिश्तेदार अमेरिका में रहता हो तो Yes चुनें और वहाँ उनका स्टेटस लिखें।"
      },
      documents: { en: ["Parents' date of birth (from their Aadhaar, PAN or passport)", "Spouse's details, if married"], hi: ["माता-पिता की जन्म तिथि (उनके Aadhaar, PAN या पासपोर्ट से)", "पति/पत्नी की जानकारी, अगर शादीशुदा हैं"] },
      mistakes: {
        en: ["Hiding a sibling or relative who lives in the U.S.", "Guessing a parent's birth date instead of ticking 'Do Not Know'"],
        hi: ["अमेरिका में रहने वाले भाई-बहन या रिश्तेदार को छिपाना", "'Do Not Know' की जगह माता-पिता की जन्म तिथि का अंदाज़ा लिखना"]
      }
    },
    {
      label: { en: "11. Work, education and training (present, previous, additional)", hi: "11. काम, पढ़ाई और ट्रेनिंग (अभी, पहले, अतिरिक्त)" },
      quick: { en: "Current job or college, past 5 years' jobs, all schools", hi: "अभी की नौकरी या कॉलेज, पिछले 5 साल की नौकरियाँ, सभी स्कूल" },
      meaning: {
        en: "Present: primary occupation, employer or school name and address, start date, monthly income in local currency if employed, and duties. Previous: jobs in the last five years, and all educational institutions attended at secondary level or above. Additional: clan or tribe, languages you speak, countries visited in the last five years, organizations you belong to, specialized skills (firearms, explosives, nuclear, biological, chemical), military service, and paramilitary or similar groups.",
        hi: "अभी: मुख्य पेशा, कंपनी या कॉलेज का नाम और पता, शुरू करने की तारीख़, नौकरी हो तो रुपयों में मासिक आय, और काम का ब्योरा। पहले: पिछले पाँच साल की नौकरियाँ, और सेकेंडरी (10वीं) स्तर या उससे ऊपर के सभी शिक्षण संस्थान। अतिरिक्त: कुल या जनजाति, आप कौन-सी भाषाएँ बोलते हैं, पिछले पाँच साल में गए देश, जिन संस्थाओं से जुड़े हैं, ख़ास कौशल (हथियार, विस्फोटक, परमाणु, जैविक, रासायनिक), सेना में सेवा, और पैरामिलिट्री जैसे समूह।"
      },
      write: {
        en: "Choose the matching option in the Primary Occupation list (a full-time school or college student picks the student option if the list shows one, otherwise the closest fit) and give your present school or college. Monthly income is in rupees and only if employed; otherwise tick 'Does Not Apply'. The help text says to answer Yes to 'attended educational institutions at a secondary level or above' if you attended any high school, college, university or vocational programme; list each school (10th/12th school, college) with dates. For course of study, school students write 'Academic' or 'Vocational', others write their major. List all languages you speak (for example Hindi, English) and every country you visited in the last five years.",
        hi: "Primary Occupation की सूची से सही विकल्प चुनें (फुल-टाइम स्कूल/कॉलेज स्टूडेंट, सूची में स्टूडेंट वाला विकल्प हो तो वही, नहीं तो सबसे नज़दीकी) और अभी का स्कूल/कॉलेज लिखें। मासिक आय रुपयों में और सिर्फ़ नौकरी हो तो; नहीं तो 'Does Not Apply'। help टेक्स्ट कहता है कि अगर किसी हाई स्कूल, कॉलेज, यूनिवर्सिटी या वोकेशनल कोर्स में पढ़े हैं तो 'secondary level or above' वाले सवाल में Yes चुनें; हर संस्थान (10वीं/12वीं का स्कूल, कॉलेज) तारीख़ों के साथ लिखें। Course of study में स्कूल के बच्चे 'Academic' या 'Vocational' लिखें, बाक़ी अपना मुख्य विषय। जो भी भाषाएँ बोलते हैं (जैसे Hindi, English) और पिछले पाँच साल में गए हर देश को लिखें।"
      },
      documents: { en: ["Marksheets or certificates (for school names and dates)", "Employment letter or salary slip, if working"], hi: ["मार्कशीट या सर्टिफ़िकेट (स्कूल के नाम और तारीख़ों के लिए)", "नौकरी हो तो नौकरी का पत्र या सैलरी स्लिप"] },
      mistakes: {
        en: ["Listing only the latest college and leaving out the school", "Writing yearly income in the monthly income box", "Forgetting countries visited in the last 5 years"],
        hi: ["सिर्फ़ आख़िरी कॉलेज लिखना और स्कूल छोड़ देना", "मासिक आय वाले खाने में सालाना आय लिखना", "पिछले 5 साल में गए देश भूल जाना"]
      }
    },
    {
      label: { en: "12. Security and background (Parts 1 to 5)", hi: "12. सुरक्षा और पृष्ठभूमि (भाग 1 से 5)" },
      quick: { en: "Read each Yes/No question carefully; explain any Yes", hi: "हर हाँ/ना सवाल ध्यान से पढ़ें; Yes हो तो कारण लिखें" },
      meaning: {
        en: "Five pages of Yes/No questions. Part 1 asks about health (communicable diseases of public health significance, mental or physical disorders that may threaten safety, drug abuse or addiction); the later parts ask about other background matters that can make a person ineligible for a visa under U.S. law. Every Yes opens an Explain box.",
        hi: "पाँच पेज के हाँ/ना सवाल। भाग 1 स्वास्थ्य के बारे में पूछता है (सार्वजनिक स्वास्थ्य के लिए अहम संक्रामक बीमारी, सुरक्षा के लिए ख़तरा बन सकने वाला मानसिक या शारीरिक विकार, नशे की लत); बाद के भाग पृष्ठभूमि की दूसरी बातों के बारे में पूछते हैं, जिनसे अमेरिकी क़ानून के तहत कोई वीज़ा के लिए अयोग्य हो सकता है। हर Yes पर Explain (कारण) का खाना खुलता है।"
      },
      write: {
        en: "Read every question fully before clicking. The page note says a Yes answer does not automatically mean you cannot get a visa, but you may need to appear in person before a consular officer. If a question applies to you, answer Yes and write a short, honest explanation. Do not let anyone else click 'No' for you without reading.",
        hi: "क्लिक करने से पहले हर सवाल पूरा पढ़ें। पेज पर लिखा है कि Yes जवाब का मतलब अपने-आप यह नहीं कि वीज़ा नहीं मिलेगा, पर आपको कॉन्सुलर अफ़सर के सामने ख़ुद आना पड़ सकता है। सवाल आप पर लागू हो तो Yes चुनें और छोटा, सच्चा कारण लिखें। किसी और को बिना पढ़े आपकी जगह 'No' न दबाने दें।"
      },
      documents: { en: ["Court or police papers, if any question applies to you"], hi: ["कोर्ट या पुलिस के काग़ज़, अगर कोई सवाल आप पर लागू हो"] },
      mistakes: {
        en: ["Clicking No on every question without reading", "Hiding an old case or arrest, which the form warns can lead to permanent refusal"],
        hi: ["बिना पढ़े हर सवाल पर No दबाना", "पुराना केस या गिरफ़्तारी छिपाना, जिससे फॉर्म के अनुसार हमेशा के लिए रिजेक्शन हो सकता है"]
      }
    },
    {
      label: { en: "13. F-1 only: additional contacts and SEVIS information", hi: "13. सिर्फ़ F-1: अतिरिक्त संपर्क और SEVIS जानकारी" },
      quick: { en: "Two contacts in India (not relatives); SEVIS ID from I-20", hi: "भारत में दो संपर्क (रिश्तेदार नहीं); I-20 से SEVIS ID" },
      meaning: {
        en: "These pages appear only for students (F, M, J). Additional Point of Contact: at least two people in your country of residence who can verify what you wrote. SEVIS Information: your SEVIS ID, name of school, course of study and the school's U.S. address.",
        hi: "ये पेज सिर्फ़ स्टूडेंट (F, M, J) के लिए आते हैं। Additional Point of Contact: आपके देश (जहाँ रहते हैं) में कम से कम दो लोग जो आपकी लिखी जानकारी की पुष्टि कर सकें। SEVIS Information: आपका SEVIS ID, कॉलेज/यूनिवर्सिटी का नाम, कोर्स और उसका अमेरिकी पता।"
      },
      write: {
        en: "The page note says: list at least two contacts in your country of residence who can verify your information; do not list immediate family members or other relatives; post office box numbers are not accepted. A teacher, principal, employer or family friend in India can fit. Copy the SEVIS ID (it starts with N, for example N0123456789) and the school name and address exactly from your Form I-20. For course of study, give your major.",
        hi: "पेज पर लिखा है: अपने देश (जहाँ रहते हैं) में कम से कम दो संपर्क दें जो आपकी जानकारी की पुष्टि कर सकें; नज़दीकी परिवार या दूसरे रिश्तेदार न लिखें; पोस्ट ऑफ़िस बॉक्स नंबर नहीं चलता। भारत में कोई टीचर, प्रिंसिपल, नौकरी देने वाले या पारिवारिक दोस्त हो सकते हैं। SEVIS ID (N से शुरू, जैसे N0123456789) और कॉलेज का नाम व पता बिल्कुल Form I-20 से लिखें। Course of study में अपना मुख्य विषय लिखें।"
      },
      documents: { en: ["Form I-20 issued by your U.S. school", "Names, addresses, phones and emails of two non-relative contacts in India"], hi: ["अमेरिकी कॉलेज/यूनिवर्सिटी का दिया Form I-20", "भारत में दो ग़ैर-रिश्तेदार संपर्कों के नाम, पते, फ़ोन और ईमेल"] },
      mistakes: {
        en: ["Listing parents or cousins as the additional contacts", "A typo in the SEVIS ID", "Giving a P.O. box as a contact's address"],
        hi: ["अतिरिक्त संपर्क में माता-पिता या चचेरे भाई-बहन लिखना", "SEVIS ID में टाइपिंग की ग़लती", "संपर्क के पते में P.O. box लिखना"]
      },
      changed: {
        en: "Changed after the visa: a DHS final rule (Federal Register, 17 July 2026), effective 15 September 2026, ends 'duration of status' for F-1 students. They are admitted up to the program end date on the Form I-20, not more than 4 years, plus a short departure period, and must apply to USCIS to extend their stay if they need more time. This does not change the DS-160 boxes, but it is why the I-20 dates you copy matter.",
        hi: "वीज़ा के बाद का बदलाव: DHS का अंतिम नियम (Federal Register, 17 जुलाई 2026), 15 सितंबर 2026 से लागू, F-1 स्टूडेंट के लिए 'duration of status' ख़त्म करता है। उन्हें Form I-20 पर लिखी प्रोग्राम ख़त्म होने की तारीख़ तक, ज़्यादा से ज़्यादा 4 साल, और जाने के लिए थोड़े दिन, का प्रवेश मिलता है; ज़्यादा समय चाहिए तो USCIS में ठहराव बढ़ाने की अर्ज़ी देनी होगी। इससे DS-160 के खाने नहीं बदलते, पर इसीलिए I-20 की तारीख़ें सही लिखना ज़रूरी है।"
      }
    },
    {
      label: { en: "14. Photo, review, sign and submit, confirmation page", hi: "14. फ़ोटो, जाँच, साइन और सबमिट, कन्फ़र्मेशन पेज" },
      quick: { en: "Upload photo, check every page, sign yourself, print confirmation", hi: "फ़ोटो अपलोड, हर पेज जाँचें, ख़ुद साइन करें, कन्फ़र्मेशन छापें" },
      meaning: {
        en: "Upload Photo checks your digital photo. Review shows all your answers. Sign and Submit is your electronic signature. After submitting you get the Confirmation page with a barcode and your Application ID; it says 'THIS IS NOT A VISA'.",
        hi: "Upload Photo आपकी डिजिटल फ़ोटो जाँचता है। Review में आपके सारे जवाब दिखते हैं। Sign and Submit आपका इलेक्ट्रॉनिक साइन है। सबमिट करने के बाद बारकोड और Application ID वाला Confirmation पेज मिलता है; उस पर लिखा होता है 'THIS IS NOT A VISA'।"
      },
      write: {
        en: "Upload a recent photo; the photo screen says eyeglasses are no longer allowed in new visa photos (since 1 November 2016). The Embassy says if the photo upload fails, bring one printed photo in the required format. Check every page on the Review screen, because after you click 'Sign and Submit Application' you cannot make changes. The signing page says you must sign the application yourself, even if someone else prepared it, that your answers must be true, and that false or misleading statements may lead to permanent refusal. Print the confirmation page (or email it to yourself): the form says you must bring it, with a clear barcode, along with your passport, and that you do not need to bring the full application.",
        hi: "हाल की फ़ोटो अपलोड करें; फ़ोटो स्क्रीन कहती है कि नई वीज़ा फ़ोटो में चश्मा नहीं चलता (1 नवंबर 2016 से)। दूतावास कहता है कि फ़ोटो अपलोड न हो तो तय फ़ॉर्मेट की एक छपी फ़ोटो साथ लाएँ। Review स्क्रीन पर हर पेज जाँचें, क्योंकि 'Sign and Submit Application' दबाने के बाद बदलाव नहीं होगा। साइन वाला पेज कहता है कि आवेदन पर आपको ख़ुद साइन करना है, चाहे किसी और ने भरा हो, जवाब सच होने चाहिए, और ग़लत या भ्रामक जानकारी से हमेशा के लिए रिजेक्शन हो सकता है। कन्फ़र्मेशन पेज छापें (या ख़ुद को ईमेल करें): फॉर्म के अनुसार इसे साफ़ बारकोड के साथ पासपोर्ट के साथ लाना ज़रूरी है, पूरा आवेदन लाने की ज़रूरत नहीं।"
      },
      documents: { en: ["Digital photo meeting the U.S. visa photo rules (no glasses)", "Printed DS-160 confirmation page with barcode", "Passport"], hi: ["अमेरिकी वीज़ा फ़ोटो नियमों वाली डिजिटल फ़ोटो (बिना चश्मे)", "बारकोड वाला छपा DS-160 कन्फ़र्मेशन पेज", "पासपोर्ट"] },
      mistakes: {
        en: ["Submitting without reviewing and finding a mistake later", "Letting an agent sign and submit for you", "Booking the appointment with one DS-160 and then making a new one without following the Embassy's correction rule"],
        hi: ["बिना जाँचे सबमिट करना और बाद में ग़लती मिलना", "एजेंट से अपनी जगह साइन और सबमिट करवाना", "एक DS-160 से अपॉइंटमेंट लेकर फिर नया बनाना और दूतावास का सुधार वाला नियम न मानना"]
      },
      changed: {
        en: "Correcting a mistake: you cannot edit a submitted DS-160, so you fill a corrected one. The U.S. Embassy in India says that if your appointment was booked on or after 15 November 2023, you must bring BOTH the original DS-160 confirmation page used to book the appointment AND the corrected one; if you cannot bring both, cancel and rebook the appointment with the corrected DS-160 number. Also, the Embassy's page (read 6 December 2026) says a previous B1/B2 visa holder applying again for B1/B2 should check the interview-waiver criteria on the official appointment website; we could not read the State Department's 2025 interview-waiver notices, so do not assume you qualify.",
        hi: "ग़लती सुधारना: सबमिट हुआ DS-160 बदला नहीं जा सकता, इसलिए नया सही DS-160 भरें। भारत में अमेरिकी दूतावास कहता है कि अगर अपॉइंटमेंट 15 नवंबर 2023 को या उसके बाद बुक हुआ था, तो अपॉइंटमेंट वाला पुराना DS-160 कन्फ़र्मेशन पेज और नया सुधरा हुआ, दोनों लाने होंगे; दोनों न ला सकें तो अपॉइंटमेंट रद्द करके नए DS-160 नंबर से फिर बुक करें। दूतावास का पेज (6 दिसंबर 2026 को पढ़ा) यह भी कहता है कि पहले B1/B2 वीज़ा वाले जो फिर B1/B2 के लिए आवेदन कर रहे हैं, वे इंटरव्यू छूट (waiver) की शर्तें आधिकारिक अपॉइंटमेंट वेबसाइट पर देखें; विदेश विभाग के 2025 के interview-waiver नोटिस हम नहीं पढ़ पाए, इसलिए यह न मानें कि आपको छूट मिलेगी।"
      }
    }
  ]
});
