import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBriefcase, FaClock, FaDollarSign, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";

export default function JobCard({ job }) {
  const [hasApplied, setHasApplied] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const navigate = useNavigate();

  const jobId = job._id || job.id;

  useEffect(() => {
    checkApplicationStatus();
  }, [jobId]);

  const checkApplicationStatus = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      setCheckingStatus(true);
      const response = await axios.get(
        `http://localhost:5000/api/applications/check/${jobId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        }
      );
      setHasApplied(response.data.hasApplied);
    } catch (error) {
      // User not logged in or other error - ignore
      console.log("Could not check application status");
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleApply = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    navigate(`/apply/${jobId}`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      layout
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 relative border border-violet-100"
    >
      {/* Applied Badge */}
      {hasApplied && (
        <div className="absolute top-4 right-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
          ✓ Applied
        </div>
      )}

      {/* Job Header */}
      <h3 className="text-2xl font-bold text-violet-800 mb-1">{job.title}</h3>
      <p className="text-violet-600 font-semibold mb-2">{job.company}</p>
      <p className="text-gray-600 mb-3 flex items-center gap-1">
        <FaMapMarkerAlt className="text-violet-500" /> {job.location}
      </p>

      {/* Job Details */}
      <div className="grid grid-cols-2 gap-4 mb-4 text-gray-700">
        <div className="flex items-center gap-2">
          <FaDollarSign className="text-violet-500" /> {job.salary || "Negotiable"}
        </div>
        <div className="flex items-center gap-2">
          <FaClock className="text-violet-500" /> {job.experience || "Fresher"}
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <FaBriefcase className="text-violet-500" /> {job.type || job.jobType || "Full-time"}
        </div>
      </div>

      {/* Skills / Tags */}
      {job.skills && job.skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.skills.map((skill, idx) => (
            <span
              key={idx}
              className="bg-violet-100 text-violet-700 px-2 py-1 rounded-full text-xs font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Short Description */}
      <p className="text-gray-500 mb-4 text-sm">
        {job.description?.slice(0, 120)}...
      </p>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Link
          to={`/jobs/${jobId}`}
          className="flex-1 text-center bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold px-4 py-2 rounded-xl transition"
        >
          View Details
        </Link>
        <button
          onClick={handleApply}
          disabled={hasApplied || checkingStatus}
          className={`flex-1 text-center ${
            hasApplied
              ? "bg-green-100 text-green-700 cursor-not-allowed"
              : "bg-violet-100 hover:bg-violet-200 text-violet-700"
          } font-semibold px-4 py-2 rounded-xl transition disabled:opacity-70`}
        >
          {checkingStatus ? "..." : hasApplied ? "Applied" : "Apply"}
        </button>
      </div>

      {/* Posted Date */}
      {(job.postedDate || job.createdAt) && (
        <p className="text-gray-400 text-xs mt-3">
          Posted on: {job.postedDate || new Date(job.createdAt).toLocaleDateString()}
        </p>
      )}
    </motion.div>
  );
}