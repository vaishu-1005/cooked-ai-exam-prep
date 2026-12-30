import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";

export default function AIFeaturePage() {
  return (
    <PageLayout
      title="AI Feature"
      description="Turn your notes into quizzes and summaries with AI."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Card title="Quick Quizzes" description="Generate practice questions from your notes." href="/ai-feature" />
        <Card title="Smart Summaries" description="Get a short summary of any chapter." href="/ai-feature" />
      </div>
    </PageLayout>
  );
}