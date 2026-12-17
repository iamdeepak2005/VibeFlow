import { describe, it, expect } from 'vitest';
import {
  compareSemver,
  compareVersions,
  getSortedReleases,
  isManifestPublished,
  parseInstalledQueryFromSearch,
} from './versionService';
import type { AppVersionManifest } from '../types/version';
import liveManifestJson from '../../public/app-version.json';

const UNPUBLISHED_MANIFEST: AppVersionManifest = {
  appName: 'VIBE FLOW',
  packageName: 'REPLACE_WITH_ACTUAL_ANDROID_PACKAGE_ID',
  deepLinkScheme: 'REPLACE_WITH_ACTUAL_DEEP_LINK_SCHEME',
  releaseStatus: 'awaiting_first_release',
  latestVersion: '0.0.0-pending',
  versionCode: 0,
  minimumSupportedVersion: 'REPLACE_WITH_MIN_SUPPORTED_VERSION',
  minimumAndroidVersion: 'REPLACE_WITH_MIN_SDK_VERSION',
  releaseDate: 'PENDING_RELEASE_DATE',
  apkUrl: '',
  apkFileName: 'vibe-flow-v1.0.0.apk',
  apkSize: 'Pending APK build',
  apkSizeBytes: 0,
  sha256: 'REPLACE_WITH_ACTUAL_SHA256_CHECKSUM',
  mandatoryUpdate: false,
  releaseNotes: ['Pending release'],
  previousVersions: [],
};

const PUBLISHED_MANIFEST: AppVersionManifest = {
  appName: 'VIBE FLOW',
  packageName: 'com.vibeflow.music',
  deepLinkScheme: 'vibeflow',
  releaseStatus: 'published',
  latestVersion: '1.2.0',
  versionCode: 12,
  minimumSupportedVersion: '1.1.0',
  minimumAndroidVersion: 'Android 8.0+',
  releaseDate: '2026-12-10',
  apkUrl: '/downloads/vibe-flow-v1.2.0.apk',
  apkFileName: 'vibe-flow-v1.2.0.apk',
  apkSize: '28.4 MB',
  apkSizeBytes: 29779558,
  sha256: 'abc123def456',
  mandatoryUpdate: false,
  releaseNotes: ['Synchronized lyrics improvements'],
  previousVersions: [
    {
      version: '1.0.0',
      versionCode: 10,
      releaseDate: '2026-11-01',
      apkUrl: '/downloads/vibe-flow-v1.0.0.apk',
      apkSize: '26.1 MB',
      sha256: 'oldhash100',
      releaseNotes: ['Initial release'],
    },
    {
      version: '1.1.0',
      versionCode: 11,
      releaseDate: '2026-11-20',
      apkUrl: '/downloads/vibe-flow-v1.1.0.apk',
      apkSize: '27.3 MB',
      sha256: 'oldhash110',
      releaseNotes: ['Playlist sorting'],
    },
  ],
};

describe('versionService', () => {
  it('recognizes placeholder manifest as unpublished', () => {
    expect(isManifestPublished(UNPUBLISHED_MANIFEST)).toBe(false);
    expect(isManifestPublished(PUBLISHED_MANIFEST)).toBe(true);
  });

  it('compares semantic versions accurately', () => {
    expect(compareSemver('1.0.0', '1.2.0')).toBe(-1);
    expect(compareSemver('v1.2.0', '1.2.0')).toBe(0);
    expect(compareSemver('2.0.0', '1.9.9')).toBe(1);
    expect(compareSemver('bad-version', '1.0.0')).toBeNull();
  });

  it('returns manifest_unpublished when first APK is not published yet', () => {
    const res = compareVersions(UNPUBLISHED_MANIFEST, { installedVersion: '1.0.0' });
    expect(res.status).toBe('manifest_unpublished');
    expect(res.canUpdate).toBe(false);
  });

  it('detects up_to_date, optional update, and mandatory update thresholds', () => {
    expect(compareVersions(PUBLISHED_MANIFEST, { installedVersion: '1.2.0' }).status).toBe(
      'up_to_date'
    );
    expect(compareVersions(PUBLISHED_MANIFEST, { installedVersion: '1.1.0' }).status).toBe(
      'update_available'
    );
    const belowMin = compareVersions(PUBLISHED_MANIFEST, { installedVersion: '1.0.0' });
    expect(belowMin.status).toBe('mandatory_update');
    expect(belowMin.isMandatory).toBe(true);
    expect(belowMin.canUpdate).toBe(true);
  });

  it('prioritizes versionCode when supplied alongside version string', () => {
    const res = compareVersions(PUBLISHED_MANIFEST, {
      installedVersion: '1.2.0',
      versionCode: 11,
    });
    expect(res.status).toBe('update_available');
  });

  it('sorts releases newest to oldest and marks only latest as current', () => {
    const sorted = getSortedReleases(PUBLISHED_MANIFEST);
    expect(sorted.map((r) => r.version)).toEqual(['1.2.0', '1.1.0', '1.0.0']);
    expect(sorted[0].isCurrent).toBe(true);
    expect(sorted[1].isCurrent).toBe(false);
    expect(sorted[2].isCurrent).toBe(false);
  });

  it('parses deep-link query params accurately', () => {
    expect(parseInstalledQueryFromSearch('?installedVersion=1.0.5&versionCode=8')).toEqual({
      installedVersion: '1.0.5',
      versionCode: 8,
      source: undefined,
    });
    expect(parseInstalledQueryFromSearch('')).toBeNull();
  });

  it('validates live public/app-version.json v1.1.0 release and preserved v1.0.0 history', () => {
    const live = liveManifestJson as AppVersionManifest;
    expect(isManifestPublished(live)).toBe(true);
    expect(live.packageName).toBe('com.vibeflow.music');
    expect(live.deepLinkScheme).toBe('vibeflow');
    expect(live.latestVersion).toBe('1.1.0');
    expect(live.versionCode).toBe(2);
    expect(live.apkUrl).toBe('/downloads/vibe-flow-v1.1.0.apk');
    expect(live.apkSizeBytes).toBe(26475311);
    expect(live.sha256).toBe('05e3f56cf92d655567602595526b594d7a3af3d6e536f3e0d8e0a6a865955b65');
    expect(compareVersions(live, { installedVersion: '1.1.0', versionCode: 2 }).status).toBe(
      'up_to_date'
    );
    expect(compareVersions(live, { installedVersion: '1.0.0', versionCode: 1 }).status).toBe(
      'update_available'
    );
    const sorted = getSortedReleases(live);
    expect(sorted.map((r) => r.version)).toEqual(['1.1.0', '1.0.0']);
    expect(sorted[0].isCurrent).toBe(true);
    expect(sorted[1].isCurrent).toBe(false);
  });
});
