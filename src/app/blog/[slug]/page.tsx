import { blog } from "../../lib/data";


export default function Post({ params }: { params: { slug: string } }) {
  const post = blog.find(b => b.slug === params.slug);
  if (!post) return <div>Post not found</div>;

  return (
    <div>
      <h2 className="text-3xl font-bold">{post.title}</h2>
      <div className="mt-4">{post.content}</div>
    </div>
  );
}
