"use client"

import { useEffect, useState } from "react"
import { Users, Car, MapPin, MapPinXIcon , TrendingUp, Clock } from "lucide-react"
import axiosInstance from "../services/axiosConfig"

export default function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalDrivers: 0,
    totalPassengers: 0,
    totalRides: 0,
    totalEarnings: 0,
    recentAddedDrivers: [],
    recentAddedPassengers: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axiosInstance.get("/admin/dashboard", {
          withCredentials: true,
        })
        setDashboardData(res.data)
      } catch (err) {
        console.error("Error fetching dashboard data:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto mb-4"></div>
          <p className="text-emerald-400 text-xl">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen dark:bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-emerald-400 mb-2">Admin Dashboard</h1>
        <p className="text-gray-400">Overview of your platform statistics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-emerald-500/50 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Drivers</p>
              <p className="text-3xl font-bold text-white mt-2">{dashboardData.totalDrivers}</p>
              <p className="text-emerald-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                Active drivers
              </p>
            </div>
            <div className="bg-emerald-500/20 p-3 rounded-full">
              <Car className="w-8 h-8 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-blue-500/50 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Passengers</p>
              <p className="text-3xl font-bold text-white mt-2">{dashboardData.totalPassengers}</p>
              <p className="text-blue-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                Registered users
              </p>
            </div>
            <div className="bg-blue-500/20 p-3 rounded-full">
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-purple-500/50 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">Completed Rides</p>
              <p className="text-3xl font-bold text-white mt-2">{dashboardData.totalCompletedRides}</p>
              <p className="text-purple-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                Completed trips
              </p>
            </div>
            <div className="bg-purple-500/20 p-3 rounded-full">
              <MapPin className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-red-500/50 transition-colors">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">Cancelled Rides</p>
              <p className="text-3xl font-bold text-white mt-2">
                {dashboardData.totalCancelledRides || 0}
              </p>
              <p className="text-red-400 text-sm mt-1 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                Cancelled trips
              </p>
            </div>
            <div className="bg-red-500/20 p-3 rounded-full">
              <MapPinXIcon className="w-8 h-8 text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Drivers */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-emerald-400">Recent Drivers</h2>
            <Car className="w-6 h-6 text-emerald-400" />
          </div>

          {dashboardData.recentAddedDrivers?.length > 0 ? (
            <div className="space-y-4">
              {dashboardData.recentAddedDrivers.slice(0, 5).map((driver, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <Car className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{driver.name}</p>
                      <p className="text-gray-400 text-sm">{driver.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-sm flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(driver.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Car className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No recent drivers</p>
            </div>
          )}
        </div>

        {/* Recent Passengers */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-blue-400">Recent Passengers</h2>
            <Users className="w-6 h-6 text-blue-400" />
          </div>

          {dashboardData.recentAddedPassengers?.length > 0 ? (
            <div className="space-y-4">
              {dashboardData.recentAddedPassengers.slice(0, 5).map((passenger, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{passenger.name}</p>
                      <p className="text-gray-400 text-sm">{passenger.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-sm flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(passenger.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No recent passengers</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
