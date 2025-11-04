import {
  Home,
  Users,
  Car,
  MessageSquare,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import axiosInstance from "../services/axiosConfig";
import ShiftLogo from "../assets/shift.png";

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, href: "/dashboard" },
    { id: "drivers", label: "Drivers", icon: Users, href: "/drivers" },
    { id: "passengers", label: "Passengers", icon: Users, href: "/passengers" },
    { id: "rides", label: "Rides", icon: Car, href: "/rides" },
    { id: "support", label: "Support", icon: MessageSquare, href: "/support" },
    { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
  ];

  const handleNavigation = (href) => {
    navigate(href);
    if (window.innerWidth < 768) onClose();
  };

  const handleLogout = async () => {
    try {
      const resp = await axiosInstance.post("/admin/logout");
      if (resp) {
        navigate("/");
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed top-0 left-0 h-screen md:h-auto lg: bg-gray-900 dark:bg-gray-800 border-r border-gray-700 dark:border-gray-600 z-50 transform transition-transform duration-300 ease-in-out shadow-2xl
        ${isOpen ? "translate-y-0" : "-translate-y-full"}
        w-full sm:w-80 md:w-64 md:translate-y-0 md:translate-x-0 md:static md:z-auto md:shadow-none md:border-r md:border-b-0
      `}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-4 border-b border-gray-700 dark:border-gray-600 md:hidden">
            <div className="flex items-center">
              <img src={ShiftLogo} alt="Logo" className="w-16 h-16" />
              <h2 className="text-xl font-bold text-emerald-400">
                Admin Panel
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-700 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="hidden p-3 border-b border-gray-700 dark:border-gray-600 md:flex md:items-center ">
            <img src={ShiftLogo} alt="Logo" className="w-16 h-16" />
            <h2 className="text-xl font-bold text-emerald-400">Admin Panel</h2>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavigation(item.href)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer text-left transition-colors
                        ${
                          isActive
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-700 hover:text-white"
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-700 dark:border-gray-600">
            <button
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-700 hover:text-white transition-colors cursor-pointer"
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
