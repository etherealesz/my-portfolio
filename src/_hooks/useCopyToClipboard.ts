import { useCallback, useEffect, useRef, useState } from "react";

const RESET_MS = 1800;

export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), RESET_MS);
      return true;
    } catch {
      return false;
    }
  }, []);

  return { copied, copy };
}
