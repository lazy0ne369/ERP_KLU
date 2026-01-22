// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student';
  avatar?: string;
  createdAt: string;
}

// Student types
export interface Student {
  _id: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  section: string;
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'graduated';
  cgpa?: number;
  address?: string;
  parentName?: string;
  parentPhone?: string;
}

// Faculty types
export interface Faculty {
  _id: string;
  facultyId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: 'Professor' | 'Associate Professor' | 'Assistant Professor' | 'Lecturer';
  specialization: string;
  courses: string[];
  joiningDate: string;
  status: 'active' | 'on-leave' | 'retired';
}

// Course types
export interface Course {
  _id: string;
  courseCode: string;
  name: string;
  description: string;
  department: string;
  credits: number;
  semester: number;
  facultyId?: string;
  facultyName?: string;
  maxStudents: number;
  enrolledStudents: number;
  schedule: CourseSchedule[];
}

export interface CourseSchedule {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  startTime: string;
  endTime: string;
  room: string;
}

// Timetable types
export interface TimetableSlot {
  id: string;
  day: string;
  time: string;
  courseCode: string;
  courseName: string;
  facultyName: string;
  room: string;
  type: 'lecture' | 'lab' | 'tutorial';
}

// Dashboard stats
export interface DashboardStats {
  totalStudents: number;
  totalFaculty: number;
  totalCourses: number;
  activeClasses: number;
  studentGrowth: number;
  facultyGrowth: number;
  courseGrowth: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'faculty' | 'student';
}

export interface AuthResponse {
  token: string;
  user: User;
}
