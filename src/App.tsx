import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import ProtectedRoute from "./contexts/ProtectedRoute";
import { Layout } from "./components/layout";
import {
  Login,
  Register,
  Dashboard,
  Students,
  Faculty,
  Courses,
  Timetable,
  Profile,
  Attendance,
  CGPA,
  Exams,
  Hallticket,
  Fees,
  Hostel,
  Library,
  AcademicRegistration,
  Quizzes,
  Career,
  CRT,
  Psychometric,
  Clubs,
  NoDue,
  Transport,
  Counselling,
  Feedback,
  Support,
  Settings,
} from "./pages";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes with layout */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="profile" element={<Profile />} />

              {/* Academics */}
              <Route
                path="academic-registration"
                element={<AcademicRegistration />}
              />
              <Route path="courses" element={<Courses />} />
              <Route path="timetable" element={<Timetable />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="cgpa" element={<CGPA />} />

              {/* Examinations */}
              <Route path="exams" element={<Exams />} />
              <Route path="hallticket" element={<Hallticket />} />
              <Route path="quizzes" element={<Quizzes />} />

              {/* Career & Development */}
              <Route path="career" element={<Career />} />
              <Route path="crt" element={<CRT />} />
              <Route path="psychometric" element={<Psychometric />} />
              <Route path="clubs" element={<Clubs />} />

              {/* Finance */}
              <Route path="fees" element={<Fees />} />
              <Route path="nodue" element={<NoDue />} />

              {/* Campus Services */}
              <Route path="hostel" element={<Hostel />} />
              <Route path="library" element={<Library />} />
              <Route path="transport" element={<Transport />} />

              {/* Support */}
              <Route path="counselling" element={<Counselling />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="support" element={<Support />} />

              {/* Admin */}
              <Route path="students" element={<Students />} />
              <Route path="faculty" element={<Faculty />} />
              <Route path="reports" element={<ComingSoon title="Reports" />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>

        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#363636",
              color: "#fff",
            },
            success: {
              iconTheme: {
                primary: "#10B981",
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#fff",
              },
            },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  );
};

// Coming Soon placeholder component
const ComingSoon: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px]">
    <div className="text-6xl mb-4">🚧</div>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
      {title}
    </h2>
    <p className="text-gray-500 dark:text-gray-400">
      This feature is coming soon!
    </p>
  </div>
);

export default App;
