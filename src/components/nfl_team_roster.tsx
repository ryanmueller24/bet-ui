import { useRoster } from '../hooks/useRoster';

interface NflTeamRosterProps {
  teamId: string;
}

function NflTeamRoster({ teamId }: NflTeamRosterProps) {
  const { data, isLoading, error, isFetching } = useRoster(teamId);
  
  // Debug logging
  console.log(`📊 Roster Component for team ${teamId}:`, {
    isLoading,
    isFetching,
    hasData: !!data,
    error: error?.message
  });

  // Handle loading state
  if (isLoading) {
    return <div className="nfl-team-roster">Loading roster...</div>;
  }

  // Handle error state
  if (error) {
    return <div className="nfl-team-roster">Error loading roster: {error.message}</div>;
  }

  // Handle no data
  if (!data?.players) {
    return <div className="nfl-team-roster">No roster found</div>;
  }

  return (
    <div className="nfl-team-roster">
      <h3>Team Roster ({data.total} players)</h3>
      <div className="nfl-team-roster-container">
        {data.players.map((player) => (
          <button key={player.id} className="nfl-team-roster-item" onClick={() => console.log(`Clicked on ${player.name}`)}>
            <img 
              src={player.headshot} 
              alt={player.name} 
              style={{width: '50%', height: '50%'}} 
            />
            <div className="player-info">
              <p><strong>{player.name}</strong></p>
              <p>{player.position}</p>
              <p>{player.jersey ? `#${player.jersey}` : 'No Number'}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default NflTeamRoster;