import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthProvider from "./auth/AuthProvider";
import RequireLogin from "./auth/RequireLogin";
import AdminLayout from "./components/admin/AdminLayout";
import Layout from "./components/Layout";
import MemberLayout from "./components/member/MemberLayout";
import RootLayout from "./components/RootLayout";
import LanguageProvider from "./language/LanguageProvider";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ArticlesListPage from "./pages/ArticlesListPage";
import BreakPage from "./pages/BreakPage";
import GardenPage from "./pages/GardenPage";
import ShoppingPage from "./pages/ShoppingPage";
import PostPage from "./pages/PostPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ArticleFormPage from "./pages/ArticleFormPage";
import MyArticlesPage from "./pages/MyArticlesPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import NotFoundPage from "./pages/NotFoundPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import AdminResetPasswordPage from "./pages/admin/AdminResetPasswordPage";
import ArticlesPage from "./pages/admin/ArticlesPage";
import CategoriesPage from "./pages/admin/CategoriesPage";
import CategoryFormPage from "./pages/admin/CategoryFormPage";
import NotificationsPage from "./pages/admin/NotificationsPage";

// หน้าเว็บปกติ: อยู่ใน Layout จึงมี NavBar และ Footer เหมือนกัน
const siteRoutes = {
  element: <Layout />,
  children: [
    { path: "/", element: <HomePage /> },
    { path: "/articles", element: <ArticlesListPage /> },
    { path: "/post/:postId", element: <PostPage /> },
    { path: "/garden", element: <GardenPage /> },
    { path: "/break", element: <BreakPage /> },
    { path: "/shopping", element: <ShoppingPage /> },
    { path: "/about", element: <AboutPage /> },
    { path: "/signup", element: <SignUpPage /> },
    { path: "/login", element: <LoginPage /> },
    {
      element: <RequireLogin />,
      children: [
        {
          // หน้าสมาชิก: ซ้อน MemberLayout อีกชั้น จึงมี Sidebar เหมือนกันทุกหน้า
          element: <MemberLayout />,
          children: [
            { path: "/profile", element: <ProfilePage /> },
            { path: "/my-articles", element: <MyArticlesPage /> },
            { path: "/my-articles/new", element: <ArticleFormPage key="new" /> },
            { path: "/my-articles/:postId/edit", element: <ArticleFormPage key="edit" /> },
            { path: "/reset-password", element: <ResetPasswordPage /> },
          ],
        },
      ],
    },
    { path: "*", element: <NotFoundPage /> }, // * = URL อื่น ๆ ที่ไม่ตรงกับข้างบน
  ],
};

// แผงแอดมิน: มี Sidebar ของตัวเอง ไม่มี NavBar กับ Footer (path ข้างในต่อท้าย /admin)
// เปิดได้เฉพาะบัญชีที่ role เป็น admin
const adminRoutes = {
  path: "/admin",
  element: <RequireLogin adminOnly />,
  children: [
    {
      element: <AdminLayout />,
      children: [
        { index: true, element: <Navigate to="/admin/articles" replace /> },
        { path: "articles", element: <ArticlesPage /> },
        { path: "articles/new", element: <ArticleFormPage key="new" isAdmin /> },
        { path: "articles/:postId/edit", element: <ArticleFormPage key="edit" isAdmin /> },
        { path: "categories", element: <CategoriesPage /> },
        { path: "categories/new", element: <CategoryFormPage key="new" /> },
        { path: "categories/:categoryId/edit", element: <CategoryFormPage key="edit" /> },
        { path: "notifications", element: <NotificationsPage /> },
        { path: "profile", element: <AdminProfilePage /> },
        { path: "reset-password", element: <AdminResetPasswordPage /> },
      ],
    },
  ],
};

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [siteRoutes, { path: "/admin/login", element: <LoginPage isAdmin /> }, adminRoutes],
  },
]);

function App() {
  // Provider อยู่นอกสุด ทุกหน้าจึงรู้ว่าใช้ภาษาอะไร และใครเข้าสู่ระบบอยู่
  return (
    <LanguageProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
