import { fetchDonutDetails } from "@/queries";
import { notFound } from "next/navigation";
import Donut from "@/components/Donut";
import { ReactNode, Suspense } from "react";
import CommentList from "@/components/CommentList";

// export function generateStaticParams() {
//   return [{ donutId: "1" }];
// }

type DonutDetailPageProps = {
  params: Promise<{ donutId: string }>;
};
export default async function DonutDetailPage({
  params,
}: DonutDetailPageProps) {
  console.log("Render DonutDetailPage");

  return (
    <DonutDetail params={params} comments={<CommentList params={params} />} />
  );
}

// async function CommentListWrapper({
//   params,
//   children,
// }: {
//   params: Promise<{ donutId: string }>;
//   children?: ReactNode;
// }) {
//   console.log("Render DonutListWrapper");
//   const { donutId } = await params;
//
//   return <CommentList donutId={donutId} />;
// }

async function DonutDetail({
  params,
  comments,
}: {
  params: Promise<{ donutId: string }>;
  comments?: ReactNode;
}) {
  "use cache";
  console.log("Render DonutDetail");
  const { donutId } = await params;
  const donut = await fetchDonutDetails(donutId);

  if (!donut) {
    throw notFound();
  }

  return (
    <div className={"DonutDetail"}>
      <Donut donut={donut} />
      {new Date().toLocaleTimeString()}

      <div className={"CommentList"}>
        <h1>What the Snackers Say</h1>
        {comments}
      </div>
    </div>
  );
}
