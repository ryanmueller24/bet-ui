import { useQuery } from '@tanstack/react-query';
import { API_CONFIG } from '../config/api';

// What we get from the API (Teams)
interface Team {
  id: number;
  abbreviation: string;
  displayName: string;
  logo: string;
}

// What we receive from the API
interface TeamsResponse {
  teams: Team[];
}

// Function to fetch teams data
const fetchTeams = async (): Promise<TeamsResponse> => {
  const API_URL = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TEAMS;
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error('Failed to fetch teams');
  }
  
  return response.json();
};

// Custom hook that uses TanStack Query
export const useTeams = () => {
  return useQuery({
    queryKey: ['teams'], // Unique key for this query
    queryFn: fetchTeams, // Function to fetch the data
    // The staleTime and cacheTime are inherited from the QueryClient defaults
    // but you can override them here if needed for this specific query
  });
};
