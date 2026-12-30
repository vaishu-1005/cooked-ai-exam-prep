import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";

export default function DashboardPage() {
  return (
    <PageLayout
      title="Dashboard"
      description="See your study progress and upcoming exams at a glance."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Study streak" description="5 days in a row." href="/dashboard" />
        <Card title="Next exam" description="Data Structures in 12 days." href="/dashboard" />
        <Card title="Quizzes taken" description="8 quizzes this week." href="/ai-feature" />
      </div>
    </PageLayout>
  );
}