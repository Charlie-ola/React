import { useNavigate } from 'react-router-dom';

function Header({ userName }) {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="brand-logo" onClick={() => navigate('/home')} style={{cursor: 'pointer'}}>
        Banco Mi Plata
      </div>
      <div className="user-nav">
        <span className="icon-bell">🔔</span>
        <div className="user-profile">
          <div className="user-avatar">👤</div>
          <span className="user-name">{userName}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
