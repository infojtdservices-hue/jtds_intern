
export enum UserRole {
  ADMIN = 'admin',
  MENTOR = 'mentor',
  CANDIDATE = 'candidate'
}

export enum InternshipStatus {
  ACTIVE = 'active',
  CLOSED = 'closed'
}

export enum ApplicationStatus {
  PENDING = 'pending',
  SHORTLISTED = 'shortlisted',
  REJECTED = 'rejected',
  ACCEPTED = 'accepted'
}

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  LEAVE = 'leave'
}

export enum SubmissionStatus {
  PENDING = 'pending',
  SUBMITTED = 'submitted',
  REVIEWED = 'reviewed'
}

export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  EXPIRED = 'expired'
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  amount: number;
  status: PaymentStatus;
  upiId: string;
  qrCodeData: string;
  description: string;
  createdAt: string;
  completedAt?: string;
  transactionId?: string;
  remarks?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  education?: string;
  skills?: string;
  dateOfBirth?: string;
  profileCompleted?: boolean;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  paymentStatus?: PaymentStatus;
  lastPaymentDate?: string;
  totalPaid?: number;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  domain: string;
  stipend: string;
  startDate: string;
  endDate: string;
  description: string;
  status: InternshipStatus;
  createdAt: string;
}

export interface Application {
  id: string;
  candidateId: string;
  internshipId: string;
  status: ApplicationStatus;
  appliedAt: string;
  coverLetter?: string;
  internship?: Internship;
  candidate?: User;
}

export interface Attendance {
  id: string;
  candidateId: string;
  date: string;
  status: AttendanceStatus;
  remarks?: string;
  candidate?: User;
}

export interface Submission {
  id: string;
  candidateId: string;
  assignmentId: string;
  title: string;
  submissionUrl: string;
  status: SubmissionStatus;
  submittedAt: string;
  feedback?: string;
  candidate?: User;
}
