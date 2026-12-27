import { useEffect, useState, type SubmitEvent } from "react";
import createRandomPost from "./utils/helpers";
import { PostProvider, usePosts } from "./contexts/PostContext";

function App() {
  const [isFakeDark, setIsFakeDark] = useState(false);

  // Whenever `isFakeDark` changes, we toggle the `fake-dark-mode` class on the HTML element (see in "Elements" dev tool).
  useEffect(
    function () {
      document.documentElement.classList.toggle("fake-dark-mode");
    },
    [isFakeDark],
  );

  return (
    <section className="min-h-screen bg-zinc-50 px-5 py-6 text-zinc-900 transition-colors sm:px-8 lg:px-12">
      <button
        onClick={() => setIsFakeDark((isFakeDark) => !isFakeDark)}
        aria-label="Toggle theme"
        className="fixed bottom-6 right-6 z-50 flex size-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg shadow-lg transition hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-xl"
      >
        {isFakeDark ? "☀️" : "🌙"}
      </button>

      <div className="mx-auto max-w-7xl">
        <PostProvider>
          <Header />
          <Main />
          <Archive />
          <Footer />
        </PostProvider>
      </div>
    </section>
  );
}

function Header() {
  const { onClearPosts } = usePosts();

  return (
    <header className="flex flex-col gap-5 border-b border-zinc-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
          Max Blog<span className="text-zinc-400">.</span>
        </h1>
        <p className="mt-1 text-xs text-zinc-500">
          Your personal space for thoughts and ideas.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Results />
        <SearchPosts />
        <button
          onClick={onClearPosts}
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          Clear posts
        </button>
      </div>
    </header>
  );
}

function SearchPosts() {
  const { searchQuery, setSearchQuery } = usePosts();

  return (
    <input
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      placeholder="Search posts..."
      className="w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 sm:w-56"
    />
  );
}

function Results() {
  const { posts } = usePosts();

  return (
    <p className="text-xs font-medium text-zinc-500">
      <span className="font-semibold text-zinc-900">{posts.length}</span> posts
      found
    </p>
  );
}

function Main() {
  return (
    <main className="py-8">
      <FormAddPost />
      <Posts />
    </main>
  );
}

function Posts() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-800">Recent posts</h2>
      </div>
      <List />
    </section>
  );
}

function FormAddPost() {
  const { onAddPost } = usePosts();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = function (e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!body || !title) return;
    onAddPost({ title, body });
    setTitle("");
    setBody("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-10 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">
            Create a new post
          </h3>
          <p className="mt-1 text-xs text-zinc-400">
            Write something worth remembering.
          </p>
        </div>
        <span className="hidden rounded-md bg-zinc-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 sm:inline-block">
          New post
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post title"
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-900 outline-none transition placeholder:font-normal placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-2 focus:ring-zinc-100 sm:w-1/4"
        />

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Start writing your post..."
          rows={1}
          className="min-h-11 w-full flex-1 resize-none rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm leading-5 text-zinc-700 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-2 focus:ring-zinc-100"
        />

        <button
          type="submit"
          className="shrink-0 rounded-lg bg-zinc-900 px-5 py-3 text-xs font-semibold text-white transition hover:bg-zinc-700 active:scale-[0.98]"
        >
          Add post
        </button>
      </div>
    </form>
  );
}

function List() {
  const { posts } = usePosts();

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {posts.map((post, i) => (
        <li
          key={i}
          className="group rounded-xl border border-zinc-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-md bg-zinc-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Note {String(i + 1).padStart(2, "0")}
            </span>
            <span className="size-1.5 rounded-full bg-zinc-300 transition group-hover:bg-zinc-900" />
          </div>

          <h3 className="mb-2 line-clamp-2 text-base font-semibold capitalize leading-6 tracking-tight text-zinc-900">
            {post.title}
          </h3>

          <p className="line-clamp-5 text-sm leading-6 text-zinc-500">
            {post.body}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Archive() {
  // Here we don't need the setter function. We're only using state to store these posts because the callback function passed into useState (which generates the posts) is only called once, on the initial render. So we use this trick as an optimization technique, because if we just used a regular variable, these posts would be re-created on every render. We could also move the posts outside the components, but I wanted to show you this trick 😉
  const { onAddPost } = usePosts();
  const [posts] = useState(() =>
    // 💥 WARNING: This might make your computer slow! Try a smaller `length` first
    Array.from({ length: 10000 }, () => createRandomPost()),
  );

  const [showArchive, setShowArchive] = useState(false);

  return (
    <aside className="mt-12 overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">Post archive</h2>
          <p className="mt-1 text-xs text-zinc-500">
            Explore and restore posts from your archive.
          </p>
        </div>

        <button
          onClick={() => setShowArchive((s) => !s)}
          className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
        >
          {showArchive ? "Hide archive posts" : "Show archive posts"}
        </button>
      </div>

      {showArchive && (
        <ul className="max-h-96 divide-y divide-zinc-100 overflow-y-auto border-t border-zinc-200">
          {posts.map((post, i) => (
            <li
              key={i}
              className="flex flex-col justify-between gap-3 px-5 py-4 transition hover:bg-zinc-50 sm:flex-row sm:items-center sm:px-6"
            >
              <p className="min-w-0 text-sm leading-6 text-zinc-600">
                <strong className="font-semibold text-zinc-900">
                  {post.title}:
                </strong>{" "}
                {post.body}
              </p>

              <button
                onClick={() => onAddPost(post)}
                className="shrink-0 self-start rounded-lg bg-zinc-100 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-900 hover:text-white sm:self-center"
              >
                Add as new post
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-200 py-6 text-center">
      <p className="text-xs text-zinc-400">
        &copy; {new Date().getFullYear()} Max Blog. All rights reserved.
      </p>
    </footer>
  );
}

export default App;
