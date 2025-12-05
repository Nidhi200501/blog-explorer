import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Blog Explorer</h1>
        <p className="text-slate-300">
          Explore blogs fetched from JSONPlaceholder API.
        </p>
        <Link
          href="/blogs"
          className="inline-flex px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-medium"
        >
          Go to Blogs
        </Link>
      </div>
    </main>
  );
}