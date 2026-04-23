import { useState } from 'react';
import { Lock, Mail, User as UserIcon, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [role, setRole] = useState<'student' | 'admin'>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await axios.post('http://localhost:8085/api/users/signup', { name, email, password, role: role.toUpperCase() });
      alert('Registered successfully! Please login.');
      navigate('/login');
    } catch (err: any) {
      if (err.code === 'ERR_NETWORK' || err.message?.includes('Network Error')) {
        setError('⚡ Backend server is not running. Please start the Spring Boot server first.');
      } else {
        setError(err.response?.data || 'Registration failed. Please try again.');
      }
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 30%, #fce7f3 60%, #f0fdf4 100%)' }}>
      <div className="fixed top-20 right-20 w-36 h-36 bg-blue-200/30 rounded-full blur-2xl animate-float" />
      <div className="fixed bottom-10 left-10 w-44 h-44 bg-pink-200/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-md w-full bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden animate-scale-in mt-12 border border-blue-100">
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold gradient-text tracking-tight">Create an account</h2>
            <p className="text-blue-400 mt-2 text-sm">Sign up to get started 🚀</p>
          </div>

          <div className="flex p-1 bg-blue-50 rounded-xl mb-8">
            <button onClick={() => setRole('student')} type="button"
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${role === 'student' ? 'bg-white text-blue-600 shadow-md scale-105' : 'text-gray-500 hover:text-blue-500'}`}>
              🎓 Student
            </button>
            <button onClick={() => setRole('admin')} type="button"
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${role === 'admin' ? 'bg-white text-blue-600 shadow-md scale-105' : 'text-gray-500 hover:text-blue-500'}`}>
              🏢 In-Charge
            </button>
          </div>

          {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm animate-fade-in-up">{error}</div>}

          <form className="space-y-5" onSubmit={handleRegister}>
            <div className="animate-fade-in-up stagger-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-400"><UserIcon className="h-5 w-5" /></div>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-blue-100 rounded-xl transition-all sm:text-sm outline-none bg-blue-50/30 hover:bg-blue-50/60"
                  placeholder="John Doe" />
              </div>
            </div>

            <div className="animate-fade-in-up stagger-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Email address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-400"><Mail className="h-5 w-5" /></div>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-blue-100 rounded-xl transition-all sm:text-sm outline-none bg-blue-50/30 hover:bg-blue-50/60"
                  placeholder={role === 'student' ? "you@student.edu" : "admin@placement.edu"} />
              </div>
            </div>

            <div className="animate-fade-in-up stagger-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-400"><Lock className="h-5 w-5" /></div>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-blue-100 rounded-xl transition-all sm:text-sm outline-none bg-blue-50/30 hover:bg-blue-50/60"
                  placeholder="••••••••" />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-animated w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-semibold shadow-lg mt-6 disabled:opacity-70">
              {loading ? 'Registering...' : 'Sign up'}
              {!loading && <ChevronRight className="w-5 h-5" />}
            </button>
          </form>
        </div>
        
        <div className="px-8 py-6 bg-blue-50/50 border-t border-blue-100 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500 transition-all hover:scale-105 inline-block">Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
