import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
export default function Leaderboard() {
  return <CapabilityCard
    title="Leaderboard"
    description="Compare team point totals."
    path="/api/leaderboard"
    loadData={(path) => getJson<Record<string, unknown>>(path)}
    dataKey ="leaderboard"
    emptyText="No leaderboard scores available."
    renderItem={(entry) => `#${String(entry.rank ?? '')} ${String(entry.teamName ?? 'Team')} - ${String(entry.totalPoints ?? 0)} points`}
  />;
}
