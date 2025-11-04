import { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"

import AuthLayout from "../components/layout/AuthLayout"
import MainLayout from "../components/layout/MainLayout"
import axiosInstance from "../services/axiosConfig"
import LoginPage from "../pages/Login"
import Dashboard from "../pages/Dashboard"
import DriversPage from "../pages/Drivers"
import PassengersPage from "../pages/Passengers"
import RidesPage from "../pages/Ride"
import SupportPage from "../pages/Support"
import SettingsPage from "../pages/Setting"

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axiosInstance.get("/admin/protected")
        const authStatus = response.data?.status
        setIsAuthenticated(authStatus)

        if (!authStatus) {
          navigate("/", { replace: true })
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        setIsAuthenticated(false)
        navigate("/", { replace: true })
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [navigate])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

const PublicRoute = ({ children }) => {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axiosInstance.get("/admin/protected")
        const authStatus = response.data?.status
        setIsAuthenticated(authStatus)

        if (authStatus) {
          navigate("/dashboard", { replace: true })
        }
      } catch (error) {
        setIsAuthenticated(false)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [navigate])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400"></div>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export const routes = [
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/",
        element: (
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        ),
      },
      // 🚨 Important: Skip handling /uploads/*
      {
        path: "/uploads/*",
        element: null, // let backend serve it
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/drivers",
        element: (
          <ProtectedRoute>
            <DriversPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/passengers",
        element: (
          <ProtectedRoute>
            <PassengersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/rides",
        element: (
          <ProtectedRoute>
            <RidesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/support",
        element: (
          <ProtectedRoute>
            <SupportPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/settings",
        element: (
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        ),
      },
      // 🚨 Skip handling /uploads/* here too, just in case
      {
        path: "/uploads/*",
        element: null,
      },
      {
        path: "*",
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
]
