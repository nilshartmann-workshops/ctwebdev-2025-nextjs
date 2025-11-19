import { fetchComments } from "@/queries";
import { DonutCommentDtoList } from "@/types";
import CurrentTime from "@/components/CurrentTime";

type CommentListProps = {
  commentsPromise: Promise<DonutCommentDtoList>;
};
export default async function CommentList({
  commentsPromise,
}: CommentListProps) {
  console.log("Render CommentList");
  const comments = await commentsPromise;

  return (
    <div className={"flex flex-col items-center gap-y-8"}>
      <CurrentTime />
      {comments.map((c) => (
        <div key={c.id} className={"CommentItem"}>
          <p>
            {c.text} <span className={"text-dough"}>({c.author})</span>
          </p>
        </div>
      ))}
    </div>
  );
}
