import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth.jsx';
import { authAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await authAPI.login(username, password);
      // Patch: ensure user object has _id for backend compatibility
      const userObj = {
        ...res.data.user,
        _id: res.data.user.id // backend returns 'id', but MongoDB uses '_id'
      };
      login(userObj, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-slate-100 to-slate-200 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-18 h-18 bg-gradient-to-br from-primary to-secondary rounded-[2rem] shadow-xl mb-4">
          </div>
          <h1 className="text-4xl font-bold text-slate-900">InsureHub</h1>
          <p className="text-slate-600 mt-2">A modern insurance and reinsurance management platform.</p>
        </div>

        <div className="card bg-white/95 shadow-2xl border border-slate-200 backdrop-blur-xl overflow-hidden">
          <div className="px-8 py-7 sm:px-10">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
              <p className="text-slate-500 mt-1">Sign in to manage policies, claims, and treaties.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-2">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="input input-bordered w-full bg-white"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input input-bordered w-full bg-white"
                  required
                />
              </div>

              {error && (
                <div className="alert alert-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`btn btn-primary w-full ${isLoading ? 'btn-disabled' : ''}`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="loading loading-spinner"></span>
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>Sign In</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </span>
                )}
              </button>
            </form>
          </div>

          <div className="border-t border-slate-200 bg-slate-50 px-8 py-5">
            <p className="text-center text-sm text-slate-600 mb-3">Demo Credentials</p>
            <div className="grid gap-2 text-sm text-slate-600">
              <p><strong>Admin:</strong> admin1 / password123</p>
              <p><strong>UNDERWRITER:</strong> underwriter1 / password123</p>
              <p><strong>Claims Adjuster:</strong> claimsadjuster1 / password123</p>
              <p><strong>Reinsurance Manager:</strong> reinsurance1 / password123</p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          © 2026 InsureHub. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
