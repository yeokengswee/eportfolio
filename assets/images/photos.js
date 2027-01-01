// Add entries in display order. File names are relative to each country folder.
// Example: { file: "pune.jpg", alt: "Students outside Infosys", caption: "Pune" }
// Leave caption out to show just the photo. Empty lists display sample artwork.
const experiencePhotos = {
  fwd: [
    { file: "fwd office 1.jpeg", alt: "Keng Swee at the FWD Singapore reception desk" },
    { file: "fwd office 2.jpeg", alt: "Group photo with colleagues at the FWD Singapore office" },
    { file: "fwd community care 1.jpg", alt: "Group of volunteers in orange Community Care shirts posing beside a bin and blue bags of collected rubbish in a park by the sea" },
    { file: "fwd community care 2.jpg", alt: "Group of colleagues in orange Community Care shirts posing in front of a Global Citizens wall" }
  ],
  smbc: [
    { file: "smbc bg photo 1.jpeg", alt: "Keng Swee beside the SMBC and Japan Research Institute signs" },
    { file: "smbc bg photo 2.jpeg", alt: "Group photo with colleagues at the SMBC office" },
    { file: "smbc bg photo 3.jpeg", alt: "Four people holding Go Kamiji, Go Hiroshi and GO signs with Japan, Singapore and Olympic flags in front of the SMBC and Japan Research Institute wall" }
  ],
  india: [
    { file: "sipf2.jpg", alt: "Group of participants with the High Commission of India's 75th Republic Day backdrop in Singapore" },
    { file: "sipf-group.webp", alt: "Group photo from the SIPF India Experience Programme" },
    { file: "sipf-president.webp", alt: "With the SUSS president during the India programme" },
    { file: "sipf-sg.webp", alt: "Singapore participants on the India programme" },
    { file: "sipf-party.webp", alt: "Celebration with fellow SIPF participants" },
    { file: "sipf4.jpg", alt: "Participants practising seated meditation in a bright yoga studio during the India programme" },
    { file: "sipf6.jpg", alt: "Participants watching a clay modelling demonstration in a studio workshop during the India programme" },
    { file: "sipf-aarti.jpg", alt: "A woman in a pink outfit holds a lit diya and blesses a young man at a doorway in a wood-panelled room" },
    { file: "sipf-festive.jpg", alt: "Five people in festive Indian attire with marigold garlands at a decorated restaurant with fairy lights" }
  ],
  "hong-kong": [
    { file: "hksyu 4.jpg", alt: "Exchange students posing in front of red Lunar New Year decorations at a street market" },
    { file: "group.webp", alt: "Exchange students holding their workshop creations" },
    { file: "night.webp", alt: "Group selfie beside a red Hong Kong taxi at night" },
    { file: "campus.webp", alt: "Keng Swee at the entrance to Hong Kong Shue Yan University" },
    { file: "china.webp", alt: "Visit to mainland China during the Hong Kong exchange" },
    { file: "hksyu 5.jpg", alt: "Exchange students gathered around a dining table for a meal, taking a selfie" },
    { file: "hksyu 6.jpg", alt: "Group selfie of exchange students on a city street at night" },
    { file: "hk-passports.jpg", alt: "Two young men at a station with a 'To Hong Kong' sign behind them, holding up their Singapore and South Korean passports" },
    { file: "hk-brazier.jpg", alt: "Two friends laughing together while sitting on stools beside a charcoal brazier indoors" }
  ],
  australia: [
    { file: "aus grp 2.jpg", alt: "Canberra summer school group photo" },
    { file: "group.webp", alt: "Summer school group in Canberra" },
    { file: "aust class.webp", alt: "Class at Charles Sturt University" },
    { file: "card.webp", alt: "Card from the Canberra summer school" },
    { file: "aus grp 4.jpg", alt: "Canberra summer school group photo" }
  ],
  hmlf: [
    { file: "viet hmlf.jpg", alt: "Keng Swee with a colleague at Harley Miller Law Firm in Ho Chi Minh City" }
  ],
  vietnam: [
    { file: "ibsp-2.webp", alt: "Vietnam IBSP participants" },
    { file: "ibsp-1.webp", alt: "Industry-Based Study Programme in Vietnam" },
    { file: "vietnam 3.jpg", alt: "Group of students smiling and making peace signs at a street-side table at night in Vietnam" }
  ],
  vis: [
    { file: "vis1.jpg", alt: "Cover slide for the TFSV research project, Virtuele Internationale Samenwerking (VIS)", caption: "Project cover" },
    { file: "vis2.jpg", alt: "Infographic with the TFSV definition, research question and awareness and familiarity results for THUAS and SUSS", caption: "Research question and early findings" },
    { file: "vis3.jpg", alt: "Infographic on the prevalence of TFSV at THUAS and SUSS and the emotional impacts respondents reported", caption: "Prevalence and emotional impacts" },
    { file: "vis4.jpg", alt: "Infographic on low reporting rates, reasons for them and bystander actions, with helpline information", caption: "Reporting barriers and bystander action" },
    { file: "vis5.jpg", alt: "Two quotations about the VIS project", caption: "Reflections on the project" }
  ],
  ttc: [
    { file: "ttc3.jpg", alt: "Group of students and family members seated around a dinner table in a restaurant, smiling for the camera", caption: "Mama's Match" },
    { file: "ttc1.jpg", alt: "Group photo in front of a screen showing The Thriving Collective logo", caption: "Mamas Huddle" },
    { file: "ttc2.jpg", alt: "Group seated in a circle in a meeting room", caption: "Mamas Huddle (2)" }
  ],
  nco205: [
    { file: "nco205 affinity mapping.JPG", alt: "Affinity mapping of user research findings for the self-checkout delivery solution", caption: "Affinity mapping" },
    { file: "nco205 customer journey map.JPG", alt: "Customer journey map for grocery shopping with self-checkout and delivery", caption: "Customer journey map" },
    { file: "nco205 prototype 1.JPG", alt: "Initial prototype of the self-checkout delivery solution", caption: "Prototype 1" },
    { file: "nco205 prototype 2.1.JPG", alt: "Refined prototype of the self-checkout delivery solution, version 2.1", caption: "Prototype 2.1" },
    { file: "nco205 prototype 2.2.JPG", alt: "Refined prototype of the self-checkout delivery solution, version 2.2", caption: "Prototype 2.2" }
  ],
  "pss-ig": [
    { file: "pss-ig 1.jpg", alt: "Group of students and staff standing in a meeting room in front of a screen that reads SUSS students visit to Axis Communications", caption: "Visit to Axis Communications" },
    { file: "pss-ig 2.jpg", alt: "Group of students and staff posing in front of a HATCH sign in an office space", caption: "Visit to Singapore's public safety innovation centre: HATCH" },
    { file: "pss-ig 3.jpg", alt: "Large group of students and staff posing in a hotel corridor beneath Heliconia and Hibiscus room signs", caption: "Marina Bay Sands learning journey exploring integrated resort security management and behind-the-scenes security operations" },
    { file: "pss-ig 4.jpg", alt: "Group of students and staff posing in front of an MPA Singapore sign", caption: "Visit to Maritime & Port Authority Of Singapore (MPA)" },
    { file: "pss-ig 5.jpg", alt: "Group of students seated on a stage in front of a Pixels and Possibilities screen", caption: "Pixels and Possibilities (international esports and online-safety symposium)" }
  ],
  "asis": [
    { file: "asis 4.jpg", alt: "Group of participants giving thumbs up in a meeting room in front of an ASIS Singapore certification banner", caption: "Next Gen Security Professionals Programme, Session 1" },
    { file: "asis 1.jpg", alt: "Group of students and ASIS members in front of a screen showing the ASIS Singapore Chapter Student Wing logo", caption: "Visit to Mastercard Experience Center" },
    { file: "asis 2.jpg", alt: "Three men posing in front of a screen for the ASIS Q3 Networking Dinner", caption: "Q3 Networking Dinner, 19 September 2024" },
    { file: "asis 3.jpg", alt: "Group of students standing beside a dinner table in a function room", caption: "Chapter Q4 AGM & Networking" }
  ],
  "aisp": [
    { file: "aisp 1.jpg", alt: "Four panellists seated in front of a screen reading AiSP LITE SIG Meetup, with one speaker holding a microphone", caption: "AiSP Legal Investigative Technology Experts (LITE) Meetup" }
  ],
  "oda-ig": [
    { file: "oda-ig 2.jpg", alt: "Group of students and staff posing together at a bouldering gym", caption: "Bouldering" },
    { file: "oda-ig 1.jpg", alt: "Group of students smiling and posing on a bouldering wall covered in coloured holds", caption: "Bouldering" },
    { file: "oda-ig 3.jpg", alt: "Four men posing in front of an outdoor climbing wall, one holding an orange helmet and climbing harness", caption: "Singapore National Climbing Standard (SNCS) Level 1 Course (foundational top-rope climbing and belaying certification)" },
    { file: "oda-ig 4.jpg", alt: "Climber on an outdoor climbing wall on a rope, with a belayer in a red shirt and a spotter in a blue shirt watching", caption: "Singapore National Climbing Standard (SNCS) Level 1 Course (foundational top-rope climbing and belaying certification)" },
    { file: "oda-ig 5.jpg", alt: "Group of participants in black and colourful shirts holding up certificates in front of kayak racks", caption: "1 Star Kayaking Award" },
    { file: "oda-ig 6.jpg", alt: "Group of cyclists in SMU, SIT and NUS shirts posing on a tree-lined park path beside a bicycle rack", caption: "Cycling with SMU, SIT, and NUS ODA members" },
    { file: "oda-ig 7.jpg", alt: "Group of students in red, navy and green shirts posing together at night by the water with city lights behind them", caption: "Cycling with SMU, SIT, and NUS ODA members" }
  ]
};
