import {React , useState} from 'react';
import { Link , useNavigate} from 'react-router-dom'; 
import '../../styles/User.css';
import UserTable from './UserTable';
import Sidebar from '../../components/Sidebar'


const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };
  return (
    <div className="dashboard">
           <Sidebar />

      <div className="main-content">
        <iframe title="Dashboard" width="1140" height="541.25" src="https://app.powerbi.com/reportEmbed?reportId=0f14b39c-0287-4450-bcf5-f06d2cc3a8d7&autoAuth=true&ctid=aadc0e0a-65ee-471a-99a1-9f86faecbaed" frameborder="0" allowFullScreen="true"></iframe>
      </div>
    </div>
  );
};

export default Dashboard