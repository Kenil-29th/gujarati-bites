/**
 * Image key to public path mapping.
 *
 * Replaces Vite static imports with Next.js public directory paths.
 * All product images live in /public/images/ and are served at /images/*.
 */

const imageMap: Record<string, string> = {
  "hero-fafda": "/images/hero-fafda.jpg",
  "khakhra": "/images/khakhra.jpg",
  "sev-gathiya": "/images/sev-gathiya.jpg",
  "chivda": "/images/chivda.jpg",
  "sweets": "/images/sweets.jpg",
  "puri-mathiya": "/images/puri-mathiya.jpg",
};

/**
 * Returns the public image path for a given product image key.
 * Falls back to the hero-fafda image for unrecognized keys.
 */
export const getProductImage = (key: string): string =>
  imageMap[key] || "/images/hero-fafda.jpg";
