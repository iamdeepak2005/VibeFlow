import { APP_CONFIG } from '../config/appConfig';
import type {
  AppVersionManifest,
  InstalledAppQuery,
  ReleaseEntry,
  VersionComparisonResult,
} from '../types/version';

const PLACEHOLDER_MARKERS = ['REPLACE_WITH', 'PENDING_', '0.0.0-pending'];

export function isPlaceholderValue(value: string | undefined | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return PLACEHOLDER_MARKERS.some((marker) => trimmed.includes(marker));
}

export function isManifestPublished(manifest: AppVersionManifest | null): boolean {
  if (!manifest) return false;
  if (manifest.releaseStatus !== 'published') return false;
  if (!manifest.apkUrl || isPlaceholderValue(manifest.apkUrl)) return false;
  if (!manifest.versionCode || manifest.versionCode <= 0) return false;
  if (isPlaceholderValue(manifest.latestVersion)) return false;
  return true;
}

export function parseSemver(version: string): [number, number, number] | null {
  const cleaned = version.trim().replace(/^v/i, '').split('-')[0].split('+')[0];
  if (!cleaned) return null;
  const parts = cleaned.split('.');
  if (parts.length < 1 || parts.length > 3) return null;
  const nums = parts.map((p) => (/^\d+$/.test(p) ? Number(p) : Number.NaN));
  if (nums.some((n) => Number.isNaN(n))) return null;
  return [nums[0] ?? 0, nums[1] ?? 0, nums[2] ?? 0];
}

/**
 * Returns:
 * -1 if a < b
 *  0 if a === b
 *  1 if a > b
 */
export function compareSemver(a: string, b: string): number | null {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa || !pb) return null;
  for (let i = 0; i < 3; i++) {
    if (pa[i] < pb[i]) return -1;
    if (pa[i] > pb[i]) return 1;
  }
  return 0;
}

export function compareVersions(
  manifest: AppVersionManifest,
  installed: InstalledAppQuery
): VersionComparisonResult {
  if (!isManifestPublished(manifest)) {
    return {
      status: 'manifest_unpublished',
      title: 'Awaiting First Published APK',
      message:
        'The official VIBE FLOW APK has not been published to the version manifest yet. Check back soon or review the manifest setup.',
      installedVersion: installed.installedVersion,
      installedVersionCode: installed.versionCode,
      latestVersion: manifest.latestVersion,
      latestVersionCode: manifest.versionCode,
      canUpdate: false,
      isMandatory: false,
    };
  }

  const hasCode =
    typeof installed.versionCode === 'number' &&
    Number.isFinite(installed.versionCode) &&
    installed.versionCode > 0;
  const hasVersionStr =
    typeof installed.installedVersion === 'string' &&
    installed.installedVersion.trim().length > 0;

  if (!hasCode && !hasVersionStr) {
    return {
      status: 'invalid_input',
      title: 'Enter Installed Version',
      message: 'Supply an installed version number (e.g., 1.0.0) or versionCode to compare.',
      latestVersion: manifest.latestVersion,
      latestVersionCode: manifest.versionCode,
      canUpdate: false,
      isMandatory: false,
    };
  }

  let cmp: number | null = null;
  if (hasCode && manifest.versionCode > 0) {
    const code = installed.versionCode!;
    cmp = code < manifest.versionCode ? -1 : code > manifest.versionCode ? 1 : 0;
  } else if (hasVersionStr) {
    cmp = compareSemver(installed.installedVersion!, manifest.latestVersion);
  }

  if (cmp === null) {
    return {
      status: 'invalid_input',
      title: 'Unrecognized Version Format',
      message: `Could not compare "${installed.installedVersion ?? ''}" against ${manifest.latestVersion}. Use semantic versioning such as 1.0.0.`,
      installedVersion: installed.installedVersion,
      installedVersionCode: installed.versionCode,
      latestVersion: manifest.latestVersion,
      latestVersionCode: manifest.versionCode,
      canUpdate: false,
      isMandatory: false,
    };
  }

  if (cmp >= 0) {
    return {
      status: 'up_to_date',
      title: 'You Are Up To Date',
      message: `Your installed VIBE FLOW build (${installed.installedVersion ? `v${installed.installedVersion.replace(/^v/i, '')}` : `code ${installed.versionCode}`}) matches or is newer than the latest published release (v${manifest.latestVersion}).`,
      installedVersion: installed.installedVersion,
      installedVersionCode: installed.versionCode,
      latestVersion: manifest.latestVersion,
      latestVersionCode: manifest.versionCode,
      canUpdate: false,
      isMandatory: false,
    };
  }

  let belowMinSupported = false;
  if (hasVersionStr && !isPlaceholderValue(manifest.minimumSupportedVersion)) {
    const minCmp = compareSemver(installed.installedVersion!, manifest.minimumSupportedVersion);
    if (minCmp !== null && minCmp < 0) {
      belowMinSupported = true;
    }
  }

  const isMandatory = Boolean(manifest.mandatoryUpdate || belowMinSupported);

  return {
    status: isMandatory ? 'mandatory_update' : 'update_available',
    title: isMandatory ? 'Required Update Available' : 'New Version Available',
    message: isMandatory
      ? `VIBE FLOW v${manifest.latestVersion} is a mandatory update${belowMinSupported ? ` (minimum supported version is v${manifest.minimumSupportedVersion})` : ''}. Please download the latest APK.`
      : `VIBE FLOW v${manifest.latestVersion} is available to download with the latest improvements.`,
    installedVersion: installed.installedVersion,
    installedVersionCode: installed.versionCode,
    latestVersion: manifest.latestVersion,
    latestVersionCode: manifest.versionCode,
    canUpdate: true,
    isMandatory,
  };
}

export function getSortedReleases(manifest: AppVersionManifest | null): ReleaseEntry[] {
  if (!manifest) return [];
  const releases: ReleaseEntry[] = [];

  if (isManifestPublished(manifest)) {
    releases.push({
      version: manifest.latestVersion,
      versionCode: manifest.versionCode,
      releaseDate: manifest.releaseDate,
      apkUrl: manifest.apkUrl,
      apkFileName: manifest.apkFileName,
      apkSize: manifest.apkSize,
      apkSizeBytes: manifest.apkSizeBytes,
      sha256: manifest.sha256,
      minimumAndroidVersion: manifest.minimumAndroidVersion,
      mandatoryUpdate: manifest.mandatoryUpdate,
      releaseNotes: manifest.releaseNotes,
      isCurrent: true,
    });
  }

  if (Array.isArray(manifest.previousVersions)) {
    for (const entry of manifest.previousVersions) {
      if (entry && entry.version && !isPlaceholderValue(entry.version)) {
        releases.push({ ...entry, isCurrent: false });
      }
    }
  }

  return releases.sort((a, b) => {
    if (b.versionCode !== a.versionCode) {
      return b.versionCode - a.versionCode;
    }
    const sem = compareSemver(b.version, a.version);
    if (sem !== null && sem !== 0) return sem;
    return String(b.releaseDate).localeCompare(String(a.releaseDate));
  });
}

export function parseInstalledQueryFromSearch(search: string): InstalledAppQuery | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const installedVersion =
    params.get('installedVersion') ?? params.get('appVersion') ?? params.get('version') ?? undefined;
  const codeRaw = params.get('versionCode') ?? params.get('installedCode');
  const parsedCode = codeRaw && /^\d+$/.test(codeRaw) ? Number(codeRaw) : undefined;
  const source = params.get('source') ?? undefined;

  if (!installedVersion && !parsedCode) {
    return null;
  }

  return {
    installedVersion: installedVersion?.trim() || undefined,
    versionCode: parsedCode,
    source: source?.trim() || undefined,
  };
}

export async function fetchVersionManifest(signal?: AbortSignal): Promise<AppVersionManifest> {
  const url = `${APP_CONFIG.versionManifestPath}?t=${Date.now()}`;
  const response = await fetch(url, {
    cache: 'no-store',
    signal,
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to load version manifest (HTTP ${response.status})`);
  }

  const data = (await response.json()) as AppVersionManifest;
  return data;
}

export function formatDisplayValue(value: string | undefined, fallback: string): string {
  if (!value || isPlaceholderValue(value)) return fallback;
  return value;
}

/** Triggers a direct browser download for a published APK URL. */
export function triggerApkFileDownload(url: string, fileName?: string): boolean {
  if (!url || isPlaceholderValue(url) || typeof document === 'undefined') {
    return false;
  }
  const link = document.createElement('a');
  link.href = url;
  if (fileName) {
    link.download = fileName;
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
