import { useState } from 'react';
import { Lock, Mail, ChevronRight, User as UserIcon, Eye, EyeOff, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

export default function Login() {
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInchargeLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const res = await axios.post('http://localhost:8085/api/auth/incharge', { username, password });
      if (res.data === 'Success') {
        localStorage.setItem('user', JSON.stringify({ role: 'INCHARGE' }));
        navigate('/incharge');
      }
    } catch { setError('Invalid Incharge credentials.'); }
    finally { setLoading(false); }
  };

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const res = await axios.post('http://localhost:8085/api/auth/student', { email: username, password });
      if (res.data) {
        localStorage.setItem('user', JSON.stringify(res.data));
        navigate('/student');
      }
    } catch { setError('Invalid student email or password.'); }
    finally { setLoading(false); }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setError(''); setLoading(true);
    try {
      const decoded: any = jwtDecode(credentialResponse.credential);
      const res = await axios.post('http://localhost:8085/api/auth/google', { name: decoded.name, email: decoded.email });
      localStorage.setItem('user', JSON.stringify(res.data));
      navigate('/student');
    } catch { setError('Failed to authenticate with Google.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 25%, #fce7f3 60%, #f0fdf4 100%)' }}>

      {/* Animated floating background orbs */}
      <div className="orb-blue  fixed top-16  left-[8%]  w-44 h-44 bg-blue-300/25  rounded-full blur-3xl pointer-events-none" />
      <div className="orb-pink  fixed top-[55%] right-[6%] w-56 h-56 bg-pink-300/20  rounded-full blur-3xl pointer-events-none" />
      <div className="orb-green fixed bottom-16 left-[30%] w-40 h-40 bg-green-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="orb-blue  fixed top-[40%] left-[5%]  w-24 h-24 bg-purple-300/15 rounded-full blur-2xl pointer-events-none" style={{ animationDelay: '4s' }} />
      <div className="orb-pink  fixed top-[20%] right-[20%] w-20 h-20 bg-red-200/20   rounded-full blur-2xl pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Card */}
      <div className="max-w-md w-full relative z-10">
        {/* Top sparkle badge */}
        <div className="flex justify-center mb-4 animate-bounce-pop">
          <span className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm text-blue-600 text-xs font-bold px-4 py-2 rounded-full shadow-lg border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
            PES University Placement Portal
          </span>
        </div>

        <div className="bg-white/88 backdrop-blur-2xl rounded-3xl shadow-2xl border border-blue-100/80 overflow-hidden animate-scale-in">
          <div className="p-8">
            <div className="text-center mb-8 animate-fade-in-up">
              <h2 className="text-4xl font-extrabold gradient-text tracking-tight mb-2">Welcome back</h2>
              <p className="text-blue-400/80 text-sm font-medium">Select your portal and sign in ✨</p>
            </div>

            {/* Role Toggle */}
            <div className="flex p-1.5 bg-blue-50 rounded-2xl mb-8 animate-fade-in-up stagger-1">
              {(['student', 'admin'] as const).map((r) => (
                <button key={r}
                  onClick={() => { setRole(r); setError(''); setUsername(''); setPassword(''); }}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
                    role === r
                      ? 'bg-white text-blue-700 shadow-lg scale-[1.04] animate-pulse-ring'
                      : 'text-gray-400 hover:text-blue-500 hover:scale-105'
                  }`}>
                  {r === 'student' ? '🎓 Student' : '🏢 In-Charge'}
                </button>
              ))}
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm animate-bounce-pop flex items-center gap-2">
                ⚠️ {error}
              </div>
            )}

            {role === 'student' ? (
              <div className="space-y-5">
                <form className="space-y-4" onSubmit={handleStudentLogin}>
                  {/* Email */}
                  <div className="animate-fade-in-up stagger-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-blue-300 group-focus-within:text-blue-600 transition-colors duration-200">
                        <Mail className="h-5 w-5" />
                      </div>
                      <input type="email" required value={username} onChange={e => setUsername(e.target.value)}
                        className="block w-full pl-11 pr-4 py-3.5 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm font-medium placeholder-gray-300"
                        placeholder="student@pes.edu" />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="animate-fade-in-up stagger-3">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-blue-300 group-focus-within:text-blue-600 transition-colors duration-200">
                        <Lock className="h-5 w-5" />
                      </div>
                      <input type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                        className="block w-full pl-11 pr-12 py-3.5 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm font-medium placeholder-gray-300"
                        placeholder="••••••••" />
                      <button type="button" onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-300 hover:text-blue-500 transition-all duration-200 hover:scale-110">
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <button type="submit" disabled={loading}
                    className="btn-animated w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-200/60 mt-2 disabled:opacity-60">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="40 20" />
                        </svg>
                        Signing in...
                      </span>
                    ) : (
                      <>Sign in <ChevronRight className="w-5 h-5" /></>
                    )}
                  </button>
                </form>

                {/* Divider */}
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-blue-100" />
                  <span className="flex-shrink-0 mx-4 text-blue-300 text-xs font-semibold uppercase tracking-widest">or continue with</span>
                  <div className="flex-grow border-t border-blue-100" />
                </div>

                <div className="flex justify-center animate-fade-in-up stagger-5">
                  <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => setError('Google Login Failed')}
                    theme="outline" size="large" shape="rectangular" width="100%" />
                </div>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleInchargeLogin}>
                <div className="animate-fade-in-up stagger-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Username</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-blue-300 group-focus-within:text-blue-600 transition-colors">
                      <UserIcon className="h-5 w-5" />
                    </div>
                    <input type="text" required value={username} onChange={e => setUsername(e.target.value)}
                      className="block w-full pl-11 pr-4 py-3.5 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm font-medium placeholder-gray-300"
                      placeholder="admin" />
                  </div>
                </div>
                <div className="animate-fade-in-up stagger-3">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-blue-300 group-focus-within:text-blue-600 transition-colors">
                      <Lock className="h-5 w-5" />
                    </div>
                    <input type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                      className="block w-full pl-11 pr-12 py-3.5 border border-blue-100 rounded-2xl bg-blue-50/40 text-sm font-medium placeholder-gray-300"
                      placeholder="••••••••" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-300 hover:text-blue-500 transition-all hover:scale-110">
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  className="btn-animated w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-300/40 mt-2 disabled:opacity-60">
                  {loading ? 'Signing in...' : <>Sign in to Console <ChevronRight className="w-5 h-5" /></>}
                </button>
              </form>
            )}
          </div>

          {role === 'student' && (
            <div className="px-8 py-5 bg-gradient-to-r from-blue-50 to-purple-50/50 border-t border-blue-100/60 text-center">
              <p className="text-sm text-gray-500">
                New here?{' '}
                <Link to="/register" className="font-bold text-blue-600 hover:text-blue-500 hover-lift inline-block">
                  Create an account →
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
