// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import {
  FaEdit,
  FaSave,
  FaCloudUploadAlt,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaSun,
  FaMoon,
  FaFileAlt,
  FaTrash,
  FaPlus,
  FaImage,
} from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Profile() {
  const [editing, setEditing] = useState(false);
  const [image, setImage] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [profile, setProfile] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);

  // ✅ Load profile immediately with default values if not found
  useEffect(() => {
    try {
      const storedUserData = localStorage.getItem("user");
      const storedUser = storedUserData ? JSON.parse(storedUserData) : null;
      
      const defaultProfile = {
        name: "Lokesh Mahajan",
        email: "lokesh@example.com",
        role: "Frontend Developer",
        location: "Pune, India",
        bio: "Creative web developer passionate about building interactive web apps.",
        phone: "+91 9876543210",
        linkedin: "https://linkedin.com/in/lokesh",
        github: "https://github.com/lokesh",
        experience: [],
        education: [],
        certifications: [],
        projects: [],
        skills: [],
        image: null,
      };
      
      const finalProfile = storedUser || defaultProfile;
      setProfile(finalProfile);
      setImage(finalProfile?.image || null);
    } catch (error) {
      console.error("Error loading profile:", error);
      setProfile({
        name: "Lokesh Mahajan",
        email: "lokesh@example.com",
        role: "Frontend Developer",
        location: "Pune, India",
        bio: "Creative web developer passionate about building interactive web apps.",
        phone: "+91 9876543210",
        linkedin: "https://linkedin.com/in/lokesh",
        github: "https://github.com/lokesh",
        experience: [],
        education: [],
        certifications: [],
        projects: [],
        skills: [],
        image: null,
      });
    }
  }, []);

  const toggleEdit = () => {
    if (editing && profile) {
      localStorage.setItem("user", JSON.stringify(profile));
    }
    setEditing(!editing);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setImage(base64String);
      const updatedProfile = { ...profile, image: base64String };
      setProfile(updatedProfile);
      localStorage.setItem("user", JSON.stringify(updatedProfile));
    };
    reader.readAsDataURL(file);
  };

  const handleAddItem = (section, item) => {
    const updated = { ...profile, [section]: [...(profile[section] || []), item] };
    setProfile(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  const handleRemoveItem = (section, index) => {
    if (!profile[section] || !Array.isArray(profile[section])) return;
    const updated = profile[section].filter((_, i) => i !== index);
    const newProfile = { ...profile, [section]: updated };
    setProfile(newProfile);
    localStorage.setItem("user", JSON.stringify(newProfile));
  };

  const exportResume = () => {
    const doc = new jsPDF();
    let y = 20;
    if (profile.image) doc.addImage(profile.image, "JPEG", 150, 10, 40, 40);
    doc.setFontSize(18);
    doc.text(profile.name, 10, y);
    y += 10;
    doc.setFontSize(14);
    doc.text(`Role: ${profile.role}`, 10, y);
    y += 10;
    doc.text(`Location: ${profile.location}`, 10, y);
    y += 10;
    doc.text(`Email: ${profile.email}`, 10, y);
    y += 10;
    doc.text(`Phone: ${profile.phone}`, 10, y);
    y += 10;
    doc.text("Bio:", 10, y);
    y += 10;
    const splitBio = doc.splitTextToSize(profile.bio, 180);
    doc.text(splitBio, 10, y);
    y += splitBio.length * 10;
    const sections = ["experience", "education", "certifications", "projects", "skills"];
    sections.forEach((sec) => {
      if (profile[sec] && profile[sec].length > 0) {
        doc.setFontSize(16);
        doc.text(sec.charAt(0).toUpperCase() + sec.slice(1) + ":", 10, y);
        y += 10;
        doc.setFontSize(12);
        profile[sec].forEach((item) => {
          const text = typeof item === "object" && item.name ? item.name : item;
          doc.text(`- ${text}`, 15, y);
          y += 8;
        });
        y += 5;
      }
    });
    doc.save(`${profile.name}-Resume.pdf`);
  };

  if (!profile)
    return <div className="flex justify-center items-center h-screen text-gray-600">Loading profile...</div>;

  // Fixed: Calculate completion based on actual filled fields
  const filledFields = [
    profile.name,
    profile.email,
    profile.role,
    profile.location,
    profile.bio,
    profile.phone,
    profile.linkedin,
    profile.github,
  ].filter(v => v && v.trim()).length + 
  (profile.experience?.length > 0 ? 1 : 0) +
  (profile.education?.length > 0 ? 1 : 0) +
  (profile.projects?.length > 0 ? 1 : 0) +
  (profile.skills?.length > 0 ? 1 : 0);

  const totalFields = 13;
  const completion = Math.floor((filledFields / totalFields) * 100);

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"} min-h-screen transition-all duration-500`}>
      <div className="flex justify-end p-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full border hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon />}
        </button>
      </div>

      {/* Header Section */}
      <motion.div
        className={`relative h-64 rounded-b-3xl shadow-md ${
          darkMode
            ? "bg-gradient-to-r from-purple-800 to-indigo-900"
            : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
        }`}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
          <img
            src={image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
            alt="profile"
            className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg cursor-pointer"
            onClick={() => setLightboxImage(image)}
          />
          {editing && (
            <>
              <label
                htmlFor="imageUpload"
                className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-700"
              >
                <FaCloudUploadAlt />
              </label>
              <input id="imageUpload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </>
          )}
        </div>
      </motion.div>

      {/* Main Profile */}
      <motion.div
        className="max-w-5xl mx-auto px-6 mt-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className={`rounded-2xl shadow-lg p-6 flex flex-col sm:flex-row items-center gap-6 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
          <div className="flex-1 text-center sm:text-left mt-20 sm:mt-0">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-2">
              {editing ? (
                <input
                  className={`text-3xl font-bold border-b w-full bg-transparent focus:outline-none ${
                    darkMode ? "border-gray-600 text-white" : "border-gray-300 text-gray-900"
                  }`}
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              ) : (
                <h2 className="text-3xl font-bold">{profile.name}</h2>
              )}
              <button onClick={toggleEdit} className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 whitespace-nowrap">
                {editing ? <FaSave /> : <FaEdit />} {editing ? "Save" : "Edit"}
              </button>
            </div>

            {editing ? (
              <>
                {["role", "location", "email", "phone", "linkedin", "github"].map((key) => (
                  <input
                    key={key}
                    className={`w-full bg-transparent border-b mb-2 focus:outline-none ${
                      darkMode ? "border-gray-600 text-white" : "border-gray-300 text-gray-900"
                    }`}
                    value={profile[key] || ""}
                    onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                  />
                ))}
              </>
            ) : (
              <>
                <p className="text-gray-400">{profile.role}</p>
                <p className="text-gray-500">{profile.location}</p>
                <div className="flex flex-col sm:flex-row justify-center sm:justify-start gap-4 mt-3 text-indigo-500 text-lg">
                  {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /></a>}
                  {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub /></a>}
                  {profile.email && <a href={`mailto:${profile.email}`}><FaEnvelope /></a>}
                  {profile.phone && <a href={`tel:${profile.phone}`}><FaPhone /></a>}
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Bio Section */}
      <AnimatedCard title="About / Bio" darkMode={darkMode}>
        {editing ? (
          <textarea
            className={`w-full p-2 rounded border ${darkMode ? "bg-gray-800 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"}`}
            value={profile.bio || ""}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            rows={4}
          />
        ) : (
          <p className="text-gray-600 dark:text-gray-300">{profile.bio}</p>
        )}
      </AnimatedCard>

      {/* Other Sections */}
      {["Experience", "Education", "Projects", "Skills"].map((sec) => (
        <EditableSection
          key={sec}
          title={sec}
          section={sec.toLowerCase()}
          profile={profile}
          editing={editing}
          darkMode={darkMode}
          handleAddItem={handleAddItem}
          handleRemoveItem={handleRemoveItem}
        />
      ))}

      <EditableSectionWithImages
        title="Certifications"
        section="certifications"
        profile={profile}
        setProfile={setProfile}
        editing={editing}
        darkMode={darkMode}
        handleAddItem={handleAddItem}
        handleRemoveItem={handleRemoveItem}
        setLightboxImage={setLightboxImage}
      />

      {/* Progress + Analytics */}
      <AnimatedCard title="Profile Completion" darkMode={darkMode}>
        <div className="w-full bg-gray-300 h-5 rounded-full">
          <div className="bg-green-500 h-5 rounded-full transition-all duration-300" style={{ width: `${completion}%` }}></div>
        </div>
        <p className="mt-2 text-sm text-gray-600">{completion}% Complete</p>
        <button
          onClick={exportResume}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 flex items-center gap-2"
        >
          <FaFileAlt /> Export Resume
        </button>
      </AnimatedCard>

      <AnimatedCard title="Analytics" darkMode={darkMode}>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={[
              { name: "Skills", value: profile.skills?.length || 0 },
              { name: "Projects", value: profile.projects?.length || 0 },
              { name: "Experience", value: profile.experience?.length || 0 },
              { name: "Education", value: profile.education?.length || 0 },
            ]}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </AnimatedCard>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setLightboxImage(null)}
        >
          <img
            src={lightboxImage}
            alt="Full Screen"
            className="max-h-[90%] max-w-[90%] object-contain shadow-lg rounded"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-5 right-5 text-white text-3xl font-bold"
            onClick={() => setLightboxImage(null)}
          >
            &times;
          </button>
        </div>
      )}
      
      <div className="mb-6" />
    </div>
  );
}

/* AnimatedCard Component */
function AnimatedCard({ title, children, darkMode }) {
  return (
    <motion.div
      className={`max-w-5xl mx-auto mt-6 p-6 rounded-2xl shadow-lg relative ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      {children}
    </motion.div>
  );
}

/* Editable Section */
function EditableSection({ title, section, profile, editing, darkMode, handleAddItem, handleRemoveItem }) {
  const [newItem, setNewItem] = useState("");
  const [showInput, setShowInput] = useState(false);
  
  const addItem = () => {
    if (!newItem.trim()) return;
    const item = { name: newItem };
    handleAddItem(section, item);
    setNewItem("");
    setShowInput(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  const items = profile[section] || [];
  const isArray = Array.isArray(items);

  return (
    <AnimatedCard title={title} darkMode={darkMode}>
      {editing && (
        <div className="flex justify-end mb-2">
          <button onClick={() => setShowInput(!showInput)} className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
            <FaPlus /> Add
          </button>
        </div>
      )}
      {showInput && editing && (
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={handleKeyPress}
            className={`flex-1 border rounded p-2 bg-transparent ${darkMode ? "border-gray-700 text-white" : "border-gray-300 text-gray-900"}`}
            placeholder={`Add new ${title}`}
            autoFocus
          />
          <button onClick={addItem} className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
            <FaPlus />
          </button>
        </div>
      )}
      <ul className="list-disc ml-5 space-y-1">
        {isArray &&
          items.map((item, i) => (
            <li key={i} className="flex justify-between items-center">
              <span>{typeof item === "object" ? item?.name || item : item}</span>
              {editing && (
                <button onClick={() => handleRemoveItem(section, i)} className="ml-2 text-red-500 hover:text-red-700">
                  <FaTrash />
                </button>
              )}
            </li>
          ))}
      </ul>
      {(!isArray || items.length === 0) && (
        <p className="text-gray-500 italic">No items yet</p>
      )}
    </AnimatedCard>
  );
}

/* Editable Section with Images */
function EditableSectionWithImages({ title, section, profile, setProfile, editing, darkMode, handleAddItem, handleRemoveItem, setLightboxImage }) {
  const [certs, setCerts] = useState(profile[section] || []);
  
  useEffect(() => {
    setCerts(profile[section] || []);
  }, [profile, section]);

  const handleUploadImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      const newCert = { name: file.name.replace(/\.[^/.]+$/, ""), image: base64String };
      const updatedCerts = [...certs, newCert];
      setCerts(updatedCerts);
      handleAddItem(section, newCert);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (index) => {
    const updatedCerts = certs.filter((_, i) => i !== index);
    setCerts(updatedCerts);
    handleRemoveItem(section, index);
  };

  const handleEditCertName = (index, newName) => {
    const updatedCerts = certs.map((cert, i) => 
      i === index ? { ...cert, name: newName } : cert
    );
    setCerts(updatedCerts);
    // Update the parent profile state
    const updatedProfile = { ...profile, [section]: updatedCerts };
    setProfile(updatedProfile);
    // Persist to localStorage immediately
    localStorage.setItem("user", JSON.stringify(updatedProfile));
  };

  return (
    <AnimatedCard title={title} darkMode={darkMode}>
      {editing && (
        <div className="flex justify-end mb-3">
          <label className="cursor-pointer text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
            <FaImage /> Upload Certificate
            <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" />
          </label>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {certs && Array.isArray(certs) && certs.map((cert, index) => (
          <div
            key={index}
            className={`relative group p-2 rounded-lg shadow-md transition ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <div className="relative w-full h-40">
              {cert?.image ? (
                <img
                  src={cert.image}
                  alt={cert.name || "Certificate"}
                  className="w-full h-40 object-cover rounded-md border border-gray-300 cursor-pointer"
                  onClick={() => setLightboxImage(cert.image)}
                />
              ) : (
                <div className="flex items-center justify-center h-40 bg-gray-200 text-gray-500 text-sm">
                  No image
                </div>
              )}
              {editing && (
                <button
                  onClick={() => handleRemove(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                >
                  <FaTrash size={12} />
                </button>
              )}
            </div>
            {editing ? (
              <input
                type="text"
                value={cert?.name || ""}
                onChange={(e) => handleEditCertName(index, e.target.value)}
                className={`w-full text-center mt-2 text-sm font-medium px-2 py-1 rounded border ${
                  darkMode ? "bg-gray-600 border-gray-500 text-white" : "bg-white border-gray-300 text-gray-900"
                }`}
                placeholder="Certificate name"
              />
            ) : (
              <p className="text-center mt-2 text-sm font-medium truncate">{cert?.name || "Certificate"}</p>
            )}
          </div>
        ))}
      </div>
      {(!certs || certs.length === 0) && (
        <p className="text-gray-500 italic text-center py-4">No certifications yet</p>
      )}
    </AnimatedCard>
  );
}