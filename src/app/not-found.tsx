import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF9F6] px-4 text-center">
      <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#2C7865]">
        404 · PAGE NOT FOUND
      </div>
      <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#09322C]">
        We couldn&apos;t find that aisle.
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#566B65]">
        Return to Britain&apos;s African produce marketplace to browse fresh yams, swallow flours,
        spices, and verified UK shops.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-[#09322C] px-7 py-3 text-sm font-bold text-white hover:bg-[#124A42]"
      >
        Back to Rayvvin UK
      </Link>
    </div>
  )
}
