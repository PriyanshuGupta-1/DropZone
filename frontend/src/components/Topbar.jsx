import { ShieldCheck, LogOut } from "lucide-react";

export default function Topbar({ user, onLogout, onLogoClick }) {
  return (
    <header className="topbar">
      <button type="button" className="brand-btn" onClick={onLogoClick}>
        <span className="brand-mark">
          <ShieldCheck size={18} />
        </span>
        <span>
          <span className="brand-title">DropZone</span>
          <span className="brand-sub">Local disk file transfers</span>
        </span>
      </button>

      {user ? (
        <div className="user-chip">
          <span className="user-pill">{user.name || user.email}</span>
          <button type="button" className="btn btn-sm" onClick={onLogout}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      ) : (
        <div className="user-chip">
          <button type="button" className="btn btn-sm" onClick={() => onLogoClick?.()}>
            Overview
          </button>
        </div>
      )}
    </header>
  );
}