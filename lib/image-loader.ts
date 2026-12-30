/** Points at the sizes made by scripts/images.mjs. `src` is a path without a size, like /img/dayzen. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `${src}-${width}.webp`;
}
