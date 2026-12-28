import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
export default function Activities() {
  return <CapabilityCard
    title="Activities"
    description="Track student activity minutes and points."
    path="/api/activities"
    loadData={(path) => getJson<Record<string, unknown>>(path)}
    dataKey="activities"
    emptyText="No activities available."
    renderItem={(activity) => `${String(activity.type ?? 'Activity')} - ${String(activity.minutes ?? 0)} minutes - ${String(activity.points ?? 0)} points`}
  />;
}
