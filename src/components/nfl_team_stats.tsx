import '../components/components.css'

interface NflTeamStatsProps {
  teamStats: any;
}

function NflTeamStats({ teamStats }: NflTeamStatsProps) {

  function nearestWholeNumber(number: number) {
    return Math.round(number);
  }

  return (
    <div className="nfl-team-stats">
      {teamStats ? (
        <div>
            <p>Record: {teamStats.record?.[0]?.summary || 'N/A'}</p>
            <p>Points Against: {nearestWholeNumber(teamStats.record?.[0]?.stats?.find((stat: any) => stat.name === 'avgPointsAgainst')?.value || 0)}</p>
            <p>Points For: {nearestWholeNumber(teamStats.record?.[0]?.stats?.find((stat: any) => stat.name === 'avgPointsFor')?.value || 0)}</p>
        </div>
      ) : (
        <p>Loading team statistics...</p>
      )}
    </div>
  );
}

export default NflTeamStats;