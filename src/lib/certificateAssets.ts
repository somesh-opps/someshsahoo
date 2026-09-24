/**
 * Certificate asset resolver — resolves filenames from certifications.json
 * to Vite-generated asset URLs at build time using import.meta.glob.
 *
 * The glob runs eagerly so all assets are discovered at build time and
 * included in the production bundle / dist/assets folder.
 */

// ── Glob: collect every supported file from src/assets/certifications ────────
// Vite replaces this at build time with a concrete map of path → URL.
const rawGlob = import.meta.glob<string>(
  "/src/assets/certifications/*.{pdf,PDF,png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}",
  { eager: true, query: "?url", import: "default" }
);

// ── Normalise the map to just basename → URL ─────────────────────────────────
// rawGlob keys look like: "/src/assets/certifications/Google AI Essentials.pdf"
const assetMap = new Map<string, string>();

for (const [fullPath, url] of Object.entries(rawGlob)) {
  const basename = fullPath.split("/").pop() ?? "";
  if (basename && typeof url === "string") {
    assetMap.set(basename, url);
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

export type CertAssetType = "pdf" | "image";

export type CertAsset = {
  /** Original filename (e.g. "Google AI Essentials.pdf") */
  filename: string;
  /** Vite-generated public URL safe for use in <img>, <iframe>, <a href> */
  url: string;
  /** Derived from the file extension */
  type: CertAssetType;
};

/**
 * Resolve a certificate filename (from certifications.json `asset` field)
 * to its Vite asset URL and type.
 *
 * Returns `null` when the file is not found — the component should handle
 * the graceful fallback.
 */
export function resolveCertificateAsset(filename?: string | null): CertAsset | null {
  if (!filename) return null;

  const url = assetMap.get(filename);
  if (!url) return null;

  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  const type: CertAssetType = ext === "pdf" ? "pdf" : "image";

  return { filename, url, type };
}

/** All discovered certificate assets — useful for debugging. */
export function getAllCertificateAssets(): CertAsset[] {
  return Array.from(assetMap.entries()).map(([filename, url]) => {
    const ext = filename.split(".").pop()?.toLowerCase() ?? "";
    return {
      filename,
      url,
      type: (ext === "pdf" ? "pdf" : "image") as CertAssetType,
    };
  });
}
