import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import JobCard from "../components/JobCard.jsx";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [experienceFilter, setExperienceFilter] = useState("All");

  const categories = ["All", "IT", "Finance", "Marketing", "Design", "Engineering", "HR", "Sales"];
  const locations = ["All", "Remote", "New York", "Bangalore", "London", "San Francisco"];
  const experiences = ["All", "Fresher", "1-3 Years", "3-5 Years", "5+ Years"];

  // Fetch jobs from API on component mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      console.log("Fetching jobs from API...");
      
      const response = await axios.get("http://localhost:5000/api/jobs");
      
      console.log("API Response:", response.data);
      console.log("Jobs count:", response.data.jobs.length);
      
      setJobs(response.data.jobs || []);
      
      if (response.data.jobs.length > 0) {
        toast.success(`Loaded ${response.data.jobs.length} jobs`);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
      toast.error("Failed to load jobs");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // For category, you might need to add a category field to your Job model
    // For now, we'll skip category filtering or match against job type
    const matchesCategory = categoryFilter === "All"; // Adjust based on your needs
    
    const matchesLocation = locationFilter === "All" || 
                           job.location.toLowerCase().includes(locationFilter.toLowerCase());
    
    const matchesExperience = experienceFilter === "All" || 
                             job.experience.toLowerCase().includes(experienceFilter.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesLocation && matchesExperience;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-violet-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading amazing opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">

        {/* PAGE TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-violet-700 mb-4"
        >
          Explore Career Opportunities
        </motion.h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          Find the perfect job that matches your skills, passion, and goals. Use filters below to refine your search.
        </p>

        {/* JOBS COUNT */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-bold text-violet-600">{filteredJobs.length}</span> of{" "}
            <span className="font-bold text-violet-600">{jobs.length}</span> jobs
          </p>
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-violet-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-violet-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="border border-violet-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {locations.map((loc) => (
              <option key={loc}>{loc}</option>
            ))}
          </select>
          <select
            value={experienceFilter}
            onChange={(e) => setExperienceFilter(e.target.value)}
            className="border border-violet-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {experiences.map((exp) => (
              <option key={exp}>{exp}</option>
            ))}
          </select>
        </div>

        {/* JOB GRID */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-500 text-xl font-medium mb-2">
                No jobs found matching your criteria.
              </p>
              <p className="text-gray-400">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-semibold text-violet-700 mb-4">
            Want to Post a Job?
          </h2>
          <a
            href="/post-job"
            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold hover:from-violet-700 hover:to-purple-700 transition-all"
          >
            Post Job
          </a>
        </motion.div>
      </div>
    </div>
  );
}