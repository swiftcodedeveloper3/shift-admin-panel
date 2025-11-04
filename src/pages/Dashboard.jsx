import React, { useEffect, useState } from "react";
import axiosInstance from "../services/axiosConfig"; // adjust path to your axiosInstance
import AdminDashboard from "../components/admin-dashboard";

export default function Dashboard() {
  return <AdminDashboard />;
}
