import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import PostPage from "./pages/PostPage";
import NotFoundPage from "./pages/NotFoundPage";

// จับคู่ URL กับหน้า: ทุกหน้าอยู่ใน Layout จึงมี NavBar และ Footer เหมือนกัน
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/post/:postId", element: <PostPage /> },
      { path: "*", element: <NotFoundPage /> }, // * = URL อื่น ๆ ที่ไม่ตรงกับข้างบน
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
