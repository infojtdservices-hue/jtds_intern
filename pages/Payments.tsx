import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { PaymentStatus } from '../types';
import { createPayment, formatAmount, getPaymentStatus } from '../services/paymentService';

export const Payments: React.FC = () => {
  const { user, payments, setPayments } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  if (!user) return null;

  const myPayments = payments.filter((p) => p.studentId === user.id);
  const hasPaidLatest = myPayments.some((p) => p.status === PaymentStatus.COMPLETED);

  const handleGeneratePayment = async () => {
    if (!user.name || !user.email) {
      alert('Please update your profile first');
      return;
    }

    const newPayment = await createPayment(user.id, user.name, user.email, 500);
    setPayments([...payments, newPayment]);
    setSelectedPayment(newPayment.id);
    setShowModal(true);
  };

  const handleMarkAsPaid = (paymentId: string) => {
    const updatedPayments = payments.map((p) =>
      p.id === paymentId
        ? {
            ...p,
            status: PaymentStatus.COMPLETED,
            transactionId: `TXN-${Date.now()}`,
            completedAt: new Date().toISOString(),
          }
        : p
    );
    setPayments(updatedPayments);
    alert('Payment marked as completed!');
  };

  const selectedPaymentData = payments.find((p) => p.id === selectedPayment);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold mb-2">Payment Management</h1>
        <p className="text-indigo-100">Manage your registration fees and payments</p>
      </div>

      {/* Payment Status Banner */}
      <div
        className={`rounded-2xl p-6 border-2 ${
          hasPaidLatest
            ? 'bg-emerald-50 border-emerald-200'
            : 'bg-amber-50 border-amber-200'
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${
              hasPaidLatest ? 'bg-emerald-500' : 'bg-amber-500'
            } text-white`}
          >
            {hasPaidLatest ? '✓' : '!'}
          </div>
          <div>
            <h3 className={`font-bold text-lg ${
              hasPaidLatest ? 'text-emerald-900' : 'text-amber-900'
            }`}>
              {hasPaidLatest ? 'Payment Complete' : 'Payment Pending'}
            </h3>
            <p className={hasPaidLatest ? 'text-emerald-700' : 'text-amber-700'}>
              {hasPaidLatest
                ? 'Your registration fee has been received. Thank you!'
                : 'Please complete your registration fee payment to access all features.'}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Amount Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Registration Fee</p>
          <h3 className="text-3xl font-bold text-indigo-600">₹500</h3>
          <p className="text-xs text-slate-400 mt-2">One-time payment</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Total Paid</p>
          <h3 className="text-3xl font-bold text-emerald-600">
            {formatAmount(
              myPayments
                .filter((p) => p.status === PaymentStatus.COMPLETED)
                .reduce((sum, p) => sum + p.amount, 0)
            )}
          </h3>
          <p className="text-xs text-slate-400 mt-2">
            {myPayments.filter((p) => p.status === PaymentStatus.COMPLETED).length} payment(s)
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Outstanding</p>
          <h3 className="text-3xl font-bold text-red-600">
            {formatAmount(
              myPayments
                .filter((p) => p.status === PaymentStatus.PENDING)
                .reduce((sum, p) => sum + p.amount, 0)
            )}
          </h3>
          <p className="text-xs text-slate-400 mt-2">
            {myPayments.filter((p) => p.status === PaymentStatus.PENDING).length} pending
          </p>
        </div>
      </div>

      {/* Payment List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Payment History</h2>
          {!hasPaidLatest && (
            <button
              onClick={handleGeneratePayment}
              className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-100"
            >
              Generate Payment QR
            </button>
          )}
        </div>

        {myPayments.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-500 text-lg">No payments yet</p>
            <button
              onClick={handleGeneratePayment}
              className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Create First Payment
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {myPayments.map((payment) => (
              <div
                key={payment.id}
                className="px-8 py-6 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">
                      {payment.description}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {new Date(payment.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-indigo-600 mb-1">
                      {formatAmount(payment.amount)}
                    </p>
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
                  </div>
                </div>

                {payment.transactionId && (
                  <p className="text-xs text-slate-500 mb-3">
                    Transaction ID: {payment.transactionId}
                  </p>
                )}

                <div className="flex gap-3">
                  {payment.status === PaymentStatus.PENDING && (
                    <>
                      <button
                        onClick={() => {
                          setSelectedPayment(payment.id);
                          setShowModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-indigo-50 text-indigo-600 font-bold rounded-lg hover:bg-indigo-100 transition-colors"
                      >
                        View QR Code
                      </button>
                      <button
                        onClick={() => handleMarkAsPaid(payment.id)}
                        className="flex-1 px-4 py-2 bg-emerald-50 text-emerald-600 font-bold rounded-lg hover:bg-emerald-100 transition-colors"
                      >
                        Mark as Paid
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal - QR Code */}
      {showModal && selectedPaymentData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-8 py-6">
              <h2 className="text-2xl font-bold text-white">Payment QR Code</h2>
              <p className="text-indigo-100 text-sm mt-1">
                Scan with any UPI app to pay
              </p>
            </div>

            <div className="p-8">
              <div className="bg-slate-100 rounded-2xl p-6 mb-6 flex items-center justify-center">
                {selectedPaymentData.qrCodeData ? (
                  <img
                    src={selectedPaymentData.qrCodeData}
                    alt="Payment QR Code"
                    className="w-48 h-48 object-contain"
                  />
                ) : (
                  <div className="w-48 h-48 bg-slate-200 rounded-lg flex items-center justify-center">
                    <p className="text-slate-500">Generating QR...</p>
                  </div>
                )}
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 mb-6 border border-blue-200">
                <p className="text-sm text-slate-600 mb-2">
                  <span className="font-bold">UPI ID:</span> {selectedPaymentData.upiId}
                </p>
                <p className="text-sm text-slate-600">
                  <span className="font-bold">Amount:</span>{' '}
                  {formatAmount(selectedPaymentData.amount)}
                </p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-4 mb-6 border border-amber-200">
                <p className="text-xs text-amber-800">
                  <span className="font-bold">📌 Instructions:</span>
                </p>
                <ul className="text-xs text-amber-800 mt-2 space-y-1">
                  <li>• Open any UPI app (Google Pay, PhonePe, Paytm, etc.)</li>
                  <li>• Tap "Scan QR Code"</li>
                  <li>• Scan the QR code above</li>
                  <li>• Enter amount and complete payment</li>
                  <li>• Click "Mark as Paid" after successful payment</li>
                </ul>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="w-full px-4 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
