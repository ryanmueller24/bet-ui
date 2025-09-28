import { useLocation, useParams } from 'react-router-dom'
import '../styling/index.css'
import NflTeamStats from '../components/nfl_team_stats'
import MainNav from '../components/main_nav.tsx'
import NflTeamRoster from '../components/nfl_team_roster'
import { useTeamStats } from '../hooks/useTeamStats.ts'

function TeamDetail() {
    const { teamId } = useParams()
    const location = useLocation()
    const teamName = location.state?.teamName || `No Team Selected`
    const { data, isLoading, error } = useTeamStats(teamId || '');
    
      // Handle loading state
  if (isLoading) {
    return <div className="nfl-team-roster">Loading team stats...</div>;
  }

  // Handle error state
  if (error) {
    return <div className="nfl-team-roster">Error loading team stats: {error.message}</div>;
  }

  // Handle no data
  if (!data?.team) {
    return <div className="nfl-team-roster">No team stats found</div>;
  }
    
    return (
      <div className="team-detail-container">
        <MainNav />
        <div className="team-detail-component">
          <h1 className="home-title">Team Stats for: {teamName}</h1>
          {data && (
            <img src={data.team.logo} alt={data.team.displayName} style={{width: '100px', height: '100px', marginRight: '10px'}} />
          )}
          <NflTeamStats teamStats={data} />
          {teamId && <NflTeamRoster teamId={teamId} />}
        </div>
      </div>
    )
  }
  
  export default TeamDetail