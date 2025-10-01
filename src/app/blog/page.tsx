import Link from "next/link";
import { blog } from "../lib/data";


export default function Blog() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Blog / Journal</h2>
      <div className="grid gap-4 mt-4">
        {blog.map(post => (
          <article key={post.slug} className="p-4 bg-white border rounded">
            <h3 className="font-semibold">{post.title}</h3>
            <p className="text-sm text-gray-600">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="inline-block mt-2 text-sm underline">Read</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
