import { fetchComments, fetchDonutDetails } from "@/queries";
import DonutDetail from "@/components/DonutDetail";
import CommentList from "@/components/CommentList";
import { Suspense } from "react";
import CommentLoadingIndicator from "@/components/CommentListLoadingIndicator";

type DonutDetailPageProps = {
  // 💡 Note: route params are passed as promises in Next.js
  params: Promise<{ donutId: string }>;
};

export default async function DonutDetailPage({
  params,
}: DonutDetailPageProps) {
  console.log("Render DonutDetailPage");

  // we will see in a minute why we do not load data here...
  const donutPromise = params
    .then((p) => p.donutId)
    //  donut is loaded even donut details are cached :-(
    //   💡 cache also fetching donut
    .then((donutId) => fetchDonutDetails(donutId));

  // same as above, different endpoints
  //  🔎 Note that both requests are running in parallel
  //  🔎 Note that our loading indicator blocks the whole page
  //  💡 Add Suspense around
  //     🔎 Rendered RSC is streamd over same connection
  //        (similiar to TS start)
  const commentListPromise = params
    .then((p) => p.donutId)
    .then((donutId) => fetchComments(donutId));

  // run 'start:clean'
  //  🔎 Inspect Network-Tab
  //     - What do we see?
  //       -> 2x HTML (Spinner and Component)
  //       -> RSC Payload (more on that later)
  //     -> as second example take the landing page
  //       -> completly rendered
  return (
    <DonutDetail
      donutPromise={donutPromise}
      comments={
        // imho bug in Next.js -> we have to specify key prop here?
        <Suspense key="..." fallback={<CommentLoadingIndicator />}>
          <CommentList commentsPromise={commentListPromise} />
        </Suspense>
      }
    />
  );
}
