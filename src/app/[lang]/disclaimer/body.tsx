import type { Lang, Settings } from "@/lib/types";
export function Body({ lang, settings }: { lang: Lang; settings: Settings }) {
  return lang === "kn" ? (
    <>
      <blockquote><strong>{settings.disclaimer.kn}</strong></blockquote>
      <p>ಈ ತಾಣದ ಲೇಖನಗಳು, ವೀಡಿಯೊಗಳು ಮತ್ತು ಚಿತ್ರಗಳು ಸಾಮಾನ್ಯ ಜ್ಞಾನಕ್ಕಾಗಿ. ನಿಮ್ಮ ಅಥವಾ ನಿಮ್ಮ ಮಗುವಿನ ವೈದ್ಯಕೀಯ ಸ್ಥಿತಿಯ ಬಗ್ಗೆ ಅರ್ಹ ಆರೋಗ್ಯ ವೃತ್ತಿಪರರನ್ನು ಕೇಳಿ. ಈ ತಾಣದಲ್ಲಿ ಓದಿದ್ದರಿಂದ ವೈದ್ಯಕೀಯ ಸಲಹೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ ಅಥವಾ ಚಿಕಿತ್ಸೆಯನ್ನು ತಡಮಾಡಬೇಡಿ.</p>
      <p><strong>ತುರ್ತು ಪರಿಸ್ಥಿತಿ:</strong> ಎದೆನೋವು, ಉಸಿರಾಟದ ತೊಂದರೆ, ಪಾರ್ಶ್ವವಾಯುವಿನ ಲಕ್ಷಣಗಳು ಅಥವಾ ತೀವ್ರ ರಕ್ತಸ್ರಾವ ಇದ್ದರೆ ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ.</p>
      <p>ನಾವು ಯಾವುದೇ ಚಿಕಿತ್ಸೆಯನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ ಮತ್ತು ರೋಗನಿರ್ಣಯ ಮಾಡುವುದಿಲ್ಲ. ನಮ್ಮ ನಿರೂಪಕರು ಕಾಲ್ಪನಿಕ ಚಿತ್ರ ಪಾತ್ರಗಳು.</p>
    </>
  ) : (
    <>
      <blockquote><strong>{settings.disclaimer.en}</strong></blockquote>
      <p>Articles, videos and illustrations on this site are for general understanding. Ask a qualified health professional about your own or your child’s medical situation. Never ignore professional advice or delay seeking it because of something you read here.</p>
      <p><strong>Emergencies:</strong> for chest pain, trouble breathing, signs of a stroke or severe bleeding, call <strong>112</strong> immediately.</p>
      <p>We do not promise cures and we do not diagnose. Our hosts are illustrated characters, not clinicians.</p>
    </>
  );
}
