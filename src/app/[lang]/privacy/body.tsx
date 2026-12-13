import type { Lang, Settings } from "@/lib/types";
/** Starter policy reflecting what this build actually does. Have it reviewed by a qualified professional before launch. */
export function Body({ lang, settings }: { lang: Lang; settings: Settings }) {
  const ga = !!settings.ga4Id;
  return lang === "kn" ? (
    <>
      <p><em>ಕೊನೆಯ ನವೀಕರಣ: 2026</em></p>
      <h2>ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ</h2>
      <ul><li><strong>ಸಂಪರ್ಕ ಫಾರ್ಮ್:</strong> ನೀವು ಸಲ್ಲಿಸಿದರೆ ಮಾತ್ರ ನಿಮ್ಮ ಹೆಸರು, ಇಮೇಲ್ ಮತ್ತು ಸಂದೇಶ ಉಳಿಸಲಾಗುತ್ತದೆ, ಉತ್ತರಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ.</li><li><strong>ವಿಶ್ಲೇಷಣೆ:</strong> {ga ? "ಈ ತಾಣ ಗೂಗಲ್ ಅನಾಲಿಟಿಕ್ಸ್ (GA4) ಬಳಸುತ್ತದೆ; ಇದು ಕುಕೀಗಳನ್ನು ಬಳಸಬಹುದು." : "ಪ್ರಸ್ತುತ ಯಾವುದೇ ವಿಶ್ಲೇಷಣಾ ಕುಕೀಗಳನ್ನು ಬಳಸುತ್ತಿಲ್ಲ."}</li><li><strong>ಯೂಟ್ಯೂಬ್ ವೀಡಿಯೊಗಳು:</strong> ನೀವು ಪ್ಲೇ ಒತ್ತಿದ ನಂತರ ಮಾತ್ರ ಯೂಟ್ಯೂಬ್‌ನ ಗೌಪ್ಯತೆ-ವರ್ಧಿತ ಪ್ಲೇಯರ್ (youtube-nocookie.com) ಲೋಡ್ ಆಗುತ್ತದೆ. ಆಗ ಯೂಟ್ಯೂಬ್‌ನ ನೀತಿ ಅನ್ವಯಿಸುತ್ತದೆ.</li></ul>
      <h2>ನಿಮ್ಮ ಹಕ್ಕುಗಳು</h2><p>ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ನೋಡಲು ಅಥವಾ ಅಳಿಸಲು ಸಂಪರ್ಕ ಪುಟದ ಮೂಲಕ ಕೇಳಿ.</p>
      <h2>ಮಕ್ಕಳು</h2><p>ನಾವು ಮಕ್ಕಳಿಂದ ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.</p>
    </>
  ) : (
    <>
      <p><em>Last updated: 2026</em></p>
      <h2>What we collect</h2>
      <ul><li><strong>Contact form:</strong> your name, email and message are stored only if you submit the form, and used only to reply.</li><li><strong>Analytics:</strong> {ga ? "this site uses Google Analytics 4 (GA4), which may set cookies." : "no analytics cookies are currently used."}</li><li><strong>YouTube videos:</strong> YouTube’s privacy-enhanced player (youtube-nocookie.com) loads only after you press play; YouTube’s own policy then applies.</li></ul>
      <h2>Your rights</h2><p>Ask us through the contact page to see or delete any information you sent us.</p>
      <h2>Children</h2><p>We do not knowingly collect personal information from children.</p>
    </>
  );
}
