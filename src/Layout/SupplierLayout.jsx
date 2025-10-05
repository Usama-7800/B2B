import React from "react";
import { Outlet } from "react-router-dom";
import SupplierHeader from "../components/SupplierHeader";
import Footer from "../components/Footer";
import SupplierFooter from "../components/SuppliersFooter";

export default function SupplierLayout() {
  return (
    <div>
      <SupplierHeader />
      <Outlet />
      <SupplierFooter />
    </div>
  );
}
