import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [hasApplied, setHasApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(false);

  useEffect(() => {
    // Get current user from localStorage
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setCurrentUser(JSON.parse(userStr));
      } catch (err) {
        console.error("Error parsing user:", err);
      }
    }
    
    fetchJobDetail();
  }, [id]);

  useEffect(() => {
    if (job && currentUser) {
      checkApplicationStatus();
    }
  }, [job, currentUser]);

  const fetchJobDetail = async () => {
    try {
      setLoading(true);
      console.log("Fetching job with ID:", id);
      
      const response = await axios.get(`http://localhost:5000/api/jobs/${id}`);
      
      console.log("Job detail response:", response.data);
      setJob(response.data.job);
    } catch (error) {
      console.error("Error fetching job detail:", error);
      setError(error.response?.data?.message || "Failed to load job details");
      toast.error("Job not found");
    } finally {
      setLoading(false);
    }
  };

  const checkApplicationStatus = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      setCheckingApplication(true);
      const response = await axios.get(
        `http://localhost:5000/api/applications/check/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        }
      );
      setHasApplied(response.data.hasApplied);
      console.log("Application status:", response.data.hasApplied);
    } catch (error) {
      console.log("Could not check application status:", error);
    } finally {
      setCheckingApplication(false);
    }
  };

  // Check if current user can manage this job
  const canManageJob = () => {
    if (!currentUser || !job) return false;
    
    // Admin can manage all jobs
    if (currentUser.role === 'admin') return true;
    
    // Recruiter can manage their own jobs
    if (currentUser.role === 'recruiter' && job.postedBy) {
      return job.postedBy._id === currentUser.id || job.postedBy === currentUser.id;
    }
    
    return false;
  };

  const handleApplyClick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to apply for this job");
      navigate("/login");
      return;
    }

    if (hasApplied) {
      toast.info("You have already applied for this job");
      return;
    }

    navigate(`/apply/${id}`);
  };

  const handleDelete = async () => {
    setDeleting(true);
    
    try {
      const token = localStorage.getItem("token");
      
      if (!token) {
        toast.error("Please login to delete jobs");
        navigate("/login");
        return;
      }

      console.log("Deleting job with ID:", id);
      
      await axios.delete(`http://localhost:5000/api/jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      toast.success("Job deleted successfully!");
      
      // Redirect to jobs page after short delay
      setTimeout(() => {
        navigate("/jobs");
      }, 1500);
    } catch (error) {
      console.error("Delete job error:", error);
      const errorMsg = error.response?.data?.message || "Failed to delete job";
      toast.error(errorMsg);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error("You don't have permission to delete this job");
      }
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const handleEdit = () => {
    // Navigate to edit page (you can implement this later)
    toast.info("Edit functionality coming soon!");
    // navigate(`/edit-job/${id}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-violet-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Job not found</h2>
          <p className="text-gray-600 mb-6">{error || "This job posting doesn't exist or has been removed."}</p>
          <button
            onClick={() => navigate('/jobs')}
            className="px-6 py-3 bg-violet-600 text-white rounded-full font-semibold hover:bg-violet-700 transition"
          >
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/jobs')}
          className="mb-6 flex items-center text-violet-600 hover:text-violet-700 font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Jobs
        </button>

        {/* Job Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          {/* Header */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-violet-700 mb-2">
                  {job.title}
                </h1>
                <p className="text-xl text-gray-700 font-semibold">{job.company}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${
                  job.type === 'full-time' ? 'bg-green-100 text-green-800' :
                  job.type === 'part-time' ? 'bg-blue-100 text-blue-800' :
                  job.type === 'internship' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {job.type}
                </span>
                
                {/* Management Buttons - Only visible to owner/admin */}
                {canManageJob() && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleEdit}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Edit Job"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setShowDeleteModal(true)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete Job"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-3 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="font-semibold">{job.location}</p>
                </div>
              </div>

              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-3 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-500">Salary</p>
                  <p className="font-semibold">{job.salary}</p>
                </div>
              </div>

              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 mr-3 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-xs text-gray-500">Experience</p>
                  <p className="font-semibold">{job.experience}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Job Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </div>

          {/* Skills Required */}
          {job.skills && job.skills.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-violet-100 text-violet-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Application Deadline */}
          {job.deadline && (
            <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800">
                <strong>Application Deadline:</strong> {formatDate(job.deadline)}
              </p>
            </div>
          )}

          {/* Posted Info */}
          <div className="border-t border-gray-200 pt-6 mb-6">
            <p className="text-gray-600 text-sm">
              Posted on: <span className="font-semibold">{formatDate(job.createdAt)}</span>
            </p>
            {job.postedBy && (
              <p className="text-gray-600 text-sm mt-1">
                Posted by: <span className="font-semibold">{job.postedBy.name || 'Recruiter'}</span>
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            {/* Show Apply button only if NOT the owner */}
            {!canManageJob() && (
              <button 
                onClick={handleApplyClick}
                disabled={hasApplied || checkingApplication}
                className={`flex-1 ${
                  hasApplied 
                    ? 'bg-green-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700'
                } text-white py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl disabled:opacity-70`}
              >
                {checkingApplication ? "Checking..." : hasApplied ? '✓ Applied' : 'Apply Now'}
              </button>
            )}
            
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied to clipboard!");
              }}
              className={`${canManageJob() ? 'flex-1' : ''} px-6 py-4 border-2 border-violet-600 text-violet-600 rounded-full font-bold hover:bg-violet-50 transition`}
            >
              Share
            </button>
          </div>
        </div>

        {/* Similar Jobs Section */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('/jobs')}
            className="text-violet-600 font-semibold hover:text-violet-700"
          >
            ← Browse More Jobs
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
                <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Delete Job Posting?</h3>
              <p className="text-gray-600 mb-2">
                Are you sure you want to delete <strong>"{job.title}"</strong>?
              </p>
              <p className="text-sm text-red-600 mb-6">
                This action cannot be undone. All applicant data will be lost.
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  disabled={deleting}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deleting ? "Deleting..." : "Delete Job"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}