import { useRoster } from '../hooks/useRoster';
import { NFL_POSITIONS } from '../constants/nfl_positions';
import { useState } from 'react';
import NflTeamStats from './nfl_indiv_stats';

interface NflTeamRosterProps {
  teamId: string;
}

function NflTeamRoster({ teamId }: NflTeamRosterProps) {
  const { data, isLoading, error, isFetching } = useRoster(teamId);
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  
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

  const handlePlayerClick = (player: any) => {
    setSelectedPlayer(player);
    setPopupOpen(true);
  };

  // Group players by position
  const playersByPosition = data.players.reduce((acc, player) => {
    const position = player.position;
    if (!acc[position]) {
      acc[position] = [];
    }
    acc[position].push(player);
    return acc;
  }, {} as Record<string, typeof data.players>);

  // Use the order from NFL_POSITIONS constant
  const positionOrder = NFL_POSITIONS;
  
  // Calculate total players that will be shown and identify players not shown
  const playersShown = positionOrder.reduce((total, position) => {
    const playersAtPosition = playersByPosition[position];
    return total + (playersAtPosition ? playersAtPosition.length : 0);
  }, 0);

  // Find players that don't match any position in NFL_POSITIONS
  const playersNotShown = data.players.filter(player => 
    !NFL_POSITIONS.includes(player.position as any)
  );
  

  return (
    <div className="nfl-team-roster">
      <h3>Team Roster ({data.total} players), {playersShown} players shown</h3>
      
      {positionOrder.map((position) => {
        const playersAtPosition = playersByPosition[position];
        if (!playersAtPosition || playersAtPosition.length === 0) {
          return null; // Don't render section if no players at this position
        }
        return (
          <div key={position} className="position-section">
            <h4 className="position-header">{position}s ({playersAtPosition.length})</h4>
            <div className="nfl-team-roster-container">
              {playersAtPosition.map((player) => (
                <button key={player.id} className="nfl-team-roster-item" onClick={() => handlePlayerClick(player)}>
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
      })}

      {/* Show players that are not displayed due to unknown positions */}
      {playersNotShown.length > 0 && (
        <div className="position-section">
          <h4 className="position-header">Other Positions ({playersNotShown.length})</h4>
          <div className="nfl-team-roster-container">
            {playersNotShown.map((player) => (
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
      )}

    {isPopupOpen && (
        <div className="popup-overlay" onClick={() => setPopupOpen(false)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedPlayer?.name}</h3>
             <NflTeamStats playerId={selectedPlayer.id} position={selectedPlayer.position_abbreviation} player={selectedPlayer} />
            <button onClick={() => setPopupOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
);
}

export default NflTeamRoster;