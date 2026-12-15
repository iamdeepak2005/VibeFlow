# VIBE FLOW APK Storage & Distribution Guide

Place signed release APKs in this directory using version-specific filenames:

- `/downloads/vibe-flow-v1.0.0.apk`
- `/downloads/vibe-flow-v1.1.0.apk`

Never overwrite an older published APK file so previous releases in `/app-version.json` remain downloadable.

## Netlify Size & Bandwidth Considerations

- Netlify individual deploy file size and monthly bandwidth limits apply to files stored inside `public/downloads/`.
- If your signed APK exceeds ~30–50 MB or you anticipate heavy download traffic, host the `.apk` files on **GitHub Releases**, **Cloudflare R2**, or **AWS S3 + CloudFront**, and put the full `https://...` URL directly into `apkUrl` inside `public/app-version.json`.
- Always compute the real SHA-256 checksum on the exact uploaded file before updating `public/app-version.json`:
  - PowerShell: `Get-FileHash .\vibe-flow-v1.0.0.apk -Algorithm SHA256`
  - macOS/Linux: `shasum -a 256 vibe-flow-v1.0.0.apk`
