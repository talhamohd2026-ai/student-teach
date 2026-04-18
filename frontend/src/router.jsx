import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLogin from "./pages/MainLogin";
import TeacherRegistration from "./pages/TeacherRegistration";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherProfile from "./pages/TeacherProfile";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import EditStudent from "./pages/EditStudent";
import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";

const router = createBrowserRouter([
  { path: "/", element: <MainLogin /> },
  { path: "/teacher/register", element: <TeacherRegistration /> },
  { path: "/teacher/login", element: <TeacherLogin /> },
  { path: "/student/login", element: <StudentLogin /> },
  {
    path: "/teacher/dashboard",
    element: (
      <ProtectedRoute role="TEACHER">
        <TeacherDashboard />
      </ProtectedRoute>
    )
  },
  {
    path: "/teacher/profile",
    element: (
      <ProtectedRoute role="TEACHER">
        <TeacherProfile />
      </ProtectedRoute>
    )
  },
  {
    path: "/teacher/students/add",
    element: (
      <ProtectedRoute role="TEACHER">
        <AddStudent />
      </ProtectedRoute>
    )
  },
  {
    path: "/teacher/students",
    element: (
      <ProtectedRoute role="TEACHER">
        <ViewStudents />
      </ProtectedRoute>
    )
  },
  {
    path: "/teacher/students/edit/:id",
    element: (
      <ProtectedRoute role="TEACHER">
        <EditStudent />
      </ProtectedRoute>
    )
  },
  {
    path: "/student/dashboard",
    element: (
      <ProtectedRoute role="STUDENT">
        <StudentDashboard />
      </ProtectedRoute>
    )
  }
]);

export default router;
