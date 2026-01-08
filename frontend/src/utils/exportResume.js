import jsPDF from "jspdf";

export const exportResumeToPDF = async (userId, token) => {
  try {
    // Fetch latest user data from database
    const response = await fetch(`http://localhost:5000/api/users/profile/${userId}`, {
      headers: { 
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error("Failed to fetch user data");
    }

    const { user } = await response.json();

    // Create PDF
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPosition = 20;

    // Helper function to add text
    const addText = (text, fontSize, isBold = false, xPos = margin) => {
      doc.setFontSize(fontSize);
      doc.setFont(undefined, isBold ? "bold" : "normal");
      doc.text(text, xPos, yPosition);
      yPosition += fontSize * 0.5 + 2;
    };

    // Name
    doc.setFontSize(24);
    doc.setFont(undefined, "bold");
    doc.text(user.name || "N/A", margin, yPosition);
    yPosition += 15;

    // Role
    doc.setFontSize(12);
    doc.setFont(undefined, "normal");
    doc.text(`Role: ${user.role || "candidate"}`, margin, yPosition);
    yPosition += 10;

    // Location
    if (user.location) {
      doc.text(`Location: ${user.location}`, margin, yPosition);
      yPosition += 8;
    }

    // Email
    doc.text(`Email: ${user.email || "N/A"}`, margin, yPosition);
    yPosition += 8;

    // Phone
    if (user.phone) {
      doc.text(`Phone: ${user.phone}`, margin, yPosition);
      yPosition += 8;
    }

    yPosition += 5;

    // Bio Section
    if (user.bio) {
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Bio:", margin, yPosition);
      yPosition += 10;

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      
      // Split bio into lines to fit page width
      const bioLines = doc.splitTextToSize(user.bio, pageWidth - 2 * margin);
      bioLines.forEach(line => {
        if (yPosition > 270) {
          doc.addPage();
          yPosition = 20;
        }
        doc.text(line, margin, yPosition);
        yPosition += 6;
      });

      yPosition += 5;
    }

    // Skills Section
    if (user.skills && user.skills.length > 0) {
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Skills:", margin, yPosition);
      yPosition += 10;

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      const skillsText = user.skills.join(", ");
      const skillsLines = doc.splitTextToSize(skillsText, pageWidth - 2 * margin);
      skillsLines.forEach(line => {
        if (yPosition > 270) {
          doc.addPage();
          yPosition = 20;
        }
        doc.text(line, margin, yPosition);
        yPosition += 6;
      });

      yPosition += 5;
    }

    // Experience Section
    if (user.experience) {
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }

      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Experience:", margin, yPosition);
      yPosition += 10;

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");
      doc.text(user.experience, margin, yPosition);
      yPosition += 8;
    }

    // Social Links
    if (user.linkedin || user.github) {
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }

      yPosition += 5;
      doc.setFontSize(14);
      doc.setFont(undefined, "bold");
      doc.text("Links:", margin, yPosition);
      yPosition += 10;

      doc.setFontSize(11);
      doc.setFont(undefined, "normal");

      if (user.linkedin) {
        doc.text(`LinkedIn: ${user.linkedin}`, margin, yPosition);
        yPosition += 8;
      }

      if (user.github) {
        doc.text(`GitHub: ${user.github}`, margin, yPosition);
        yPosition += 8;
      }
    }

    // Save PDF
    const fileName = `${user.name?.replace(/\s+/g, "-") || "resume"}-Resume.pdf`;
    doc.save(fileName);

    return true;
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw error;
  }
};