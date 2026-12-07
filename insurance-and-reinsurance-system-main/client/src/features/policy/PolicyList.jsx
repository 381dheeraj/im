import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { policyAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

const PolicyList = () => {
  const { user } = useAuth();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const res = await policyAPI.getPolicies();
        setPolicies(res.data);
      } catch (err) {
        setError('Failed to load policies.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPolicies();
  }, []);

  const getStatusClass = (status) => {
    const map = {
      DRAFT: 'badge badge-warning',
      SUBMITTED: 'badge badge-info',
      ACTIVE: 'badge badge-success',
      SUSPENDED: 'badge badge-warning',
      EXPIRED: 'badge badge-error',
    };
    return map[status] || 'badge badge-outline';
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this policy?')) return;
    try {
      await policyAPI.deletePolicy(id);
      setPolicies(policies.filter(p => p._id !== id));
    } catch (err) {
      setError('Failed to delete policy.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner"></span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Policies</h2>
          <p className="text-sm text-slate-500">Manage active policies and approvals.</p>
        </div>
        {user?.role === 'UNDERWRITER' && (
          <Link to="/policy/create" className="btn btn-primary">
            Create New Policy
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Total Policies</p>
          <p className="text-3xl font-semibold text-slate-900">{policies.length}</p>
        </div>
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Active Policies</p>
          <p className="text-3xl font-semibold text-slate-900">{policies.filter(p => p.status === 'ACTIVE').length}</p>
        </div>
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Drafts</p>
          <p className="text-3xl font-semibold text-slate-900">{policies.filter(p => p.status === 'DRAFT').length}</p>
        </div>
      </div>

      {error && <div className="alert alert-error mb-6">{error}</div>}

      {policies.length === 0 ? (
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-6 text-center">
          <p className="text-slate-600">No policies found yet.</p>
          {user?.role === 'UNDERWRITER' && (
            <Link to="/policy/create" className="btn btn-primary mt-4 inline-block">
              Create Policy
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl shadow-lg border border-slate-200 bg-base-100">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Policy Number</th>
                <th>Insured Name</th>
                <th>Type</th>
                <th>Premium</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {policies.map(policy => (
                <tr key={policy._id}>
                  <td>{policy.policyNumber}</td>
                  <td>{policy.insuredName}</td>
                  <td>{policy.lineOfBusiness}</td>
                  <td>₹{policy.premium?.toFixed(2) || 0}</td>
                  <td>
                    <span className={getStatusClass(policy.status)}>{policy.status}</span>
                  </td>
                  <td className="space-x-2">
                    <Link to={`/policy/${policy._id}`} className="btn btn-sm btn-outline btn-primary">
                      View
                    </Link>
                    {user?.role === 'UNDERWRITER' && (
                      <button onClick={() => handleDelete(policy._id)} className="btn btn-sm btn-error">
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PolicyList;
