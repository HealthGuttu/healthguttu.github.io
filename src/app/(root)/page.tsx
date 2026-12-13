import type { Metadata } from "next";
import { BASE_PATH } from "@/lib/content";

export const metadata: Metadata = {
  title: "Health Guttu · ಹೆಲ್ತ್ ಗುಟ್ಟು",
  robots: { index: false, follow: true },
};

/** GitHub Pages has no server, so "/" picks the language in the browser (Kannada phones → /kn/, everyone else → /en/). */
export default function Home() {
  const script = `var l=(navigator.languages&&navigator.languages[0])||navigator.language||"en";location.replace("${BASE_PATH}/"+(/^kn/i.test(l)?"kn":"en")+"/"+location.search+location.hash);`;
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript><meta httpEquiv="refresh" content={`0;url=${BASE_PATH}/en/`} /></noscript>
      <div>
        <h1 style={{ fontSize: 40, margin: 0 }}>Health Guttu</h1>
        <p style={{ fontSize: 20 }}>
          <a href={`${BASE_PATH}/en/`} style={{ color: "#2ec4b6", fontWeight: 700 }}>English</a>{" · "}
          <a href={`${BASE_PATH}/kn/`} style={{ color: "#2ec4b6", fontWeight: 700 }}>ಕನ್ನಡ</a>
        </p>
      </div>
    </main>
  );
}
