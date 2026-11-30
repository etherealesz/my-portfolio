import { joinStack } from "../../_utils/format";

export function StackLine({ stack }: { stack: string[] }) {
  return (
    <p className="label mt-6 normal-case tracking-normal text-subtle">
      {joinStack(stack)}
    </p>
  );
}
