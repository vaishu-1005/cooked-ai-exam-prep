import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";

export default function NotesPage() {
  return (
    <PageLayout
      title="Notes"
      description="Keep all your class notes in one organised place."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Operating Systems" description="Process scheduling notes." href="/notes" />
        <Card title="DBMS" description="Normalisation and SQL joins." href="/notes" />
        <Card title="Computer Networks" description="OSI model summary." href="/notes" />
      </div>
    </PageLayout>
  );
}