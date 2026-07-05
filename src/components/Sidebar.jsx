import { FacilityIcon, UsersIcon } from './Icons.jsx';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo-row">
        <span className="logo-mark" />
        <span className="logo-text">Logotype</span>
      </div>

      <nav className="side-nav" aria-label="Main navigation">
        <a href="#employees" className="side-link">
          <UsersIcon />
          Employees
        </a>
        <a href="#facilities" className="side-link side-link--active">
          <FacilityIcon />
          Facilities
        </a>
      </nav>

      <div className="profile-card">
        <div className="profile-avatar">CA</div>
        <div className="profile-copy">
          <strong>Full Name</strong>
          <span>exampleemail@gmail.com</span>
        </div>
      </div>
    </aside>
  );
}
