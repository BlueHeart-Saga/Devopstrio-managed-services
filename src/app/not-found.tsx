import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-black text-white">
      <span className="text-sm font-bold uppercase tracking-wider text-rose-500 mb-2">
        404 Error
      </span>
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
        Page Not Found
      </h1>
      <p className="text-zinc-400 max-w-md mb-8 text-base">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-semibold transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
