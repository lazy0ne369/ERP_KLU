import axios, { AxiosInstance, AxiosError } from 'axios';

// Use Vite's import.meta.env instead of process.env
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Demo mode - when true, uses mock data instead of API calls
const DEMO_MODE = true;

// Mock user for demo
const MOCK_USER = {
  id: '1',
  name: 'Admin User',
  email: 'admin@university.edu',
  role: 'admin' as const,
  createdAt: new Date().toISOString(),
};

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints with mock support
  async login(email: string, password: string) {
    if (DEMO_MODE) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Accept any email/password for demo (or specific demo credentials)
      if (password.length >= 1) {
        return {
          token: 'demo-token-' + Date.now(),
          user: {
            ...MOCK_USER,
            email,
            name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
          },
        };
      }
      throw { response: { data: { message: 'Invalid credentials' } } };
    }
    
    const response = await this.api.post('/users/login', { email, password });
    return response.data;
  }

  async register(name: string, email: string, password: string) {
    if (DEMO_MODE) {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (password.length >= 6) {
        return {
          token: 'demo-token-' + Date.now(),
          user: {
            ...MOCK_USER,
            name,
            email,
          },
        };
      }
      throw { response: { data: { message: 'Password must be at least 6 characters' } } };
    }
    
    const response = await this.api.post('/users/register', { name, email, password });
    return response.data;
  }

  async getCurrentUser() {
    const response = await this.api.get('/users/me');
    return response.data;
  }

  // Students endpoints
  async getStudents(params?: { page?: number; limit?: number; search?: string; department?: string }) {
    const response = await this.api.get('/students', { params });
    return response.data;
  }

  async getStudent(id: string) {
    const response = await this.api.get(`/students/${id}`);
    return response.data;
  }

  async createStudent(data: any) {
    const response = await this.api.post('/students', data);
    return response.data;
  }

  async updateStudent(id: string, data: any) {
    const response = await this.api.put(`/students/${id}`, data);
    return response.data;
  }

  async deleteStudent(id: string) {
    const response = await this.api.delete(`/students/${id}`);
    return response.data;
  }

  // Faculty endpoints
  async getFaculty(params?: { page?: number; limit?: number; search?: string; department?: string }) {
    const response = await this.api.get('/faculty', { params });
    return response.data;
  }

  async getFacultyMember(id: string) {
    const response = await this.api.get(`/faculty/${id}`);
    return response.data;
  }

  async createFaculty(data: any) {
    const response = await this.api.post('/faculty', data);
    return response.data;
  }

  async updateFaculty(id: string, data: any) {
    const response = await this.api.put(`/faculty/${id}`, data);
    return response.data;
  }

  async deleteFaculty(id: string) {
    const response = await this.api.delete(`/faculty/${id}`);
    return response.data;
  }

  // Courses endpoints
  async getCourses(params?: { page?: number; limit?: number; search?: string; department?: string }) {
    const response = await this.api.get('/courses', { params });
    return response.data;
  }

  async getCourse(id: string) {
    const response = await this.api.get(`/courses/${id}`);
    return response.data;
  }

  async createCourse(data: any) {
    const response = await this.api.post('/courses', data);
    return response.data;
  }

  async updateCourse(id: string, data: any) {
    const response = await this.api.put(`/courses/${id}`, data);
    return response.data;
  }

  async deleteCourse(id: string) {
    const response = await this.api.delete(`/courses/${id}`);
    return response.data;
  }

  // Dashboard endpoints
  async getDashboardStats() {
    const response = await this.api.get('/dashboard/stats');
    return response.data;
  }

  // Timetable endpoints
  async getTimetable(params?: { department?: string; semester?: number }) {
    const response = await this.api.get('/timetable', { params });
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;
