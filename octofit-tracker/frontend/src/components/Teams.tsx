import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
export default function Teams() {
  return <CapabilityCard
    title="Teams"
    description="Manage teams and members."
    path="/api/teams"
    loadData={getJson}
    dataKey="teams"
    emptyText="No teams available."
    renderItem ={(team) => {
      const members = Array.isArray(team.members) ? team.members.map(String).join(', ') : '';
      return `${String(team.name ?? 'Team')}${members ? ` - ${members}` : ''}`;
    }}
  />;
}
