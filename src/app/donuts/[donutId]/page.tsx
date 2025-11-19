import { fetchComments, fetchDonutDetails } from "@/queries";
import DonutDetail from "@/components/DonutDetail";
import { Suspense } from "react";
import CommentLoadingIndicator from "@/components/CommentListLoadingIndicator";
import CommentList from "@/components/CommentList";

type DonutDetailPageProps = {
  params: Promise<{ donutId: string }>;
};

// React SERVER components (RSC)
export default async function DonutDetailPage({
  params,
}: DonutDetailPageProps) {
  console.log("Render DonutDetailPage");

  const donutPromise = params
    .then((p) => p.donutId)
    .then((donutId) => fetchDonutDetails(donutId));

  const commentListPromise = params
    .then((p) => p.donutId)
    .then((donutId) => fetchComments(donutId));

  return (
    <DonutDetail
      donutPromise={donutPromise}
      comments={
        <Suspense fallback={<CommentLoadingIndicator />}>
          <CommentList commentsPromise={commentListPromise} />
        </Suspense>
      }
    />
  );
}
