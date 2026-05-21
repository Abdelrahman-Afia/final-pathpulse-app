import { Outlet } from 'react-router-dom';
import './AppShell.css';

export default function AppShell() {
  return (
    <div className="mobileAppRoot">
      <div className="phoneMain">
        <Outlet />
      </div>
    </div>
  );
}
