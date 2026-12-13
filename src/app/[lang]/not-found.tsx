import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-5xl">404 — This page wandered off</h1>
      <p className="mt-4 text-lg">ಈ ಪುಟ ದಾರಿ ತಪ್ಪಿದೆ · Let's get you back to something healthy.</p>
      <div className="mt-8 flex justify-center gap-4"><Link href="/en" className="btn btn-primary">English</Link><Link href="/kn" className="btn btn-ghost">ಕನ್ನಡ</Link></div>
    </div>
  );
}
