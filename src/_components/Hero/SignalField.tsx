import { RefObject, useRef } from "react";
import { useSignalField } from "../../_hooks/useSignalField";

interface SignalFieldProps {
  originRef: RefObject<HTMLElement>;
  introDelayMs: number;
}

export function SignalField({ originRef, introDelayMs }: SignalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useSignalField(canvasRef, originRef, introDelayMs);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)]"
    />
  );
}
