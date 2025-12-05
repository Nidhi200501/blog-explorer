import Link from "next/link";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export default async function BlogsPage() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen flex justify-center px-4 py-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Blogs</h1>

        <div className="space-y-4">
          {posts.map((post) => {
            const shortDescription =
              post.body.length > 30
                ? post.body.slice(0, 30) + "..."
                : post.body;

            return (
              <article
                key={post.id}
                className="bg-slate-900 border border-slate-800 rounded-lg p-4 hover:border-blue-500 transition"
              >
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-sm text-slate-300 mb-3">
                  {shortDescription}
                </p>
                <Link
                  href={`/blogs/${post.id}`}
                  className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  Read More →
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}