import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
export default function Workouts() {
  return <CapabilityCard
    title="Workout suggestions"
    description="Recommend workouts from activity patterns."
    path="/api/workouts/suggestions/mona%40example.com"
    loadData={(path) => getJson<Record<string, unknown>>(path)}
    dataKey="suggestions"
    emptyText ="No workout suggestions available."
    renderItem={(suggestion) => `${String(suggestion.title ?? 'Workout')}${suggestion.reason ? ` - ${String(suggestion.reason)}` : ''}`}
  />;
}
