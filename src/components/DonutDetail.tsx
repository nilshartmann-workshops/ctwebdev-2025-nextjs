import { ReactNode } from "react";
import { notFound } from "next/navigation";
import Donut from "@/components/Donut";
import { DonutDto } from "@/types";

type DonutDetailProps = {
  donutPromise: Promise<DonutDto | null>;
  comments?: ReactNode;
};

export default async function DonutDetail({
  donutPromise,
  comments,
}: DonutDetailProps) {
  // DonutDetail is not re-rendered
  "use cache";
  console.log("Render DonutDetail");
  const donut = await donutPromise;

  if (!donut) {
    throw notFound();
  }

  return (
    <div className={"DonutDetail"}>
      <Donut donut={donut} />

      {!!comments && (
        <div className={"CommentList"}>
          <h1>What the Snackers Say</h1>
          {comments}
        </div>
      )}
    </div>
  );
}
