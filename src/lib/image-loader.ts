/** GitHub Pages can't resize images on the fly, so we serve the files as they are (already optimised WebP).
 *  This loader only adds the repository sub-folder (e.g. /my-repo) in front of local image paths. */
export default function imageLoader({ src }: { src: string }) {
  if (/^https?:\/\//.test(src)) return src;
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
  return `${base}${src}`;
}
