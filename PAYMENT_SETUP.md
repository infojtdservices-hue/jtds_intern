# JTDS Portal - Complete Setup Guide

## 🎯 Overview
JTDS Portal is a complete internship/training portal with integrated payment system for student registration.

## ✨ Features Implemented

### 1. **Student Features**
- **Dashboard**: View at-a-glance stats and applications
- **Internships**: Browse available internship opportunities
- **Applications**: Apply for internships, track status
- **Interview Prep**: AI-powered interview preparation
- **Attendance**: Mark and track attendance
- **Submissions**: Submit assignments and projects
- **Payments**: Generate UPI QR codes for registration fees

### 2. **Admin Features**
- **User Management**: Manage all users and roles
- **Payment Dashboard**: Track all student payments
  - View payment status (Pending, Completed, Failed)
  - Approve/Reject payments manually
  - Filter by status or search by name/email
  - View revenue statistics
  - Track conversion rates

### 3. **Payment System**
- **UPI-Only Integration**: No payment gateway needed
- **QR Code Generation**: Automatic UPI QR code creation
- **Admin Control**: Full control over payment approvals
- **Transaction Tracking**: Track all payments and history
- **Multi-Status**: Pending, Completed, Failed, Expired

## 🔧 Configuration

### Update Admin UPI ID
Edit `services/paymentService.ts`:
```typescript
const ADMIN_UPI_ID = 'admin@upi'; // Change to actual UPI ID
const REGISTRATION_FEE = 500; // Change fee amount (in ₹)
```

### User Accounts for Testing

**Admin Account:**
- Email: `admin@jtds.com`
- Password: Any (mock auth)
- Role: Admin

**Student Account (with pending payment):**
- Email: `jane@student.com`
- Password: Any (mock auth)
- Role: Candidate

## 📝 How to Use

### For Students

1. **Login** with student credentials
2. **Go to Payments section** in sidebar
3. **Click "Generate Payment QR"** to create a new payment
4. **Scan the QR code** with any UPI app (Google Pay, PhonePe, Paytm, etc.)
5. **Make payment** for ₹500 registration fee
6. **Click "Mark as Paid"** after successful payment

### For Admin

1. **Login** with admin credentials
2. **Go to Payments section** in sidebar
3. **View dashboard** with payment statistics:
   - Total payments received
   - Pending approvals
   - Payment conversion rate
4. **Manage payments**:
   - Approve pending payments
   - Reject invalid payments
   - Delete payment records
   - Filter and search payments

## 🗂️ File Structure

```
e:\jtds\
├── pages/
│   ├── Payments.tsx              # Student payment page
│   ├── PaymentsAdmin.tsx         # Admin payment management
│   ├── Dashboard.tsx
│   ├── Internships.tsx
│   ├── Applications.tsx
│   ├── Attendance.tsx
│   ├── Submissions.tsx
│   ├── InterviewPrep.tsx
│   ├── Auth.tsx
│   └── LandingPage.tsx
├── services/
│   ├── paymentService.ts         # UPI QR generation & payment logic
│   └── geminiService.ts
├── store/
│   ├── AppContext.tsx            # Global state with payments
│   └── mockData.ts               # Mock payment data
├── types.ts                      # Payment interfaces & enums
├── App.tsx                       # Updated with payment routes
├── constants.tsx
├── components/
│   └── Layout.tsx               # Updated with payment menu
└── ...
```

## 🔐 Payment Model

### Payment Flow
1. Student requests payment QR code
2. System generates UPI string with:
   - Admin UPI ID
   - Amount
   - Student name/transaction reference
3. QR code created using external API
4. Student scans and pays via UPI
5. Admin can manually approve payment
6. Payment marked as completed

### Payment Status Types
- **PENDING**: Awaiting payment or approval
- **COMPLETED**: Payment received and approved
- **FAILED**: Payment rejected by admin
- **EXPIRED**: QR code no longer valid

## 💾 Data Persistence

All data is automatically saved to browser's localStorage:
- User payments: `jtds_payments`
- User data: `jtds_users`
- Internships: `jtds_internships`
- Applications: `jtds_applications`
- Attendance: `jtds_attendances`
- Submissions: `jtds_submissions`

## 🚀 Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm build
```

The app will run on `http://localhost:5173`

## 📊 Admin Payment Dashboard Statistics

- **Total Payments**: Count of all payments
- **Completed**: Successfully paid students
- **Pending**: Awaiting approval
- **Failed**: Rejected payments
- **Conversion Rate**: Percentage of successful payments
- **Total Collected**: Revenue from all payments
- **Average Per Payment**: Mean transaction value

## ⚙️ Technical Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **State Management**: Context API
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **QR Code**: External API (qr-server.com)
- **Storage**: Browser localStorage

## 📱 UPI Integration Notes

The system uses **qr-server.com** free API for QR code generation. This is perfect for:
- No backend required
- Instant QR code generation
- Works with any UPI app
- Complete privacy (no data stored)

To use with different UPI provider, modify `generateQRCode()` in `paymentService.ts`

## 🎓 Testing Scenarios

### Test 1: New Student Registration
1. Login as `jane@student.com`
2. Navigate to Payments
3. Generate payment QR
4. View payment history
5. Mark as paid

### Test 2: Admin Payment Approval
1. Login as `admin@jtds.com`
2. View payment dashboard
3. See pending payments
4. Approve/reject payments
5. View statistics

### Test 3: Payment Filtering
1. Search by student name
2. Filter by payment status
3. View payment details
4. Download/print payment records

## 🔒 Security Notes

This is a demo application. For production:
1. Implement proper backend authentication
2. Add payment verification API calls
3. Use secure session management
4. Implement payment webhooks
5. Add PCI compliance measures
6. Encrypt sensitive data
7. Use HTTPS only
8. Implement rate limiting

## ❓ Troubleshooting

**QR Code not showing?**
- Check internet connection
- Clear browser cache
- Try different UPI app

**Payment not saved?**
- Ensure localStorage is enabled
- Check browser's storage quota
- Clear and regenerate QR code

**Admin can't see payments?**
- Ensure logged in as admin (`admin@jtds.com`)
- Refresh the page
- Check browser console for errors

## 📞 Support

For issues or feature requests, check the application console for detailed error messages.

---

**Made with ❤️ for JTDS Portal**
