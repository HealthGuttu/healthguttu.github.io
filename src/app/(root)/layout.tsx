
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Health Guttu – Science-Based Health Awareness",
  description:
    "Health Guttu shares simple, science-backed health information, wellness insights and medical awareness in Kannada and English.",
  verification: {
    google: "YmvCq619Gju6WmNEJM",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, sans-serif",
          background: "#0b2a3c",
          color: "#fff",
        }}
      >
        {children}
      </body>
    </html>
  );
}
