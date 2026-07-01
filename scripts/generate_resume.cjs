const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

// Ensure public directory exists
const publicDir = path.join(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, 'resume.pdf');

// Create a new PDF document (A4 size with 0.5-inch margins for ATS-friendly spacious content)
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 40, bottom: 40, left: 40, right: 40 }
});

const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

// Helper styles/colors
const primaryColor = '#1e3a8a'; // Deep Navy Blue
const secondaryColor = '#4f46e5'; // Indigo
const textColor = '#334155'; // Charcoal Slate
const lightTextColor = '#64748b'; // Muted Slate
const headingColor = '#0f172a'; // Near Black

// Helper to draw horizontal lines
function drawDivider(y) {
  doc.strokeColor('#e2e8f0')
     .lineWidth(1)
     .moveTo(40, y)
     .lineTo(555, y)
     .stroke();
}

// ---------------- HEADER SECTION ----------------
doc.fillColor(headingColor)
   .font('Helvetica-Bold')
   .fontSize(22)
   .text('ASHOK HIREMATH', { align: 'center' });

doc.moveDown(0.2);

doc.fillColor(secondaryColor)
   .font('Helvetica-Bold')
   .fontSize(11)
   .text('Artificial Intelligence & Machine Learning Graduate | Full-Stack Developer | Software Engineer', { align: 'center' });

doc.moveDown(0.4);

// Contact Info bar (Clean text line, ideal for ATS parsers)
doc.fillColor(textColor)
   .font('Helvetica')
   .fontSize(9)
   .text('Email: ashokhiremath0070@gmail.com   |   Phone: +91 9019036730   |   Location: Karnataka, India   |   GitHub: github.com/ashokhiremath', { align: 'center' });

doc.moveDown(0.6);
drawDivider(doc.y);
doc.moveDown(0.6);

// ---------------- PROFESSIONAL SUMMARY ----------------
doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(12)
   .text('PROFESSIONAL SUMMARY');

doc.moveDown(0.3);

doc.fillColor(textColor)
   .font('Helvetica')
   .fontSize(9.5)
   .text('Artificial Intelligence & Machine Learning graduate with a strong foundation in software engineering, full-stack web development, and intelligent system design. Passionate about building scalable web applications, business automation software, and AI-powered solutions. Skilled in Python, JavaScript, databases, and modern web technologies with hands-on experience in developing healthcare, entertainment, food-tech, and business management platforms.', { align: 'justify', lineGap: 2 });

doc.moveDown(0.8);

// ---------------- EDUCATION ----------------
doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(12)
   .text('EDUCATION');

doc.moveDown(0.3);

// Left align B.E. details, right align graduation date
const eduY = doc.y;
doc.fillColor(headingColor)
   .font('Helvetica-Bold')
   .fontSize(10)
   .text('Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning', 40, eduY);

doc.fillColor(textColor)
   .font('Helvetica-Bold')
   .text('Graduated: 2026', 450, eduY, { align: 'right', width: 105 });

doc.fillColor(lightTextColor)
   .font('Helvetica')
   .fontSize(9.5)
   .text('Visvesvaraya Technological University (VTU) affiliated college | Karnataka, India', 40, eduY + 15);

doc.moveDown(1.5);

// ---------------- TECHNICAL SKILLS ----------------
doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(12)
   .text('TECHNICAL SKILLS');

doc.moveDown(0.3);

const skills = [
  { cat: 'Programming Languages', list: 'Python, JavaScript, Java, SQL, PHP' },
  { cat: 'Frontend Technologies', list: 'HTML5, CSS3, Tailwind CSS, React.js, Bootstrap' },
  { cat: 'Backend Technologies', list: 'Node.js, Express.js, PHP' },
  { cat: 'Databases', list: 'MySQL, PostgreSQL, MongoDB' },
  { cat: 'Tools & Technologies', list: 'Git & GitHub, REST APIs, VS Code, Render Deployment, XAMPP, Database Design' },
  { cat: 'AI & Machine Learning', list: 'Machine Learning Fundamentals, Data Analysis, Python Automation, Problem Solving, Software Engineering' }
];

skills.forEach(s => {
  const skillY = doc.y;
  doc.fillColor(headingColor)
     .font('Helvetica-Bold')
     .fontSize(9.5)
     .text(s.cat + ':', 40, skillY, { width: 150 });

  doc.fillColor(textColor)
     .font('Helvetica')
     .text(s.list, 190, skillY, { width: 365, lineGap: 1 });
  doc.moveDown(0.4);
});

doc.moveDown(0.6);

// ---------------- PROJECTS ----------------
doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(12)
   .text('FEATURED PROJECTS');

doc.moveDown(0.3);

const projects = [
  {
    title: 'Digital Healthcare Appointment Management System',
    tech: 'HTML, CSS, JavaScript, PHP, MySQL',
    desc: 'Developed a web-based healthcare platform enabling doctors, patients, and administrators to manage appointments and schedules digitally, reducing hospital waiting times and improving efficiency.'
  },
  {
    title: 'Tally Lite – GST Billing & Inventory Management System',
    tech: 'React.js, Node.js, PostgreSQL',
    desc: 'Built a modern GST billing and inventory platform with invoice generation, real-time inventory tracking, customer/supplier database logs, analytics reports, and print invoice templates.'
  },
  {
    title: 'KodFlix – Intelligent Movie Recommendation Platform',
    tech: 'React.js, JavaScript, APIs',
    desc: 'Built a Netflix-inspired movie discovery platform that provides personalized movie recommendations based on user search history, genre preferences, and viewing interests.'
  },
  {
    title: 'Meal Buddy – Smart Food & Nutrition Delivery Application',
    tech: 'React.js, APIs, Database Management',
    desc: 'Designed a food delivery and nutrition recommendation platform that suggests healthy meals based on location, time, dietary preferences, and calorie requirements.'
  },
  {
    title: 'Job Notification Tracker',
    tech: 'Python, Web Scraping, APIs',
    desc: 'Developed an intelligent job aggregation platform that collects newly posted jobs from multiple portals, applies smart filtering, and recommends jobs matching user skills.'
  },
  {
    title: 'Business Website Development Projects',
    tech: 'HTML, CSS, JavaScript, React.js',
    desc: 'Designed and developed custom corporate websites for regional businesses (restaurants, cafes, hospitals, banks) to improve online presence, visual branding, and customer booking outreach.'
  }
];

projects.forEach(p => {
  // If the space is tight, move to the next page
  if (doc.y > 700) {
    doc.addPage();
  }

  const projY = doc.y;
  doc.fillColor(headingColor)
     .font('Helvetica-Bold')
     .fontSize(10)
     .text(p.title, 40, projY, { width: 360 });

  doc.fillColor(secondaryColor)
     .font('Helvetica-Bold')
     .fontSize(8.5)
     .text(p.tech, 400, projY, { align: 'right', width: 155 });

  doc.moveDown(0.25);
  doc.fillColor(textColor)
     .font('Helvetica')
     .fontSize(9.5)
     .text(p.desc, 40, doc.y, { width: 515, align: 'justify', lineGap: 1.5 });
  doc.moveDown(0.5);
});

doc.moveDown(0.5);

// ---------------- AREAS OF INTEREST & SOFT SKILLS ----------------
if (doc.y > 680) {
  doc.addPage();
}

const footerY = doc.y;
doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(12)
   .text('AREAS OF INTEREST', 40, footerY);

doc.moveDown(0.3);
doc.fillColor(textColor)
   .font('Helvetica')
   .fontSize(9.5)
   .text('Artificial Intelligence & Machine Learning, Full-Stack Development, Software Engineering, Business Automation, Cloud Technologies, Entrepreneurship', { width: 250 });

doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(12)
   .text('SOFT SKILLS', 320, footerY);

doc.moveDown(0.3);
doc.fillColor(textColor)
   .font('Helvetica')
   .fontSize(9.5)
   .text('Problem Solving, Team Collaboration, Communication, Adaptability, Leadership, Continuous Learning', 320, footerY + 18, { width: 235 });

// ---------------- DECLARATION ----------------
doc.moveDown(2.5);
if (doc.y > 720) {
  doc.addPage();
}

doc.fillColor(primaryColor)
   .font('Helvetica-Bold')
   .fontSize(11)
   .text('DECLARATION');

doc.moveDown(0.2);
doc.fillColor(textColor)
   .font('Helvetica-Oblique')
   .fontSize(9)
   .text('I hereby declare that the information provided above is true to the best of my knowledge and belief.', { width: 515 });

doc.moveDown(2);
const sigY = doc.y;
doc.fillColor(textColor)
   .font('Helvetica-Bold')
   .fontSize(9.5)
   .text('Date: ' + new Date().toLocaleDateString(), 40, sigY);

doc.text('Ashok Hiremath', 450, sigY, { align: 'right', width: 105 });

// End PDF document
doc.end();

writeStream.on('finish', () => {
  console.log('PDF Resume successfully generated at: ' + outputPath);
});
