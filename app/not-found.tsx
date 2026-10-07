import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-lime-300">404</p>
      <h1 className="text-4xl font-semibold tracking-[-0.05em] text-[#f4efe8]">This page is not available.</h1>
      <p className="mt-4 max-w-xl text-lg text-[#d8d0c4]">
        The content you are looking for may have moved or may not exist yet.
      </p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
        Return home
      </Link>
    </div>
  );
}
