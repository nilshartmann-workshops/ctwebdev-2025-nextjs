import { fetchDonutList } from "@/queries";
import DonutList from "@/components/DonutList";

export default async function DonutsPage() {
  const donuts = await fetchDonutList();

  return (
    <div className={"DonutListRouteComponent"}>
      {/*<div className={"OrderButtons"}>*/}
      {/*  <Link*/}
      {/*    to={"/donuts"}*/}
      {/*    search={{*/}
      {/*      orderBy: "name",*/}
      {/*    }}*/}
      {/*  >*/}
      {/*    Name*/}
      {/*  </Link>*/}
      {/*  <Link*/}
      {/*    to={"/donuts"}*/}
      {/*    search={{*/}
      {/*      orderBy: "likes",*/}
      {/*    }}*/}
      {/*  >*/}
      {/*    Likes*/}
      {/*  </Link>*/}
      {/*</div>*/}

      <DonutList donuts={donuts} />
      {/* example: global state behaviour of cache */}
      {/*<FavList favIds={["1", "2"]} />*/}
    </div>
  );
}
