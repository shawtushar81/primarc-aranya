export interface FaqItem {
  question: string;
  answer: string;
  pages: Array<"home" | "price" | "rera" | "compare">;
}

export const FAQS: FaqItem[] = [
  {
    question:
      "Are Primarc Aaranya and Primarc Aranya the same project in Kasba, Kolkata?",
    answer:
      "Yes. The project is registered on WBRERA and major property portals as 'Primarc Aaranya', while some architectural briefs and buyer searches spell it 'Primarc Aranya'. Both refer to Primarc Projects' 275-unit G+23 residential development at 31/1 Narayan Chandra Chowdhury Road, Rathtala More, Kasba, Kolkata 700042.",
    pages: ["home", "rera"],
  },
  {
    question:
      "What is the official WBRERA registration number of Primarc Aaranya?",
    answer:
      "Primarc Aaranya is registered with the West Bengal Real Estate Regulatory Authority under registration number WBRERA/P/KOL/2026/005105. Note that some third-party portals mistakenly list a Maharashtra RERA ID (P52000054344) from scraped Mumbai data—always verify using WBRERA/P/KOL/2026/005105 on rera.wb.gov.in.",
    pages: ["home", "rera"],
  },
  {
    question:
      "What apartment configurations and sizes are available at Primarc Aaranya?",
    answer:
      "Primarc Aaranya offers 3 BHK, 3.5 BHK, 4 BHK, 4.5 BHK, and 5 BHK apartments across G+23 floors. Published RERA carpet areas currently show 118.43–122.24 sq. m. (~1,275–1,316 sq. ft.) for 3.5 BHK and 135.83–155.80 sq. m. (~1,462–1,677 sq. ft.) for 4 BHK, with super built-up areas ranging from ~1,870 sq. ft. (3 BHK) up to ~3,500 sq. ft. (5 BHK).",
    pages: ["home", "price"],
  },
  {
    question: "What is the expected possession date for Primarc Aaranya?",
    answer:
      "Primarc Aaranya launched in December 2026 as a single-phase development, with expected possession scheduled for November 2032.",
    pages: ["home", "price", "rera"],
  },
  {
    question:
      "How is Primarc Aaranya different from Primarc Aahana in Kasba?",
    answer:
      "Both are 2026 Kasba launches by Primarc Projects, but they serve different buyer profiles. Primarc Aaranya (WBRERA/P/KOL/2026/005105) is a larger 275-apartment G+23 gated community offering 3 to 5 BHK homes with Nov 2032 possession. Primarc Aahana (WBRERA/P/KOL/2026/004104) is a boutique 1-block project on 0.86 acres with only 30 ultra-low-density 4 to 5.5 BHK units and 2031 expected completion.",
    pages: ["home", "compare"],
  },
  {
    question:
      "How far is Primarc Aaranya from Acropolis Mall and the Metro station?",
    answer:
      "Primarc Aaranya at Rathtala More is approximately 5 minutes from Acropolis Mall on Rashbehari Avenue, ~1.93 km from Hemanta Mukhopadhyay Metro Station (Orange Line at Ruby Crossing), ~2 km from EM Bypass, and ~5 minutes from Ballygunge Junction Railway Station.",
    pages: ["home"],
  },
  {
    question:
      "Why do property portals show different land areas and pin codes for Primarc Aaranya?",
    answer:
      "Because the project is a fresh December 2026 launch, listing aggregators currently have unverified entries—99acres lists 5.25 acres with pin code 700042, while Housing.com lists 9.26 acres and an erroneous pin code (713403). The correct Kolkata pin code for Ward No. 91, Kasba is 700042, and buyers should verify sanctioned land and tower counts directly on the WBRERA portal.",
    pages: ["rera", "price"],
  },
];
