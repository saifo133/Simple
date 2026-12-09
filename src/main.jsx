import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createHashRouter,
  createMemoryRouter,
  RouterProvider,
} from "react-router-dom";
import "@fontsource/el-messiri/500.css";
import "@fontsource/el-messiri/600.css";
import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/500.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./styles/main.css";
import { LangProvider } from "./lib/i18n";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { Services, ServiceDetail } from "./pages/Services";
import { Products, ProductDetail } from "./pages/Products";
import Gallery from "./pages/Gallery";
import Videos from "./pages/Videos";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const makeRouter =
  import.meta.env.MODE === "preview" ? createMemoryRouter : createHashRouter;
const router = makeRouter([
  {
    element: <Layout />,
    errorElement: (
      <p style={{ padding: 40, textAlign: "center" }}>
        حدث خطأ · Something went wrong. <a href="./">SIMPLE</a>
      </p>
    ),
    children: [
      { path: "/", element: <Home /> },
      { path: "/services", element: <Services /> },
      { path: "/services/:slug", element: <ServiceDetail /> },
      { path: "/products", element: <Products /> },
      { path: "/products/:category", element: <Products /> },
      { path: "/products/:category/:slug", element: <ProductDetail /> },
      { path: "/gallery", element: <Gallery /> },
      { path: "/videos", element: <Videos /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LangProvider>
      <RouterProvider router={router} />
    </LangProvider>
  </StrictMode>,
);
