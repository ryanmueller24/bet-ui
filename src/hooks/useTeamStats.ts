import { useQuery } from '@tanstack/react-query';
import { API_CONFIG } from '../config/api';

interface Team {
  id: number;
  abbreviation: string;
  displayName: string;
  logo: string;
  location: string;
}
interface Record {
  summary: string;
  stats: Stat[];
}
interface Stat {
  name: string;
  value: number;
}

// What we receive from the API
interface TeamsStatsResponse {
  team: Team;
  record: Record[];
}

// Function to fetch team stats data
const fetchTeamStats = async (teamId: string): Promise<TeamsStatsResponse> => {
    const API_URL = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TEAM_STATS.replace('{teamId}', teamId);
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error('Failed to fetch team stats');
    }
    
    const data = await response.json();
    return data;
};

// Custom hook that uses TanStack Query
export const useTeamStats = (teamId: string) => {
    return useQuery({
      queryKey: ['teamStats', teamId], // Unique key for this query (includes teamId)
      queryFn: () => fetchTeamStats(teamId), // Function to fetch the data
      enabled: !!teamId, // Only run query if teamId exists
      // The staleTime and cacheTime are inherited from the QueryClient defaults
      // but you can override them here if needed for this specific query
    });
  };