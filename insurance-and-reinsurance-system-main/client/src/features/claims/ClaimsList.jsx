import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { claimAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

const ClaimsList = () => {
  const { user } = useAuth();
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const res = await claimAPI.getClaims();
        setClaims(res.data);
      } catch (err) {
        setError('Failed to load claims.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  const getStatusClass = (status) => {
    const map = {
      SUBMITTED: 'badge badge-info',
      IN_REVIEW: 'badge badge-warning',
      APPROVED: 'badge badge-success',
      REJECTED: 'badge badge-error',
      SETTLED: 'badge badge-secondary',
    };
    return map[status] || 'badge badge-outline';
  };

  const filteredClaims = filter === 'ALL' ? claims : claims.filter(c => c.status === filter);
  const isAdmin = user?.role?.toUpperCase() === 'ADMIN';
  const canCreateClaim = !isAdmin;

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this claim?')) return;
    try {
      await claimAPI.deleteClaim(id);
      setClaims(claims.filter(c => c._id !== id));
    } catch (err) {
      setError('Failed to delete claim.');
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
          <h2 className="text-2xl font-semibold text-slate-900">Claims Management</h2>
          <p className="text-sm text-slate-500">Track and manage all claim activity in one place.</p>
        </div>
        {canCreateClaim && (
          <Link to="/claims/create" className="btn btn-primary">
            File New Claim
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-6">
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Total Claims</p>
          <p className="text-3xl font-semibold text-slate-900">{claims.length}</p>
        </div>
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Submitted</p>
          <p className="text-3xl font-semibold text-slate-900">{claims.filter(c => c.status === 'SUBMITTED').length}</p>
        </div>
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">In Review</p>
          <p className="text-3xl font-semibold text-slate-900">{claims.filter(c => c.status === 'IN_REVIEW').length}</p>
        </div>
      </div>

      {error && <div className="alert alert-error mb-6">{error}</div>}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <p className="text-sm text-slate-500">Showing {filteredClaims.length} claims</p>
        <select
          className="select select-bordered w-full md:w-60"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="ALL">All Claims</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="IN_REVIEW">In Review</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="SETTLED">Settled</option>
        </select>
      </div>

      {filteredClaims.length === 0 ? (
        <div className="card bg-base-100 shadow-lg border border-slate-200 p-8 text-center">
          <p className="text-slate-600 mb-4">No claims found for the selected filter.</p>
          {canCreateClaim && (
            <Link to="/claims/create" className="btn btn-primary">
              Create a Claim
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl shadow-lg border border-slate-200 bg-base-100">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Claim Number</th>
                <th>Policy</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Reported Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map(claim => (
                <tr key={claim._id}>
                  <td>{claim.claimNumber}</td>
                  <td>{claim.policyId?.policyNumber || '-'}</td>
                  <td>₹{claim.claimAmount?.toFixed(2) || 0}</td>
                  <td>
                    <span className={getStatusClass(claim.status)}>{claim.status}</span>
                  </td>
                  <td>{claim.reportedDate ? new Date(claim.reportedDate).toLocaleDateString() : '-'}</td>
                  <td className="space-x-2">
                    <Link to={`/claims/${claim._id}`} className="btn btn-sm btn-outline btn-primary">
                      View
                    </Link>
                    {user?.role === 'CLAIMS_ADJUSTER' && (
                      <button onClick={() => handleDelete(claim._id)} className="btn btn-sm btn-error">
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

export default ClaimsList;
