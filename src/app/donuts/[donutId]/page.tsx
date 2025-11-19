import { fetchDonutDetails } from "@/queries";
import DonutDetail from "@/components/DonutDetail";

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
    .then((donutId) => fetchDonutDetails(donutId));

  // run 'start:clean'
  //  🔎 Inspect Network-Tab
  //     - What do we see?
  //       -> 2x HTML (Spinner and Component)
  //       -> RSC Payload (more on that later)
  //     -> as second example take the landing page
  //       -> completly rendered
  return <DonutDetail donutPromise={donutPromise} />;
}
