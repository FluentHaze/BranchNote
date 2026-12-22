// Root-hosted Cloudflare Pages uses the verified release pinned in source.
// GitHub Pages builds at /BranchNote/ read Latest from the release API.
const verifiedRelease = "0.2.8";
export const releaseVersion = import.meta.env.BASE_URL === "/"
  ? verifiedRelease
  : import.meta.env.PUBLIC_RELEASE_VERSION || verifiedRelease;
export const releaseTag = `v${releaseVersion}`;
export const releaseUrl = `https://github.com/FluentHaze/BranchNote/releases/tag/${releaseTag}`;
export const downloadUrl = `https://github.com/FluentHaze/BranchNote/releases/download/${releaseTag}`;
