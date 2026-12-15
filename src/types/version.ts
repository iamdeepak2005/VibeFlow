export type ReleaseStatus = 'awaiting_first_release' | 'published';

export interface ReleaseEntry {
  version: string;
  versionCode: number;
  releaseDate: string;
  apkUrl: string;
  apkFileName?: string;
  apkSize: string;
  apkSizeBytes?: number;
  sha256: string;
  minimumAndroidVersion?: string;
  mandatoryUpdate?: boolean;
  releaseNotes: string[];
  isCurrent?: boolean;
}

export interface AppVersionManifest {
  appName: string;
  packageName: string;
  deepLinkScheme: string;
  releaseStatus: ReleaseStatus;
  latestVersion: string;
  versionCode: number;
  minimumSupportedVersion: string;
  minimumAndroidVersion: string;
  releaseDate: string;
  apkUrl: string;
  apkFileName: string;
  apkSize: string;
  apkSizeBytes: number;
  sha256: string;
  mandatoryUpdate: boolean;
  releaseNotes: string[];
  previousVersions: ReleaseEntry[];
}

export type VersionComparisonStatus =
  | 'manifest_unpublished'
  | 'up_to_date'
  | 'update_available'
  | 'mandatory_update'
  | 'invalid_input';

export interface InstalledAppQuery {
  installedVersion?: string;
  versionCode?: number;
  source?: string;
}

export interface VersionComparisonResult {
  status: VersionComparisonStatus;
  title: string;
  message: string;
  installedVersion?: string;
  installedVersionCode?: number;
  latestVersion: string;
  latestVersionCode: number;
  canUpdate: boolean;
  isMandatory: boolean;
}
