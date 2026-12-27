import { CitySEOContent } from "./data/cityContent";

export const metaTitles = [
  "Call Girl in (City) | Active (City) Companions & Numbers",
  "Call girl (City) | Independent (City) Companions",
  "Verified Call Girl in (City) | Local Companions (City) 24/7",
  "Call girl (City) | Direct (City) Companion Directory 24/7",
  "Top (City) Companions | Independent Call girl (City) 24/7",
  "Genuine (City) Call Girl Number | Direct Contact",
  "(City) Call Girls | Verified Independent Escorts & Direct Contact",
  "Independent Call Girl in (City) | VIP Companions 24/7",
  "Top Call Girl Service in (City) | Active Photos & Direct Contact",
  "Hire Call Girl (City) | Direct (City) Call Girl Number",
  "(City) Escort Service | Verified Independent Call Girls (City)",
  "College Call Girls in (City) | Direct Contact 24/7",
  "VIP Independent Call Girl (City) | Safe Hotel & Outcall Delivery",
  "Verified (City) Call Girls Number | Independent Escorts",
  "Top Rated Call Girl in (City) | Direct Model Contact (No Advance)",
  "(City) Call Girl Contact Number | 24/7 Independent Escorts",
  "Exclusive Call Girls in (City) | Verified Female Escort Service",
  "Russian & Model Call Girl in (City) | VIP Escort Service",
  "Browse Call Girl (City) | Active (City) Numbers & Photos",
  "24/7 Call Girl in (City) | Genuine Independent Companion",
  "Housewife & College Call Girls (City) | Direct Phone Contact",
  "Discreet Call Girl Service in (City) | Verified Escorts",
  "(City) Female Escorts | Top Rated Call Girl in (City) 24/7",
  "Authentic Call Girl in (City) | Active Photo Profiles",
  "Premium Escort Service (City) | Independent Call Girls (City)"
];

export const metaDescriptions = [
  "Looking for a Call Girl in (City)? Connect with verified (City) call girl profiles. Independent companions with privacy and direct contact.",
  "Browse independent Call Girl in (City) listings. Real photos of companions with direct contact and zero advance payment.",
  "Explore verified (City) Escort service. Connect with local independent Call girl (City) companions. Genuine profiles, pay after meeting.",
  "Top-rated Escort service (City) with verified Call Girl in (City). Direct (City) call girl number, no upfront fees, safe hotel & doorstep meetings 24/7.",
  "Book verified Call girl (City) models. Reach out via (City) call girl number for a memorable companion experience. Safe (City) Escort service with zero advance.",
  "Find active Call Girls in (City) with verified (City) Call Girl Number. Independent college models and VIP escorts with zero upfront charge.",
  "Looking for top Call Girl service in (City)? Direct phone contact with verified independent escorts. Strictly zero advance booking with complete privacy.",
  "Browse active Call Girl in (City) profiles with genuine photos. Connect via direct phone or call for safe hotel and doorstep outcalls across (City).",
  "Get direct (City) call girl number without agency middlemen. Verified female companions, college models, and Russian escorts 24/7.",
  "Connect with independent Call Girls in (City). Active photos, direct phone contact, transparent rates, zero advance fees. Safe in-person companion booking across (City).",
  "Verified (City) Escort service offering independent companions. Direct phone contact, private hotel room outcalls in (City).",
  "Discover elite Call Girl in (City) with verified contact details. Discreet companionship for corporate travelers and gentlemen. Pay cash after meeting.",
  "Browse high-class Call Girls in (City) with direct contact. Genuine college girls, mature housewives, and VIP models with zero advance payment.",
  "Top independent Escort service (City). Get authentic (City) Call Girl Number for prompt 30-minute outcall service across all major hotel zones.",
  "Hire verified Call Girl in (City). Authentic photos, active contact details, flexible incall and outcall meetings.",
  "Find reliable Call Girl service in (City) available 24/7. Connect directly via call or message for dinner dates, night stays, and private sessions.",
  "Explore genuine Call Girls in (City) on CallGirl4U. Direct mobile contact for self-managed female companions. Complete privacy and zero-deposit policy.",
  "Instant access to verified (City) call girl numbers. High-profile models and independent escorts ready for private dates.",
  "Looking for trusted female escorts in (City)? Browse verified profiles with real pictures and direct contact. Pay cash upon companion arrival.",
  "Premier directory for Call Girls in (City). Choose independent college companions and VIP models with direct phone access and transparent cash payment.",
  "Verified independent Call Girl in (City) directory. Zero middleman commission, direct calling, and safe hotel doorstep delivery across (City).",
  "Book verified female companions in (City) today. High-quality profiles with real photos, direct mobile number, with no advance fee.",
  "Find top-tier Escort service in (City) with genuine independent call girls. Connect directly for discreet incall and outcall meetings.",
  "Direct (City) Call Girl Contact Number directory. Genuine verified companions ready for 24/7 hotel outcall service across (City) with zero advance.",
  "Elite independent Call Girls in (City). Browse real companion photos, get direct numbers without agency markup, and settle payment in cash on arrival."
];

/**
 * Returns a deterministic SEO template based on the city name
 */
export function getCitySeo(city: string) {
  const hash = getCityHash(city);
  
  const titleIndex = hash % metaTitles.length;
  const descIndex = (hash + 7) % metaDescriptions.length;
  
  const cityName = city.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  
  return {
    title: metaTitles[titleIndex].replace(/\(City\)/g, cityName),
    description: metaDescriptions[descIndex].replace(/\(City\)/g, cityName)
  };
}

export function getCityHash(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function parseSpintax(text: string, seed: number): string {
  let currentSeed = seed;
  function nextRandom(): number {
    const x = Math.sin(currentSeed++) * 10000;
    return x - Math.floor(x);
  }
  
  const regex = /\{([^{}]+)\}/g;
  let spun = text;
  while (regex.test(spun)) {
    spun = spun.replace(regex, (match, choicesStr) => {
      const choices = choicesStr.split('|');
      const index = Math.floor(nextRandom() * choices.length);
      return choices[index];
    });
  }
  return spun;
}

/**
 * Safely bolds city/state SEO keyword phrases in HTML body strings without breaking tags or double-wrapping <strong>.
 */
export function highlightCityKeywords(
  html: string,
  locationName: string,
  category: "call-girls" | "call-boys" | "massage" = "call-girls"
): string {
  if (!html || !locationName) return html;
  const esc = locationName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const phrasesByCat: Record<string, string[]> = {
    "call-girls": [
      `Cheap Call Girls in ${esc}`,
      `Independent Call Girls in ${esc}`,
      `High Profile Call Girls in ${esc}`,
      `Local Call Girls in ${esc}`,
      `Call Girls in ${esc}`,
      `Call Girl in ${esc}`,
      `${esc} Call Girl WhatsApp Number`,
      `${esc} Call Girls Number`,
      `${esc} Call Girls`,
      `${esc} Call Girl`,
      `Escort Service in ${esc}`,
      `${esc} Escort Service`,
      `Escorts in ${esc}`,
      `${esc} Escorts`,
    ],
    "call-boys": [
      `Call Boys in ${esc}`,
      `Call Boy in ${esc}`,
      `${esc} Call Boys`,
      `${esc} Call Boy`,
      `Male Escort Service in ${esc}`,
      `Male Escorts in ${esc}`,
      `${esc} Male Escorts`,
      `Call Boy Service in ${esc}`,
    ],
    massage: [
      `Full Body Massage in ${esc}`,
      `Body Massage in ${esc}`,
      `Massage Service in ${esc}`,
      `${esc} Massage Service`,
      `Female to Male Massage ${esc}`,
      `B2B Massage in ${esc}`,
      `Massage in ${esc}`,
    ],
  };

  const pattern = new RegExp(`(${phrasesByCat[category].join("|")})`, "gi");
  const parts = html.split(/(<[^>]+>)/g);
  let strongDepth = 0;

  return parts
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<(strong|b)(\s|>)/i.test(part)) strongDepth++;
        else if (/^<\/(strong|b)>/i.test(part)) strongDepth = Math.max(0, strongDepth - 1);
        return part;
      }
      if (strongDepth > 0) return part;
      return part.replace(pattern, '<strong class="font-bold">$1</strong>');
    })
    .join("");
}

export function getDefaultSeoData(cityName: string, state: string): CitySEOContent {
  const hash = getCityHash(cityName) + 31;
  
  const titleIndex = hash % metaTitles.length;
  const descIndex = (hash + 11) % metaDescriptions.length;

  const metaTitleTemplate = metaTitles[titleIndex].replace(/\(City\)/g, cityName);
  const metaDescriptionTemplate = metaDescriptions[descIndex].replace(/\(City\)/g, cityName);

  const metaKeywordsTemplate = `${cityName} Call Girls, Call Girl in ${cityName}, ${cityName} Call Girls Number, ${cityName} Call Girl WhatsApp Number, Cheap Call Girls in ${cityName}, Independent Call Girls in ${cityName}, High Profile Call Girls in ${cityName}, Local Call Girls in ${cityName}, Escort Service in ${cityName}, ${cityName} Female Escorts`;

  const h1Options = [
    `Call Girls in ${cityName} | Verified Independent Companions`,
    `Independent Call Girls in ${cityName} | Direct Contact Numbers`,
    `${cityName} Call Girls | Real Photos & Direct Booking`,
    `Trusted Call Girl Service in ${cityName} | Verified Profiles`,
    `Verified Escort Directory in ${cityName} | 24/7 Companions`
  ];
  const h1Template = h1Options[hash % h1Options.length];

  const heroSubtextTemplate = `{Browse|Explore|Discover|Find|Connect with} {verified|authentic|trusted|top-rated|genuine} independent <strong class="font-bold">Call Girls in ${cityName}</strong> {with direct|offering instant|providing active} phone numbers. {Our updated directory features|Explore genuine listings of|Choose from active profiles of} college companions, mature housewives, and VIP models available for incall and outcall meetings across ${state}. {Every booking follows a strict|We strictly maintain a|Enjoy complete peace of mind with our} <strong class="font-bold">zero advance payment</strong> policy.`;

  const introHeadingOptions = [
    `Verified Independent Call Girls in ${cityName}`,
    `Trusted Escort & Companion Directory in ${cityName}`,
    `Authentic Call Girl Profiles in ${cityName}`,
    `Private & Discreet Companion Service in ${cityName}`
  ];
  const introHeadingTemplate = introHeadingOptions[hash % introHeadingOptions.length];

  const introTemplate = `<p class="mb-4">{Welcome to the updated directory for|Explore our trusted platform for|Discover genuine listings of|Connect directly with verified} <strong class="font-bold">Call Girls in ${cityName}</strong>, {designed for gentlemen seeking discreet and reliable companionship|offering private and memorable companion experiences|delivering authentic dating arrangements with complete privacy}. {Whether you are visiting ${cityName} for business travel|If you are staying in ${cityName} for work or leisure|As a local resident looking for quality company}, {our portal connects you directly with|you can instantly reach|our directory gives you direct access to} verified <strong class="font-bold">${cityName} Call Girls</strong>. {All profiles are self-managed by independent advertisers|Every listing features direct contact details|Communication stays direct without middlemen} with clear rates and real photos.</p>
<p class="mb-4">{We follow a strict pay-after-meeting policy.|Payment transparency and client safety come first.|All bookings operate on direct in-person settlement.} {Never transfer any|Clients should avoid sending|Do not pay any} booking fee, registration charge, or security deposit online. Service charges are settled strictly face-to-face {after meeting your companion at your hotel or residence|upon arrival and verification at your chosen venue} in ${cityName}. {From business hotels in central hubs to private residential outcalls|Across all major neighborhoods and hotel zones in ${cityName}}, {independent companions provide warmth, discretion, and tailored company|providers ensure privacy and an unforgettable evening} around your schedule.</p>`;

  const whyChooseHeadingTemplate = `Why Choose Call Girls in ${cityName} | ${cityName} Call Girls`;

  const whyChooseTemplate = `<p class="mb-4">{Finding trustworthy companion services requires privacy, safety, and authenticity.|Selecting a reliable escort directory demands complete transparency, safety, and direct communication.|When seeking companionship in ${cityName}, your safety, discretion, and peace of mind come first.} {Here is why gentlemen choose our|Explore why clients rely on our|Gentlemen and travelers trust our} directory for <strong class="font-bold">Call Girls in ${cityName}</strong>:</p>
<ul class="list-disc pl-5 space-y-3 mb-6">
  <li><strong>Verified Profiles:</strong> {Manual review of listings to ensure|Every ad undergoes verification for|Thorough screening to confirm} authentic photographs, accurate bio details, and active <strong class="font-bold">${cityName} Call Girls Number</strong>.</li>
  <li><strong>Pay After Meeting:</strong> {Complete financial safety with zero prepayment risks.|Total protection against online deposit frauds.|Zero upfront charges.} You pay only after meeting your companion in person.</li>
  <li><strong>Direct Provider Access:</strong> Connect directly via phone or call {without agency middlemen|bypassing agency markups|with zero middleman commissions}.</li>
  <li><strong>Complete Anonymity & Zero-Log Privacy:</strong> {We do not require user sign-ups|No registration needed|No account creation}, nor do we store browsing logs or retain personal data. Your privacy in ${cityName} is fully protected.</li>
  <li><strong>Flexible In-Call & Out-Call Options:</strong> {Whether you prefer outcall service to 3-star, 4-star, or 5-star hotels|Prompt hotel doorstep outcalls across major hotel zones} in ${cityName} or private incall venues, providers accommodate your needs.</li>
</ul>`;

  const typesHeadingTemplate = `Popular ${cityName} Call Girls & Escort Service in ${cityName}`;

  const typesTemplate = `<div class="space-y-6 mb-8">
  <div>
    <h3 class="text-xl font-bold text-gray-900 mb-2">College Call Girls in ${cityName} (18+ Only)</h3>
    <p class="text-gray-700 leading-relaxed mb-2"><strong class="font-bold">College Call Girls in ${cityName}</strong> {are immensely popular among clients who value|cater to gentlemen seeking|are chosen by clients wanting} youthful energy, contemporary mindsets, and open conversations. These companions are strictly 18+ adult students, well-educated, stylishly groomed, and socially confident. They are ideal for casual dates, coffee hangouts, dinner evenings, or weekend trips across ${cityName}.</p>
    <p class="text-gray-700 leading-relaxed">{Fluent in Hindi and English|Well-spoken and charming|Articulate and friendly}, college escorts bring a cheerful and refreshing presence that makes conversation effortless, blending naturally into upscale hotel lounges or quiet personal dates.</p>
  </div>

  <div>
    <h3 class="text-xl font-bold text-gray-900 mb-2">Mature Housewife Call Girls in ${cityName}</h3>
    <p class="text-gray-700 leading-relaxed mb-2"><strong class="font-bold">Housewife Call Girls in ${cityName}</strong> {are cherished for their emotional maturity|offer remarkable warmth|provide calm understanding}, patience, and understanding of personal companionship. Bringing real-life experience and a nurturing approach, mature escorts offer a relaxed, judgment-free environment where you can unwind without pressure.</p>
    <p class="text-gray-700 leading-relaxed">{Many mature companions are attentive|Respectful of personal boundaries|Valuing privacy and quiet comfort}, providing heartfelt conversation and a peaceful Girlfriend Experience (GFE) for clients seeking comfort and discretion.</p>
  </div>

  <div>
    <h3 class="text-xl font-bold text-gray-900 mb-2">VIP & Model Call Girls in ${cityName}</h3>
    <p class="text-gray-700 leading-relaxed mb-2"><strong class="font-bold">Model Call Girls in ${cityName}</strong> {cater to distinguished gentlemen who desire|are tailored for clients seeking|deliver elite presentation for those wanting} high-class poise, glamour, and exceptional presentation. Featuring polished grooming, elegant styling, and charming social etiquette, these models enhance any luxury setting.</p>
    <p class="text-gray-700 leading-relaxed">{Whether accompanying you to high-end hotel dinners|Ideal for corporate galas|Perfect for luxury resort vacations}, private celebrations, or luxury weekend stays in ${cityName}, VIP companions ensure you feel confident and distinguished.</p>
  </div>

  <div>
    <h3 class="text-xl font-bold text-gray-900 mb-2">Russian & International Escorts in ${cityName}</h3>
    <p class="text-gray-700 leading-relaxed mb-2"><strong class="font-bold">Russian Escorts in ${cityName}</strong> {offer an exclusive international companion experience|deliver a world-class luxury date|provide exotic global charm}. Known for their striking beauty, poised confidence, and global charm, international escorts bring a unique cultural flair to premium dates in ${cityName}.</p>
    <p class="text-gray-700 leading-relaxed">{Well-traveled and open-minded|Sophisticated and glamorous|Polished and discreet}, foreign companions are comfortable in 5-star hotel suites and luxury venues across ${state}.</p>
  </div>

  <div>
    <h3 class="text-xl font-bold text-gray-900 mb-2">Independent Call Girls in ${cityName}</h3>
    <p class="text-gray-700 leading-relaxed"><strong class="font-bold">Independent Call Girls in ${cityName}</strong> manage their own schedules, ensuring direct, transparent, and flexible communication. By accessing direct <strong class="font-bold">${cityName} Call Girls Number</strong>, you enjoy customized date arrangements, clear rate discussions, and genuine personal attention without middleman interference.</p>
  </div>
</div>`;

  const bookingHeadingTemplate = `How to Book Call Girls in ${cityName} | Step-by-Step Guide`;

  const bookingStepsTemplate = `<p class="mb-4">{Booking a verified companion in ${cityName} is simple, safe, and transparent:|Follow these 5 easy steps for a secure companion date in ${cityName}:}</p>
<ol class="list-decimal pl-5 space-y-3 mb-6">
  <li><strong>Browse Verified Listings:</strong> Explore active companion profiles in ${cityName}, reviewing real photos, category details, and service offerings.</li>
  <li><strong>Direct Contact:</strong> Click on the verified <strong class="font-bold">${cityName} Call Girls Number</strong> on the listing card to connect without middleman intervention.</li>
  <li><strong>Confirm Date Details:</strong> Discuss meeting duration, preferred venue (hotel outcall or home delivery in ${cityName}), and agreed service charges.</li>
  <li><strong>Zero Advance Payment:</strong> Never send online money, registration fees, or card charges beforehand. Our directory operates strictly on direct in-person payment.</li>
  <li><strong>Meet & Pay in Cash:</strong> Meet your companion in a secure environment, verify her identity, and settle payment in cash upon arrival.</li>
</ol>`;

  const areasHeadingTemplate = `Escort Service in ${cityName} | Local Area Coverage`;

  const areasTemplate = `<p class="mb-4">Our directory covers all prime commercial districts, residential sectors, hotel hubs, and transport centers throughout <strong class="font-bold">${cityName}</strong> and surrounding regions of ${state}. Whether staying at a 3-star business hotel, a 5-star luxury resort, or a private residence, independent companions offer prompt and discreet outcall doorstep service.</p>
<p class="mb-4">Companions are familiar with key localities across <strong class="font-bold">${cityName}</strong>, ensuring punctual arrival and smooth meeting coordination. Always share accurate location details directly with your companion via <strong class="font-bold">${cityName} Call Girls Number</strong> for seamless service.</p>`;

  const rateHeadingTemplate = `Call Girls in ${cityName} Rates & Pricing Guide`;

  const rateIntroTemplate = `Companions in <strong class="font-bold">${cityName}</strong> offer transparent pricing structures based on category, duration, and service type. Below is an estimated pricing guide for reference:`;

  const privacyHeadingTemplate = `Discreet Escort Service in ${cityName} | Privacy & Zero-Log Standards`;

  const privacyTemplate = `<p class="mb-4">We prioritize your anonymity above all else. Our portal runs on a zero-log infrastructure: we do not require user account registration, track IP browsing histories, or store personal communication records.</p>
<p class="mb-4">By settling payments directly upon meeting in <strong class="font-bold">${cityName}</strong>, bank statement trails and credit card records are completely eliminated, granting total discretion and peace of mind for both clients and independent companions.</p>`;

  const faqHeadingTemplate = `Frequently Asked Questions | Call Girls in ${cityName}`;

  const faq1_q = `Are call girl profiles in ${cityName} genuine and verified?`;
  const faq1_a = `Yes. Profiles published on our directory undergo manual screening to verify photo authenticity and active phone/<strong class="font-bold">${cityName} Call Girls Number</strong> details. Suspicious listings can be reported immediately using the 'Report Profile' option.`;

  const faq2_q = `Is advance payment or registration fee required in ${cityName}?`;
  const faq2_a = `No, absolutely not. We enforce a strict zero advance policy. Never transfer money, travel charges, or security card fees online in advance. Pay only in cash after meeting your companion in person.`;

  const faq3_q = `What companion categories can I find in ${cityName}?`;
  const faq3_a = `Our directory features independent college girls (18+), mature housewives, high-profile models, Russian escorts, and VIP companions across ${cityName}.`;

  const faq4_q = `Are outcall services available to hotels in ${cityName}?`;
  const faq4_a = `Yes, independent companions provide prompt outcall services to major hotels, guest houses, and private residences throughout ${cityName} and surrounding areas.`;

  const hinglishTemplate = `<p class="mb-4"><strong>${cityName} Call Girl Directory Guidelines:</strong> Agar aap ${cityName} me verified independent companions dhoondh rahe hain, toh CallGirl4U aapko direct <strong class="font-bold">${cityName} Call Girls Number</strong> provide karta hai bina kisi agency ya middleman ke.</p>

<p class="mb-4">Hamare portal par <strong class="font-bold">College Call Girls in ${cityName}</strong>, <strong class="font-bold">Housewife Call Girls in ${cityName}</strong>, <strong class="font-bold">Model Call Girls in ${cityName}</strong>, aur <strong class="font-bold">Russian Escorts in ${cityName}</strong> ki rich categories available hain. Aap direct profile par number par call karke companion se chat aur timing confirm kar sakte hain.</p>

<p class="mb-4"><strong>Important Anti-Scam Notice:</strong> Internet par kisi bhi person ko booking fee, medical card fee, ya transport charges ke naam par advance online payment na karein. Hamesha face-to-face milne ke baad hi payment karein.</p>

<p class="mb-4">${cityName} ke sabhi main areas aur top hotels me outcall doorstep service available hai. Profile select kijiye aur direct <strong class="font-bold">${cityName} Call Girls Number</strong> par call karke companion se connect kijiye.</p>`;

  return {
    metaTitle: parseSpintax(metaTitleTemplate, hash),
    metaDescription: parseSpintax(metaDescriptionTemplate, hash),
    metaKeywords: parseSpintax(metaKeywordsTemplate, hash),
    h1: parseSpintax(h1Template, hash),
    heroSubtext: highlightCityKeywords(parseSpintax(heroSubtextTemplate, hash), cityName, "call-girls"),
    introHeading: parseSpintax(introHeadingTemplate, hash),
    introText: highlightCityKeywords(parseSpintax(introTemplate, hash), cityName, "call-girls"),
    whyChooseHeading: parseSpintax(whyChooseHeadingTemplate, hash),
    whyChooseText: highlightCityKeywords(parseSpintax(whyChooseTemplate, hash), cityName, "call-girls"),
    typesHeading: parseSpintax(typesHeadingTemplate, hash),
    typesText: highlightCityKeywords(parseSpintax(typesTemplate, hash), cityName, "call-girls"),
    bookingHeading: parseSpintax(bookingHeadingTemplate, hash),
    bookingText: highlightCityKeywords(parseSpintax(bookingStepsTemplate, hash), cityName, "call-girls"),
    areasHeading: parseSpintax(areasHeadingTemplate, hash),
    areasText: highlightCityKeywords(parseSpintax(areasTemplate, hash), cityName, "call-girls"),
    rateHeading: parseSpintax(rateHeadingTemplate, hash),
    rateIntro: highlightCityKeywords(parseSpintax(rateIntroTemplate, hash), cityName, "call-girls"),
    privacyHeading: parseSpintax(privacyHeadingTemplate, hash),
    privacyText: highlightCityKeywords(parseSpintax(privacyTemplate, hash), cityName, "call-girls"),
    faqHeading: parseSpintax(faqHeadingTemplate, hash),
    faqs: [
      { q: parseSpintax(faq1_q, hash), a: highlightCityKeywords(parseSpintax(faq1_a, hash), cityName, "call-girls") },
      { q: parseSpintax(faq2_q, hash), a: highlightCityKeywords(parseSpintax(faq2_a, hash), cityName, "call-girls") },
      { q: parseSpintax(faq3_q, hash), a: highlightCityKeywords(parseSpintax(faq3_a, hash), cityName, "call-girls") },
      { q: parseSpintax(faq4_q, hash), a: highlightCityKeywords(parseSpintax(faq4_a, hash), cityName, "call-girls") }
    ],
    hindiText: highlightCityKeywords(parseSpintax(hinglishTemplate, hash), cityName, "call-girls"),
    profiles: []
  };
}
