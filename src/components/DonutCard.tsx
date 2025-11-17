"use client";
import Link from "next/link";
import { DonutDto } from "@/types";
import DonutLikeButton from "@/components/DonutLikeButton";

type DonutCardProps = {
  donut: DonutDto;
};

export default function DonutCard({ donut }: DonutCardProps) {
  return (
    <div className={"DonutCard group"}>
      <img alt={donut.name} src={`/images/${donut.image}`} />
      <div className={"content"}>
        <Link href={`/donuts/${donut.id}`} prefetch={false}>
          <h2>{donut.name}</h2>
        </Link>
        <div className={"buttons"}>
          <DonutLikeButton donutId={donut.id} currentLikes={donut.likes} />

          {/*<FavButton variant={"sm"} donutId={donut.id} />*/}
        </div>
      </div>
    </div>
  );
}
