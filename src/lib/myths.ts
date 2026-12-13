import type { Bi } from "./types";

export interface Myth {
  id: string;
  verdict: "myth" | "partly";
  q: Bi;
  a: Bi;
  face: string;
  sources: { label: string; url?: string }[];
  articleSlug?: string;
}

/** Kannada wording below is a first draft — have a native Kannada editor review before launch. */
export const MYTHS: Myth[] = [
  {
    id: "sleep-after-eating", verdict: "partly", face: "/hosts/girl-face-sleepy.webp",
    q: { en: "Is sleeping immediately after eating harmful?", kn: "ಊಟ ಮಾಡಿದ ತಕ್ಷಣ ಮಲಗುವುದು ಹಾನಿಕರವೇ?" },
    a: {
      en: "For most healthy people a post-meal nap isn't dangerous. But lying flat soon after a big meal can bring on heartburn or acid reflux — especially if you already get it. If that's you, leave a few hours between your last meal and bedtime and talk to a doctor if it keeps happening.",
      kn: "ಆರೋಗ್ಯವಂತ ಹೆಚ್ಚಿನವರಿಗೆ ಊಟದ ನಂತರ ಸ್ವಲ್ಪ ಹೊತ್ತು ಮಲಗುವುದು ಅಪಾಯಕಾರಿ ಅಲ್ಲ. ಆದರೆ ದೊಡ್ಡ ಊಟದ ತಕ್ಷಣ ಚಪ್ಪಟೆಯಾಗಿ ಮಲಗಿದರೆ ಎದೆಯುರಿ ಅಥವಾ ಆಮ್ಲ ಹಿಮ್ಮುಖ ಹರಿವು ಹೆಚ್ಚಬಹುದು. ನಿಮಗೆ ಈ ತೊಂದರೆ ಇದ್ದರೆ ಕೊನೆಯ ಊಟ ಮತ್ತು ಮಲಗುವ ಸಮಯದ ನಡುವೆ ಕೆಲವು ಗಂಟೆಗಳ ಅಂತರ ಇರಲಿ; ಪದೇ ಪದೇ ಆದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
    },
    sources: [{ label: "NHS — Heartburn and acid reflux", url: "https://www.nhs.uk/conditions/heartburn-and-acid-reflux/" }],
  },
  {
    id: "antibiotics-cold", verdict: "myth", face: "/hosts/pinni-face-cough.webp", articleSlug: "do-antibiotics-cure-the-common-cold",
    q: { en: "Do antibiotics cure the common cold?", kn: "ಆಂಟಿಬಯಾಟಿಕ್ ನೆಗಡಿಯನ್ನು ಗುಣಪಡಿಸುತ್ತದೆಯೇ?" },
    a: {
      en: "No. Colds are caused by viruses, and antibiotics only work on bacteria. Taking them for a cold won't help — it can cause side effects and adds to antibiotic resistance.",
      kn: "ಇಲ್ಲ. ನೆಗಡಿ ವೈರಸ್‌ನಿಂದ ಬರುತ್ತದೆ; ಆಂಟಿಬಯಾಟಿಕ್‌ಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಮೇಲೆ ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ನೆಗಡಿಗೆ ಅವುಗಳನ್ನು ತೆಗೆದುಕೊಂಡರೆ ಲಾಭವಿಲ್ಲ — ಅಡ್ಡಪರಿಣಾಮ ಬರಬಹುದು ಮತ್ತು ಪ್ರತಿಜೀವಕ ನಿರೋಧಕತೆ ಹೆಚ್ಚುತ್ತದೆ.",
    },
    sources: [
      { label: "CDC — Antibiotic use and stewardship", url: "https://www.cdc.gov/antibiotic-use/" },
      { label: "NHS — Common cold", url: "https://www.nhs.uk/conditions/common-cold/" },
    ],
  },
  {
    id: "knuckles", verdict: "myth", face: "/hosts/male-face-curious.webp",
    q: { en: "Is cracking your knuckles dangerous?", kn: "ಬೆರಳು ಸಿಡಿಸುವುದು ಅಪಾಯಕಾರಿಯೇ?" },
    a: {
      en: "Studies haven't found that habitual knuckle-cracking causes arthritis. The pop is thought to come from gas bubbles in the joint fluid. If cracking is painful, or the joint swells, get it checked.",
      kn: "ಬೆರಳು ಸಿಡಿಸುವ ಅಭ್ಯಾಸದಿಂದ ಸಂಧಿವಾತ ಬರುತ್ತದೆ ಎಂಬುದಕ್ಕೆ ಅಧ್ಯಯನಗಳಲ್ಲಿ ಸಾಕ್ಷ್ಯ ಸಿಕ್ಕಿಲ್ಲ. ಆ ಶಬ್ದ ಕೀಲಿನ ದ್ರವದಲ್ಲಿನ ಗಾಳಿಯ ಗುಳ್ಳೆಗಳಿಂದ ಬರುತ್ತದೆ ಎಂದು ಭಾವಿಸಲಾಗಿದೆ. ಸಿಡಿಸುವಾಗ ನೋವಾದರೆ ಅಥವಾ ಕೀಲು ಊದಿಕೊಂಡರೆ ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ.",
    },
    sources: [
      { label: "Unger DL. Does knuckle cracking lead to arthritis of the fingers? Arthritis & Rheumatism, 1998;41(5):949–950" },
      { label: "DeWeber K et al. Knuckle cracking and hand osteoarthritis. J Am Board Fam Med, 2011;24(2):169–174" },
    ],
  },
  {
    id: "cold-water-exercise", verdict: "myth", face: "/hosts/male-face-helpful.webp",
    q: { en: "Does cold water after exercise damage your heart?", kn: "ವ್ಯಾಯಾಮದ ನಂತರ ತಣ್ಣೀರು ಕುಡಿದರೆ ಹೃದಯಕ್ಕೆ ಹಾನಿಯಾಗುತ್ತದೆಯೇ?" },
    a: {
      en: "There's no good evidence that drinking cold water harms a healthy heart. Cooler drinks are often more pleasant, which helps people drink enough. Sip steadily rather than gulping. Chest pain, dizziness or unusual breathlessness during exercise needs medical attention whatever you drink.",
      kn: "ಆರೋಗ್ಯವಂತರ ಹೃದಯಕ್ಕೆ ತಣ್ಣೀರು ಕುಡಿಯುವುದು ಹಾನಿ ಮಾಡುತ್ತದೆ ಎಂಬುದಕ್ಕೆ ಉತ್ತಮ ಸಾಕ್ಷ್ಯವಿಲ್ಲ. ತಂಪಾದ ಪಾನೀಯ ಕುಡಿಯಲು ಹಿತವಾಗಿರುವುದರಿಂದ ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಲು ಸಹಾಯವಾಗುತ್ತದೆ. ಒಂದೇ ಬಾರಿ ಗಟಗಟ ಕುಡಿಯದೆ ನಿಧಾನವಾಗಿ ಕುಡಿಯಿರಿ. ವ್ಯಾಯಾಮದ ವೇಳೆ ಎದೆನೋವು, ತಲೆತಿರುಗುವಿಕೆ ಅಥವಾ ಅಸಾಮಾನ್ಯ ಉಸಿರುಗಟ್ಟುವಿಕೆ ಇದ್ದರೆ ಏನು ಕುಡಿದರೂ ವೈದ್ಯಕೀಯ ಗಮನ ಬೇಕು.",
    },
    sources: [{ label: "Sawka MN et al. ACSM position stand: Exercise and fluid replacement. Med Sci Sports Exerc, 2007;39(2):377–390" }],
  },
];
