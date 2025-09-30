export const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_URL,
    ENDPOINTS: {
      TEAMS: '/teams',
      TEAM_STATS: '/teams/{teamId}',
      TEAM_ROSTER: '/teams/{teamId}/players',
      PLAYER_STATS: '/players/{playerId}/stats/{position}',
    }
  };