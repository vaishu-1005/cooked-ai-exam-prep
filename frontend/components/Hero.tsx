import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gray-50 px-4 py-16 text-center sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Cooked: AI Exam Prep
        </h1>
        <p className="mt-4 text-base text-gray-600 sm:text-lg">
          Turn your notes into quizzes, summaries and a study plan, so you
          walk into every exam ready.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-block rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Get started
        </Link>
      </div>
    </section>
  );
}