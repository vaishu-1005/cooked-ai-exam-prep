import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <Card
            title="Dashboard"
            description="Track your study progress and upcoming exams."
            href="/dashboard"
          />
          <Card
            title="Notes"
            description="Keep all your class notes in one place."
            href="/notes"
          />
          <Card
            title="AI Feature"
            description="Generate quizzes and summaries from your notes."
            href="/ai-feature"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}