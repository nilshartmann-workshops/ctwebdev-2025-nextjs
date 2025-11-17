import { Suspense } from "react";
import { DonutDto } from "@/types";
import CommentLoadingIndicator from "@/components/CommentListLoadingIndicator";
import CommentList from "@/components/CommentList";
import Donut from "@/components/Donut";

type DonutDetailProps = {
  donut: DonutDto;
};
export default function DonutDetail({ donut }: DonutDetailProps) {
  return (
    <div className={"DonutDetail"}>
      <Donut donut={donut} />

      <div className={"CommentList"}>
        <h1>What the Snackers Say</h1>
        {/*
        👀 Seitenquelltext:
            - Suspended HTML (!) is returned from server
        */}
        <Suspense fallback={<CommentLoadingIndicator />}>
          <CommentList donutId={donut.id} />
        </Suspense>
      </div>
    </div>
  );
}
