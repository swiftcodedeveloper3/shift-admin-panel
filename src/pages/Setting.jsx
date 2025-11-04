"use client";
import { useState, useEffect } from "react";
import {
  MapPin,
  Bell,
  FileText,
  Save,
  Plus,
  Trash2,
  Loader2,
} from "lucide-react";
import { message } from "antd";
import axiosInstance from "../services/axiosConfig";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [regions, setRegions] = useState([]);
  const [newRegion, setNewRegion] = useState("");
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });
  const [policy, setPolicy] = useState({
    minFare: 200,
    cancellationFee: 100,
    commissionPercent: 20,
    stripePublicKey: "",
    stripeSecretKey: "",
  });

  // Fetch initial settings
  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/admin/settings");
      const { serviceRegions, notifications, policy } =
        response?.data?.settings;
      setRegions(serviceRegions || []);
      setNotifications(notifications || {});
      setPolicy(policy || {});
    } catch (error) {
      console.error("Error fetching settings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Region management
  const addRegion = async () => {
    if (!newRegion.trim()) return;
    try {
      const response = await axiosInstance.post("/admin/settings/regions", {
        region: newRegion,
      });
      setRegions(response.data?.regions || []);
      setNewRegion("");
    } catch (error) {
      message.error(error?.response?.data?.message || "Error adding region");
      console.error("Error adding region:", error);
    }
  };

  const deleteRegion = async (id) => {
    try {
      await axiosInstance.delete(`/admin/settings/regions/${id}`);
      setRegions(regions.filter((r) => r._id !== id));
    } catch (error) {
      console.error("Error deleting region:", error);
    }
  };

  // Notifications update
  const updateNotifications = async (field) => {
    try {
      const updated = { ...notifications, [field]: !notifications[field] };
      setNotifications(updated);
      await axiosInstance.put("/admin/settings/notifications", updated);
    } catch (error) {
      console.error("Error updating notifications:", error);
    }
  };

  // Policy update
  const savePolicy = async () => {
    try {
      await axiosInstance.put("/admin/settings/policy", policy);
      alert("Policy settings saved successfully");
    } catch (error) {
      console.error("Error saving policy:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader2 className="animate-spin w-8 h-8 text-emerald-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Settings Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Configure service regions, notifications, and policy parameters
          </p>
        </div>

        {/* Regions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center mb-4">
            <MapPin className="w-5 h-5 text-emerald-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Service Regions
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter new region (e.g. Canada)"
                value={newRegion}
                onChange={(e) => setNewRegion(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={addRegion}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            {regions.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No regions configured yet
              </p>
            ) : (
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {regions?.length > 0 &&
                  regions?.map((region) => (
                    <li
                      key={region._id}
                      className="flex items-center justify-between py-2"
                    >
                      <span className="text-gray-900 dark:text-white">
                        {region.name}
                      </span>
                      <button
                        onClick={() => deleteRegion(region._id)}
                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center mb-4">
            <Bell className="w-5 h-5 text-emerald-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Notifications
            </h2>
          </div>

          <div className="space-y-3">
            {["email", "sms", "push"].map((field) => (
              <div
                key={field}
                className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-700 last:border-0"
              >
                <span className="capitalize text-gray-900 dark:text-white">
                  {field} Notifications
                </span>
                <button
                  onClick={() => updateNotifications(field)}
                  className={`px-4 py-1 rounded-full text-sm font-medium ${
                    notifications[field]
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                  }`}
                >
                  {notifications[field] ? "Enabled" : "Disabled"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Policy Parameters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-emerald-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Policy Parameters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Minimum Fare (USD)
              </label>
              <input
                type="number"
                value={policy.minFare}
                onChange={(e) =>
                  setPolicy({ ...policy, minFare: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Cancellation Fee (USD)
              </label>
              <input
                type="number"
                value={policy.cancellationFee}
                onChange={(e) =>
                  setPolicy({ ...policy, cancellationFee: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Commission Percentage (%)
              </label>
              <input
                type="number"
                value={policy.commissionPercent}
                onChange={(e) =>
                  setPolicy({ ...policy, commissionPercent: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Stripe Public Key
              </label>
              <input
                type="text"
                value={policy.stripePublicKey}
                onChange={(e) =>
                  setPolicy({ ...policy, stripePublicKey: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Stripe Secret Key
              </label>
              <input
                type="password"
                value={policy.stripeSecretKey}
                onChange={(e) =>
                  setPolicy({ ...policy, stripeSecretKey: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div> */}
          </div>

          <div className="flex justify-end mt-6">
            <button
              onClick={savePolicy}
              className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
