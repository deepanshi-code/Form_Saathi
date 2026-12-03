// Checked against these official SBI documents (all on sbi.bank.in, read 03-12-2026):
// 1. SBI "Customer Request Form" (English, 3 pages; Word file dated 21-06-2019, uploaded 14-11-2025), linked as
//    "Customer Request Form-English" on SBI's "Forms and Applications in Multiple Languages" page (last updated
//    20-07-2026). The regional versions are titled "Customer Request Form (Nomination, Re-KYC Form, Cheque Book
//    Request, AC Closure Form, ...)". Item 17 is the account closure request.
//    https://sbi.bank.in/documents/53471/263971/Customer+Request+Form-English.pdf/073e1162-e578-b106-eba6-d8145997ece3?t=1763105099808
// 2. SBI "Policy on Depositors' Rights", Version 7.0, Issue Date 01.04.2026 (Annexure B), para S "Closure of
//    Accounts", the paragraph on removal of partial / full freeze, the paragraph on joint accounts, and section 30 on closure of inoperative
//    zero-balance Savings Bank (regular) accounts.
//    https://sbi.bank.in/documents/53471/263971/12052026_Policy+on+Depositors+Rights+version+7.0.pdf/202192d7-3d17-5fe8-d314-cd180efb48d8?t=1778571575029
// 3. SBI "Savings Bank Rules (Abridged)" page, "Transfer & Closure Of Account" (Rule Nos. 43, 44, 45),
//    sbi.bank.in/web/personal-banking/accounts/saving-account/savings-bank-rulesabridged (last updated 01-12-2025).
// 4. SBI "Service Charges Updated As On 30.09.2025" (Annexure, PDF created 06-01-2026), A.8 "Account Closure Charges",
//    linked on SBI's "Revised Service Charges" page (last updated 30-10-2026).
// 5. SBI "Public Notice: Inoperative Regular Savings Bank Account Holders of State Bank of India", dated 08.10.2026.
// 6. Department of Financial Services PMJJBY FAQ (financialservices.gov.in/pmjjby, updated 05.01.2026): PMJJBY cover
//    ends when the bank account is closed.
// SBI publishes no separate paper form only for closing a savings account; the closure request is item 17 of the
// Customer Request Form above. Anything not stated in these documents is left as "ask the branch".

window.FORMS.push({
  id: "sbi-account-closure",
  verified: true,
  source: {
    title: "SBI Customer Request Form (English), item 17 account closure (sbi.bank.in, uploaded 14-11-2025), with SBI Policy on Depositors' Rights v7.0 (01.04.2026) and Service Charges updated as on 30.09.2025",
    url: "https://sbi.bank.in/documents/53471/263971/Customer+Request+Form-English.pdf/073e1162-e578-b106-eba6-d8145997ece3?t=1763105099808"
  },
  caution: {
    en: "SBI does not publish a separate savings account closure form. Closure is item 17 of SBI's general Customer Request Form, made in 2019 and still listed on sbi.bank.in. Your branch may give you a different slip or ask for a letter; fill what they ask. SBI's policy says the request must state the REASON for closure, but this form has no box for it, so ask the branch where to write it. The charge shown is from SBI's list \"updated as on 30.09.2025\"; check it at the branch.",
    hi: "SBI बचत खाता बंद करने का कोई अलग फॉर्म नहीं देता। खाता बंद करना SBI के सामान्य कस्टमर रिक्वेस्ट फॉर्म का आइटम 17 है, जो 2019 में बना था और अब भी sbi.bank.in पर है। आपकी ब्रांच कोई दूसरी पर्ची या चिट्ठी माँग सकती है; वे जो कहें वही भरें। SBI की नीति के अनुसार खाता बंद करने का कारण लिखना ज़रूरी है, पर इस फॉर्म में उसका खाना नहीं है, इसलिए ब्रांच से पूछें कि कारण कहाँ लिखें। यहाँ दिया चार्ज SBI की \"30.09.2025 तक अपडेट\" सूची से है; ब्रांच से पक्का कर लें।"
  },
  lastChecked: "2026-12-03",

  category: { en: "Bank", hi: "बैंक" },
  name: { en: "SBI Savings Account Closure Request", hi: "एसबीआई बचत खाता बंद करने का आवेदन" },
  about: {
    en: "How to ask State Bank of India to close your savings account. You fill SBI's Customer Request Form, tick only item 17 (\"I/we request to close above account and pay the balance by: Cash/ Credit to account no.\"), sign it and hand it in at the branch. SBI's Policy on Depositors' Rights (April 2026) says: the request must be in writing and give the reason for closure; you must return the passbook, unused cheque leaves and your ATM-cum-debit card cut into two pieces across the chip/magnetic strip; and a joint account can be closed only at the request of all joint holders. Charge (as on 30.09.2025, regular savings accounts): free within 14 days of opening, Rs 500 + GST if closed after 14 days and up to 1 year, free after 1 year. Before closing, move any auto-debits (EMI, SIP, insurance) to another account: for example, PMJJBY life cover ends when the account is closed.",
    hi: "भारतीय स्टेट बैंक (SBI) में अपना बचत खाता बंद करवाने का तरीक़ा। आप SBI का कस्टमर रिक्वेस्ट फॉर्म भरते हैं, सिर्फ़ आइटम 17 पर टिक करते हैं (\"ऊपर लिखा खाता बंद करें और बैलेंस नकद / इस खाते में जमा करके दें\"), हस्ताक्षर करते हैं और ब्रांच में जमा करते हैं। SBI की जमाकर्ता अधिकार नीति (अप्रैल 2026) के अनुसार: आवेदन लिखित में हो और उसमें खाता बंद करने का कारण हो; पासबुक, बचे हुए चेक और एटीएम-सह-डेबिट कार्ड (चिप/मैग्नेटिक पट्टी के आर-पार दो टुकड़े करके) लौटाने होंगे; और संयुक्त खाता तभी बंद होगा जब सभी खाताधारक आवेदन करें। चार्ज (30.09.2025 तक, सामान्य बचत खाता): खुलने के 14 दिन के अंदर मुफ़्त, 14 दिन के बाद 1 साल तक बंद करने पर 500 रुपये + GST, 1 साल के बाद मुफ़्त। बंद करने से पहले सारे ऑटो-डेबिट (EMI, SIP, बीमा) दूसरे खाते में बदलवा लें: जैसे खाता बंद होते ही PMJJBY जीवन बीमा ख़त्म हो जाता है।"
  },

  fields: [
    {
      label: { en: "Bank, Branch and Date*", hi: "बैंक, ब्रांच और तारीख़*" },
      quick: { en: "State Bank of India, your home branch, today's date", hi: "भारतीय स्टेट बैंक, अपनी होम ब्रांच, आज की तारीख़" },
      meaning: {
        en: "The first line of the form: the bank, the branch where you are giving the form, and the date. Date is marked * (mandatory).",
        hi: "फॉर्म की पहली लाइन: बैंक, वह ब्रांच जहाँ फॉर्म दे रहे हैं, और तारीख़। तारीख़ * (ज़रूरी) वाली है।"
      },
      write: {
        en: "Write \"State Bank of India\", the branch name, and today's date. The documents read do not say whether closure can be done at any branch or only the branch where the account is kept; ask your home branch first.",
        hi: "\"State Bank of India\", ब्रांच का नाम और आज की तारीख़ लिखें। पढ़े गए काग़ज़ों में यह नहीं लिखा कि खाता किसी भी ब्रांच में बंद हो सकता है या सिर्फ़ उसी ब्रांच में जहाँ खाता है; पहले अपनी होम ब्रांच से पूछें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the date blank (it is marked *)"],
        hi: ["तारीख़ खाली छोड़ना (यह * वाली है)"]
      }
    },
    {
      label: { en: "1st Applicant's Name* and 2nd Applicant's Name*", hi: "पहले आवेदक का नाम* और दूसरे आवेदक का नाम*" },
      quick: { en: "Account holder's name; joint holder's name if joint account", hi: "खाताधारक का नाम; संयुक्त खाता हो तो दूसरे का नाम" },
      meaning: {
        en: "The name of the account holder, and of the second holder if it is a joint account.",
        hi: "खाताधारक का नाम, और संयुक्त खाता हो तो दूसरे खाताधारक का नाम।"
      },
      write: {
        en: "Write your name exactly as in the account. For a joint account write the second holder's name too: SBI's rules say a joint account can be closed only at the request of ALL joint holders, and the balance is paid as per the mandate signed by all of them. For a single account, ask the branch whether to leave the second line blank.",
        hi: "अपना नाम बिल्कुल वैसा लिखें जैसा खाते में है। संयुक्त खाता हो तो दूसरे खाताधारक का नाम भी लिखें: SBI के नियमों के अनुसार संयुक्त खाता सभी खाताधारकों के आवेदन पर ही बंद होता है, और बैलेंस उसी निर्देश के अनुसार मिलता है जिस पर सबके हस्ताक्षर हों। अकेले का खाता हो तो ब्रांच से पूछें कि दूसरी लाइन खाली छोड़नी है या नहीं।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Trying to close a joint account without the other holder"],
        hi: ["दूसरे खाताधारक के बिना संयुक्त खाता बंद करवाने की कोशिश करना"]
      }
    },
    {
      label: { en: "Account number and Mobile Number", hi: "खाता नंबर और मोबाइल नंबर" },
      quick: { en: "Number of the account to close; your mobile", hi: "बंद होने वाले खाते का नंबर; अपना मोबाइल" },
      meaning: {
        en: "The account you want to close (item 17 says \"close above account\", meaning this number), and your mobile number.",
        hi: "वह खाता जिसे बंद करना है (आइटम 17 में \"ऊपर लिखा खाता\" का मतलब यही नंबर है), और आपका मोबाइल नंबर।"
      },
      write: {
        en: "Copy the account number from your passbook and check every digit. Write a mobile number you use.",
        hi: "खाता नंबर पासबुक से देखकर लिखें और हर अंक जाँच लें। ऐसा मोबाइल नंबर लिखें जो आप चलाते हों।"
      },
      documents: { en: ["Passbook (to copy the account number; you hand it over anyway)"], hi: ["पासबुक (खाता नंबर देखने के लिए; वैसे भी इसे लौटाना है)"] },
      mistakes: {
        en: ["Writing the number of the account where you want the money, instead of the one being closed"],
        hi: ["बंद होने वाले खाते की जगह उस खाते का नंबर लिख देना जिसमें पैसा चाहिए"]
      }
    },
    {
      label: { en: "Item 17: \"I/we request to close above account\" (tick the box)", hi: "आइटम 17: \"मैं/हम ऊपर लिखा खाता बंद करने का अनुरोध करते हैं\" (बॉक्स पर टिक)" },
      quick: { en: "Tick item 17 only; give the reason for closing", hi: "सिर्फ़ आइटम 17 पर टिक; बंद करने का कारण बताएँ" },
      meaning: {
        en: "This is the actual closure request, at the top of page 2. The form says to tick only the boxes for the requests you want, and to always ask for the acknowledgement.",
        hi: "यही असली आवेदन है, पेज 2 पर सबसे ऊपर। फॉर्म में लिखा है कि सिर्फ़ उन्हीं सेवाओं पर टिक करें जो चाहिए, और जमा करते समय पावती ज़रूर माँगें।"
      },
      write: {
        en: "Tick the box before 17. SBI's Savings Bank Rules and Depositors' Rights policy say the request \"should state the reason for closure\"; the form has no box for it, so ask the branch where to write it (for example, \"opened account in another bank\"). With the form, hand over the passbook, all unused cheque leaves and your ATM-cum-debit card cut into two across the chip/magnetic strip. Charge as on 30.09.2025 for regular savings accounts: free up to 14 days from opening; Rs 500 + GST after 14 days and up to 1 year; free beyond 1 year; also free when a BSBD account holder closes a regular SB account. For Basic Savings (BSBD), Jan Dhan and small accounts, this list gives no closure charge row; ask the branch.",
        hi: "17 से पहले वाले बॉक्स पर टिक करें। SBI के बचत खाता नियमों और जमाकर्ता अधिकार नीति के अनुसार आवेदन में खाता बंद करने का कारण होना चाहिए; फॉर्म में इसका खाना नहीं है, इसलिए ब्रांच से पूछें कि कहाँ लिखें (जैसे \"दूसरे बैंक में खाता खोल लिया\")। फॉर्म के साथ पासबुक, सारे बचे हुए चेक, और चिप/मैग्नेटिक पट्टी के आर-पार दो टुकड़े किया हुआ एटीएम-सह-डेबिट कार्ड दें। 30.09.2025 तक सामान्य बचत खाते का चार्ज: खुलने के 14 दिन तक मुफ़्त; 14 दिन के बाद 1 साल तक 500 रुपये + GST; 1 साल के बाद मुफ़्त; BSBD खाताधारक अपना सामान्य बचत खाता बंद करे तो भी मुफ़्त। बेसिक सेविंग्स (BSBD), जन धन और छोटे खातों के बंद करने का चार्ज इस सूची में नहीं है; ब्रांच से पूछें।"
      },
      documents: {
        en: ["Passbook", "All unused cheque leaves", "ATM-cum-debit card, cut into two pieces across the chip/magnetic strip"],
        hi: ["पासबुक", "सारे बचे हुए (बिना इस्तेमाल) चेक", "एटीएम-सह-डेबिट कार्ड, चिप/मैग्नेटिक पट्टी के आर-पार दो टुकड़े करके"]
      },
      mistakes: {
        en: ["Ticking other items by mistake", "Not giving any reason for closure", "Closing between 14 days and 1 year of opening without knowing about the Rs 500 + GST charge", "Keeping the debit card or cheques instead of returning them"],
        hi: ["ग़लती से दूसरे आइटम पर भी टिक कर देना", "खाता बंद करने का कोई कारण न देना", "खुलने के 14 दिन से 1 साल के बीच, 500 रुपये + GST चार्ज जाने बिना खाता बंद करना", "डेबिट कार्ड या चेक लौटाने की जगह अपने पास रख लेना"]
      }
    },
    {
      label: { en: "\"Pay the balance by: Cash/ Credit to account no.___\"", hi: "\"बैलेंस का भुगतान: नकद / इस खाते में जमा ___\"" },
      quick: { en: "Strike one; for credit, write the other account number", hi: "एक विकल्प काटें; जमा चुनें तो दूसरा खाता नंबर लिखें" },
      meaning: {
        en: "How you want the money left in the account: in cash, or credited to another account whose number you write.",
        hi: "खाते में बचा पैसा कैसे चाहिए: नकद, या किसी दूसरे खाते में जमा, जिसका नंबर आप लिखते हैं।"
      },
      write: {
        en: "Keep the option you want and strike off the other. For \"Credit to account no.\" write the full account number. The documents read do not say whether that account may be in another bank, or the cash limit; ask the branch. SBI's policy says the balance is paid as per the mandate given at closure, signed by all account holders.",
        hi: "जो विकल्प चाहिए उसे रखें और दूसरे को काट दें। \"Credit to account no.\" चुनें तो पूरा खाता नंबर लिखें। पढ़े गए काग़ज़ों में यह नहीं लिखा कि वह खाता दूसरे बैंक का हो सकता है या नहीं, या नकद की कोई सीमा है; ब्रांच से पूछें। SBI की नीति के अनुसार बैलेंस उसी निर्देश के अनुसार मिलता है जो खाता बंद करते समय सभी खाताधारकों के हस्ताक्षर से दिया गया हो।"
      },
      documents: { en: ["Passbook or cheque of the account you want the money credited to (to copy its number)"], hi: ["जिस खाते में पैसा चाहिए उसकी पासबुक या चेक (नंबर देखने के लिए)"] },
      mistakes: {
        en: ["Not striking off either option", "A wrong digit in the account number for the credit"],
        hi: ["किसी भी विकल्प को न काटना", "जिस खाते में पैसा जाना है उसके नंबर में ग़लत अंक"]
      }
    },
    {
      label: { en: "Item 13: inoperative / dormant account (only if your account is inoperative)", hi: "आइटम 13: निष्क्रिय / डॉर्मेंट खाता (सिर्फ़ अगर खाता निष्क्रिय है)" },
      quick: { en: "Usually leave blank; ask branch if account is inoperative", hi: "आमतौर पर खाली; खाता निष्क्रिय हो तो ब्रांच से पूछें" },
      meaning: {
        en: "Item 13 asks SBI to activate an inoperative (dormant) account, with the reason for dormancy. SBI's public notice calls a regular savings account inoperative when there has been no transaction for two years.",
        hi: "आइटम 13 में SBI से निष्क्रिय (डॉर्मेंट) खाता फिर से चालू करने को कहा जाता है, और निष्क्रिय होने का कारण लिखा जाता है। SBI के सार्वजनिक नोटिस के अनुसार दो साल तक कोई लेन-देन न हो तो सामान्य बचत खाता निष्क्रिय हो जाता है।"
      },
      write: {
        en: "If your account is active, leave this blank. If it is inoperative or frozen, ask the branch whether you must tick 13 first. SBI's policy says that even when an account is frozen for KYC, a customer who chooses to close it is allowed to, after establishing identity.",
        hi: "खाता चालू है तो इसे खाली छोड़ें। खाता निष्क्रिय या फ़्रीज़ है, तो ब्रांच से पूछें कि क्या पहले 13 पर टिक करना होगा। SBI की नीति के अनुसार KYC की वजह से फ़्रीज़ खाते को भी ग्राहक बंद करवा सकता है, पहचान साबित करने के बाद।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Ticking 13 for an account that is already active"],
        hi: ["चालू खाते के लिए भी 13 पर टिक कर देना"]
      },
      changed: {
        en: "SBI's public notice of 08.10.2026: inoperative regular savings accounts with nil balance for more than one year will be closed by SBI after one month without further intimation, if KYC is not updated within that month.",
        hi: "SBI का 08.10.2026 का सार्वजनिक नोटिस: जो निष्क्रिय सामान्य बचत खाते एक साल से ज़्यादा समय से शून्य बैलेंस में हैं, उनकी KYC एक महीने में अपडेट न हुई तो SBI उन्हें एक महीने बाद बिना और सूचना के बंद कर देगा।"
      }
    },
    {
      label: { en: "All other items (1–12, 14–16, 18–46): leave unticked", hi: "बाक़ी सारे आइटम (1–12, 14–16, 18–46): टिक न करें" },
      quick: { en: "Leave blank; this form is shared by many requests", hi: "खाली छोड़ें; यह फॉर्म कई कामों के लिए है" },
      meaning: {
        en: "The same form is used for KYC update, address change, nomination, cheque books, debit cards, internet banking, pension and lockers. The form says to fill only the boxes for the requests you want.",
        hi: "यही फॉर्म KYC अपडेट, पता बदलने, नॉमिनेशन, चेक बुक, डेबिट कार्ड, इंटरनेट बैंकिंग, पेंशन और लॉकर के लिए भी है। फॉर्म में लिखा है कि सिर्फ़ उन्हीं कामों के खाने भरें जो चाहिए।"
      },
      write: {
        en: "Leave these blank. If you have a locker or a fixed deposit linked to this account, ask the branch what to do with it before closing; the documents read do not say.",
        hi: "इन्हें खाली छोड़ें। इस खाते से जुड़ा लॉकर या फ़िक्स्ड डिपॉज़िट हो, तो बंद करने से पहले ब्रांच से पूछें कि उसका क्या करना है; पढ़े गए काग़ज़ों में यह नहीं लिखा।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Filling personal details in items 1–10 that are not being changed"],
        hi: ["जो जानकारी बदलनी नहीं है, उसे भी आइटम 1–10 में भर देना"]
      }
    },
    {
      label: { en: "Declaration and \"number of Requests submitted\"* box", hi: "घोषणा और \"जमा किए गए अनुरोधों की संख्या\"* वाला बॉक्स" },
      quick: { en: "Read; write 1 in the box if only item 17 ticked", hi: "पढ़ें; सिर्फ़ 17 पर टिक है तो बॉक्स में 1 लिखें" },
      meaning: {
        en: "You agree to SBI's terms and conditions, and that the bank may debit service charges plus taxes to your account whenever applicable. In the small box (marked *) you write how many boxes you ticked.",
        hi: "आप SBI की शर्तें मानते हैं, और यह भी कि लागू होने पर बैंक आपके खाते से सर्विस चार्ज और टैक्स काट सकता है। छोटे बॉक्स (* वाला) में लिखते हैं कि आपने कितने बॉक्स पर टिक किया।"
      },
      write: {
        en: "Count your ticks. If you ticked only item 17, write 1. The same paragraph also contains a line about seeding the account with the NPCI mapper for Direct Benefit Transfer; if you receive DBT or a subsidy in this account, ask the branch how closing it affects that.",
        hi: "अपने टिक गिनें। सिर्फ़ आइटम 17 पर टिक है तो 1 लिखें। इसी पैराग्राफ़ में डायरेक्ट बेनिफ़िट ट्रांसफ़र (DBT) के लिए खाते को NPCI मैपर से जोड़ने की बात भी है; अगर इस खाते में DBT या सब्सिडी आती है, तो ब्रांच से पूछें कि खाता बंद करने पर उसका क्या होगा।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving the count box empty (it is marked *)"],
        hi: ["गिनती वाला बॉक्स खाली छोड़ना (यह * वाला है)"]
      }
    },
    {
      label: { en: "First account holder's signature and Second account holder's signature", hi: "पहले खाताधारक के हस्ताक्षर और दूसरे खाताधारक के हस्ताक्षर" },
      quick: { en: "Sign as in bank records; joint holder signs too", hi: "बैंक रिकॉर्ड जैसे हस्ताक्षर; संयुक्त खाताधारक भी करें" },
      meaning: {
        en: "The account holders' signatures at the bottom of page 3.",
        hi: "पेज 3 पर नीचे खाताधारकों के हस्ताक्षर।"
      },
      write: {
        en: "Sign in the box the same way as your specimen signature with the bank; SBI's rules ask account holders to keep a uniform signature. In a joint account, the second holder must sign too, since all joint holders must request the closure.",
        hi: "बॉक्स में वैसे ही हस्ताक्षर करें जैसे बैंक में दर्ज हैं; SBI के नियम एक जैसे हस्ताक्षर रखने को कहते हैं। संयुक्त खाते में दूसरे खाताधारक को भी हस्ताक्षर करने होंगे, क्योंकि खाता बंद करने का आवेदन सभी खाताधारकों को करना होता है।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Signature different from the one in bank records", "Only one holder signing a joint account closure"],
        hi: ["बैंक रिकॉर्ड से अलग हस्ताक्षर", "संयुक्त खाता बंद करने में सिर्फ़ एक खाताधारक का हस्ताक्षर"]
      }
    },
    {
      label: { en: "Signature of Branch Official with SS No.", hi: "ब्रांच अधिकारी के हस्ताक्षर, SS नंबर के साथ" },
      quick: { en: "Branch official signs here; leave blank", hi: "यहाँ ब्रांच अधिकारी हस्ताक्षर करेंगे; खाली छोड़ें" },
      meaning: {
        en: "The box on the right is for the bank official who accepts your request, with their staff (SS) number.",
        hi: "दाईं ओर का बॉक्स उस बैंक अधिकारी के लिए है जो आपका आवेदन लेते हैं, उनके स्टाफ़ (SS) नंबर के साथ।"
      },
      write: {
        en: "Leave it blank.",
        hi: "इसे खाली छोड़ें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Signing in the branch official's box"],
        hi: ["ब्रांच अधिकारी वाले बॉक्स में ख़ुद हस्ताक्षर कर देना"]
      }
    },
    {
      label: { en: "ACKNOWLEDGEMENT (tear-off at the bottom)", hi: "पावती (नीचे से फाड़कर मिलने वाला हिस्सा)" },
      quick: { en: "Branch fills and signs it; keep it safely", hi: "ब्रांच भरकर हस्ताक्षर करेगी; इसे संभालकर रखें" },
      meaning: {
        en: "Below the dashed line: date of request received, customer name, employee number, name and signature of the branch official. It is your proof that you asked for closure.",
        hi: "कटी हुई लाइन के नीचे: आवेदन मिलने की तारीख़, ग्राहक का नाम, कर्मचारी नंबर, ब्रांच अधिकारी का नाम और हस्ताक्षर। यह आपका सबूत है कि आपने खाता बंद करने को कहा।"
      },
      write: {
        en: "The branch fills this part. The form says to always ask for the acknowledgement, and that requests are processed within 2 working days. Keep it until the account shows as closed and you have received the balance.",
        hi: "यह हिस्सा ब्रांच भरेगी। फॉर्म में लिखा है कि पावती ज़रूर माँगें, और अनुरोध 2 कामकाजी दिनों में पूरा होता है। खाता बंद होने और बैलेंस मिलने तक इसे संभालकर रखें।"
      },
      documents: { en: [], hi: [] },
      mistakes: {
        en: ["Leaving without the signed acknowledgement"],
        hi: ["हस्ताक्षर वाली पावती लिए बिना ब्रांच से लौट आना"]
      }
    }
  ]
});
