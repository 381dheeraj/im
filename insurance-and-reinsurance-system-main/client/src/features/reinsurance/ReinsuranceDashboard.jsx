import React, { useState, useEffect } from 'react';
import TreatyList from './TreatyList';
import AllocationTable from './AllocationTable';
import AllocationSummary from './AllocationSummary';

import { policyAPI, reinsuranceAPI } from '../../services/api';
import AddReinsurerModal from './AddReinsurerModal';
import { useAuth } from '../../hooks/useAuth';

const ReinsuranceDashboard = () => {
  const { user } = useAuth();
  const [selectedPolicyId, setSelectedPolicyId] = useState('');
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showReinsurerModal, setShowReinsurerModal] = useState(false);
  const [reinsurerSuccess, setReinsurerSuccess] = useState('');
  const [reinsurerError, setReinsurerError] = useState('');

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const res = await policyAPI.getPolicies();
        setPolicies(res.data.filter(p => p.status === 'ACTIVE'));
      } catch (err) {
        setError('Failed to load policies');
      } finally {
        setLoading(false);
      }
    };
    fetchPolicies();
  }, []);

  const handleCreateReinsurer = async (data) => {
    setReinsurerError('');
    setReinsurerSuccess('');
    try {
      await reinsuranceAPI.createReinsurer(data);
      setReinsurerSuccess('Reinsurer created successfully!');
    } catch (err) {
      setReinsurerError(err.response?.data?.message || 'Failed to create reinsurer');
    }
  };

  const canManageReinsurance = user?.role?.toUpperCase() === 'REINSURANCE_MANAGER';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Reinsurance Dashboard</h2>
          <p className="text-sm text-slate-500">Allocate risk, manage treaties, and onboard reinsurers.</p>
        </div>
        {canManageReinsurance && (
          <button onClick={() => setShowReinsurerModal(true)} className="btn btn-secondary">
            Add Reinsurer
          </button>
        )}
      </div>

      <AddReinsurerModal
        isOpen={showReinsurerModal}
        onClose={() => setShowReinsurerModal(false)}
        onCreate={handleCreateReinsurer}
      />

      {reinsurerSuccess && <div className="alert alert-success">{reinsurerSuccess}</div>}
      {reinsurerError && <div className="alert alert-error">{reinsurerError}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Policy Selection</h3>
            <p className="text-sm text-slate-500">Choose one active policy to review allocations and treaty details.</p>
          </div>
          <select
            id="policySelect"
            value={selectedPolicyId}
            onChange={e => setSelectedPolicyId(e.target.value)}
            className="select select-bordered w-full md:w-72"
          >
            <option value="">-- Select Policy --</option>
            {policies.map(p => (
              <option key={p._id} value={p._id}>{p.policyNumber}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
            <h4 className="text-lg font-semibold text-slate-900 mb-3">Allocation Summary</h4>
            <AllocationSummary policyId={selectedPolicyId} />
          </div>
          <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
            <h4 className="text-lg font-semibold text-slate-900 mb-3">Allocation Table</h4>
            <AllocationTable policyId={selectedPolicyId} />
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-xl border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Treaty Overview</h3>
        <TreatyList />
      </div>

      {loading && <div className="text-slate-600">Loading policies...</div>}
    </div>
  );
};

export default ReinsuranceDashboard;
