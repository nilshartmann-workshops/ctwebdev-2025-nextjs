import { Suspense } from "react";
import { DonutDto } from "@/types";
import CommentLoadingIndicator from "@/components/CommentListLoadingIndicator";
import CommentList from "@/components/CommentList";
import Donut from "@/components/Donut";

type DonutDetailProps = {
  donut: DonutDto;
};
export default function DonutDetail({ donut }: DonutDetailProps) {
  return null;
}
