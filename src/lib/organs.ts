import type { Bi } from "./types";

export interface Organ {
  id: "heart" | "brain" | "lungs" | "stomach" | "liver" | "intestines" | "immune";
  name: Bi;
  category: string; // topic slug for "read about this"
  pos: { x: number; y: number }; // % over the anatomy artwork
  what: Bi; fact: Bi; care: Bi; warn: Bi;
}

/** Kannada wording is a first draft for native-editor review. Keep facts conservative and sourced from WHO/NHS/CDC-level material. */
export const ORGANS: Organ[] = [
  { id: "brain", category: "brain-nervous-system", pos: { x: 51, y: 8.5 }, name: { en: "Brain", kn: "ಮೆದುಳು" },
    what: { en: "The control room of the body — it coordinates thinking, memory, movement, feelings and even your breathing.", kn: "ಮೆದುಳು ದೇಹದ ನಿಯಂತ್ರಣ ಕೊಠಡಿ — ಆಲೋಚನೆ, ನೆನಪು, ಚಲನೆ, ಭಾವನೆ, ಉಸಿರಾಟ ಎಲ್ಲವನ್ನೂ ಸಂಯೋಜಿಸುತ್ತದೆ." },
    fact: { en: "It's only about 2% of your body weight but uses roughly a fifth of your body's energy.", kn: "ದೇಹದ ತೂಕದ ಸುಮಾರು 2% ಮಾತ್ರ ಇದ್ದರೂ ದೇಹದ ಶಕ್ತಿಯ ಸುಮಾರು ಐದನೇ ಒಂದು ಭಾಗವನ್ನು ಬಳಸುತ್ತದೆ." },
    care: { en: "Enough sleep, regular activity, controlled blood pressure, learning new things, and a helmet when riding.", kn: "ಸಾಕಷ್ಟು ನಿದ್ರೆ, ನಿಯಮಿತ ಚಟುವಟಿಕೆ, ರಕ್ತದೊತ್ತಡ ನಿಯಂತ್ರಣ, ಹೊಸದನ್ನು ಕಲಿಯುವುದು, ವಾಹನ ಚಲಾಯಿಸುವಾಗ ಹೆಲ್ಮೆಟ್." },
    warn: { en: "Face drooping, weakness in an arm or leg, slurred speech, or a sudden severe headache — call 112 immediately.", kn: "ಮುಖ ವಾಲುವುದು, ಕೈ ಅಥವಾ ಕಾಲು ದುರ್ಬಲವಾಗುವುದು, ಮಾತು ತೊದಲುವುದು, ಹಠಾತ್ ತೀವ್ರ ತಲೆನೋವು — ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ." } },
  { id: "lungs", category: "symptoms-conditions", pos: { x: 40, y: 35.5 }, name: { en: "Lungs", kn: "ಶ್ವಾಸಕೋಶ" },
    what: { en: "They move oxygen from the air into your blood and carry carbon dioxide back out.", kn: "ಗಾಳಿಯಿಂದ ಆಮ್ಲಜನಕವನ್ನು ರಕ್ತಕ್ಕೆ ಸೇರಿಸಿ, ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಹೊರಹಾಕುತ್ತವೆ." },
    fact: { en: "At rest, an adult breathes roughly 12 to 20 times a minute.", kn: "ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ವಯಸ್ಕರು ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು 12–20 ಬಾರಿ ಉಸಿರಾಡುತ್ತಾರೆ." },
    care: { en: "Don't smoke, avoid smoke and heavy pollution where you can, keep vaccinations up to date, and stay active.", kn: "ಧೂಮಪಾನ ಬೇಡ, ಹೊಗೆ ಮತ್ತು ಮಾಲಿನ್ಯದಿಂದ ಆದಷ್ಟು ದೂರವಿರಿ, ಲಸಿಕೆಗಳನ್ನು ಸಮಯಕ್ಕೆ ಪಡೆಯಿರಿ, ಚಟುವಟಿಕೆಯಿಂದಿರಿ." },
    warn: { en: "Breathlessness at rest, blue lips, coughing up blood, or a cough lasting more than three weeks — see a doctor.", kn: "ವಿಶ್ರಾಂತಿಯಲ್ಲೂ ಉಸಿರಾಟದ ತೊಂದರೆ, ತುಟಿ ನೀಲಿಯಾಗುವುದು, ರಕ್ತದೊಂದಿಗೆ ಕೆಮ್ಮು, ಮೂರು ವಾರಕ್ಕೂ ಹೆಚ್ಚು ಕೆಮ್ಮು — ವೈದ್ಯರನ್ನು ಕಾಣಿ." } },
  { id: "heart", category: "heart-health", pos: { x: 52.5, y: 34 }, name: { en: "Heart", kn: "ಹೃದಯ" },
    what: { en: "A muscular pump that sends blood around the body, delivering oxygen and nutrients to every organ.", kn: "ಒಂದು ಸ್ನಾಯುವಿನ ಪಂಪ್ — ದೇಹದಾದ್ಯಂತ ರಕ್ತ ಹರಿಸಿ ಪ್ರತಿ ಅಂಗಕ್ಕೆ ಆಮ್ಲಜನಕ ಮತ್ತು ಪೋಷಕಾಂಶ ತಲುಪಿಸುತ್ತದೆ." },
    fact: { en: "At around 70 beats a minute it beats roughly 100,000 times a day.", kn: "ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು 70 ಬಾರಿ ಬಡಿದರೆ ದಿನಕ್ಕೆ ಸುಮಾರು 1 ಲಕ್ಷ ಬಾರಿ ಬಡಿಯುತ್ತದೆ." },
    care: { en: "Be active (150+ minutes a week), go easy on salt, avoid tobacco, and get blood pressure checked.", kn: "ಚಟುವಟಿಕೆಯಿಂದಿರಿ (ವಾರಕ್ಕೆ 150+ ನಿಮಿಷ), ಉಪ್ಪು ಕಡಿಮೆ ಬಳಸಿ, ತಂಬಾಕು ಬಿಡಿ, ರಕ್ತದೊತ್ತಡ ತಪಾಸಣೆ ಮಾಡಿಸಿ." },
    warn: { en: "Chest pain or pressure, sudden breathlessness, cold sweat or fainting — call 112 immediately.", kn: "ಎದೆನೋವು ಅಥವಾ ಭಾರ, ಹಠಾತ್ ಉಸಿರಾಟದ ತೊಂದರೆ, ತಣ್ಣನೆಯ ಬೆವರು ಅಥವಾ ಮೂರ್ಛೆ — ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ." } },
  { id: "liver", category: "digestive-health", pos: { x: 40.5, y: 42.5 }, name: { en: "Liver", kn: "ಯಕೃತ್ತು" },
    what: { en: "It filters your blood, processes nutrients and makes bile that helps digest fat.", kn: "ರಕ್ತವನ್ನು ಸೋಸುತ್ತದೆ, ಪೋಷಕಾಂಶಗಳನ್ನು ಸಂಸ್ಕರಿಸುತ್ತದೆ, ಕೊಬ್ಬು ಜೀರ್ಣಿಸುವ ಪಿತ್ತರಸ ತಯಾರಿಸುತ್ತದೆ." },
    fact: { en: "It's the largest internal organ and can partly regrow after injury.", kn: "ಇದು ದೇಹದ ಅತಿ ದೊಡ್ಡ ಒಳ ಅಂಗ; ಹಾನಿಯಾದರೆ ಸ್ವಲ್ಪ ಮಟ್ಟಿಗೆ ತನ್ನನ್ನು ತಾನೇ ಪುನರ್ನಿರ್ಮಿಸಿಕೊಳ್ಳಬಲ್ಲದು." },
    care: { en: "Limit alcohol, keep a healthy weight, get the hepatitis B vaccine, and don't mix supplements or herbal products without advice.", kn: "ಮದ್ಯ ಮಿತಿಯಲ್ಲಿರಲಿ, ತೂಕ ನಿಯಂತ್ರಣದಲ್ಲಿರಲಿ, ಹೆಪಟೈಟಿಸ್ ಬಿ ಲಸಿಕೆ ಪಡೆಯಿರಿ, ಸಲಹೆಯಿಲ್ಲದೆ ಪೂರಕ ಅಥವಾ ಗಿಡಮೂಲಿಕೆ ಔಷಧ ಬೆರೆಸಬೇಡಿ." },
    warn: { en: "Yellow eyes or skin, dark urine, pale stools or a swollen belly — see a doctor.", kn: "ಕಣ್ಣು ಅಥವಾ ಚರ್ಮ ಹಳದಿಯಾಗುವುದು, ಗಾಢ ಮೂತ್ರ, ತೆಳು ಮಲ, ಹೊಟ್ಟೆ ಊದಿಕೊಳ್ಳುವುದು — ವೈದ್ಯರನ್ನು ಕಾಣಿ." } },
  { id: "stomach", category: "digestive-health", pos: { x: 55, y: 43.5 }, name: { en: "Stomach", kn: "ಹೊಟ್ಟೆ (ಜಠರ)" },
    what: { en: "It churns food with acid and enzymes into a soft mixture before passing it to the intestines.", kn: "ಆಮ್ಲ ಮತ್ತು ಕಿಣ್ವಗಳೊಂದಿಗೆ ಆಹಾರವನ್ನು ಕಲಸಿ ಮೆತ್ತಗಿನ ಮಿಶ್ರಣ ಮಾಡಿ ಕರುಳಿಗೆ ಕಳುಹಿಸುತ್ತದೆ." },
    fact: { en: "Stomach acid is strongly acidic — a layer of mucus protects the stomach's own lining.", kn: "ಹೊಟ್ಟೆಯ ಆಮ್ಲ ಬಹಳ ಹುಳಿ — ಹೊಟ್ಟೆಯ ಒಳಪದರವನ್ನು ಲೋಳೆಯ ಪದರ ಕಾಪಾಡುತ್ತದೆ." },
    care: { en: "Eat slowly, avoid heavy alcohol and tobacco, and don't use painkillers repeatedly without medical advice.", kn: "ನಿಧಾನವಾಗಿ ತಿನ್ನಿ, ಅತಿಯಾದ ಮದ್ಯ ಮತ್ತು ತಂಬಾಕು ತಪ್ಪಿಸಿ, ವೈದ್ಯರ ಸಲಹೆಯಿಲ್ಲದೆ ನೋವು ನಿವಾರಕಗಳನ್ನು ಪದೇ ಪದೇ ಬಳಸಬೇಡಿ." },
    warn: { en: "Vomiting blood, black tarry stools, or severe or constant stomach pain — get medical help urgently.", kn: "ರಕ್ತದ ವಾಂತಿ, ಕಪ್ಪು ಟಾರಿನಂತಹ ಮಲ, ತೀವ್ರ ಅಥವಾ ನಿಲ್ಲದ ಹೊಟ್ಟೆನೋವು — ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ." } },
  { id: "intestines", category: "digestive-health", pos: { x: 49.5, y: 52 }, name: { en: "Intestines", kn: "ಕರುಳು" },
    what: { en: "The small intestine absorbs most nutrients; the large intestine absorbs water and forms stool.", kn: "ಸಣ್ಣ ಕರುಳು ಹೆಚ್ಚಿನ ಪೋಷಕಾಂಶಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತದೆ; ದೊಡ್ಡ ಕರುಳು ನೀರನ್ನು ಹೀರಿ ಮಲ ರೂಪಿಸುತ್ತದೆ." },
    fact: { en: "Your gut is home to trillions of microbes, many of which help with digestion.", kn: "ನಿಮ್ಮ ಕರುಳಿನಲ್ಲಿ ಟ್ರಿಲಿಯನ್‌ಗಟ್ಟಲೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳಿವೆ; ಅನೇಕವು ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ." },
    care: { en: "Eat fibre (vegetables, fruit, whole grains), drink enough water, stay active, and use clean food and water.", kn: "ನಾರಿನಂಶ (ತರಕಾರಿ, ಹಣ್ಣು, ಧಾನ್ಯ) ಸೇವಿಸಿ, ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ, ಚಟುವಟಿಕೆಯಿಂದಿರಿ, ಶುದ್ಧ ಆಹಾರ-ನೀರು ಬಳಸಿ." },
    warn: { en: "Blood in stool, unexplained weight loss, long-lasting constipation or diarrhoea, or severe belly pain — see a doctor.", kn: "ಮಲದಲ್ಲಿ ರಕ್ತ, ವಿವರಿಸಲಾಗದ ತೂಕ ಇಳಿಕೆ, ದೀರ್ಘಕಾಲದ ಮಲಬದ್ಧತೆ ಅಥವಾ ಭೇದಿ, ತೀವ್ರ ಹೊಟ್ಟೆನೋವು — ವೈದ್ಯರನ್ನು ಕಾಣಿ." } },
  { id: "immune", category: "everyday-health", pos: { x: 83, y: 34 }, name: { en: "Immune system", kn: "ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆ" },
    what: { en: "A network of white blood cells, antibodies and tissues that spots germs and fights infection.", kn: "ಸೋಂಕುಗಳನ್ನು ಗುರುತಿಸಿ ಹೋರಾಡುವ ಬಿಳಿ ರಕ್ತಕಣಗಳು, ಪ್ರತಿಕಾಯಗಳು ಮತ್ತು ಅಂಗಾಂಶಗಳ ಜಾಲ." },
    fact: { en: "Vaccines train the immune system to recognise a germ before you ever meet the real one.", kn: "ಲಸಿಕೆಗಳು ನಿಜವಾದ ರೋಗಾಣುವನ್ನು ಎದುರಿಸುವ ಮೊದಲೇ ಅದನ್ನು ಗುರುತಿಸಲು ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆಗೆ ತರಬೇತಿ ನೀಡುತ್ತವೆ." },
    care: { en: "Follow the vaccination schedule, wash hands, sleep well and eat a balanced diet. No single food or 'booster' guarantees immunity.", kn: "ಲಸಿಕೆ ವೇಳಾಪಟ್ಟಿ ಪಾಲಿಸಿ, ಕೈ ತೊಳೆಯಿರಿ, ಚೆನ್ನಾಗಿ ನಿದ್ರಿಸಿ, ಸಮತೋಲಿತ ಆಹಾರ ಸೇವಿಸಿ. ಯಾವುದೇ ಒಂದು ಆಹಾರ ಅಥವಾ 'ಬೂಸ್ಟರ್' ರೋಗನಿರೋಧಕತೆಯನ್ನು ಖಾತರಿ ಮಾಡುವುದಿಲ್ಲ." },
    warn: { en: "Repeated serious infections, a fever that won't settle, or fever with severe symptoms — see a doctor.", kn: "ಪದೇ ಪದೇ ಗಂಭೀರ ಸೋಂಕು, ಇಳಿಯದ ಜ್ವರ, ತೀವ್ರ ಲಕ್ಷಣಗಳೊಂದಿಗೆ ಜ್ವರ — ವೈದ್ಯರನ್ನು ಕಾಣಿ." } },
];
