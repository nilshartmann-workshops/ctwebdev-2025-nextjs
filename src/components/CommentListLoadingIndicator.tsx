import LoadingIndicator from "@/components/LoadingIndicator";

export default function CommentLoadingIndicator() {
  return (
    <LoadingIndicator>
      <span className={"font-caveat"}>Comments loading...</span>
    </LoadingIndicator>
  );
}
