import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "./Layout/Layout.jsx";
import ProductList from "./pages/Products/ProductList.jsx";
import ProductDetail from "./pages/Products/ProductDetail.jsx";
import { ConfigProvider } from "antd";
import Login from "./components/auth/Login.jsx";
import RegisterBuyer from "./components/auth/RegisterBuyer.jsx";
import RegisterSupplier from "./components/auth/RegisterSupplier.jsx";
import CreateAccount from "./components/auth/CreateAccount.jsx";
import Home from "./components/Home.jsx";
import MainLayout from "./Layout/MainLayout.jsx";
import SuppliersList from "./pages/Suppliers/SuppliersList.jsx";
import SupplierDetails from "./pages/Suppliers/SupplierDetails.jsx";
import SupplierLayout from "./Layout/SupplierLayout.jsx";
import AddProductPage from "./pages/Suppliers/AddProductPage.jsx";
// Define your desired Ant Design theme tokens
const themeConfig = {
  token: {
    // Use a consistent blue primary color (e.g., Tailwind blue-700 equivalent)
    colorPrimary: "#1d4ed8",
    colorLink: "#1d4ed8",
    borderRadius: 6,
  },
  components: {
    // Customization specific to the Pagination component
    Pagination: {
      itemActiveBg: "#1d4ed8",
      colorPrimary: "#ffffff", // Text color when active
      itemBg: "#ffffff", // Default background (non-active)
      colorText: "#374151",
    },
  },
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Login route */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/create-account" element={<CreateAccount />} />
      <Route path="/register-buyer" element={<RegisterBuyer />} />
      <Route path="/register-supplier" element={<RegisterSupplier />} />

      {/* buyer routes */}
      <Route element={<MainLayout />}>
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
      </Route>
      {/* Suppliers routes */}
      <Route element={<SupplierLayout />}>
        <Route path="/suppliers" element={<SuppliersList />} />
        <Route path="/supplier/:id" element={<SupplierDetails />} />
        <Route path="/supplier/add-product" element={<AddProductPage />} />
      </Route>
    </>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ConfigProvider theme={themeConfig}>
      <RouterProvider router={router} />
    </ConfigProvider>
  </StrictMode>
);
