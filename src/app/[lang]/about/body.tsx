import Image from "next/image";
import type { Lang, Settings } from "@/lib/types";
export function Body({ lang }: { lang: Lang; settings: Settings }) {
  return lang === "kn" ? (
    <>
      <Image src="/brand/logo-lockup.jpg" alt="Health Guttu" width={900} height={503} className="mb-8 w-full rounded-3xl border-[3px] border-ink" />
      <p><strong>ಹೆಲ್ತ್ ಗುಟ್ಟು</strong> ಆರೋಗ್ಯ ಶಿಕ್ಷಣವನ್ನು ಸರಳ, ರಂಜನೀಯ, ಎಲ್ಲರಿಗೂ ಸುಲಭವಾಗಿ ತಲುಪುವ ಮತ್ತು ವೈಜ್ಞಾನಿಕವಾಗಿ ನಿಖರವಾಗಿರುವಂತೆ ಮಾಡುತ್ತದೆ.</p>
      <h2>ನಾವು ಏನು ವಿವರಿಸುತ್ತೇವೆ</h2>
      <ul><li>ದಿನನಿತ್ಯದ ಆರೋಗ್ಯ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು</li><li>ಅಂಗಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ದೇಹದೊಳಗೆ ಏನಾಗುತ್ತದೆ</li><li>ಆರೋಗ್ಯ ಮಿಥ್ಯೆಗಳು ಮತ್ತು ತಪ್ಪುಕಲ್ಪನೆಗಳು</li><li>ಪೋಷಣೆ, ಜೀವನಶೈಲಿ, ಮಕ್ಕಳ ಆರೋಗ್ಯ ಮತ್ತು ತಡೆಗಟ್ಟುವ ಆರೈಕೆ</li></ul>
      <h2>ನಮ್ಮ ವಿಧಾನ</h2>
      <p>ನಾವು ಕತೆ, ಹಾಸ್ಯ ಮತ್ತು 2D ಚಿತ್ರಗಳ ಮೂಲಕ ವಿಜ್ಞಾನವನ್ನು ವಿವರಿಸುತ್ತೇವೆ. ವೈದ್ಯಕೀಯ ಹೇಳಿಕೆಗಳಿಗೆ WHO, ICMR, CDC, NHS ಮತ್ತು ಪೀರ್-ರಿವ್ಯೂ ಸಂಶೋಧನೆಯಂತಹ ವಿಶ್ವಾಸಾರ್ಹ ಮೂಲಗಳನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತೇವೆ. ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಲೇಖನಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಬರೆದು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ; ವೈದ್ಯಕೀಯ ಲೇಖನಗಳನ್ನು ತಾನಾಗಿ ಅನುವಾದಿಸಿ ಪ್ರಕಟಿಸುವುದಿಲ್ಲ.</p>
      <p>ಲೇಖನದಲ್ಲಿ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲಕರ ಹೆಸರು ಕಾಣಿಸಿದರೆ ಮಾತ್ರ ಅದನ್ನು ನಿಜವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದರ್ಥ. ಇಲ್ಲದಿದ್ದರೆ, ಅದನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಗುರುತಿಸುತ್ತೇವೆ.</p>
      <h2>ನಮ್ಮ ನಿರೂಪಕರು</h2><p>ನಮ್ಮ ವೀಡಿಯೊಗಳ ಪರಿಚಿತ ಪಾತ್ರಗಳು ಈ ತಾಣದ ಮಾರ್ಗದರ್ಶಕರು. ಅವು ಕಾಲ್ಪನಿಕ ಚಿತ್ರ ಪಾತ್ರಗಳು — ವೈದ್ಯರಲ್ಲ.</p>
    </>
  ) : (
    <>
      <Image src="/brand/logo-lockup.jpg" alt="Health Guttu" width={900} height={503} className="mb-8 w-full rounded-3xl border-[3px] border-ink" />
      <p><strong>Health Guttu</strong> makes health education simple, entertaining, accessible and scientifically accurate. <em>Guttu</em> means “secret” in Kannada — we explain the secrets of how your body works.</p>
      <h2>What we explain</h2>
      <ul><li>Everyday health behaviours, symptoms and common concerns</li><li>How organs work and what happens inside the body</li><li>Health myths and misconceptions</li><li>Nutrition, lifestyle, children’s health and prevention</li></ul>
      <h2>How we work</h2>
      <p>We use stories, humour and 2D illustration to make science stick. Medical claims point to credible sources such as WHO, ICMR, CDC, NHS and peer-reviewed research. Kannada and English articles are written and checked separately — we never auto-translate medical articles and publish them unreviewed.</p>
      <p>A medical reviewer is named on an article only when one has genuinely reviewed it. Otherwise the page says so plainly.</p>
      <h2>Our hosts</h2><p>The familiar characters from our videos are your guides on this site. They are illustrated characters — not doctors.</p>
    </>
  );
}
