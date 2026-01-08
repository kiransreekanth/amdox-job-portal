import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function PostJob() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "",
    type: "full-time",
    skills: "",
    description: "",
    deadline: "",
  });

  // Check if user is recruiter
  useEffect(() => {
    const userStr = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!token || !userStr) {
      toast.error("Please login to post jobs");
      navigate("/login");
      return;
    }

    try {
      const user = JSON.parse(userStr);
      if (user.role !== 'recruiter' && user.role !== 'admin') {
        toast.error("Only recruiters can post jobs");
        navigate("/");
      }
    } catch (error) {
      console.error("Error parsing user:", error);
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = localStorage.getItem("token");
      
      // Prepare data for backend
      const jobData = {
        title: formData.title,
        company: formData.company,
        location: formData.location,
        salary: formData.salary,
        experience: formData.experience,
        type: formData.type.toLowerCase(),
        skills: formData.skills, // Backend will parse comma-separated
        description: formData.description,
        deadline: formData.deadline,
      };

      const res = await axios.post(
        "http://localhost:5000/api/jobs",
        jobData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      toast.success(res.data.message || "Job posted successfully!");
      
      // Reset form
      setFormData({
        title: "",
        company: "",
        location: "",
        salary: "",
        experience: "",
        type: "full-time",
        skills: "",
        description: "",
        deadline: "",
      });

      // Navigate to jobs page after 1 second
      setTimeout(() => navigate("/jobs"), 1000);
    } catch (err) {
      console.error("Post job error:", err);
      const errorMsg = err.response?.data?.message || "Failed to post job";
      toast.error(errorMsg);

      // If unauthorized, redirect to login
      if (err.response?.status === 401 || err.response?.status === 403) {
        setTimeout(() => navigate("/login"), 1500);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8 border border-violet-200">
        <h2 className="text-2xl font-bold text-violet-700 mb-6 text-center">
          Post a New Job
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.company}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="salary"
            placeholder="Salary (e.g., $50,000 - $70,000/yr)"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.salary}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience Required (e.g., 1-3 years)"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.experience}
            onChange={handleChange}
            required
          />

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="internship">Internship</option>
            <option value="contract">Contract</option>
          </select>

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.skills}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Job Description"
            className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Application Deadline
            </label>
            <input
              type="date"
              name="deadline"
              className="w-full p-3 rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-500"
              value={formData.deadline}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Posting Job..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
}