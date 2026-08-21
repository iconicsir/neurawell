export const BUSINESS_PACKS = [
  {
    id: "personal",
    name: "Personal Pack",
    price: "₹3,300",
    priceNumeric: 3300,
    bv: "2,100 BV",
    bvNumeric: 2100,
    weeklyCap: "₹50,000 / week",
    monthlyCap: "₹2,00,000 / month",
    teamSupportCap: "₹25,000 / week per leg",
    tagline: "Ideal for Starters & Part-Timers",
    badge: "STARTER ENTRY",
    isPopular: false,
    perks: [
      "Activates 10-Income Binary Architecture",
      "Retail Bonus margin up to 35%",
      "10% Direct Referral Bonus on all sponsors",
      "12% Team Matching Bonus",
      "60-Day Upgrade Window to higher packs"
    ]
  },
  {
    id: "plus",
    name: "Plus Pack",
    price: "₹6,600",
    priceNumeric: 6600,
    bv: "4,200 BV",
    bvNumeric: 4200,
    weeklyCap: "₹1,00,000 / week",
    monthlyCap: "₹4,00,000 / month",
    teamSupportCap: "₹50,000 / week per leg",
    tagline: "Accelerated Earning Potential",
    badge: "MOST VALUE",
    isPopular: true,
    perks: [
      "Double weekly binary capping limit (₹1,00,000/week)",
      "Higher Team Support Bonus threshold",
      "Priority shipping & starter inventory",
      "All 10 binary and repurchase income streams unlocked",
      "60-Day Upgrade Window to Premium"
    ]
  },
  {
    id: "premium",
    name: "Premium Pack",
    price: "₹9,900",
    priceNumeric: 9900,
    bv: "6,300 BV",
    bvNumeric: 6300,
    weeklyCap: "₹2,00,000 / week",
    monthlyCap: "₹8,00,000 / month",
    teamSupportCap: "₹1,00,000 / week per leg",
    tagline: "Full Power for Professional Leaders",
    badge: "MAX EARNINGS",
    isPopular: false,
    perks: [
      "Maximum Weekly Capping: ₹2,00,000 per week (₹8 Lakh/mo)",
      "Exclusive #6 Upline Support Bonus (10% on Upline)",
      "Qualifies for Fortune Bonus (₹12,546 value back in 1st week)",
      "Qualifies for Goa Leadership Retreat 2N/3D Contest",
      "Maximum Team Support Bonus (₹1,00,000/week per leg)"
    ]
  }
];

export const TEN_INCOME_STREAMS = [
  {
    id: 1,
    number: "#1",
    title: "Retail Bonus",
    shortTitle: "Retail Profit",
    percentage: "Up to 35%",
    badge: "Immediate Daily Cashflow",
    tagline: "Direct retail margin between Distributor Price (DP) and MRP",
    formula: "Retail Profit = MRP (₹1,100) - DP (₹750) = ₹350 per spray bottle",
    summary: "Earn direct immediate profit by retailing Nurawell products to end customers. As a registered distributor, you purchase at Distributor Price (DP ₹750) and retail at MRP (₹1,100), enjoying an immediate retail margin of up to 35%.",
    example: {
      title: "Worked Example",
      step1: "Purchase 10 bottles of Vitamin D3 + K2-7 Oral Spray at DP (₹7,500)",
      step2: "Retail 10 bottles to consumers at MRP (₹11,000)",
      result: "Instant Net Retail Profit: ₹3,500 in your pocket!"
    },
    keyTakeaway: "Zero team required — generate daily retail income from day one."
  },
  {
    id: 2,
    number: "#2",
    title: "Referral Bonus",
    shortTitle: "Referral Bonus",
    percentage: "10% of Direct BV",
    badge: "Direct Sponsor Royalty",
    tagline: "Earn 10% on Business Volume (BV) of every personally sponsored distributor",
    formula: "Referral Payout = Direct Sponsor BV × 10%",
    summary: "Every time you personally introduce a new partner to Nurawell with an activation pack, you receive a direct 10% cash bonus on their package Business Volume (BV), paid out weekly with no sponsor limits.",
    example: {
      title: "Worked Example (From Official Presentation)",
      step1: "Sponsor Left Member 'A' with Premium Pack (6,300 BV) → Earn 10% = ₹630/-",
      step2: "Sponsor Right Member 'B' with Premium Pack (6,300 BV) → Earn 10% = ₹630/-",
      result: "Total Direct Referral Income: ₹630 + ₹630 = ₹1,260/-"
    },
    keyTakeaway: "Sponsor unlimited direct distributors across left and right teams."
  },
  {
    id: 3,
    number: "#3",
    title: "Matching Bonus",
    shortTitle: "12% Binary Matching",
    percentage: "12% Pair Matching",
    badge: "Core Binary Engine",
    tagline: "12% Matching on matching BV with Lifetime Carry-Forward",
    formula: "Matching Payout = Matched Team Volume (SBV) × 12%",
    summary: "The primary wealth engine of the Nurawell compensation model. As your Left and Right teams generate product orders, you earn 12% on the matched business volume. Unmatched volume is never flushed — it carries forward indefinitely!",
    example: {
      title: "3 Practical Scenarios from Presentation",
      step1: "Scenario 1 (Balanced Match): Left 6,300 BV : Right 6,300 BV → 12% of 6,300 = ₹756/- (Combined with Referral = ₹2,016/-)",
      step2: "Scenario 2 (Carry Forward): Left 1,00,000 SBV : Right 50,000 SBV → 12% on 50,000 = ₹6,000/- payout. Remaining 50,000 SBV carries forward on Left!",
      result: "Scenario 3 (Multi-Leg): Matched with B (50k) = ₹6,000 + Matched with C (20k) = ₹2,400 → Total Payout: ₹8,400/- (30k SBV Carry Forward)"
    },
    keyTakeaway: "12% matching with carry-forward means zero lost effort for hard-working leaders."
  },
  {
    id: 4,
    number: "#4",
    title: "Single Leg Bonus",
    shortTitle: "Single Leg 10%",
    percentage: "10% Upline Match",
    badge: "Unique Spillover Protection",
    tagline: "Earn 10% when your upline's volume (UBV) matches your sponsored team (SBV)",
    formula: "Single Leg Payout = Matched (UBV : SBV) × 10%",
    summary: "An industry-first safety net! Even if one of your personal legs is developing faster than the other, Nurawell pairs your active sponsored business volume (SBV) against your Upline's volume (UBV) at a 10% payout.",
    example: {
      title: "Worked Example (From Slide 17)",
      step1: "Upline Team Volume (UBV): 2,00,000 BV",
      step2: "Your Sponsored Team Volume (SBV): 1,00,000 BV",
      result: "Total Pair Match: 1,00,000 BV → Earn 10% = ₹10,000/- Direct Payout!"
    },
    keyTakeaway: "Monetize upline momentum and spillover without losing sleep over uneven legs."
  },
  {
    id: 5,
    number: "#5",
    title: "Team Support Bonus",
    shortTitle: "50% Team Support",
    percentage: "50% on Directs' Income",
    badge: "Massive Leadership Leverage",
    tagline: "Earn a staggering 50% matching on the weekly matching bonus of ALL direct sponsors",
    formula: "Team Support = Sum of (Each Direct Sponsor's Weekly Matching Bonus × 50%)",
    summary: "Help your team win and get rewarded exponentially. You receive 50% of the weekly matching earnings generated by all your personally sponsored distributors, with weekly caps determined by your activation pack.",
    example: {
      title: "Worked Example (From Slide 18)",
      step1: "Direct A earns ₹1,000 matching → You get 50% = ₹500/-",
      step2: "Direct B (₹5k) → ₹2,500 | Direct C (₹10k) → ₹5,000 | Direct D (₹20k) → ₹10,000 | Direct E (₹50k) → ₹25,000",
      result: "Total Weekly Team Support Payout = ₹43,000/- in your bank!"
    },
    keyTakeaway: "Weekly Caps per leg: Personal (₹25,000) | Plus (₹50,000) | Premium (₹1,00,000)."
  },
  {
    id: 6,
    number: "#6",
    title: "Upline Support Bonus",
    shortTitle: "10% Upline Support",
    percentage: "10% Upline Matching",
    badge: "Premium Pack Exclusive",
    tagline: "Earn 10% tied to your Upline's weekly matching income with 2-level compression",
    formula: "Upline Bonus = Upline Weekly Matching Income × 10%",
    summary: "Exclusive to Premium Pack members. When you match your upline's rank (Silver Rank matching income ₹50,000), you earn a 10% bonus on their weekly matching income via a 2-level compression architecture.",
    example: {
      title: "Worked Example (From Slide 19)",
      step1: "Your Upline achieves weekly matching income of ₹20,000/-",
      step2: "You are active with Premium Pack and meet rank qualification",
      result: "Earn 10% = ₹2,000/- weekly Upline Support Bonus directly!"
    },
    keyTakeaway: "Earn from above you as well as below you — true two-way alignment."
  },
  {
    id: 7,
    number: "#7",
    title: "Team Repurchase Bonus",
    shortTitle: "12% Team Repurchase",
    percentage: "12% Monthly Recurring",
    badge: "Passive Residual Income",
    tagline: "12% matching bonus on weekly repeat product orders across your team",
    formula: "Team Repurchase Payout = Matched Repeat BV × 12%",
    summary: "As satisfied customers and distributors reorder the Vitamin D3 + K2-7 Oral Spray every month, their repeat orders accumulate into repurchase BV, paying you a recurring 12% matching bonus every single week.",
    example: {
      title: "Worked Example (From Slide 20)",
      step1: "Team A, B, C, D, E place monthly repeat health replenishment orders",
      step2: "Total team repeat repurchase volume is matched across binary legs",
      result: "Receive 12% continuous residual matching payout week after week!"
    },
    keyTakeaway: "Build a true recurring royalty that pays you long after initial activation."
  },
  {
    id: 8,
    number: "#8",
    title: "Self Repurchase Bonus",
    shortTitle: "12% Self Repurchase",
    percentage: "12% Self Match",
    badge: "Personal Order Matching",
    tagline: "Match your own personal repurchase order with your team's carry-forward volume",
    formula: "Self Repurchase Payout = Self Repurchase BV × 12%",
    summary: "Why should only team orders earn bonuses? When you buy your own personal health sprays, your personal order volume (SBV) is matched against your team's carry-forward volume to pay you 12% back in cash!",
    example: {
      title: "Worked Example (From Slide 21)",
      step1: "You purchase 5,000 SBV of products for personal and family use",
      step2: "Your team has 1,00,000 SBV Carry Forward volume on one leg",
      result: "SBV Match (5,000) × 12% = ₹600/- cash payout directly on your own purchase!"
    },
    keyTakeaway: "Get paid 12% cash back whenever you purchase for yourself."
  },
  {
    id: 9,
    number: "#9",
    title: "Fortune Bonus",
    shortTitle: "Fortune Fast-Track",
    percentage: "100% Value Back",
    badge: "1st Week Fast-Track Cash",
    tagline: "Sponsor 3 Directs in your first week and get 100% of your ₹9,900 back in products",
    formula: "Fortune Payout = ₹9,900 Product Credit + ₹1,890 Referral + ₹756 Matching = ₹12,546",
    summary: "Launch with hyper-speed! If you introduce 3 Direct Sponsors with Premium Pack (₹9,900) within 7 days of activation, Nurawell refunds your entire ₹9,900 in high-value product packages, on top of your normal referral & matching income.",
    example: {
      title: "Worked Example (From Slide 22)",
      step1: "Introduce Directs A, B, and C with Premium Pack (6,300 BV each) in Week 1",
      step2: "Total Referral Bonus = ₹630 × 3 = ₹1,890/- | Binary Matching Bonus = ₹756/-",
      result: "Get Back ₹9,900 in Products + ₹2,646 Cash = Total Payout Value: ₹12,546/-!"
    },
    keyTakeaway: "Recoup more than 125% of your initial investment in your very first 7 days."
  },
  {
    id: 10,
    number: "#10",
    title: "Birthday Bonus",
    shortTitle: "₹1,000 Birthday Bonus",
    percentage: "₹1,000 Annual Credit",
    badge: "Annual Celebration Gift",
    tagline: "₹1,000 transferred to your e-wallet every year on your special day",
    formula: "Birthday Gift = ₹1,000 credited automatically to distributor E-Wallet",
    summary: "Nurawell celebrates you as family! Every active distributor with Associate Rank and above receives an annual ₹1,000 cash credit deposited directly into their distributor e-wallet on their birthday.",
    example: {
      title: "Qualification Rule (From Slide 23)",
      step1: "Attain Associate Rank (1st Rank, ₹2,000 binary income) or above",
      step2: "Maintain an active distributor KYC status",
      result: "Company automatically transfers ₹1,000/- to your E-Wallet every year on your birthday!"
    },
    keyTakeaway: "A yearly token of company gratitude and festive celebration."
  }
];

export const PAYOUT_TERMS = {
  payoutFrequency: "Weekly Payout System",
  cutoffDay: "Every Friday (11:59 PM)",
  payoutDay: "Every Monday (Direct NEFT/Bank Transfer)",
  taxDeduction: "2% TDS as per Govt of India Income Tax Regulations",
  kycRequirement: "Accurate Bank & PAN details required for smooth weekly disbursals.",
  training: "Conducted by Company Certified Master Trainers & Industry Leaders"
};
