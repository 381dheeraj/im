import React, { useState, useEffect } from 'react';
import { FiUsers, FiClipboard, FiBriefcase, FiShield, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { policyAPI, claimAPI, adminAPI } from '../../services/api';
import ExposureDashboard from './ExposureDashboard';
import ClaimsRatioChart from './ClaimsRatioChart';
import RiskDistributionChart from './RiskDistributionChart';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ policies: 0, claims: 0, users: 0, loading: true });
  const [lob, setLob] = useState('ALL');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [policiesRes, claimsRes, usersRes] = await Promise.all([
          policyAPI.getPolicies(),
          claimAPI.getClaims(),
          adminAPI.getUsers()
        ]);
        setStats({
          policies: policiesRes.data.length,
          claims: claimsRes.data.length,
          users: usersRes.data.length,
          loading: false
        });
      } catch (err) {
        console.error(err);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };
    fetchStats();
  }, []);

  const StatCard = ({ label, value, accentClass, icon }) => (
    <div className="card bg-base-100 shadow-xl border border-slate-200 p-6 hover:-translate-y-1 transition-transform duration-200">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 mb-2">{label}</p>
          <p className="text-3xl font-semibold text-slate-900">{value}</p>
        </div>
        <div className={`rounded-2xl p-3 text-white ${accentClass}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  const role = user?.role;

  const renderDashboard = () => {
    switch (role) {
      case 'ADMIN':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <StatCard label="Total Users" value={stats.loading ? '...' : stats.users} accentClass="bg-success" icon={<FiUsers size={24} />} />
              <StatCard label="Total Policies" value={stats.loading ? '...' : stats.policies} accentClass="bg-primary" icon={<FiClipboard size={24} />} />
              <StatCard label="Total Claims" value={stats.loading ? '...' : stats.claims} accentClass="bg-warning" icon={<FiBriefcase size={24} />} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Performance Overview</h3>
                    <p className="text-sm text-slate-500">Latest policy and claims trends.</p>
                  </div>
                  <FiTrendingUp size={28} className="text-primary" />
                </div>
                <div className="rounded-3xl bg-primary-50 p-6">
                  <ClaimsRatioChart filterLob={lob} />
                </div>
              </div>
              <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Risk Distribution</h3>
                    <p className="text-sm text-slate-500">Current exposure by reinsurer type.</p>
                  </div>
                  <FiShield size={28} className="text-secondary" />
                </div>
                <div className="rounded-3xl bg-secondary-50 p-6">
                  <RiskDistributionChart />
                </div>
              </div>
            </div>
          </div>
        );
      case 'UNDERWRITER':
        return (
          <div className="space-y-6">
            <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">Underwriter Dashboard</h2>
                  <p className="text-slate-500 mt-2">Create and approve policies while tracking workflow progress.</p>
                </div>
                <span className="badge badge-primary badge-lg">Active policies: {stats.loading ? '...' : stats.policies}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StatCard label="Total Policies" value={stats.loading ? '...' : stats.policies} accentClass="bg-primary" icon={<FiClipboard size={24} />} />
              <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Policy Exposure</h3>
                <p className="text-slate-500">Select an LOB or policy to see exposure details in the policy dashboard.</p>
              </div>
            </div>
          </div>
        );
      case 'CLAIMS_ADJUSTER':
        return (
          <div className="space-y-6">
            <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">Claims Adjuster Dashboard</h2>
                  <p className="text-slate-500 mt-2">Review and settle claims faster with priority analytics.</p>
                </div>
                <span className="badge badge-secondary badge-lg">{stats.loading ? 'Loading...' : `${stats.claims} claims`}</span>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
              <ClaimsRatioChart filterLob={lob} />
            </div>
          </div>
        );
      case 'REINSURANCE_MANAGER':
        return (
          <div className="space-y-6">
            <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900">Reinsurance Manager Dashboard</h2>
                  <p className="text-slate-500 mt-2">Manage treaties and review allocation risk with clear analytics.</p>
                </div>
                <span className="badge badge-accent badge-lg">Reinsurance overview</span>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
              <RiskDistributionChart />
            </div>
          </div>
        );
      default:
        return (
          <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
            <h2 className="text-2xl font-semibold text-slate-900">User Dashboard</h2>
            <p className="text-slate-500 mt-2">Welcome to the Insurance & Reinsurance Management System.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 rounded-[2rem] bg-slate-950 text-white shadow-[0_35px_60px_-15px_rgba(15,23,42,0.35)] p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-3">Welcome</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white">Hello, {user?.username}</h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">A modern dashboard for managing policies, claims, and reinsurance operations with clear, readable data.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-slate-900/95 border border-slate-700 px-5 py-4 shadow-xl">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Role</p>
                <p className="text-lg font-semibold text-white mt-2">{role?.replace(/_/g, ' ')}</p>
              </div>
              <div className="rounded-3xl bg-slate-900/95 border border-slate-700 px-5 py-4 shadow-xl">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Policies</p>
                <p className="text-lg font-semibold text-white mt-2">{stats.loading ? '...' : stats.policies}</p>
              </div>
            </div>
          </div>
        </div>

        {renderDashboard()}
      </div>
    </div>
  );
};

export default Dashboard;
