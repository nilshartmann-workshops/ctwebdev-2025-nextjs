import { fetchComments } from "@/queries";

type CommentListProps = {
  donutId: string;
};

export default async function CommentList({ donutId }: CommentListProps) {
  // todo:
  // load comments from backend
  //
  // ----> copy into src/queries.ts:
  // export const fetchCommentsOpts = (donutId: string) =>
  //   queryOptions({
  //     queryKey: ["donuts", "detail", donutId, "comments"],
  //     async queryFn() {
  //       const r = await ky
  //         .get(`http://localhost:7200/api/donuts/${donutId}/comments`)
  //         .json();
  //       return DonutCommentDtoList.parse(r);
  //     },
  //   });
  //  -------------------------------
  //  ----> remove this line:
  // const comments: DonutCommentDtoList = [];
  //  ----> ...and use this line instead to load comments here:
  const comments = await fetchComments(donutId);

  return comments.map((c) => (
    <div key={c.id} className={"CommentItem"}>
      <p>
        {c.text} <span className={"text-dough"}>({c.author})</span>
      </p>
    </div>
  ));
}
