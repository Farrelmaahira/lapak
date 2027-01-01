import { useEffect, useState } from "react";
import api from "@/lib/api-client";
import type { Region } from "../get-regions";

interface Loaded {
  path: string;
  regions: Region[];
  failed: boolean;
}

/** `path` kosong berarti belum ada yang perlu dimuat. */
export default function useRegions(path: string | null) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (!path) return;
    let isCurrent = true;
    api<Region[]>(path)
      .then((regions) => ({ path, regions, failed: false }))
      .catch(() => ({ path, regions: [], failed: true }))
      .then((result) => isCurrent && setLoaded(result));
    return () => {
      isCurrent = false;
    };
  }, [path]);

  const current = loaded?.path === path ? loaded : null;
  return {
    options: (current?.regions ?? []).map(({ code, name }) => ({ value: code, label: name })),
    isLoading: !!path && !current,
    hasFailed: !!current?.failed,
  };
}
