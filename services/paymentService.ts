import { Payment, PaymentStatus } from '../types';

const ADMIN_UPI_ID = 'admin@upi'; // Replace with actual UPI ID
const REGISTRATION_FEE = 500; // ₹500

// Generate UPI string for QR code
export const generateUPIString = (studentName: string, amount: number, studentEmail: string): string => {
  const upiParams = new URLSearchParams();
  upiParams.append('pa', ADMIN_UPI_ID); // Payee address
  upiParams.append('pn', 'JTDS Admin'); // Payee name
  upiParams.append('am', amount.toString()); // Amount
  upiParams.append('tn', `Registration-${studentName}`); // Transaction note
  upiParams.append('tr', `JTDS-${Date.now()}`); // Transaction reference
  
  return `upi://pay?${upiParams.toString()}`;
};

// Generate QR code data URL (using a simple QR code API)
export const generateQRCode = async (upiString: string): Promise<string> => {
  try {
    // Using qr-server.com API (free QR code generator)
    const encodedUPI = encodeURIComponent(upiString);
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedUPI}`;
    return qrCodeUrl;
  } catch (error) {
    console.error('Error generating QR code:', error);
    return '';
  }
};

// Create a payment record
export const createPayment = async (
  studentId: string,
  studentName: string,
  studentEmail: string,
  amount: number = REGISTRATION_FEE
): Promise<Payment> => {
  const upiString = generateUPIString(studentName, amount, studentEmail);
  const qrCodeData = await generateQRCode(upiString);

  const payment: Payment = {
    id: `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    studentId,
    studentName,
    studentEmail,
    amount,
    status: PaymentStatus.PENDING,
    upiId: ADMIN_UPI_ID,
    qrCodeData,
    description: 'JTDS Registration Fee',
    createdAt: new Date().toISOString(),
  };

  return payment;
};

// Verify payment (simulated - in real app, you'd verify with actual UPI provider)
export const verifyPayment = (
  payment: Payment,
  transactionId: string
): Payment => {
  return {
    ...payment,
    status: PaymentStatus.COMPLETED,
    transactionId,
    completedAt: new Date().toISOString(),
  };
};

// Get payment status
export const getPaymentStatus = (payment: Payment): string => {
  switch (payment.status) {
    case PaymentStatus.PENDING:
      return 'Awaiting Payment';
    case PaymentStatus.COMPLETED:
      return 'Payment Received';
    case PaymentStatus.FAILED:
      return 'Payment Failed';
    case PaymentStatus.EXPIRED:
      return 'QR Code Expired';
    default:
      return 'Unknown';
  }
};

// Format payment amount
export const formatAmount = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};
