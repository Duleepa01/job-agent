import StatCard from "@/components/StatCard";

export default function Dashboard() {
  const stats = {
    jobsFound: 386,
    highMatches: 24,
    applications: 42,
    interviews: 3,
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Jobs Found" value={stats.jobsFound} />
        <StatCard label="High Matches" value={stats.highMatches} />
        <StatCard label="Applications" value={stats.applications} />
        <StatCard label="Interviews" value={stats.interviews} />
      </div>
    </main>
  );
}