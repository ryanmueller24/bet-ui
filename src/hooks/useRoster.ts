import { useQuery } from '@tanstack/react-query';
import { API_CONFIG } from '../config/api';

// What we get from the API (Roster)
interface Roster {
  id: number;
  name: string;
  position: string;
  jersey: string;
  headshot: string;
}

// What we receive from the API
interface RosterResponse {
  players: Roster[];
  total: number;
}

// Function to fetch roster data
const fetchRoster = async (teamId: string): Promise<RosterResponse> => {
  const API_URL = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TEAM_ROSTER.replace('{teamId}', teamId);
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error('Failed to fetch roster');
  }
  
  const data = await response.json();
  return data;
};

// Custom hook that uses TanStack Query
export const useRoster = (teamId: string) => {
  return useQuery({
    queryKey: ['roster', teamId], // Unique key for this query (includes teamId)
    queryFn: () => fetchRoster(teamId), // Function to fetch the data
    enabled: !!teamId, // Only run query if teamId exists
    // The staleTime and cacheTime are inherited from the QueryClient defaults
    // but you can override them here if needed for this specific query
  });
};