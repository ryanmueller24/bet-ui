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

  const title = `Team Stats for: ${teamName}`
    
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
        <MainNav title={title}/>
        <div className="team-detail-component">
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