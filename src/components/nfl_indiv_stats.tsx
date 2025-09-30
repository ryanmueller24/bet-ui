import '../components/components.css'
import { usePlayerStats } from '../hooks/usePlayerStats';

interface NflTeamStatsProps {
  playerId: string;
  position: string;
  player?: any; // Player object from roster
}

function NflTeamStats({ playerId, position, player }: NflTeamStatsProps) {
  const { data, isLoading, error, isFetching } = usePlayerStats(playerId, position);

  function nearestWholeNumber(number: number) {
    return Math.round(number);
  }

  // Handle loading state
  if (isLoading) {
    return <div className="nfl-team-stats">Loading player statistics...</div>;
  }

  // Handle error state
  if (error) {
    return <div className="nfl-team-stats">Error loading player stats: {error.message}</div>;
  }

  // Handle no data
  if (!data) {
    return <div className="nfl-team-stats">No player statistics found</div>;
  }


  const playerStats = data;

  return (
    <div className="nfl-team-stats">
      <div>
      <img className="player-headshot"
        src={player.headshot} 
        alt={player.name} 
        style={{width: '50%', height: '50%'}} 
        />
        <h3>Player Statistics</h3>
        <p>Games Played: {playerStats.gamesPlayed || 'N/A'}</p>
        <p>Completion %: {playerStats.completionPct ? nearestWholeNumber(playerStats.completionPct) : 'N/A'}%</p>
        <p>Completions: {playerStats.completions || 'N/A'}</p>
        <p>Interception %: {playerStats.interceptionPct ? nearestWholeNumber(playerStats.interceptionPct) : 'N/A'}%</p>
        <p>Interceptions: {playerStats.interceptions || 'N/A'}</p>
        <p>Net Passing Yards/Game: {playerStats.netPassingYardsPerGame ? nearestWholeNumber(playerStats.netPassingYardsPerGame) : 'N/A'}</p>
      </div>
    </div>
  );
}

export default NflTeamStats;