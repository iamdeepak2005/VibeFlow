import { useEffect, useState, useCallback } from 'react';
import {
  fetchVersionManifest,
  getSortedReleases,
  isManifestPublished,
} from '../services/versionService';
import type { AppVersionManifest, ReleaseEntry } from '../types/version';

interface UseVersionManifestState {
  manifest: AppVersionManifest | null;
  releases: ReleaseEntry[];
  isPublished: boolean;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useVersionManifest(): UseVersionManifestState {
  const [manifest, setManifest] = useState<AppVersionManifest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => {
    setTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchVersionManifest(controller.signal)
      .then((data) => {
        setManifest(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unable to load version manifest');
        setLoading(false);
      });

    return () => controller.abort();
  }, [tick]);

  return {
    manifest,
    releases: getSortedReleases(manifest),
    isPublished: isManifestPublished(manifest),
    loading,
    error,
    refresh,
  };
}
