"use server";

import { saveDonutLike } from "@/queries";
import { revalidatePath } from "next/cache";

export async function likeDonut(donutId: string) {
  const updatedDonut = await saveDonutLike(donutId);

  revalidatePath("/donuts");
  revalidatePath(`/donuts/${donutId}`);

  return updatedDonut.likes;
}
