import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthProvider from "./auth/AuthProvider";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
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
