import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaBriefcase,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaUsers,
  FaArrowRight,
  FaCalendar,
  FaMapMarkerAlt,
  FaDollarSign,
  FaUser,
  FaEye,
  FaTrash,
  FaEdit,
  FaPlus,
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

export default function EmployerDashboard() {
  const [postedJobs, setPostedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    viewedApplications: 0,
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

      // Simulate posted jobs
      const simulatedJobs = [
        {
          id: 1,
          title: "Senior React Developer",
          location: "Bangalore, India",
          salary: "₹15-20 LPA",
          postedDate: "2024-01-15",
          status: "active",
          applicants: 12,
          views: 156,
          description: "5+ years of experience with React",
        },
        {
          id: 2,
          title: "Backend Engineer",
          location: "Remote",
          salary: "₹12-18 LPA",
          postedDate: "2024-01-10",
          status: "active",
          applicants: 8,
          views: 98,
          description: "Node.js and MongoDB expertise",
        },
        {
          id: 3,
          title: "UI/UX Designer",
          location: "Mumbai, India",
          salary: "₹8-12 LPA",
          postedDate: "2024-01-05",
          status: "closed",
          applicants: 15,
          views: 234,
          description: "Figma and Adobe XD proficiency",
        },
      ];

      // Simulate applications
      const simulatedApplications = [
        {
          id: 1,
          jobTitle: "Senior React Developer",
          candidateName: "Raj Kumar",
          candidateEmail: "raj@example.com",
          appliedDate: "2024-01-14",
          status: "pending",
          rating: 4.5,
        },
        {
          id: 2,
          jobTitle: "Backend Engineer",
          candidateName: "Priya Singh",
          candidateEmail: "priya@example.com",
          appliedDate: "2024-01-13",
          status: "reviewed",
          rating: 4.8,
        },
        {
          id: 3,
          jobTitle: "Senior React Developer",
          candidateName: "Amit Patel",
          candidateEmail: "amit@example.com",
          appliedDate: "2024-01-12",
          status: "shortlisted",
          rating: 4.7,
        },
        {
          id: 4,
          jobTitle: "UI/UX Designer",
          candidateName: "Neha Sharma",
          candidateEmail: "neha@example.com",
          appliedDate: "2024-01-11",
          status: "rejected",
          rating: 3.5,
        },
      ];

      setPostedJobs(simulatedJobs);
      setApplications(simulatedApplications);

      // Calculate stats
      const statsData = {
        totalJobs: simulatedJobs.length,
        activeJobs: simulatedJobs.filter((j) => j.status === "active").length,
        totalApplications: simulatedApplications.length,
        viewedApplications: simulatedApplications.filter(
          (a) => a.status !== "pending"
        ).length,
      };
      setStats(statsData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = (jobId) => {
    setPostedJobs(postedJobs.filter((job) => job.id !== jobId));
    toast.success("Job deleted successfully");
  };

  const handleUpdateApplicationStatus = (appId, newStatus) => {
    setApplications(
      applications.map((app) =>
        app.id === appId ? { ...app, status: newStatus } : app
      )
    );
    toast.success(`Application marked as ${newStatus}`);
  };

  // Chart data
  const viewsData = [
    { month: "Jan", views: 156, applications: 12 },
    { month: "Feb", views: 234, applications: 18 },
    { month: "Mar", views: 189, applications: 15 },
    { month: "Apr", views: 312, applications: 24 },
  ];

  const applicationStatusData = [
    { name: "Pending", value: 5, color: "#F59E0B" },
    { name: "Reviewed", value: 8, color: "#3B82F6" },
    { name: "Shortlisted", value: 6, color: "#10B981" },
    { name: "Rejected", value: 3, color: "#EF4444" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* HERO SECTION */}
      <motion.section
        className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-12 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, {profile?.companyName || profile?.name || "Employer"}! 👋
              </h1>
              <p className="text-indigo-100 text-lg">
                Manage your job postings and review applications
              </p>
            </div>
            <motion.button
              onClick={() => navigate("/post-job")}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full transition flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus /> Post New Job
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
                label: "Total Jobs",
                value: stats.totalJobs,
                color: "indigo",
              },
              {
                icon: FaCheckCircle,
                label: "Active Jobs",
                value: stats.activeJobs,
                color: "green",
              },
              {
                icon: FaUsers,
                label: "Applications",
                value: stats.totalApplications,
                color: "blue",
              },
              {
                icon: FaEye,
                label: "Reviewed",
                value: stats.viewedApplications,
                color: "purple",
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
            {/* Views & Applications Chart */}
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">
                Views & Applications Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={viewsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="views" fill="#6366F1" />
                  <Bar dataKey="applications" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Application Status Distribution */}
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
                    data={applicationStatusData}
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
                    {applicationStatusData.map((entry, index) => (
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

      {/* POSTED JOBS SECTION */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              <FaBriefcase className="inline mr-3 text-indigo-600" />
              Your Job Postings
            </h2>
            <motion.button
              onClick={() => navigate("/post-job")}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Post Job <FaArrowRight />
            </motion.button>
          </div>

          {postedJobs.length === 0 ? (
            <motion.div
              className="bg-white p-12 rounded-lg shadow-md text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaBriefcase className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No job postings yet</p>
              <p className="text-gray-500">
                Start posting jobs to attract talent
              </p>
              <motion.button
                onClick={() => navigate("/post-job")}
                className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg transition"
                whileHover={{ scale: 1.05 }}
              >
                Post Your First Job
              </motion.button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {postedJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition border-l-4 border-indigo-600"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">
                        {job.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Posted: {job.postedDate}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        job.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {job.status === "active" ? "Active" : "Closed"}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaMapMarkerAlt className="text-indigo-600" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaDollarSign className="text-indigo-600" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaUsers className="text-indigo-600" />
                      <span>{job.applicants} applications • {job.views} views</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{job.description}</p>

                  <div className="flex gap-2">
                    <motion.button
                      onClick={() => navigate(`/jobs/${job.id}`)}
                      className="flex-1 flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-100 transition"
                      whileHover={{ scale: 1.02 }}
                    >
                      <FaEye /> View
                    </motion.button>
                    <motion.button
                      onClick={() => handleDeleteJob(job.id)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition"
                      whileHover={{ scale: 1.02 }}
                    >
                      <FaTrash /> Delete
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* APPLICATIONS SECTION */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">
            <FaUsers className="inline mr-3 text-indigo-600" />
            Recent Applications
          </h2>

          {applications.length === 0 ? (
            <motion.div
              className="bg-white p-12 rounded-lg shadow-md text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaUsers className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No applications yet</p>
            </motion.div>
          ) : (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Candidate
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Job Position
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Applied Date
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Rating
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map((app, idx) => (
                      <motion.tr
                        key={app.id}
                        className="border-b border-gray-200 hover:bg-gray-50 transition"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-800">
                              {app.candidateName}
                            </p>
                            <p className="text-sm text-gray-500">
                              {app.candidateEmail}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {app.jobTitle}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {app.appliedDate}
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1 text-yellow-500">
                            ★ {app.rating}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              app.status === "pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : app.status === "reviewed"
                                ? "bg-blue-100 text-blue-700"
                                : app.status === "shortlisted"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {app.status.charAt(0).toUpperCase() +
                              app.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={app.status}
                            onChange={(e) =>
                              handleUpdateApplicationStatus(app.id, e.target.value)
                            }
                            className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          >
                            <option value="pending">Pending</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* TIPS SECTION */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">
            Employer Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎯",
                title: "Write Clear Job Descriptions",
                desc: "Provide detailed job requirements to attract qualified candidates",
              },
              {
                icon: "⚡",
                title: "Respond Promptly",
                desc: "Reply to applications quickly to keep candidates engaged",
              },
              {
                icon: "📊",
                title: "Analyze Metrics",
                desc: "Review your job posting analytics to optimize reach",
              },
            ].map((tip, idx) => (
              <motion.div
                key={idx}
                className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-lg border border-indigo-200"
                whileHover={{ translateY: -5 }}
              >
                <p className="text-4xl mb-3">{tip.icon}</p>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600 text-sm">{tip.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}