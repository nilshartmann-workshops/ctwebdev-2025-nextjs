import { getCurrentTimeString } from "@/components/utils";
import { showCurrentTime } from "@/demo-config";

export default function CurrentTime() {
  if (!showCurrentTime) {
    return null;
  }
  return (
    <div className={"text-2xl text-amber-800"}>{getCurrentTimeString()}</div>
  );
}
