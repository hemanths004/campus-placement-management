import { User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// Heraldic Lion Logo — gold outline style matching the rampant lion (like RCB badge)
function LionLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Circular badge background */}
      <circle cx="60" cy="60" r="56" fill="url(#badgeBg)" stroke="url(#goldRing)" strokeWidth="2.5"/>

      {/* Crown at top */}
      <path d="M42 30 L48 18 L60 26 L72 18 L78 30 L74 34 L46 34 Z"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="44" y="32" width="32" height="5" rx="2" fill="url(#goldFill)" stroke="#92400e" strokeWidth="1"/>
      {/* Crown gems */}
      <circle cx="54" cy="24" r="2" fill="#ef4444"/>
      <circle cx="66" cy="24" r="2" fill="#3b82f6"/>
      <circle cx="60" cy="20" r="2.2" fill="#22c55e"/>

      {/* Lion body — rampant (standing on hind legs) */}
      {/* Hind leg left */}
      <path d="M46 95 C44 88 40 82 42 76 C44 70 48 72 50 76 L52 95 Z"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2"/>
      {/* Hind leg right */}
      <path d="M70 95 C72 88 76 82 74 76 C72 70 68 72 66 76 L64 95 Z"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2"/>
      {/* Feet */}
      <ellipse cx="49" cy="96" rx="5" ry="3" fill="url(#goldFill)" stroke="#92400e" strokeWidth="1"/>
      <ellipse cx="67" cy="96" rx="5" ry="3" fill="url(#goldFill)" stroke="#92400e" strokeWidth="1"/>

      {/* Torso */}
      <path d="M48 74 C46 66 46 58 50 52 L70 52 C74 58 74 66 72 74 Z"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2"/>

      {/* Mane — flowing curls */}
      <path d="M50 52 C44 48 36 46 34 38 C36 32 42 34 46 38 C42 30 44 22 50 24 C52 20 58 22 58 28 C58 22 64 20 68 24 C74 22 76 30 72 38 C76 34 82 32 84 38 C82 46 74 48 70 52"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.4" strokeLinejoin="round"/>

      {/* Head */}
      <ellipse cx="60" cy="44" rx="16" ry="14" fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.4"/>

      {/* Eyes */}
      <ellipse cx="55" cy="41" rx="3" ry="2.5" fill="white"/>
      <ellipse cx="65" cy="41" rx="3" ry="2.5" fill="white"/>
      <circle cx="55.5" cy="41.5" r="1.4" fill="#1e3a8a"/>
      <circle cx="65.5" cy="41.5" r="1.4" fill="#1e3a8a"/>
      {/* Eye shine */}
      <circle cx="55.8" cy="40.8" r="0.5" fill="white"/>
      <circle cx="65.8" cy="40.8" r="0.5" fill="white"/>

      {/* Nose */}
      <path d="M58 47 Q60 49 62 47" stroke="#92400e" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="60" cy="46" rx="2.5" ry="1.5" fill="#b45309"/>

      {/* Whisker lines */}
      <line x1="46" y1="45" x2="54" y2="46" stroke="#92400e" strokeWidth="0.8" opacity="0.6"/>
      <line x1="46" y1="47" x2="54" y2="47" stroke="#92400e" strokeWidth="0.8" opacity="0.6"/>
      <line x1="74" y1="45" x2="66" y2="46" stroke="#92400e" strokeWidth="0.8" opacity="0.6"/>
      <line x1="74" y1="47" x2="66" y2="47" stroke="#92400e" strokeWidth="0.8" opacity="0.6"/>

      {/* Front right paw raised — rampant pose */}
      <path d="M70 60 C76 54 84 52 88 56 C90 62 86 68 80 68 L72 68 Z"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2"/>
      <path d="M80 68 Q82 72 80 74 Q78 72 76 74 Q74 72 72 74 Q70 72 70 70"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round"/>

      {/* Front left paw */}
      <path d="M50 62 C44 58 36 56 34 62 C32 68 36 72 42 70 L50 68 Z"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2"/>
      <path d="M42 70 Q40 74 42 76 Q44 74 46 76 Q48 74 50 76 Q52 72 50 70"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round"/>

      {/* Tail — curling over back */}
      <path d="M70 76 C80 68 90 60 92 52 C94 44 90 38 86 42 C90 36 96 40 94 52 C92 64 82 74 72 82"
        stroke="#92400e" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M86 42 C84 38 80 38 80 42 C80 46 84 46 86 44 C88 46 88 50 84 52"
        fill="url(#goldFill)" stroke="#92400e" strokeWidth="1.2"/>

      {/* Defs */}
      <defs>
        <radialGradient id="badgeBg" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#eff6ff"/>
          <stop offset="100%" stopColor="#dbeafe"/>
        </radialGradient>
        <linearGradient id="goldFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a"/>
          <stop offset="40%" stopColor="#f59e0b"/>
          <stop offset="100%" stopColor="#d97706"/>
        </linearGradient>
        <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24"/>
          <stop offset="100%" stopColor="#92400e"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <nav className="fixed w-full top-0 z-50 navbar-glass animate-fade-in-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-18 py-2 items-center">

          {/* Logo + Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="animate-float relative">
              <div className="absolute -inset-1 rounded-full bg-blue-100/60 blur-sm group-hover:bg-blue-200/80 transition-all duration-500 animate-spin-slow" />
              <LionLogo size={50} />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight gradient-text block leading-tight">
                Campus Placements
              </span>
              <p className="text-[10px] text-blue-400 font-semibold tracking-[0.2em] uppercase">
                Tracking &amp; Preparation
              </p>
            </div>
          </Link>

          {/* Nav Actions */}
          <div className="flex items-center gap-3">
            {!user.userID && !user.role ? (
              <>
                <Link to="/login"
                  className="hover-lift flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 px-4 py-2 rounded-xl hover:bg-blue-50/80 transition-all duration-200">
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link to="/register"
                  className="btn-animated bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-200">
                  Register
                </Link>
              </>
            ) : (
              <button onClick={handleLogout}
                className="btn-animated flex items-center gap-2 bg-red-50 hover:bg-red-500 hover:text-white text-red-600 px-5 py-2.5 rounded-xl text-sm font-bold border border-red-200 shadow-sm">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
