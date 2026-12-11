const CHARITIES = [
  {
    id: 1,
    name: "Islamic Relief Worldwide",
    shortDesc: "One of the largest Muslim humanitarian organizations, providing emergency relief and long-term development across 40+ countries.",
    causes: ["Emergency Relief", "Orphans", "Food & Water", "Education", "Healthcare"],
    regions: ["Palestine", "Syria", "Yemen", "Somalia", "Global"],
    type: "International NGO",
    founded: 1984,
    headquarters: "Birmingham, UK",
    website: "https://www.islamic-relief.org",
    donateUrl: "https://www.islamic-relief.org/donate",
    howFundsUsed: [
      "Emergency food parcels and clean water distribution in conflict zones",
      "Orphan sponsorship covering education, healthcare, and living expenses",
      "Building schools, hospitals, and water infrastructure in underserved communities",
      "Seasonal programmes like Ramadan food packs and Qurbani distribution",
      "Livelihood support and vocational training for displaced families"
    ],
    transparency: "Published annual reports, audited financials, registered in multiple countries. Consultative status with the UN Economic and Social Council.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit"]
  },
  {
    id: 2,
    name: "Muslim Hands",
    shortDesc: "International relief and development charity working in over 30 countries, with strong focus on water, education, and orphan care.",
    causes: ["Orphans", "Food & Water", "Education", "Emergency Relief", "Healthcare"],
    regions: ["Palestine", "Pakistan", "Somalia", "Bangladesh", "Global"],
    type: "International NGO",
    founded: 1993,
    headquarters: "Nottingham, UK",
    website: "https://muslimhands.org.uk",
    donateUrl: "https://muslimhands.org.uk/donate",
    howFundsUsed: [
      "Building wells and water filtration plants in water-scarce regions",
      "Running orphan care centres and sponsorship programmes",
      "Operating schools and providing educational supplies",
      "Distributing emergency relief kits in disaster-hit areas",
      "Ramadan and Qurbani seasonal giving programmes"
    ],
    transparency: "UK Charity Commission registered. Annual reports and financial statements publicly available.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit"]
  },
  {
    id: 3,
    name: "Penny Appeal",
    shortDesc: "A humanitarian charity making small change go a long way — from emergency response to long-term community development.",
    causes: ["Orphans", "Food & Water", "Education", "Emergency Relief"],
    regions: ["Palestine", "Syria", "Pakistan", "Global"],
    type: "International NGO",
    founded: 2009,
    headquarters: "Wakefield, UK",
    website: "https://pennyappeal.org",
    donateUrl: "https://pennyappeal.org/donate",
    howFundsUsed: [
      "OrphanKind programme providing homes, education, and care for orphans",
      "Building water wells and sanitation facilities",
      "Emergency food and shelter in conflict and disaster zones",
      "Community development projects including clinics and schools",
      "Domestic programmes supporting vulnerable communities in donor countries"
    ],
    transparency: "UK registered charity with published annual reports and audited accounts.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer"]
  },
  {
    id: 4,
    name: "Human Appeal",
    shortDesc: "Tackling poverty and social injustice through emergency response, sustainable development, and orphan sponsorship across the Muslim world.",
    causes: ["Emergency Relief", "Orphans", "Food & Water", "Education", "Healthcare"],
    regions: ["Palestine", "Syria", "Yemen", "Lebanon", "Somalia", "Global"],
    type: "International NGO",
    founded: 1991,
    headquarters: "Manchester, UK",
    website: "https://humanappeal.org.uk",
    donateUrl: "https://humanappeal.org.uk/donate",
    howFundsUsed: [
      "Emergency aid including food, water, medical supplies, and shelter",
      "Orphan sponsorship and child welfare programmes",
      "Sustainable development: schools, hospitals, livelihoods",
      "Winter aid and seasonal programmes (Ramadan, Qurbani, Zakat)",
      "Mental health and psychosocial support in conflict zones"
    ],
    transparency: "UN ECOSOC consultative status. Published annual reviews and externally audited financials.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit"]
  },
  {
    id: 5,
    name: "LaunchGood",
    shortDesc: "The world's largest Muslim crowdfunding platform. Browse and fund verified campaigns for causes worldwide.",
    causes: ["Emergency Relief", "Education", "Healthcare", "Orphans", "Community"],
    regions: ["Palestine", "Syria", "Global"],
    type: "Crowdfunding Platform",
    founded: 2013,
    headquarters: "Detroit, USA",
    website: "https://www.launchgood.com",
    donateUrl: "https://www.launchgood.com/discover",
    howFundsUsed: [
      "Funds go directly to individual campaign organizers for stated purposes",
      "Campaigns are verified by LaunchGood's trust and safety team",
      "Categories include emergency relief, masjid building, education, and medical aid",
      "Platform fee is transparent (typically 0% platform fee, payment processing fees apply)",
      "Campaign updates keep donors informed on fund usage"
    ],
    transparency: "Each campaign shows funds raised, donor count, and organizer updates. LaunchGood verifies campaign authenticity.",
    paymentMethods: ["Card", "PayPal", "Apple Pay", "Google Pay", "Bank Transfer"]
  },
  {
    id: 6,
    name: "Palestine Children's Relief Fund (PCRF)",
    shortDesc: "Provides free medical care to sick and injured children in Palestine and across the Middle East, regardless of religion.",
    causes: ["Healthcare", "Children", "Emergency Relief"],
    regions: ["Palestine"],
    type: "Medical Charity",
    founded: 1991,
    headquarters: "Kent, Ohio, USA",
    website: "https://www.pcrf.net",
    donateUrl: "https://www.pcrf.net/donate",
    howFundsUsed: [
      "Sending international volunteer medical missions to Palestine",
      "Sponsoring children for life-saving surgery abroad when local care is unavailable",
      "Building and equipping paediatric medical facilities in Gaza and the West Bank",
      "Providing mental health programmes for traumatised children",
      "Training local medical professionals to build long-term capacity"
    ],
    transparency: "US 501(c)(3) registered. Financial reports and surgery statistics published. Charity Navigator rated.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Check"]
  },
  {
    id: 7,
    name: "Muslim Aid",
    shortDesc: "International humanitarian agency providing disaster relief and sustainable development to vulnerable communities globally.",
    causes: ["Emergency Relief", "Food & Water", "Education", "Orphans", "Healthcare"],
    regions: ["Palestine", "Syria", "Somalia", "Bangladesh", "Myanmar", "Global"],
    type: "International NGO",
    founded: 1985,
    headquarters: "London, UK",
    website: "https://www.muslimaid.org",
    donateUrl: "https://www.muslimaid.org/donate",
    howFundsUsed: [
      "Rapid emergency response: food, water, shelter, and medical aid",
      "Long-term development including education and livelihood programmes",
      "Orphan and child welfare sponsorship",
      "Water and sanitation infrastructure projects",
      "Seasonal giving: Ramadan, Qurbani, Zakat al-Fitr distribution"
    ],
    transparency: "UK Charity Commission registered. Annual reports and audited accounts publicly available.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit"]
  },
  {
    id: 8,
    name: "Helping Hand for Relief and Development (HHRD)",
    shortDesc: "US-based Muslim nonprofit delivering humanitarian aid and development programmes across four continents.",
    causes: ["Emergency Relief", "Orphans", "Food & Water", "Education", "Healthcare"],
    regions: ["Palestine", "Pakistan", "Syria", "Yemen", "Afghanistan", "Global"],
    type: "International NGO",
    founded: 2005,
    headquarters: "Southfield, Michigan, USA",
    website: "https://www.hhrd.org",
    donateUrl: "https://www.hhrd.org/donate",
    howFundsUsed: [
      "Emergency relief operations in conflict and disaster zones",
      "Orphan sponsorship and care facilities",
      "Clean water projects and food distribution",
      "Education programmes and school construction",
      "Healthcare camps and mobile medical clinics"
    ],
    transparency: "US 501(c)(3) with top Charity Navigator rating. Published annual reports and audited financials.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Check"]
  },
  {
    id: 9,
    name: "Zakat Foundation of America",
    shortDesc: "Dedicated to distributing Zakat and Sadaqah to those in need, with a focus on transparent Islamic giving.",
    causes: ["Zakat Distribution", "Emergency Relief", "Orphans", "Education", "Food & Water"],
    regions: ["Palestine", "Syria", "Global"],
    type: "Zakat Organization",
    founded: 2001,
    headquarters: "Worth, Illinois, USA",
    website: "https://www.zakat.org",
    donateUrl: "https://www.zakat.org/donate",
    howFundsUsed: [
      "Zakat-eligible aid distributed according to Islamic guidelines to the eight categories of recipients",
      "Emergency humanitarian relief in conflict zones and after disasters",
      "Orphan sponsorship and welfare programmes",
      "Education scholarships and school-building projects",
      "Ramadan food packages and Qurbani meat distribution"
    ],
    transparency: "US 501(c)(3). Zakat-eligible and Sadaqah funds are tracked separately. Published financials and annual reports.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Check"]
  },
  {
    id: 10,
    name: "ICNA Relief",
    shortDesc: "The humanitarian arm of ICNA, providing disaster relief domestically in the US and internationally across the Muslim world.",
    causes: ["Emergency Relief", "Food & Water", "Healthcare", "Refugees"],
    regions: ["Palestine", "Syria", "USA", "Global"],
    type: "Relief Organization",
    founded: 1994,
    headquarters: "Jamaica, New York, USA",
    website: "https://icnarelief.org",
    donateUrl: "https://icnarelief.org/donate",
    howFundsUsed: [
      "Domestic disaster relief and refugee resettlement in the US",
      "International emergency aid including food, water, and medical supplies",
      "Free health clinics and mental health services",
      "Hunger prevention through food pantries and hot meal programmes",
      "Back-to-school drives and educational support"
    ],
    transparency: "US 501(c)(3). Transparent financial reporting. GuideStar Platinum rated.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer"]
  },
  {
    id: 11,
    name: "Syria Relief",
    shortDesc: "The largest Syria-focused charity, delivering critical aid inside Syria including food, medical care, and education.",
    causes: ["Emergency Relief", "Healthcare", "Education", "Food & Water"],
    regions: ["Syria"],
    type: "Regional Charity",
    founded: 2011,
    headquarters: "Manchester, UK",
    website: "https://syriarelief.org.uk",
    donateUrl: "https://syriarelief.org.uk/donate",
    howFundsUsed: [
      "Operating hospitals and health facilities inside Syria",
      "Running schools and providing education for displaced children",
      "Food basket distribution to families in besieged areas",
      "Water and sanitation projects in camps and communities",
      "Shelter and winterisation kits for displaced families"
    ],
    transparency: "UK Charity Commission registered. Annual reports and impact data published.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit"]
  },
  {
    id: 12,
    name: "Islamic Relief USA",
    shortDesc: "The US chapter of Islamic Relief, focusing on both domestic and international humanitarian programmes.",
    causes: ["Emergency Relief", "Orphans", "Food & Water", "Education", "Healthcare"],
    regions: ["Palestine", "Yemen", "Syria", "USA", "Global"],
    type: "International NGO",
    founded: 1993,
    headquarters: "Alexandria, Virginia, USA",
    website: "https://irusa.org",
    donateUrl: "https://irusa.org/donate",
    howFundsUsed: [
      "Emergency response to disasters and conflicts worldwide",
      "Orphan sponsorship programme covering 1-on-1 child support",
      "Domestic hunger and poverty alleviation programmes in the US",
      "Clean water infrastructure in water-scarce regions",
      "Zakat, Sadaqah, and seasonal giving distribution"
    ],
    transparency: "US 501(c)(3). Four-star Charity Navigator rating. Publicly available 990 tax forms and audited financials.",
    paymentMethods: ["Card", "PayPal", "Apple Pay", "Google Pay", "Bank Transfer", "Check"]
  },
  {
    id: 13,
    name: "Interpal (Palestine Relief & Development Fund)",
    shortDesc: "UK-based charity focused exclusively on Palestinians, providing welfare and development support to refugees and those under occupation.",
    causes: ["Emergency Relief", "Education", "Orphans", "Healthcare", "Refugees"],
    regions: ["Palestine", "Lebanon", "Jordan"],
    type: "Regional Charity",
    founded: 1994,
    headquarters: "London, UK",
    website: "https://www.interpal.org",
    donateUrl: "https://www.interpal.org/donate",
    howFundsUsed: [
      "Education scholarships and school support for Palestinian children",
      "Orphan sponsorship and child welfare programmes in Gaza, West Bank, and refugee camps",
      "Emergency humanitarian aid during escalations in Palestine",
      "Healthcare support including hospital equipment and medical aid",
      "Community development and women's empowerment projects"
    ],
    transparency: "UK Charity Commission registered. Regular audits and published annual reports. Works through established local partners.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit", "Standing Order"]
  },
  {
    id: 14,
    name: "Ummah Welfare Trust",
    shortDesc: "100% donation policy charity — all administrative costs covered separately, ensuring every penny of your donation reaches those in need.",
    causes: ["Emergency Relief", "Orphans", "Food & Water", "Education", "Healthcare"],
    regions: ["Palestine", "Syria", "Yemen", "Afghanistan", "Myanmar", "Global"],
    type: "International NGO",
    founded: 2001,
    headquarters: "Bolton, UK",
    website: "https://uwt.org",
    donateUrl: "https://uwt.org/donate",
    howFundsUsed: [
      "100% donation policy: ALL donated funds go to beneficiaries (admin costs funded separately)",
      "Emergency food, water, and medical aid in conflict and disaster zones",
      "Orphan sponsorship and care",
      "Building water wells, schools, and medical facilities",
      "Seasonal distribution: Ramadan food packs, Qurbani, winter aid"
    ],
    transparency: "UK Charity Commission registered. 100% donation policy means zero admin deduction from your donation. Published annual reports.",
    paymentMethods: ["Card", "Bank Transfer", "Direct Debit", "Standing Order"]
  },
  {
    id: 15,
    name: "Rahma Worldwide",
    shortDesc: "US-based Muslim charity focused on sustainable development, clean water, and orphan welfare across Africa and the Middle East.",
    causes: ["Food & Water", "Orphans", "Education", "Healthcare"],
    regions: ["Somalia", "Yemen", "Palestine", "Africa", "Global"],
    type: "International NGO",
    founded: 2014,
    headquarters: "Clifton, New Jersey, USA",
    website: "https://rahmaww.org",
    donateUrl: "https://rahmaww.org/donate",
    howFundsUsed: [
      "Building water wells and clean water systems in Africa and the Middle East",
      "Orphan sponsorship covering education, food, and shelter",
      "Mobile medical clinics and healthcare programmes",
      "School construction and educational supply distribution",
      "Seasonal food distribution during Ramadan and Eid"
    ],
    transparency: "US 501(c)(3). Financial reports available on request. Active social media showing project documentation.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer"]
  },
  {
    id: 16,
    name: "Global Mercy Corps (Mercy Without Limits)",
    shortDesc: "Providing humanitarian aid in some of the most hard-to-reach areas, with a strong presence in Yemen and East Africa.",
    causes: ["Emergency Relief", "Food & Water", "Healthcare", "Education"],
    regions: ["Yemen", "Somalia", "Syria", "Global"],
    type: "International NGO",
    founded: 2010,
    headquarters: "Dearborn, Michigan, USA",
    website: "https://mercywithoutlimits.org",
    donateUrl: "https://mercywithoutlimits.org/donate",
    howFundsUsed: [
      "Emergency food and clean water distribution in Yemen and East Africa",
      "Medical aid and mobile health clinics",
      "Education programmes for displaced children",
      "Shelter and infrastructure rebuilding after disasters",
      "Seasonal programmes: Ramadan iftar, Qurbani, winter aid"
    ],
    transparency: "US 501(c)(3). Published annual reports and project updates.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer"]
  },
  {
    id: 17,
    name: "Al-Imdaad Foundation",
    shortDesc: "South Africa-based Muslim humanitarian organization providing emergency relief and development aid across Africa and beyond.",
    causes: ["Emergency Relief", "Food & Water", "Education", "Orphans"],
    regions: ["Palestine", "Somalia", "Africa", "Global"],
    type: "International NGO",
    founded: 2003,
    headquarters: "Durban, South Africa",
    website: "https://www.alimdaad.com",
    donateUrl: "https://www.alimdaad.com/donate",
    howFundsUsed: [
      "Emergency disaster response across Africa and the Muslim world",
      "Feeding programmes and food parcel distribution",
      "Water and sanitation projects",
      "Orphan care and education support",
      "Community development and empowerment"
    ],
    transparency: "South African registered NPO. Regular donor reports and media updates on project activities.",
    paymentMethods: ["Card", "Bank Transfer", "EFT"]
  },
  {
    id: 18,
    name: "Barakah (formerly Egypt Air Relief)",
    shortDesc: "Focused on sustainable development in Egypt, providing education, healthcare, and poverty alleviation to vulnerable Egyptian communities.",
    causes: ["Education", "Healthcare", "Food & Water", "Community"],
    regions: ["Egypt"],
    type: "Regional Charity",
    founded: 2010,
    headquarters: "Cairo, Egypt",
    website: "https://www.egyptrelief.org",
    donateUrl: "https://www.egyptrelief.org/donate",
    howFundsUsed: [
      "Education scholarships and school improvement in rural Egypt",
      "Medical convoys and healthcare for underserved villages",
      "Clean water infrastructure projects",
      "Livelihood and vocational training for women and youth",
      "Seasonal food and aid distribution"
    ],
    transparency: "Egyptian NGO registration. Project updates shared with donors.",
    paymentMethods: ["Card", "Bank Transfer"]
  },
  {
    id: 19,
    name: "NZF (National Zakat Foundation)",
    shortDesc: "Collects and distributes Zakat to eligible recipients within the UK, ensuring local Muslim communities are supported.",
    causes: ["Zakat Distribution", "Community", "Education"],
    regions: ["UK"],
    type: "Zakat Organization",
    founded: 2011,
    headquarters: "London, UK",
    website: "https://nzf.org.uk",
    donateUrl: "https://nzf.org.uk/donate",
    howFundsUsed: [
      "Direct Zakat distribution to eligible individuals and families in the UK",
      "Hardship grants for Muslims facing financial difficulty",
      "Zakat calculation guidance and education",
      "Emergency grants for those in sudden crisis",
      "Community support and welfare referrals"
    ],
    transparency: "UK Charity Commission registered. Scholars verify Zakat eligibility. Published impact reports and audited accounts.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer", "Direct Debit"]
  },
  {
    id: 20,
    name: "One Ummah",
    shortDesc: "UK-based charity focused on building sustainable infrastructure — wells, schools, masjids, and orphanages — in the most deprived regions.",
    causes: ["Food & Water", "Orphans", "Education", "Emergency Relief"],
    regions: ["Palestine", "Syria", "Bangladesh", "Africa", "Global"],
    type: "International NGO",
    founded: 2014,
    headquarters: "Bradford, UK",
    website: "https://oneummah.org.uk",
    donateUrl: "https://oneummah.org.uk/donate",
    howFundsUsed: [
      "Building water wells and boreholes in Africa and Asia",
      "Constructing orphanages and sponsoring orphan welfare",
      "School-building projects in underserved communities",
      "Emergency relief including food and shelter",
      "Masjid construction and community centre development"
    ],
    transparency: "UK Charity Commission registered. Donor-funded project photos and updates shared regularly.",
    paymentMethods: ["Card", "PayPal", "Bank Transfer"]
  }
];

const ALL_CAUSES = [...new Set(CHARITIES.flatMap(c => c.causes))].sort();
const ALL_REGIONS = [...new Set(CHARITIES.flatMap(c => c.regions))].sort();
const ALL_TYPES = [...new Set(CHARITIES.map(c => c.type))].sort();
