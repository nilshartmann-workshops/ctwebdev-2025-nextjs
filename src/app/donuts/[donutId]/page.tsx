import { fetchDonutDetails } from "@/queries";
import DonutDetail from "@/components/DonutDetail";
import { notFound } from "next/navigation";

type DonutDetailPageProps = {
  params: Promise<{ donutId: string }>;
};
export default async function DonutDetailPage({
  params,
}: DonutDetailPageProps) {
  const { donutId } = await params;

  const donut = await fetchDonutDetails(donutId);

  if (!donut) {
    throw notFound();
  }

  return <DonutDetail donut={donut} />;
}
