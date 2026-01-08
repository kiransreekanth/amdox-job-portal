import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaBriefcase,
  FaBookmark,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaFire,
  FaArrowRight,
  FaCalendar,
  FaMapMarkerAlt,
  FaDollarSign,
  FaUser,
  FaEye,
  FaTrash,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useNavigate } from "react-router-dom";

export default function CandidateDashboard() {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    accepted: 0,
    pending: 0,
    rejected: 0,
  });
  const navigate = useNavigate();

  // Fetch data on mount
  useEffect(() => {
    fetchDashboardData();
    loadProfile();
  }, []);

  const loadProfile = () => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setProfile(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch jobs from API
      const jobsResponse = await axios.get("http://localhost:5000/api/jobs");
      const allJobs = jobsResponse.data.jobs || [];

      // Simulate applied and saved jobs (in a real app, these come from backend)
      const simulatedApplied = [
        {
          id: 1,
          title: "Frontend Developer",
          company: "TechCorp",
          location: "Bangalore, India",
          salary: "₹8-12 LPA",
          appliedDate: "2024-01-15",
          status: "pending",
          description: "React, Node.js, MongoDB",
        },
        {
          id: 2,
          title: "Full Stack Developer",
          company: "StartupXYZ",
          location: "Pune, India",
          salary: "₹6-10 LPA",
          appliedDate: "2024-01-10",
          status: "accepted",
          description: "MERN Stack required",
        },
        {
          id: 3,
          title: "Backend Engineer",
          company: "CloudServices Inc",
          location: "Remote",
          salary: "₹10-15 LPA",
          appliedDate: "2024-01-08",
          status: "pending",
          description: "Python, FastAPI, PostgreSQL",
        },
        {
          id: 4,
          title: "Jr. Web Developer",
          company: "WebAgency",
          location: "Mumbai, India",
          salary: "₹4-6 LPA",
          appliedDate: "2024-01-05",
          status: "rejected",
          description: "HTML, CSS, JavaScript",
        },
      ];

      const simulatedSaved = [
        {
          id: 5,
          title: "DevOps Engineer",
          company: "InfraCloud",
          location: "Hyderabad, India",
          salary: "₹12-18 LPA",
          savedDate: "2024-01-14",
        },
        {
          id: 6,
          title: "Mobile App Developer",
          company: "AppStudio",
          location: "Bangalore, India",
          salary: "₹7-11 LPA",
          savedDate: "2024-01-12",
        },
      ];

      setAppliedJobs(simulatedApplied);
      setSavedJobs(simulatedSaved);

      // Calculate stats
      const statsData = {
        total: simulatedApplied.length,
        accepted: simulatedApplied.filter((j) => j.status === "accepted").length,
        pending: simulatedApplied.filter((j) => j.status === "pending").length,
        rejected: simulatedApplied.filter((j) => j.status === "rejected").length,
      };
      setStats(statsData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveApplication = (jobId) => {
    setAppliedJobs(appliedJobs.filter((job) => job.id !== jobId));
    toast.success("Application removed");
  };

  const handleRemoveSavedJob = (jobId) => {
    setSavedJobs(savedJobs.filter((job) => job.id !== jobId));
    toast.success("Job removed from saved");
  };

  const handleApplyNow = (jobId) => {
    navigate(`/apply/${jobId}`);
  };

  // Chart data
  const applicationTrendData = [
    { month: "Jan", applied: 4, accepted: 1 },
    { month: "Feb", applied: 8, accepted: 2 },
    { month: "Mar", applied: 6, accepted: 3 },
    { month: "Apr", applied: 9, accepted: 4 },
  ];

  const statusData = [
    { name: "Pending", value: stats.pending, color: "#F59E0B" },
    { name: "Accepted", value: stats.accepted, color: "#10B981" },
    { name: "Rejected", value: stats.rejected, color: "#EF4444" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* HERO SECTION */}
      <motion.section
        className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, {profile?.name || "Candidate"}! 👋
              </h1>
              <p className="text-purple-100 text-lg">
                Track your applications and find your next opportunity
              </p>
            </div>
            <motion.button
              onClick={() => navigate("/profile")}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full transition flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaUser /> View Profile
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* STATS SECTION */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">Your Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FaBriefcase,
                label: "Applications",
                value: stats.total,
                color: "purple",
              },
              {
                icon: FaCheckCircle,
                label: "Accepted",
                value: stats.accepted,
                color: "green",
              },
              {
                icon: FaClock,
                label: "Pending",
                value: stats.pending,
                color: "yellow",
              },
              {
                icon: FaTimesCircle,
                label: "Rejected",
                value: stats.rejected,
                color: "red",
              },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className={`bg-gradient-to-br from-${stat.color}-50 to-${stat.color}-100 p-6 rounded-lg shadow-md border-l-4 border-${stat.color}-600`}
                whileHover={{ translateY: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 font-medium">{stat.label}</p>
                    <p className="text-4xl font-bold text-gray-800 mt-2">
                      {stat.value}
                    </p>
                  </div>
                  <stat.icon className={`text-4xl text-${stat.color}-600 opacity-20`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ANALYTICS SECTION */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">Analytics</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Application Trend Chart */}
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">
                Application Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={applicationTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="applied"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="accepted"
                    stroke="#10B981"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Status Distribution Pie Chart */}
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">
                Application Status
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </div>
      </section>

      {/* APPLIED JOBS SECTION */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              <FaBriefcase className="inline mr-3 text-purple-600" />
              Your Applications
            </h2>
            <motion.button
              onClick={() => navigate("/jobs")}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Browse Jobs <FaArrowRight />
            </motion.button>
          </div>

          {appliedJobs.length === 0 ? (
            <motion.div
              className="bg-white p-12 rounded-lg shadow-md text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaBriefcase className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No applications yet</p>
              <p className="text-gray-500">
                Start exploring jobs and apply to positions that match your skills
              </p>
              <motion.button
                onClick={() => navigate("/jobs")}
                className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition"
                whileHover={{ scale: 1.05 }}
              >
                Browse Jobs
              </motion.button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appliedJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition border-l-4 border-purple-600"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  whileHover={{ translateY: -5 }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {job.title}
                      </h3>
                      <p className="text-gray-600 font-semibold">{job.company}</p>
                    </div>
                    <motion.span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        job.status === "accepted"
                          ? "bg-green-100 text-green-700"
                          : job.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                    </motion.span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="flex items-center gap-2 text-gray-600">
                      <FaMapMarkerAlt className="text-purple-600" />
                      {job.location}
                    </p>
                    <p className="flex items-center gap-2 text-gray-600">
                      <FaDollarSign className="text-purple-600" />
                      {job.salary}
                    </p>
                    <p className="flex items-center gap-2 text-gray-600">
                      <FaCalendar className="text-purple-600" />
                      Applied: {job.appliedDate}
                    </p>
                    <p className="text-gray-600 text-sm">{job.description}</p>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      onClick={() => navigate(`/jobs/${job.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FaEye /> View
                    </motion.button>
                    <motion.button
                      onClick={() => handleRemoveApplication(job.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FaTrash /> Remove
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SAVED JOBS SECTION */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">
            <FaBookmark className="inline mr-3 text-purple-600" />
            Saved Jobs
          </h2>

          {savedJobs.length === 0 ? (
            <motion.div
              className="bg-gray-50 p-12 rounded-lg shadow-md text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaBookmark className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No saved jobs yet</p>
              <p className="text-gray-500">
                Save jobs for later to quickly apply when you're ready
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition border-l-4 border-blue-600"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  whileHover={{ translateY: -5 }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {job.title}
                      </h3>
                      <p className="text-gray-600 font-semibold">{job.company}</p>
                    </div>
                    <FaFire className="text-orange-500 text-2xl" />
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="flex items-center gap-2 text-gray-600">
                      <FaMapMarkerAlt className="text-blue-600" />
                      {job.location}
                    </p>
                    <p className="flex items-center gap-2 text-gray-600">
                      <FaDollarSign className="text-blue-600" />
                      {job.salary}
                    </p>
                    <p className="flex items-center gap-2 text-gray-600">
                      <FaCalendar className="text-blue-600" />
                      Saved: {job.savedDate}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      onClick={() => handleApplyNow(job.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FaArrowRight /> Apply Now
                    </motion.button>
                    <motion.button
                      onClick={() => handleRemoveSavedJob(job.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FaTrash /> Remove
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TIPS SECTION */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">Pro Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "✅",
                title: "Complete Your Profile",
                desc: "A complete profile increases your chances of getting hired by 80%",
              },
              {
                icon: "🎯",
                title: "Customize Your Resume",
                desc: "Tailor your resume for each job application to stand out",
              },
              {
                icon: "⏰",
                title: "Apply Consistently",
                desc: "Regular applications increase your chances of success",
              },
            ].map((tip, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-md border-t-4 border-purple-600"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                whileHover={{ translateY: -5 }}
              >
                <p className="text-4xl mb-3">{tip.icon}</p>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600">{tip.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}