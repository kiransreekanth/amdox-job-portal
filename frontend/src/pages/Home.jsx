import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBuilding, FaBriefcase, FaUsers, FaRocket } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";

export default function Home() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  // Fetch jobs from API
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/api/jobs");
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter jobs based on search
  useEffect(() => {
    if (search.trim()) {
      const filtered = jobs.filter(
        (job) =>
          job.title.toLowerCase().includes(search.toLowerCase()) ||
          job.company.toLowerCase().includes(search.toLowerCase()) ||
          job.location.toLowerCase().includes(search.toLowerCase()) ||
          job.description.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredJobs(filtered);
      setShowResults(true);
    } else {
      setFilteredJobs([]);
      setShowResults(false);
    }
  }, [search, jobs]);

  // Company logos data
  const companies = [
    { name: "Google", logo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" },
    { name: "Microsoft", logo: "https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31" },
    { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
    { name: "Adobe", logo: "https://www.adobe.com/content/dam/cc/icons/Adobe_Corporate_Horizontal_Red_HEX.svg" },
    { name: "Tesla", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* HERO SECTION */}
      <section className="text-center py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Find Your Dream Job with <span className="text-yellow-300">JobPortal</span>
          </h1>
          <p className="text-lg mb-8 opacity-90">
            Explore thousands of opportunities, connect with top companies, and take your career to new heights.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="/register"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full transition"
            >
              Get Started
            </a>
            <a
              href="/post-job"
              className="border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-purple-700 transition"
            >
              Post a Job
            </a>
          </div>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="max-w-5xl mx-auto mt-[-3rem] mb-8 bg-white rounded-2xl shadow-lg p-8 relative z-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          Search Jobs That Fit Your Skills
        </h2>
        <SearchBar search={search} setSearch={setSearch} />
        
        {/* Search Results */}
        {showResults && (
          <div className="mt-6">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Searching jobs...</p>
              </div>
            ) : filteredJobs.length > 0 ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-gray-700 font-medium">
                    Found <span className="text-purple-600 font-bold">{filteredJobs.length}</span> jobs matching "{search}"
                  </p>
                  <button
                    onClick={() => navigate('/jobs')}
                    className="text-purple-600 hover:text-purple-700 font-medium text-sm"
                  >
                    View All Jobs →
                  </button>
                </div>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {filteredJobs.slice(0, 5).map((job) => (
                    <div
                      key={job._id}
                      onClick={() => navigate(`/jobs/${job._id}`)}
                      className="p-4 border border-gray-200 rounded-lg hover:border-purple-400 hover:shadow-md transition cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800 hover:text-purple-600">
                            {job.title}
                          </h3>
                          <p className="text-gray-600 font-medium">{job.company}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span className="flex items-center">
                              📍 {job.location}
                            </span>
                            <span className="flex items-center">
                              💰 {job.salary}
                            </span>
                            <span className="flex items-center">
                              💼 {job.experience}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                          job.type === 'full-time' ? 'bg-green-100 text-green-800' :
                          job.type === 'part-time' ? 'bg-blue-100 text-blue-800' :
                          job.type === 'internship' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {job.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                {filteredJobs.length > 5 && (
                  <div className="text-center mt-4">
                    <button
                      onClick={() => navigate('/jobs')}
                      className="text-purple-600 hover:text-purple-700 font-medium"
                    >
                      Show {filteredJobs.length - 5} more results →
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-600 text-lg">No jobs found for "{search}"</p>
                <p className="text-gray-500 text-sm mt-2">Try different keywords or browse all jobs</p>
                <button
                  onClick={() => navigate('/jobs')}
                  className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition"
                >
                  Browse All Jobs
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* JOB CATEGORIES */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-10">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Engineering",
              "Design",
              "Marketing",
              "Sales",
              "Finance",
              "Healthcare",
              "Education",
              "IT & Software",
            ].map((category) => (
              <div
                key={category}
                className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
              >
                <FaBriefcase className="text-purple-600 mx-auto mb-3 text-2xl" />
                <h3 className="font-semibold text-gray-800">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS COUNTER */}
      <section className="bg-white py-16 text-center">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {[
            { icon: <FaBriefcase />, label: "Jobs Posted", value: "24,000+" },
            { icon: <FaBuilding />, label: "Companies", value: "1,200+" },
            { icon: <FaUsers />, label: "Active Users", value: "85,000+" },
            { icon: <FaRocket />, label: "Placements", value: "10,500+" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-50 rounded-xl shadow p-6"
            >
              <div className="text-purple-600 text-3xl mb-3">{stat.icon}</div>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TOP COMPANIES - ANIMATED CAROUSEL */}
      <section className="py-16 bg-gray-50 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-12">Top Companies Hiring</h2>
          
          {/* Scrolling Container */}
          <div className="relative">
            <div className="flex animate-scroll">
              {/* First set of logos */}
              {companies.map((company, index) => (
                <div
                  key={`first-${index}`}
                  className="flex-shrink-0 mx-8 bg-white shadow-lg rounded-xl p-6 w-48 h-32 flex items-center justify-center hover:shadow-xl transition-shadow"
                >
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<span class="text-gray-700 font-semibold text-lg">${company.name}</span>`;
                    }}
                  />
                </div>
              ))}
              
              {/* Duplicate set for seamless loop */}
              {companies.map((company, index) => (
                <div
                  key={`second-${index}`}
                  className="flex-shrink-0 mx-8 bg-white shadow-lg rounded-xl p-6 w-48 h-32 flex items-center justify-center hover:shadow-xl transition-shadow"
                >
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<span class="text-gray-700 font-semibold text-lg">${company.name}</span>`;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Create Account",
              desc: "Sign up and set up your profile in minutes.",
              icon: <FaUsers />,
            },
            {
              title: "Apply for Jobs",
              desc: "Browse thousands of job listings tailored to your skills.",
              icon: <FaBriefcase />,
            },
            {
              title: "Get Hired",
              desc: "Connect directly with employers and land your dream job.",
              icon: <FaRocket />,
            },
          ].map((step, index) => (
            <div
              key={index}
              className="bg-white shadow-md p-8 rounded-2xl hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="text-purple-600 text-4xl mb-4 flex justify-center">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER - WHITE SEARCH BAR */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">Stay Updated with New Job Alerts</h2>
        <p className="mb-6 opacity-90">
          Join thousands of professionals who receive the latest job opportunities every week.
        </p>
        <form className="flex justify-center max-w-md mx-auto px-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 w-full rounded-l-full focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 bg-white border-2 border-white"
            required
          />
          <button 
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 rounded-r-full transition whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </section>

      {/* CALL TO ACTION */}
      <section className="text-center py-20 bg-gray-100">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Ready to take your career to the next level?
        </h2>
        <a
          href="/register"
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition inline-block"
        >
          Join Now
        </a>
      </section>

      {/* Add styles for animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}