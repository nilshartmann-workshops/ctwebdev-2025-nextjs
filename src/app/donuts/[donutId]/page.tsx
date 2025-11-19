type DonutDetailPageProps = {
  params: Promise<{ donutId: string }>;
};

export default async function DonutDetailPage({
  params,
}: DonutDetailPageProps) {
  console.log("Render DonutDetailPage");

  return null;
}
