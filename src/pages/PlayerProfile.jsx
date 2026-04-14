import { playerProfile } from "../lib/mockData";
import PlayerHeader from "../components/player/PlayerHeader";
import PlayerStatsGrid from "../components/player/PlayerStatsGrid";
import PlayerChart from "../components/player/PlayerChart";
import PlayerRecentMatches from "../components/player/PlayerRecentMatches";

export default function PlayerProfile() {
  const player = playerProfile;

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6 pb-12">
      <PlayerHeader player={player} />
      <PlayerStatsGrid stats={player.stats} />
      <PlayerChart data={player.seasonGoals} />
      <PlayerRecentMatches matches={player.recentMatches} />
    </div>
  );
}