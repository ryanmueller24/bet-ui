import { useEffect, useState } from 'react';
import { API_CONFIG } from '../config/api';
import { useNavigate } from 'react-router-dom';
import '../components/components.css'

function MainNav(props: { title: string }) {
  const [teams, setTeams] = useState<any[]>([]);
  const navigate = useNavigate();
  const API_URL = API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TEAMS;

  const title = props.title;

  // Move useEffect inside the component
  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setTeams(data.teams); // Extract the teams array from the response
      });
  }, []);

  const handleTeamClick = () => {
    navigate(`/`);
  };

  return (
    <div className="nfl-team-nav">
      <button onClick={() => handleTeamClick()}> 
            Back
      </button>
      <h1 className="home-title">{title}</h1>
    </div>
  );
}

export default MainNav;