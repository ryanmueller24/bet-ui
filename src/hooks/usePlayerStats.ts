import { useQuery } from '@tanstack/react-query';
import { API_CONFIG } from '../config/api';

// What we get from the API (Player Stats) - flexible for any position
interface PlayerStats {
  [key: string]: any; // Allows any stat properties for any position (QB, RB, DB, etc.)
}

// What we receive from the API - the stats are returned directly
type PlayerStatsResponse = PlayerStats;

// Function to fetch player stats data
const fetchPlayerStats = async (playerId: string, position: string): Promise<PlayerStatsResponse> => {
  const API_URL = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.PLAYER_STATS.replace('{playerId}', playerId).replace('{position}', position);
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error('Failed to fetch player stats');
  }
  
  return response.json();
};

// Custom hook that uses TanStack Query
export const usePlayerStats = (playerId: string, position: string) => {
  return useQuery({
    queryKey: ['playerStats', playerId, position], // Unique key for this query
    queryFn: () => fetchPlayerStats(playerId, position), // Function to fetch the data
    enabled: !!playerId && !!position, // Only run query if playerId and position exist
    // The staleTime and cacheTime are inherited from the QueryClient defaults
    // but you can override them here if needed for this specific query
  });
};
