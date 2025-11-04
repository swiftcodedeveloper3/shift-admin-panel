"use client"

import { useState, useEffect } from "react"
import axiosInstance from "../services/axiosConfig"

const fetchPassengers = async () => {
  const response = await axiosInstance.get("/admin/passengers")
  return response
}

const getStatusColor = (isActive) => {
  if (isActive) {
    return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
  }
  return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
}

export default function PassengersPage() {
  
  const [passengers, setPassengers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [expandedPassenger, setExpandedPassenger] = useState(null)
  const [editingPassenger, setEditingPassenger] = useState(null)
  const [editForm, setEditForm] = useState({})

  useEffect(() => {
    fetchPassengers()
      .then((response) => {
        setPassengers(response.data.passengers || [])
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setPassengers([
          {
            _id: "1",
            firstName: "John",
            lastName: "Doe",
            email: "john.doe@example.com",
            phoneNumber: "+1234567890",
            profilePicture: null,
            isActive: true,
            createdAt: "2024-01-15T10:30:00Z",
            rideHistory: ["ride1", "ride2"],
            currentLocation: {
              address: "123 Main St, New York, NY",
              coordinates: [-74.006, 40.7128],
            },
            paymentMethods: [{ brand: "visa", last4: "4242" }],
            notificationsEnabled: true,
            totalRides: 25,
            totalSpent: 450.75,
            averageRating: 4.8,
          },
          {
            _id: "2",
            firstName: "Jane",
            lastName: "Smith",
            email: "jane.smith@example.com",
            phoneNumber: "+1987654321",
            profilePicture: null,
            isActive: false,
            createdAt: "2024-02-20T14:15:00Z",
            rideHistory: ["ride3"],
            currentLocation: {
              address: "456 Oak Ave, Los Angeles, CA",
              coordinates: [-118.2437, 34.0522],
            },
            paymentMethods: [{ brand: "mastercard", last4: "8888" }],
            notificationsEnabled: false,
            totalRides: 12,
            totalSpent: 180.5,
            averageRating: 4.2,
          },
        ])
        setLoading(false)
      })
  }, [])

  const toggleExpanded = (passengerId) => {
    setExpandedPassenger((prev) => (prev === passengerId ? null : passengerId))
  }

  const handleStatusChange = async (passengerId, newStatus) => {
    try {
      await axiosInstance.put(`/admin/passengers/${passengerId}`, {
        isActive: newStatus,
      })

      setPassengers((prev) =>
        prev.map((passenger) => (passenger._id === passengerId ? { ...passenger, isActive: newStatus } : passenger)),
      )
    } catch (error) {
      console.error("Error updating passenger status:", error)
    }
  }

  const handleEdit = (passenger) => {
    setEditingPassenger(passenger._id)
    setEditForm({
      firstName: passenger.firstName,
      lastName: passenger.lastName,
      email: passenger.email,
      phoneNumber: passenger.phoneNumber,
      notificationsEnabled: passenger.notificationsEnabled,
      currentLocation: passenger.currentLocation?.address || "",
    })
  }

  const handleSaveEdit = async () => {
    try {
      await axiosInstance.put(`/admin/passengers/${editingPassenger}`, editForm)

      setPassengers((prev) =>
        prev.map((passenger) =>
          passenger._id === editingPassenger
            ? {
                ...passenger,
                ...editForm,
                currentLocation: { ...passenger.currentLocation, address: editForm.currentLocation },
              }
            : passenger,
        ),
      )

      setEditingPassenger(null)
      setEditForm({})
    } catch (error) {
      console.error("Error updating passenger:", error)
    }
  }

  const handleCancelEdit = () => {
    setEditingPassenger(null)
    setEditForm({})
  }

  const filteredPassengers = passengers.filter((passenger) => {
    if (
      statusFilter !== "all" &&
      ((statusFilter === "active" && !passenger.isActive) || (statusFilter === "inactive" && passenger.isActive))
    ) {
      return false
    }
    return (
      passenger.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      passenger.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      passenger.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      passenger.phoneNumber.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border dark:border-gray-700">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
            <div className="text-red-600 dark:text-red-400 text-lg font-medium mb-2">Error Loading Passengers</div>
            <div className="text-red-500 dark:text-red-400 mb-4">{error}</div>
            <button
              onClick={fetchPassengers}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Passengers Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage and monitor all registered passengers</p>
          </div>
        
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Passengers</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{passengers.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-600 dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {passengers.filter((p) => p.isActive).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-600 dark:text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 00-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Rides</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {passengers.reduce((sum, p) => sum + (p.totalRides || 0), 0)}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-600 dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Inactive</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {passengers.filter((p) => !p.isActive).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border dark:border-gray-700 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by name, email, or phone number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Passenger
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Stats
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredPassengers.map((passenger) => (
                  <>
                    <tr key={passenger._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="relative">
                            {passenger.profilePicture ? (
                              <img
                                src={passenger.profilePicture || "/placeholder.svg"}
                                alt={`${passenger.firstName} ${passenger.lastName}`}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                                <span className="text-gray-600 dark:text-gray-300 font-medium text-sm">
                                  {passenger.firstName[0]}
                                  {passenger.lastName[0]}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {passenger.firstName} {passenger.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              ID: {passenger._id.slice(-6)}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">{passenger.email}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{passenger.phoneNumber}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(passenger.isActive)}`}
                        >
                          {passenger.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div className="font-medium text-gray-900 dark:text-white">{passenger.totalRides || 0}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">Rides</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {passenger.averageRating ? passenger.averageRating.toFixed(1) : "N/A"}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">Rating</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-green-600 dark:text-green-400">
                              ${passenger.totalSpent ? passenger.totalSpent.toFixed(0) : "0"}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">Spent</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(passenger.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => toggleExpanded(passenger._id)}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 transition-colors"
                          >
                            {expandedPassenger === passenger._id ? "Hide" : "Details"}
                          </button>
                          <button
                            onClick={() => handleEdit(passenger)}
                            className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 transition-colors"
                          >
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>

                    {expandedPassenger === passenger._id && (
                      <tr>
                        <td colSpan={6} className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Contact Details */}
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Contact Information</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600 dark:text-gray-400">Email:</span>
                                  <span className="font-medium text-gray-900 dark:text-white">{passenger.email}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600 dark:text-gray-400">Phone:</span>
                                  <span className="font-medium text-gray-900 dark:text-white">
                                    {passenger.phoneNumber}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600 dark:text-gray-400">Notifications:</span>
                                  <span className="font-medium text-gray-900 dark:text-white">
                                    {passenger.notificationsEnabled ? "Enabled" : "Disabled"}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Location */}
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Location</h4>
                              <p className="text-sm text-gray-700 dark:text-gray-300">
                                {passenger.currentLocation?.address || "No location available"}
                              </p>
                            </div>

                            {/* Payment Methods */}
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                Payment Methods ({passenger.paymentMethods?.length || 0})
                              </h4>
                              <div className="space-y-1">
                                {passenger.paymentMethods?.slice(0, 3).map((method, index) => (
                                  <div key={index} className="flex items-center justify-between text-sm">
                                    <span className="text-gray-700 dark:text-gray-300 capitalize">{method.brand}</span>
                                    <span className="text-gray-500 dark:text-gray-400">****{method.last4}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 flex justify-end space-x-2">
                            <button
                              onClick={() => handleStatusChange(passenger._id, !passenger.isActive)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                passenger.isActive
                                  ? "bg-red-600 hover:bg-red-700 text-white"
                                  : "bg-green-600 hover:bg-green-700 text-white"
                              }`}
                            >
                              {passenger.isActive ? "Deactivate" : "Activate"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {editingPassenger && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Edit Passenger</h3>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={editForm.firstName || ""}
                      onChange={(e) => setEditForm((prev) => ({ ...prev, firstName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
                    <input
                      type="text"
                      value={editForm.lastName || ""}
                      onChange={(e) => setEditForm((prev) => ({ ...prev, lastName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                  <input
                    type="email"
                    value={editForm.email || ""}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={editForm.phoneNumber || ""}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Current Location
                  </label>
                  <input
                    type="text"
                    value={editForm.currentLocation || ""}
                    disabled
                    onChange={(e) => setEditForm((prev) => ({ ...prev, currentLocation: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={handleCancelEdit}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {filteredPassengers.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No passengers found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
