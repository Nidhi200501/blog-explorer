import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: { id: string };
};

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
};

// Fetch one blog post based on ID.
// Return null instead of throwing if anything goes wrong.
async function getPost(id: string): Promise<Post | null> {
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    if (!res.ok) {
      return null;
    }

    const post = (await res.json()) as Post;

    // If JSONPlaceholder returns an empty object
    if (!post.id) {
      return null;
    }

    return post;
  } catch {
    return null;
  }
}

// Fetch author details using userId from the post.
async function getUser(userId: number): Promise<User | null> {
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );

    if (!res.ok) {
      return null;
    }

    const user = (await res.json()) as User;
    return user;
  } catch {
    return null;
  }
}

// MAIN PAGE: This shows one blog based on the URL ID.
export default async function BlogDetailPage({ params }: Props) {
  const post = await getPost(params.id); // Get selected blog

  // If no post → show 404 instead of crashing.
  if (!post) {
    notFound();
  }

  const author = await getUser(post.userId); // Get author info

  return (
    <main className="min-h-screen flex justify-center px-4 py-8">
      <div className="w-full max-w-3xl">
        <Link
          href="/blogs"
          className="inline-flex text-sm text-blue-400 hover:text-blue-300 mb-4"
        >
          ← Back to Blogs
        </Link>

        <article className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h1 className="text-2xl font-bold mb-3">{post.title}</h1>

          <div className="text-sm text-slate-300 mb-4">
            {author ? (
              <>
                <p>
                  <span className="font-semibold">Author:</span>{" "}
                  {author.name} (@{author.username})
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  {author.email}
                </p>
              </>
            ) : (
              <p className="text-red-400">
                Could not load author information.
              </p>
            )}
          </div>

          <p className="text-slate-100 leading-relaxed whitespace-pre-line">
            {post.body}
          </p>
        </article>
      </div>
    </main>
  );
}