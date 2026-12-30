import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">Cooked: AI Exam Prep</h1>
      </main>
      <Footer />
    </div>
  );
}