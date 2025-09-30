import { useNavigate } from 'react-router-dom';
import { useTeams } from '../hooks/useTeams';
import '../components/components.css'

function NflTeamNav() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useTeams();

  const handleTeamClick = (teamId: number, teamName: string) => {
    navigate(`/nfl-team/${teamId}`, { state: { teamName } });
  };

  // Handle loading state
  if (isLoading) {
    return <div className="nfl-team-nav">Loading teams...</div>;
  }

  // Handle error state
  if (error) {
    return <div className="nfl-team-nav">Error loading teams: {error.message}</div>;
  }

  // Handle no data
  if (!data?.teams) {
    return <div className="nfl-team-nav">No teams found</div>;
  }

  return (
    <div>
      <div>      
        <h1 className="home-title">Team Insights</h1>
      </div>
      <div className="nfl-team-nav">
        {data.teams.map(team => (
          <button key={team.abbreviation} onClick={() => handleTeamClick(team.id, team.displayName)}> 
            <img src={team.logo} alt={team.displayName} style={{width: '30px', height: '30px', marginRight: '10px'}} />
            {team.displayName} 
          </button>
        ))}
      </div>
    </div>
  );
}

export default NflTeamNav;