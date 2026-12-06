// Checked against these official documents:
//  - "Indian Railways Reservation / Cancellation Requisition Form", printed codes "T.1106/T", "P.L. 83040043",
//    "S.R.06/31800009-2-19/3L/F" (scan dated 21-10-2019), uploaded by North Central Railway on 22-11-2022 as
//    "Reservation and Cancellation form" in its "Various Forms" section:
//    https://oldncr.indianrailways.gov.in/uploads/files/1669102598572-ReservationandCancellationform.pdf
//    (the same file on ncr.indianrailways.gov.in/uploads/... now returns 403; the oldncr copy opens).
//  - Indian Railways Commercial Manual Vol. I, Chapter VI, paras 601, 606, 607 (indianrailways.gov.in/railwayboard,
//    zonal mirror on nfr.indianrailways.gov.in): forms are free; plain paper may be used if no form is available.
//  - "General Rules for Concession" (indianrailways.gov.in, PDF dated 25-10-2010), rules 2, 4, 5.
//  - PIB, Ministry of Railways: 19-03-2020 (Release 1607179, senior citizen concession withdrawn from 20-03-2020);
//    17-10-2024 (Release 2065879, advance reservation period 60 days from 01-11-2024);
//    11-06-2025 (Release 2135694, Tatkal Aadhaar/OTP); 15-09-2025 (Release 2166889, first 15 minutes online from
//    01-10-2025, no change at PRS counters); 05-12-2025 (Release 2199435, automatic lower berth);
//    11-12-2025 (Release 2202197, counter Tatkal OTP in 211 trains as on 04-12-2025);
//    11-03-2026 (Release 2238430, concessions continuing only for Divyangjan, patients and students);
//    06-08-2026 (PIB explainer "From Queues to Clicks", ARP still described as 60 days).
//  - North Central Railway "Reservation Rules" and "Refund Rules" pages (oldncr.indianrailways.gov.in, last reviewed
//    23-03-2026), and Eastern Railway "Ticket/Reservation" page (er.indianrailways.gov.in, last reviewed 25-05-2026)
//    for examples of identity proofs.
// Every statement below comes from those documents. Where they are silent, the guide says "ask at the reservation
// counter". No fares, reservation charges or cancellation charges are given, because they change and the pages
// read do not give one clearly dated current list.

window.FORMS.push({
  id: "railway-reservation",
  verified: true,
  source: {
    title: "Indian Railways Reservation / Cancellation Requisition Form (T.1106/T), North Central Railway copy uploaded 22-11-2022",
    url: "https://oldncr.indianrailways.gov.in/uploads/files/1669102598572-ReservationandCancellationform.pdf"
  },
  caution: {
    en: "The newest official copy found online is a 2019 printing that North Central Railway put on its website in November 2022. Forms printed by different zones can look a little different, so use the form given free at your counter. Some boxes are now out of date: the senior citizen fare concession was withdrawn from 20 March 2020 and, as of 11 March 2026, the Ministry lists concessions only for Divyangjan, patients and students. Tatkal booking at counters is moving to OTP on the mobile number you give (phased since July 2025).",
    hi: "ऑनलाइन मिली सबसे नई आधिकारिक कॉपी 2019 में छपा फॉर्म है, जिसे उत्तर मध्य रेलवे ने नवंबर 2022 में अपनी वेबसाइट पर डाला। अलग-अलग ज़ोन के छपे फॉर्म थोड़े अलग दिख सकते हैं, इसलिए काउंटर पर मुफ़्त मिलने वाला फॉर्म ही भरें। कुछ खाने अब पुराने हो चुके हैं: वरिष्ठ नागरिक किराया रियायत 20 मार्च 2020 से बंद है, और 11 मार्च 2026 तक मंत्रालय सिर्फ़ दिव्यांगजन, मरीज़ों और छात्रों की रियायत बताता है। काउंटर पर तत्काल बुकिंग में अब आपके दिए मोबाइल नंबर पर OTP आता है (जुलाई 2025 से धीरे-धीरे लागू)।"
  },
  lastChecked: "2026-12-06",

  category: { en: "Government", hi: "सरकारी" },
  name: { en: "Railway Reservation / Cancellation Form", hi: "रेलवे आरक्षण / रद्दीकरण फॉर्म" },
  about: {
    en: "This is the slip you fill at a railway reservation (PRS) counter to book a reserved ticket, or to cancel a ticket you bought at a counter. The Commercial Manual says the form must be given free at every reservation office; if it is not available, you may write the same details on plain paper. One form takes up to 6 passengers (the form says Tatkal is an exception; ask the counter for the Tatkal limit) and one person can give only one form at a time, except for onward and return journeys of the same group. Since 1 November 2024 you can book up to 60 days in advance, not counting the day of the journey. Tickets booked online (e-tickets) are cancelled online, not with this form.",
    hi: "यह वह पर्ची है जो रेलवे आरक्षण (PRS) काउंटर पर रिज़र्व टिकट बुक करने के लिए, या काउंटर से लिया टिकट रद्द कराने के लिए भरी जाती है। कमर्शियल मैनुअल के अनुसार यह फॉर्म हर आरक्षण दफ़्तर पर मुफ़्त मिलना चाहिए; न मिले तो यही जानकारी सादे कागज़ पर लिखकर दे सकते हैं। एक फॉर्म में ज़्यादा से ज़्यादा 6 यात्री आते हैं (फॉर्म के अनुसार तत्काल इसका अपवाद है; तत्काल की सीमा काउंटर पर पूछें), और एक व्यक्ति एक बार में एक ही फॉर्म दे सकता है, सिवाय उसी ग्रुप की जाने और लौटने की यात्रा के। 1 नवंबर 2024 से यात्रा के दिन को छोड़कर 60 दिन पहले तक टिकट बुक कर सकते हैं। ऑनलाइन बुक हुए ई-टिकट ऑनलाइन ही रद्द होते हैं, इस फॉर्म से नहीं।"
  },

  fields: [
    {
      label: { en: "Doctor / Pregnant woman tick boxes (rows 1-2)", hi: "डॉक्टर / गर्भवती महिला वाले टिक खाने (पंक्ति 1-2)" },
      quick: { en: "Tick only if true; pregnant women attach doctor's certificate", hi: "सही हो तभी टिक करें; गर्भवती महिला डॉक्टर का सर्टिफ़िकेट लगाएँ" },
      meaning: {
        en: "Row 1 asks if you are a medical practitioner, so the railway can ask for your help in an emergency. Row 2 is for a pregnant woman who wants a berth from the quota.",
        hi: "पहली पंक्ति पूछती है कि क्या आप डॉक्टर हैं, ताकि आपात स्थिति में रेलवे आपसे मदद माँग सके। दूसरी पंक्ति उस गर्भवती महिला के लिए है जो कोटे से बर्थ चाहती है।"
      },
      write: {
        en: "If you are a doctor, tick the box marked \"Dr.\". If a pregnant woman wants a berth in the quota, tick row 2 and give a certificate from a registered doctor, as the form says. Note 7 on the form says a pregnant woman can get a lower berth for herself on a first-come-first-served basis against the senior citizen quota. PIB (5 December 2025) says the lower-berth quota per coach is shared by senior citizens, women aged 45 and above, and pregnant women. Otherwise leave both boxes empty.",
        hi: "अगर आप डॉक्टर हैं तो \"Dr.\" वाले खाने में टिक करें। अगर गर्भवती महिला कोटे से बर्थ चाहती है तो दूसरी पंक्ति में टिक करें और फॉर्म के अनुसार रजिस्टर्ड डॉक्टर का सर्टिफ़िकेट दें। फॉर्म के नोट 7 में लिखा है कि गर्भवती महिला को वरिष्ठ नागरिक कोटे में पहले आओ-पहले पाओ के आधार पर अपने लिए नीचे की बर्थ मिल सकती है। PIB (5 दिसंबर 2025) के अनुसार हर कोच का नीचे वाली बर्थ का कोटा वरिष्ठ नागरिकों, 45 साल या ज़्यादा की महिलाओं और गर्भवती महिलाओं का साझा है। बाक़ी हालात में दोनों खाने ख़ाली छोड़ें।"
      },
      documents: {
        en: ["Pregnant woman: certificate from a registered doctor"],
        hi: ["गर्भवती महिला: रजिस्टर्ड डॉक्टर का सर्टिफ़िकेट"]
      },
      mistakes: {
        en: ["Ticking row 2 but not bringing the doctor's certificate", "Ticking the Dr. box when you are not a medical practitioner"],
        hi: ["दूसरी पंक्ति में टिक करना पर डॉक्टर का सर्टिफ़िकेट न लाना", "डॉक्टर न होते हुए भी Dr. वाले खाने में टिक कर देना"]
      }
    },
    {
      label: { en: "Senior citizen concession and \"give up\" rows (rows 3-4)", hi: "वरिष्ठ नागरिक रियायत और \"छोड़ने\" वाली पंक्तियाँ (पंक्ति 3-4)" },
      quick: { en: "Concession withdrawn since 20 March 2020; write No", hi: "20 मार्च 2020 से रियायत बंद है; No लिखें" },
      meaning: {
        en: "Row 3 asks if you want the senior citizen fare concession (Yes/No). Row 4 lets a senior citizen give up 50% or 100% of the concession amount.",
        hi: "तीसरी पंक्ति पूछती है कि क्या आप वरिष्ठ नागरिक किराया रियायत चाहते हैं (Yes/No)। चौथी पंक्ति में वरिष्ठ नागरिक रियायत का 50% या 100% हिस्सा छोड़ सकते थे।"
      },
      write: {
        en: "PIB (19 March 2020) says there is no senior citizen concession on reserved and unreserved tickets from 20 March 2020. PIB (11 March 2026) lists concessions continuing only for 4 categories of Divyangjan, 11 categories of patients and 8 categories of students, so senior citizens are not in that list. Write \"No\" in row 3 and leave row 4 empty, unless the counter clerk tells you the rule has changed. The automatic lower berth for senior citizens is a separate facility and still applies (see the berth choice field).",
        hi: "PIB (19 मार्च 2020) के अनुसार 20 मार्च 2020 से रिज़र्व और अनरिज़र्व टिकटों पर वरिष्ठ नागरिक रियायत नहीं है। PIB (11 मार्च 2026) में सिर्फ़ 4 तरह के दिव्यांगजन, 11 तरह के मरीज़ों और 8 तरह के छात्रों की रियायत जारी बताई गई है, यानी वरिष्ठ नागरिक इस सूची में नहीं हैं। तीसरी पंक्ति में \"No\" लिखें और चौथी ख़ाली छोड़ें, जब तक काउंटर क्लर्क नियम बदलने की बात न बताए। वरिष्ठ नागरिकों को अपने-आप नीचे की बर्थ मिलने वाली सुविधा अलग है और अब भी लागू है (बर्थ पसंद वाला खाना देखें)।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing \"Yes\" and expecting a discount on the fare", "Thinking that writing No here means you lose the lower-berth preference"],
        hi: ["\"Yes\" लिखकर किराए में छूट की उम्मीद करना", "यह सोचना कि यहाँ No लिखने से नीचे की बर्थ वाली प्राथमिकता चली जाएगी"]
      },
      changed: {
        en: "Changed: the senior citizen concession was withdrawn from 00:00 hrs on 20 March 2020 (PIB, 19 March 2020). The form printed in 2019 still has these rows.",
        hi: "बदलाव: वरिष्ठ नागरिक रियायत 20 मार्च 2020 को रात 12 बजे से बंद है (PIB, 19 मार्च 2020)। 2019 में छपे फॉर्म में ये पंक्तियाँ अब भी हैं।"
      }
    },
    {
      label: { en: "Upgradation, VIKALP and bedroll options (rows 5-7)", hi: "अपग्रेड, विकल्प (VIKALP) और बेडरोल वाले विकल्प (पंक्ति 5-7)" },
      quick: { en: "Write Yes or No in each of the three boxes", hi: "तीनों खानों में Yes या No लिखें" },
      meaning: {
        en: "Row 5: do you want to be upgraded to a higher class free if seats are empty? Row 6: if your ticket is on the waiting list, do you agree to be shifted to another train under the VIKALP scheme? Row 7: in 3AC of a Garib Rath or Sleeper class of a Duronto, do you want a bedroll?",
        hi: "पंक्ति 5: क्या सीट ख़ाली होने पर आप बिना अतिरिक्त पैसे ऊँची क्लास में अपग्रेड होना चाहते हैं? पंक्ति 6: अगर टिकट वेटिंग में है, तो क्या आप VIKALP योजना में दूसरी ट्रेन में शिफ़्ट होने को तैयार हैं? पंक्ति 7: गरीब रथ के 3AC या दुरंतो के स्लीपर में क्या आपको बेडरोल चाहिए?"
      },
      write: {
        en: "Write Yes or No in each box. The form says that if you leave the upgrade box empty, full-fare passengers may be upgraded automatically, and note 6 says passengers on one ticket may not get seats together after upgrade. VIKALP is only for waiting-list tickets. The form does not give the bedroll charge; ask at the counter.",
        hi: "हर खाने में Yes या No लिखें। फॉर्म के अनुसार अपग्रेड वाला खाना ख़ाली छोड़ें तो पूरा किराया देने वाले यात्री अपने-आप अपग्रेड हो सकते हैं, और नोट 6 कहता है कि अपग्रेड के बाद एक टिकट के यात्रियों को साथ में सीट न मिले, ऐसा हो सकता है। VIKALP सिर्फ़ वेटिंग टिकट के लिए है। बेडरोल का चार्ज फॉर्म में नहीं है; काउंटर पर पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the upgrade box empty when the family must sit together", "Saying Yes to VIKALP without being ready to travel by a different train"],
        hi: ["परिवार को साथ बैठना ज़रूरी हो फिर भी अपग्रेड वाला खाना ख़ाली छोड़ देना", "दूसरी ट्रेन से जाने को तैयार न होते हुए भी VIKALP में Yes लिख देना"]
      }
    },
    {
      label: { en: "Train No. and Name, Date of journey, Class, No. of Berths/Seats", hi: "ट्रेन नंबर और नाम, यात्रा की तारीख़, क्लास, बर्थ/सीटों की संख्या" },
      quick: { en: "Train number and name, date, class code, number of berths", hi: "ट्रेन नंबर व नाम, तारीख़, क्लास, बर्थ की संख्या" },
      meaning: {
        en: "The train you want, the date it leaves your boarding station, the class (for example Sleeper, 3AC, 2AC, Chair Car) and how many berths or seats you need.",
        hi: "जिस ट्रेन से जाना है, बोर्डिंग स्टेशन से उसके चलने की तारीख़, क्लास (जैसे स्लीपर, 3AC, 2AC, चेयर कार) और कितनी बर्थ या सीट चाहिए।"
      },
      write: {
        en: "Write the train number and its name, the journey date, the class and the number of berths. Advance booking opens 60 days before the journey, not counting the journey date (from 1 November 2024). The PIB release says some daytime trains such as the Taj Express and Gomti Express keep shorter limits. For cancellation, copy these details exactly from your ticket.",
        hi: "ट्रेन नंबर और नाम, यात्रा की तारीख़, क्लास और बर्थ की संख्या लिखें। अग्रिम बुकिंग यात्रा की तारीख़ छोड़कर 60 दिन पहले खुलती है (1 नवंबर 2024 से)। PIB के अनुसार ताज एक्सप्रेस और गोमती एक्सप्रेस जैसी कुछ दिन की ट्रेनों में यह सीमा कम है। टिकट रद्द कराने के लिए ये जानकारी टिकट से हूबहू उतारें।"
      },
      documents: { en: ["For cancellation: the original counter ticket"], hi: ["रद्द कराने के लिए: काउंटर से मिला असली टिकट"] },
      mistakes: {
        en: ["Writing the date the train starts from its first station instead of the date it reaches your boarding station", "Trying to book more than 60 days ahead"],
        hi: ["अपने बोर्डिंग स्टेशन की तारीख़ की जगह ट्रेन के पहले स्टेशन से चलने की तारीख़ लिखना", "60 दिन से ज़्यादा पहले बुक करने की कोशिश करना"]
      },
      changed: {
        en: "Changed: the advance reservation period was cut from 120 days to 60 days (excluding the journey date) from 1 November 2024 (PIB, 17 October 2024). Tickets booked before that under the 120-day rule stayed valid.",
        hi: "बदलाव: 1 नवंबर 2024 से अग्रिम आरक्षण अवधि 120 दिन से घटाकर 60 दिन (यात्रा का दिन छोड़कर) कर दी गई (PIB, 17 अक्टूबर 2024)। उससे पहले 120 दिन वाले नियम से बुक हुए टिकट मान्य रहे।"
      }
    },
    {
      label: { en: "Station from, to, Boarding at, Reservation upto", hi: "स्टेशन से, तक, बोर्डिंग स्टेशन, आरक्षण कहाँ तक" },
      quick: { en: "Journey start and end stations, boarding station, reservation end", hi: "कहाँ से कहाँ, कहाँ से चढ़ेंगे, आरक्षण कहाँ तक" },
      meaning: {
        en: "\"Station from\" and \"to\" are the start and end of your ticket. \"Boarding at\" is where you will actually get on, if it is different. \"Reservation upto\" is the station up to which you want the berth.",
        hi: "\"स्टेशन से\" और \"तक\" आपके टिकट की शुरुआत और अंत हैं। \"बोर्डिंग\" वह स्टेशन है जहाँ आप सच में चढ़ेंगे, अगर वह अलग हो। \"आरक्षण कहाँ तक\" वह स्टेशन है जहाँ तक आपको बर्थ चाहिए।"
      },
      write: {
        en: "Write the full station names. If you board at the starting station and need the berth till the end, write the same names again in \"Boarding at\" and \"Reservation upto\".",
        hi: "स्टेशनों के पूरे नाम लिखें। अगर आप शुरुआती स्टेशन से ही चढ़ रहे हैं और आख़िर तक बर्थ चाहिए, तो \"बोर्डिंग\" और \"आरक्षण कहाँ तक\" में वही नाम दोबारा लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving \"Boarding at\" empty when you will board at a later station", "Mixing up two stations with similar names in the same city"],
        hi: ["आगे के किसी स्टेशन से चढ़ना हो फिर भी \"बोर्डिंग\" ख़ाली छोड़ना", "एक ही शहर के मिलते-जुलते नाम वाले दो स्टेशनों में गड़बड़ करना"]
      }
    },
    {
      label: { en: "Mobile No. of passenger travelling", hi: "यात्रा करने वाले यात्री का मोबाइल नंबर" },
      quick: { en: "A working mobile number of one passenger", hi: "किसी एक यात्री का चालू मोबाइल नंबर" },
      meaning: {
        en: "The form says this number is used to send PNR status updates by SMS. For Tatkal at counters, the OTP is also sent to the mobile number you give.",
        hi: "फॉर्म के अनुसार इस नंबर पर SMS से PNR की स्थिति भेजी जाती है। काउंटर पर तत्काल बुकिंग में OTP भी आपके दिए मोबाइल नंबर पर आता है।"
      },
      write: {
        en: "Write the 10-digit mobile number of a passenger who is travelling, and keep that phone with you at the counter. PIB (11 June 2025) said Tatkal tickets booked at PRS counters need an OTP sent to the mobile number given at booking, from 15 July 2025. PIB (11 December 2025) says this counter OTP is being introduced in phases and was in 211 trains as on 4 December 2025.",
        hi: "यात्रा करने वाले किसी यात्री का 10 अंकों का मोबाइल नंबर लिखें, और वह फ़ोन काउंटर पर साथ रखें। PIB (11 जून 2025) के अनुसार 15 जुलाई 2025 से PRS काउंटर पर तत्काल टिकट के लिए बुकिंग के समय दिए मोबाइल नंबर पर OTP ज़रूरी है। PIB (11 दिसंबर 2025) के अनुसार काउंटर वाला OTP धीरे-धीरे लागू हो रहा है और 4 दिसंबर 2025 तक 211 ट्रेनों में था।"
      },
      documents: { en: ["Your mobile phone (for Tatkal OTP)"], hi: ["आपका मोबाइल फ़ोन (तत्काल OTP के लिए)"] },
      mistakes: {
        en: ["Giving a number whose phone is not with you at the counter", "Giving a wrong or switched-off number and missing the OTP"],
        hi: ["ऐसा नंबर देना जिसका फ़ोन काउंटर पर साथ न हो", "ग़लत या बंद नंबर देकर OTP न मिल पाना"]
      },
      changed: {
        en: "Changed: OTP on the mobile number is required for Tatkal bookings at PRS counters, announced from 15 July 2025 (PIB, 11 June 2025) and rolled out in phases (211 trains as on 4 December 2025).",
        hi: "बदलाव: PRS काउंटर पर तत्काल बुकिंग के लिए मोबाइल नंबर पर OTP ज़रूरी है; इसकी घोषणा 15 जुलाई 2025 से हुई (PIB, 11 जून 2025) और यह चरणों में लागू हुआ (4 दिसंबर 2025 तक 211 ट्रेनें)।"
      }
    },
    {
      label: { en: "Passenger table: Name, Nationality, Gender, Age", hi: "यात्री तालिका: नाम, राष्ट्रीयता, लिंग, उम्र" },
      quick: { en: "Each passenger's name in CAPITALS, nationality, M/F/T, age", hi: "हर यात्री का नाम बड़े अक्षरों में, राष्ट्रीयता, M/F/T, उम्र" },
      meaning: {
        en: "One row per passenger, up to 6 rows. Name in block letters, not more than 15 letters. Gender is M (male), F (female) or T (transgender).",
        hi: "हर यात्री के लिए एक पंक्ति, ज़्यादा से ज़्यादा 6। नाम बड़े अक्षरों में, 15 अक्षरों से ज़्यादा नहीं। लिंग M (पुरुष), F (महिला) या T (ट्रांसजेंडर)।"
      },
      write: {
        en: "Write each name as on the identity proof that passenger will carry, shortened to 15 letters if needed (for example initials for the middle name). Write nationality (for example Indian), gender and age in years. During the journey one of the passengers must show one of the prescribed identity proofs in original (note 8). For a cancellation, write only the passengers whose berths you want to cancel.",
        hi: "हर नाम वैसा लिखें जैसा उस यात्री के साथ रहने वाले पहचान पत्र पर है, ज़रूरत हो तो 15 अक्षरों में छोटा करें (जैसे बीच के नाम का पहला अक्षर)। राष्ट्रीयता (जैसे Indian), लिंग और उम्र सालों में लिखें। यात्रा में किसी एक यात्री को तय पहचान पत्रों में से एक असली दिखाना होता है (नोट 8)। टिकट रद्द कराते समय सिर्फ़ उन्हीं यात्रियों के नाम लिखें जिनकी बर्थ रद्द करनी है।"
      },
      documents: {
        en: ["During travel: one original identity proof (Eastern Railway lists examples such as Aadhaar, PAN card, Voter ID, Driving Licence, Passport)"],
        hi: ["यात्रा में: एक असली पहचान पत्र (पूर्व रेलवे जैसे उदाहरण देता है: आधार, पैन कार्ड, वोटर आईडी, ड्राइविंग लाइसेंस, पासपोर्ट)"]
      },
      mistakes: {
        en: ["Names longer than 15 letters, which get cut off", "Writing a nickname that does not match any ID", "More than 6 passengers on one form"],
        hi: ["15 से ज़्यादा अक्षरों वाले नाम, जो कट जाते हैं", "ऐसा घरेलू नाम लिखना जो किसी पहचान पत्र से न मिले", "एक फॉर्म में 6 से ज़्यादा यात्री"]
      }
    },
    {
      label: { en: "Concessional Travel Authority No.", hi: "रियायत यात्रा प्राधिकार संख्या" },
      quick: { en: "Concession certificate/card number, only if claiming a concession", hi: "रियायत ले रहे हों तभी सर्टिफ़िकेट/कार्ड नंबर" },
      meaning: {
        en: "If a passenger is travelling on a concession (for example a Divyangjan, patient or student concession), the number of the concession certificate, card or authority goes here.",
        hi: "अगर कोई यात्री रियायत पर जा रहा है (जैसे दिव्यांगजन, मरीज़ या छात्र रियायत), तो उसके रियायत सर्टिफ़िकेट, कार्ड या प्राधिकार का नंबर यहाँ लिखें।"
      },
      write: {
        en: "Leave it empty if no concession is claimed. The General Rules for Concession say a concession is given only on production of the required certificate, only one concession is allowed at a time, and concessions are given only across the counter. Which certificate is needed depends on the category, so ask at the counter.",
        hi: "रियायत न लेनी हो तो ख़ाली छोड़ें। रियायत के सामान्य नियमों के अनुसार रियायत सिर्फ़ ज़रूरी सर्टिफ़िकेट दिखाने पर मिलती है, एक समय में एक ही रियायत मिलती है, और रियायत सिर्फ़ काउंटर पर दी जाती है। कौन-सा सर्टिफ़िकेट चाहिए, यह श्रेणी पर निर्भर है, इसलिए काउंटर पर पूछें।"
      },
      documents: {
        en: ["Original concession certificate or card for that passenger"],
        hi: ["उस यात्री का असली रियायत सर्टिफ़िकेट या कार्ड"]
      },
      mistakes: {
        en: ["Writing a number but not bringing the certificate", "Claiming two concessions for one passenger"],
        hi: ["नंबर लिख देना पर सर्टिफ़िकेट साथ न लाना", "एक यात्री के लिए दो रियायतें माँगना"]
      }
    },
    {
      label: { en: "Choice of berth (LB/UB) and NOSB for children", hi: "बर्थ की पसंद (LB/UB) और बच्चों के लिए NOSB" },
      quick: { en: "LB or UB if wanted; NOSB if child 5-11 needs no berth", hi: "चाहें तो LB या UB; 5-11 साल के बच्चे को बर्थ न चाहिए तो NOSB" },
      meaning: {
        en: "Your preferred berth, for example LB (lower), UB (upper). For a child aged 5 years and under 12 who does not need a separate berth, write NOSB (no seat/berth).",
        hi: "आपकी पसंद की बर्थ, जैसे LB (नीचे), UB (ऊपर)। 5 साल या उससे बड़े और 12 साल से छोटे बच्चे को अलग बर्थ न चाहिए तो NOSB (सीट/बर्थ नहीं) लिखें।"
      },
      write: {
        en: "Write your choice, if any. Note 5 says the choice of berth depends on availability. PIB (5 December 2025 and 11 March 2026) says senior citizens and women aged 45 and above get a lower berth automatically, even if no choice is given, subject to availability. If you want a full berth for a child of 5 to 11, leave NOSB out; ask the counter about the fare difference.",
        hi: "कोई पसंद हो तो लिखें। नोट 5 के अनुसार बर्थ मिलना उपलब्धता पर निर्भर है। PIB (5 दिसंबर 2025 और 11 मार्च 2026) के अनुसार वरिष्ठ नागरिकों और 45 साल या ज़्यादा उम्र की महिलाओं को, पसंद न लिखने पर भी, उपलब्ध हो तो अपने-आप नीचे की बर्थ मिलती है। 5 से 11 साल के बच्चे के लिए पूरी बर्थ चाहिए तो NOSB न लिखें; किराए का फ़र्क़ काउंटर पर पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing NOSB for a child who is 12 or older", "Expecting the chosen berth to be guaranteed"],
        hi: ["12 साल या बड़े बच्चे के लिए NOSB लिख देना", "यह मान लेना कि पसंद की बर्थ पक्की मिलेगी"]
      }
    },
    {
      label: { en: "Meal option (Rajdhani / Shatabdi / Duronto)", hi: "खाने का विकल्प (राजधानी / शताब्दी / दुरंतो)" },
      quick: { en: "Only these trains: tick Yes/No, then Veg or Non-Veg", hi: "सिर्फ़ इन ट्रेनों में: Yes/No, फिर वेज या नॉन-वेज" },
      meaning: {
        en: "In Rajdhani, Shatabdi and Duronto trains you can say whether you want to take the meal, and if yes, veg or non-veg.",
        hi: "राजधानी, शताब्दी और दुरंतो ट्रेनों में आप बता सकते हैं कि खाना लेना है या नहीं, और लेना है तो वेज या नॉन-वेज।"
      },
      write: {
        en: "For each passenger, tick Yes or No; if Yes, mark Veg or Non-Veg. Leave it empty for other trains. The form does not say how the fare changes if you say No; ask at the counter.",
        hi: "हर यात्री के लिए Yes या No टिक करें; Yes हो तो Veg या Non-Veg चुनें। बाक़ी ट्रेनों में ख़ाली छोड़ें। No कहने पर किराया कितना बदलेगा, यह फॉर्म में नहीं है; काउंटर पर पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Filling it for an ordinary Mail/Express train", "Ticking Yes but not choosing Veg or Non-Veg"],
        hi: ["साधारण मेल/एक्सप्रेस ट्रेन के लिए भर देना", "Yes टिक करना पर वेज या नॉन-वेज न चुनना"]
      }
    },
    {
      label: { en: "Children below 5 years (no ticket issued)", hi: "5 साल से छोटे बच्चे (जिनका टिकट नहीं बनता)" },
      quick: { en: "Name, gender and age of children under 5", hi: "5 साल से छोटे बच्चों का नाम, लिंग, उम्र" },
      meaning: {
        en: "A separate small table for children below 5 years travelling with you, for whom a ticket is not issued.",
        hi: "आपके साथ जाने वाले 5 साल से छोटे बच्चों के लिए अलग छोटी तालिका, जिनका टिकट नहीं बनता।"
      },
      write: {
        en: "Write each child's name in block letters (up to 15 letters), gender (M/F/T) and age. Do not put these children in the main passenger table.",
        hi: "हर बच्चे का नाम बड़े अक्षरों में (15 अक्षरों तक), लिंग (M/F/T) और उम्र लिखें। इन बच्चों को ऊपर वाली यात्री तालिका में न लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing a child under 5 in the main table, which counts them as a passenger", "Not mentioning small children at all"],
        hi: ["5 साल से छोटे बच्चे को ऊपर वाली तालिका में लिखना, जिससे वह यात्री गिना जाता है", "छोटे बच्चों का ज़िक्र ही न करना"]
      }
    },
    {
      label: { en: "Onward/Return journey details", hi: "आगे की / वापसी यात्रा का ब्योरा" },
      quick: { en: "Only if booking a return trip for the same group", hi: "उसी ग्रुप की वापसी यात्रा भी बुक करनी हो तभी" },
      meaning: {
        en: "Train number and name, date, class and stations for a second (onward or return) journey of the same passengers.",
        hi: "उन्हीं यात्रियों की दूसरी (आगे की या वापसी) यात्रा के लिए ट्रेन नंबर व नाम, तारीख़, क्लास और स्टेशन।"
      },
      write: {
        en: "Fill it only if the same party wants the second journey on this form; note 2 allows this exception. The 60-day limit applies to this journey too. Otherwise leave it empty.",
        hi: "तभी भरें जब उसी ग्रुप की दूसरी यात्रा भी इसी फॉर्म से बुक करनी हो; नोट 2 में यह छूट दी गई है। 60 दिन वाली सीमा इस यात्रा पर भी लागू है। वरना ख़ाली छोड़ें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Using it for different passengers", "Return date more than 60 days away"],
        hi: ["दूसरे यात्रियों के लिए इसका इस्तेमाल करना", "वापसी की तारीख़ 60 दिन से आगे की होना"]
      }
    },
    {
      label: { en: "Name of the applicant and Full Address", hi: "आवेदक का नाम और पूरा पता" },
      quick: { en: "Name and full address of the person filling the form", hi: "फॉर्म भरने वाले का नाम और पूरा पता" },
      meaning: {
        en: "The person who gives the form at the counter, who may be one of the passengers or someone booking for them.",
        hi: "वह व्यक्ति जो काउंटर पर फॉर्म दे रहा है; वह कोई यात्री भी हो सकता है या उनके लिए बुक करने वाला कोई और।"
      },
      write: {
        en: "Write your name and full postal address with PIN code.",
        hi: "अपना नाम और पिन कोड के साथ पूरा डाक पता लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the address incomplete"],
        hi: ["पता अधूरा छोड़ देना"]
      }
    },
    {
      label: { en: "Aadhaar No. (Optional) and Telephone/Mobile", hi: "आधार नंबर (वैकल्पिक) और टेलीफ़ोन/मोबाइल" },
      quick: { en: "Aadhaar is optional; give your phone number", hi: "आधार वैकल्पिक है; अपना फ़ोन नंबर दें" },
      meaning: {
        en: "The form marks the Aadhaar number as optional. The telephone/mobile here is the applicant's, \"if any\".",
        hi: "फॉर्म पर आधार नंबर वैकल्पिक लिखा है। यहाँ का टेलीफ़ोन/मोबाइल आवेदक का है, \"अगर हो\"।"
      },
      write: {
        en: "You may leave Aadhaar empty. The 2025 Aadhaar rules announced by PIB are for online booking on the IRCTC website and app (Tatkal from 1 July 2025; the first 15 minutes of general reservation from 1 October 2025). PIB (15 September 2025) says there is no change in timings for general reserved tickets at PRS counters. Write your phone number.",
        hi: "आधार ख़ाली छोड़ सकते हैं। PIB के बताए 2025 के आधार नियम IRCTC वेबसाइट और ऐप पर ऑनलाइन बुकिंग के लिए हैं (तत्काल के लिए 1 जुलाई 2025 से; सामान्य आरक्षण के पहले 15 मिनट के लिए 1 अक्टूबर 2025 से)। PIB (15 सितंबर 2025) के अनुसार PRS काउंटर पर सामान्य रिज़र्व टिकट के समय में कोई बदलाव नहीं है। अपना फ़ोन नंबर लिखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Thinking the counter will refuse the form without Aadhaar", "Mixing up the online Aadhaar rule with counter booking"],
        hi: ["यह सोचना कि आधार के बिना काउंटर फॉर्म नहीं लेगा", "ऑनलाइन वाले आधार नियम को काउंटर बुकिंग से जोड़ देना"]
      },
      changed: {
        en: "Changed in 2025 (online only): Aadhaar-authenticated users only for Tatkal on IRCTC from 1 July 2025 (PIB, 11 June 2025), and for the first 15 minutes of general reservation on IRCTC from 1 October 2025 (PIB, 15 September 2025).",
        hi: "2025 का बदलाव (सिर्फ़ ऑनलाइन): IRCTC पर तत्काल 1 जुलाई 2025 से सिर्फ़ आधार-सत्यापित यूज़र (PIB, 11 जून 2025), और IRCTC पर सामान्य आरक्षण के पहले 15 मिनट 1 अक्टूबर 2025 से सिर्फ़ आधार-सत्यापित यूज़र (PIB, 15 सितंबर 2025)।"
      }
    },
    {
      label: { en: "Signature of the Applicant/Representative, Date, Time", hi: "आवेदक/प्रतिनिधि के हस्ताक्षर, तारीख़, समय" },
      quick: { en: "Sign, and write today's date and time", hi: "हस्ताक्षर करें, आज की तारीख़ और समय लिखें" },
      meaning: {
        en: "Your signature, and the date and time you give the form.",
        hi: "आपके हस्ताक्षर, और फॉर्म देने की तारीख़ व समय।"
      },
      write: {
        en: "Sign and write the date and time. Before leaving the window, check your ticket and the balance money (note 3). A form not properly filled or not readable will not be accepted (note 4).",
        hi: "हस्ताक्षर करें और तारीख़ व समय लिखें। खिड़की छोड़ने से पहले टिकट और बचे पैसे जाँच लें (नोट 3)। ठीक से न भरा या न पढ़ा जाने वाला फॉर्म नहीं लिया जाएगा (नोट 4)।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the counter without checking names, date and class on the ticket", "Unreadable handwriting"],
        hi: ["टिकट पर नाम, तारीख़ और क्लास जाँचे बिना काउंटर से चले जाना", "न पढ़ी जाने वाली लिखावट"]
      }
    },
    {
      label: { en: "For Official Use Only", hi: "केवल कार्यालय उपयोग के लिए" },
      quick: { en: "Leave blank; the reservation clerk fills it", hi: "ख़ाली छोड़ें; आरक्षण क्लर्क भरेगा" },
      meaning: {
        en: "The clerk writes the requisition serial number, PNR, berth/seat number and amount collected, and signs.",
        hi: "क्लर्क यहाँ फॉर्म का क्रमांक, PNR, बर्थ/सीट नंबर और ली गई रक़म लिखकर हस्ताक्षर करता है।"
      },
      write: {
        en: "Do not write here. The Commercial Manual says the clerk numbers each requisition form serially.",
        hi: "यहाँ कुछ न लिखें। कमर्शियल मैनुअल के अनुसार क्लर्क हर फॉर्म पर क्रमांक डालता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Writing your own PNR or amount in this part"],
        hi: ["इस हिस्से में ख़ुद PNR या रक़म लिख देना"]
      }
    }
  ]
});
