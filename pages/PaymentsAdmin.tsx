import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { UserRole, PaymentStatus } from '../types';
import { formatAmount, getPaymentStatus } from '../services/paymentService';

export const PaymentsAdmin: React.FC = () => {
  const { user, payments, setPayments, users } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!user || user.role !== UserRole.ADMIN) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-red-200">
        <p className="text-red-600 font-bold">Access Denied: Admin Only</p>
      </div>
    );
  }

  const filteredPayments = payments.filter((p) => {
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchesSearch =
      p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.studentEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: payments.length,
    completed: payments.filter((p) => p.status === PaymentStatus.COMPLETED).length,
    pending: payments.filter((p) => p.status === PaymentStatus.PENDING).length,
    failed: payments.filter((p) => p.status === PaymentStatus.FAILED).length,
    totalAmount: payments
      .filter((p) => p.status === PaymentStatus.COMPLETED)
      .reduce((sum, p) => sum + p.amount, 0),
  };

  const handleApprovePayment = (paymentId: string) => {
    const updatedPayments = payments.map((p) =>
      p.id === paymentId
        ? {
            ...p,
            status: PaymentStatus.COMPLETED,
            completedAt: new Date().toISOString(),
            transactionId: `TXN-${Date.now()}`,
          }
        : p
    );
    setPayments(updatedPayments);
  };

  const handleRejectPayment = (paymentId: string) => {
    const updatedPayments = payments.map((p) =>
      p.id === paymentId
        ? { ...p, status: PaymentStatus.FAILED, remarks: 'Rejected by admin' }
        : p
    );
    setPayments(updatedPayments);
  };

  const handleDeletePayment = (paymentId: string) => {
    if (confirm('Are you sure you want to delete this payment record?')) {
      setPayments(payments.filter((p) => p.id !== paymentId));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Payment Management Dashboard</h1>
        <p className="text-purple-100">Monitor student payments and registrations</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Total Payments</p>
          <h3 className="text-3xl font-bold text-slate-800">{stats.total}</h3>
          <p className="text-xs text-slate-400 mt-2">All time</p>
        </div>

        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 shadow-sm">
          <p className="text-emerald-600 text-sm mb-1 font-bold">Completed</p>
          <h3 className="text-3xl font-bold text-emerald-700">{stats.completed}</h3>
          <p className="text-xs text-emerald-600 mt-2">
            {formatAmount(stats.totalAmount)}
          </p>
        </div>

        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm">
          <p className="text-amber-600 text-sm mb-1 font-bold">Pending</p>
          <h3 className="text-3xl font-bold text-amber-700">{stats.pending}</h3>
          <p className="text-xs text-amber-600 mt-2">Awaiting payment</p>
        </div>

        <div className="bg-red-50 p-6 rounded-2xl border border-red-200 shadow-sm">
          <p className="text-red-600 text-sm mb-1 font-bold">Failed</p>
          <h3 className="text-3xl font-bold text-red-700">{stats.failed}</h3>
          <p className="text-xs text-red-600 mt-2">Rejected</p>
        </div>

        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200 shadow-sm">
          <p className="text-blue-600 text-sm mb-1 font-bold">Conversion</p>
          <h3 className="text-3xl font-bold text-blue-700">
            {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
          </h3>
          <p className="text-xs text-blue-600 mt-2">Payment rate</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Search by Name or Email
            </label>
            <input
              type="text"
              placeholder="Type student name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Payments</option>
              <option value={PaymentStatus.COMPLETED}>Completed</option>
              <option value={PaymentStatus.PENDING}>Pending</option>
              <option value={PaymentStatus.FAILED}>Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Payment Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">
            Payment Records ({filteredPayments.length})
          </h2>
        </div>

        {filteredPayments.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-500 text-lg">No payments found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Student
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Email
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Amount
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Status
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Date
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Transaction ID
                  </th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-slate-600 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="px-8 py-4">
                      <div>
                        <p className="font-bold text-slate-800">{payment.studentName}</p>
                        <p className="text-xs text-slate-500">ID: {payment.studentId}</p>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-sm text-slate-600">
                      {payment.studentEmail}
                    </td>
                    <td className="px-8 py-4">
                      <p className="font-bold text-lg text-indigo-600">
                        {formatAmount(payment.amount)}
                      </p>
                    </td>
                    <td className="px-8 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                          payment.status === PaymentStatus.COMPLETED
                            ? 'bg-emerald-100 text-emerald-700'
                            : payment.status === PaymentStatus.PENDING
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {getPaymentStatus(payment)}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-sm text-slate-600">
                      {new Date(payment.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-8 py-4 text-sm text-slate-600 font-mono">
                      {payment.transactionId || '-'}
                    </td>
                    <td className="px-8 py-4">
                      <div className="flex gap-2">
                        {payment.status === PaymentStatus.PENDING && (
                          <>
                            <button
                              onClick={() => handleApprovePayment(payment.id)}
                              className="px-2 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded hover:bg-emerald-100 transition-colors"
                              title="Approve Payment"
                            >
                              ✓ Approve
                            </button>
                            <button
                              onClick={() => handleRejectPayment(payment.id)}
                              className="px-2 py-1 bg-red-50 text-red-600 text-xs font-bold rounded hover:bg-red-100 transition-colors"
                              title="Reject Payment"
                            >
                              ✕ Reject
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleDeletePayment(payment.id)}
                          className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded hover:bg-slate-200 transition-colors"
                          title="Delete"
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Pending Approvals</h3>
          <div className="space-y-3">
            {payments
              .filter((p) => p.status === PaymentStatus.PENDING)
              .slice(0, 5)
              .map((payment) => (
                <div key={payment.id} className="flex justify-between items-center p-3 bg-amber-50 rounded-lg border border-amber-200">
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{payment.studentName}</p>
                    <p className="text-xs text-slate-500">{payment.studentEmail}</p>
                  </div>
                  <p className="font-bold text-indigo-600">{formatAmount(payment.amount)}</p>
                </div>
              ))}
            {payments.filter((p) => p.status === PaymentStatus.PENDING).length === 0 && (
              <p className="text-slate-500 text-sm">All payments approved! 🎉</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Revenue Summary</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-slate-500 mb-1">Total Collected</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatAmount(stats.totalAmount)}
              </p>
            </div>
            <div className="p-3 bg-slate-100 rounded-lg border border-slate-300">
              <p className="text-xs text-slate-500 mb-1">Average Per Payment</p>
              <p className="text-2xl font-bold text-slate-700">
                {formatAmount(stats.completed > 0 ? stats.totalAmount / stats.completed : 0)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
