
import { UserRole, InternshipStatus, ApplicationStatus, AttendanceStatus, SubmissionStatus, PaymentStatus } from '../types';

export const MOCK_USERS = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@jtds.com',
    phone: '9876543210',
    profileCompleted: true,
    role: UserRole.ADMIN,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'u2',
    name: 'Mentor John',
    email: 'mentor@jtds.com',
    phone: '9876543211',
    profileCompleted: true,
    role: UserRole.MENTOR,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'u3',
    name: 'Jane Smith',
    email: 'jane@student.com',
    phone: '9876543212',
    address: 'Ranchi, Jharkhand',
    education: 'B.Tech Computer Science',
    skills: 'React, TypeScript, Node.js',
    dateOfBirth: '2002-04-18',
    profileCompleted: true,
    role: UserRole.CANDIDATE,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export const MOCK_INTERNSHIPS = [
  {
    id: 'i1',
    title: 'Full Stack Developer Intern',
    company: 'JTDS Tech',
    domain: 'Software Engineering',
    stipend: '₹15,000/mo',
    startDate: '2024-06-01',
    endDate: '2024-12-01',
    description: 'We are looking for a motivated Full Stack Developer to help build the next generation of our internship portal. Experience with React, Node.js, and MySQL is preferred.',
    status: InternshipStatus.ACTIVE,
    createdAt: new Date().toISOString()
  },
  {
    id: 'i2',
    title: 'UI/UX Design Intern',
    company: 'Creative Pixels',
    domain: 'Product Design',
    stipend: '₹12,000/mo',
    startDate: '2024-07-15',
    endDate: '2024-10-15',
    description: 'Join our design team to create beautiful user interfaces. Knowledge of Figma and user-centric design principles is a must.',
    status: InternshipStatus.ACTIVE,
    createdAt: new Date().toISOString()
  }
];

export const MOCK_APPLICATIONS = [
  {
    id: 'a1',
    candidateId: 'u3',
    internshipId: 'i1',
    status: ApplicationStatus.PENDING,
    appliedAt: new Date().toISOString(),
    coverLetter: 'I am highly interested in this full stack role because...'
  }
];

export const MOCK_PAYMENTS = [
  {
    id: 'PAY-1708115200000-abc123def456',
    studentId: 'u3',
    studentName: 'Jane Smith',
    studentEmail: 'jane@student.com',
    amount: 500,
    status: PaymentStatus.PENDING,
    upiId: 'admin@upi',
    qrCodeData: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi%3A%2F%2Fpay%3Fpa%3Dadmin%40upi%26pn%3DJTDS%2520Admin%26am%3D500%26tn%3DRegistration-Jane%2520Smith',
    description: 'JTDS Registration Fee',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  }
];
