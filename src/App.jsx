import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthProvider from "./auth/AuthProvider";
import Layout from "./components/Layout";
import MemberLayout from "./components/member/MemberLayout";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import NotFoundPage from "./pages/NotFoundPage";

// จับคู่ URL กับหน้า: ทุกหน้าอยู่ใน Layout จึงมี NavBar และ Footer เหมือนกัน
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/post/:postId", element: <PostPage /> },
      { path: "/signup", element: <SignUpPage /> },
      { path: "/login", element: <LoginPage /> },
      {
        // หน้าสมาชิก: ซ้อน MemberLayout อีกชั้น จึงมี Sidebar เหมือนกันทั้งสองหน้า
        element: <MemberLayout />,
        children: [
          { path: "/profile", element: <ProfilePage /> },
          { path: "/reset-password", element: <ResetPasswordPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> }, // * = URL อื่น ๆ ที่ไม่ตรงกับข้างบน
    ],
  },
]);

function App() {
  // AuthProvider อยู่นอกสุด ทุกหน้าจึงรู้ว่าใครเข้าสู่ระบบอยู่
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
