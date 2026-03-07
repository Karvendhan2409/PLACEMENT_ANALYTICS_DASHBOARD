const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const User = require("../models/User");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const notificationService = require("../services/notificationService");

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "../uploads/resumes");
fs.existsSync(uploadsDir) || fs.mkdirSync(uploadsDir, { recursive: true });

// Multer storage configuration for resumes
const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${req.params.id || req.body.id}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const uploadResume = multer({
  storage: resumeStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf|doc|docx/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only PDF, DOC, DOCX files are allowed!"));
  },
}).single("resume");

// Ensure interview experiences directory exists
const interviewExperienceUploadsDir = path.join(__dirname, "../uploads/interview_experiences");
fs.existsSync(interviewExperienceUploadsDir) || fs.mkdirSync(interviewExperienceUploadsDir, { recursive: true });

// Multer storage configuration for interview experiences
const interviewExperienceStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, interviewExperienceUploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${req.params.id || req.body.id}-IE-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const uploadInterviewExperience = multer({
  storage: interviewExperienceStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit for interview experiences
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only PDF files are allowed for interview experiences!"));
  },
}).single("interviewExperiencePdf");

/* =======================
   UPLOAD INTERVIEW EXPERIENCE PDF
======================= */
router.post("/upload/interview-experience/:id", (req, res, next) => {
  uploadInterviewExperience(req, res, async (err) => {
    if (err) { // Catch any error, including MulterError
      return next(err); // Pass error to global error handler
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    try {
      const student = await Student.findById(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      // Delete old interview experience PDF if it exists
      if (student.interviewExperiencePdf) {
        const oldInterviewExperiencePath = path.join(interviewExperienceUploadsDir, path.basename(student.interviewExperiencePdf));
        if (fs.existsSync(oldInterviewExperiencePath)) {
          fs.unlinkSync(oldInterviewExperiencePath);
        }
      }

      student.interviewExperiencePdf = `/uploads/interview_experiences/${req.file.filename}`;
      await student.save();
      res.json({ message: "Interview experience PDF uploaded successfully", interviewExperiencePdfPath: student.interviewExperiencePdf });
    } catch (dbErr) {
      res.status(500).json({ message: dbErr.message || "Failed to update student with interview experience PDF path" });
    }
  });
});

/* =======================
   UPLOAD RESUME
======================= */
router.post("/upload/resume/:id", (req, res, next) => {
  uploadResume(req, res, async (err) => {
    if (err) { // Catch any error, including MulterError
      return next(err); // Pass error to global error handler
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    try {
      const student = await Student.findById(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      // Delete old resume if it exists
      if (student.resume) {
        const oldResumePath = path.join(uploadsDir, path.basename(student.resume));
        if (fs.existsSync(oldResumePath)) {
          fs.unlinkSync(oldResumePath);
        }
      }

      student.resume = `/uploads/resumes/${req.file.filename}`;
      await student.save();
      res.json({ message: "Resume uploaded successfully", resumePath: student.resume });
    } catch (dbErr) {
      res.status(500).json({ message: dbErr.message || "Failed to update student with resume path" });
    }
  });
});

/* =======================
   GET ALL STUDENTS (WITH ADVANCED FILTERING)
======================= */
router.get("/all", async (req, res) => {
  try {
    const filter = {};

    // Filter by placement status
    if (req.query.placed) {
      filter.placed = req.query.placed === "true";
    }

    // Search filter (name, company, branch)
    if (req.query.search) {
      const searchTerm = req.query.search;
      filter.$or = [
        { name: { $regex: searchTerm, $options: "i" } },
        { company: { $regex: searchTerm, $options: "i" } },
        { branch: { $regex: searchTerm, $options: "i" } },
      ];
    }

    // Filter by branch
    if (req.query.branch) {
      filter.branch = { $regex: req.query.branch, $options: "i" };
    }

    // Filter by year
    if (req.query.year) {
      filter.year = parseInt(req.query.year, 10);
    }

    // Filter by package (LPA range)
    if (req.query.minLPA || req.query.maxLPA) {
      filter.package = {};
      if (req.query.minLPA) {
        filter.package.$gte = parseFloat(req.query.minLPA);
      }
      if (req.query.maxLPA) {
        filter.package.$lte = parseFloat(req.query.maxLPA);
      }
    }

    // Filter by company
    if (req.query.company) {
      filter.company = { $regex: req.query.company, $options: "i" };
    }

    let query = Student.find(filter).sort({ package: -1 });

    if (req.query.limit) {
      const limit = parseInt(req.query.limit, 10);
      if (!isNaN(limit) && limit > 0) {
        query = query.limit(limit);
      }
    }

    const students = await query;
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   GET FILTER OPTIONS (BRANCHES, YEARS, COMPANIES)
======================= */
router.get("/filter-options/all", async (req, res) => {
  try {
    const branches = await Student.distinct("branch");
    const years = await Student.distinct("year");
    const placedCompanies = await Student.find({ placed: true, company: { $ne: null, $ne: "" } }).distinct("company");

    res.json({
      branches: branches.filter(b => b).sort(),
      years: years.filter(y => y).sort((a, b) => b - a),
      companies: placedCompanies.sort(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   ADD STUDENT
======================= */
router.post("/add", async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      branch: req.body.branch,
      company: req.body.company ? req.body.company.trim() : "",
      package: req.body.package,
      year: req.body.year,
      placed: req.body.placed || false,
      companiesAttended: req.body.companiesAttended || [],
      image: req.body.image || null,
      resume: req.body.resume || null,
      gpa: req.body.gpa || null,
      tenthMarks: req.body.tenthMarks || null,
      twelfthMarks: req.body.twelfthMarks || null,
      skills: req.body.skills || [],
      projects: req.body.projects || [],
      placementJourney: req.body.placementJourney || [],
    });

    await student.save();
    
    // Send notifications to all users
    try {
      const allUsers = await User.find();
      const userIds = allUsers.map(u => u._id);
      await notificationService.createNotification({
        userId: userIds,
        type: "student_added",
        title: "New Student Added",
        message: `${student.name} has been added to the system.`,
        relatedId: student._id,
        relatedType: "Student",
        sendEmail: false,
      });
    } catch (notifError) {
      console.error("Failed to send notification:", notifError);
    }
    
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   UPDATE STUDENT
======================= */
router.put("/update/:id", async (req, res) => {
  try {
    const {
      name,
      branch,
      company,
      package: pkg,
      year,
      placed,
      companiesAttended,
      image,
      resume,
      interviewExperiencePdf,
      gpa,
      tenthMarks,
      twelfthMarks,
      skills,
      projects,
      placementJourney,
    } = req.body;

    // Build update object with only provided fields
    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (branch !== undefined) updateData.branch = branch;
    if (year !== undefined) updateData.year = year;
    if (placed !== undefined) updateData.placed = placed;
    if (gpa !== undefined) updateData.gpa = gpa;
    if (tenthMarks !== undefined) updateData.tenthMarks = tenthMarks;
    if (twelfthMarks !== undefined) updateData.twelfthMarks = twelfthMarks;
    if (skills !== undefined) updateData.skills = skills;
    if (projects !== undefined) updateData.projects = projects;
    if (placementJourney !== undefined)
      updateData.placementJourney = placementJourney;

    // Handle company and package based on placement status
    if (placed === true) {
      updateData.company = company ? company.trim() : "";
      updateData.package = pkg ? parseFloat(pkg) : 0;
      if (isNaN(updateData.package)) updateData.package = 0;
    } else if (placed === false) {
      updateData.company = "";
      updateData.package = 0;
    }

    // Handle companies attended
    if (companiesAttended !== undefined) {
      if (Array.isArray(companiesAttended)) {
        updateData.companiesAttended = companiesAttended;
      } else if (typeof companiesAttended === "string") {
        updateData.companiesAttended = companiesAttended
          .split(",")
          .map((c) => c.trim())
          .filter((c) => c.length > 0);
      }
    }

    // Handle image
    if (image !== undefined) {
      updateData.image = image;
    }
    // Handle resume
    if (resume !== undefined) {
      updateData.resume = resume;
    }
    // Handle interview experience PDF
    if (interviewExperiencePdf !== undefined) {
      updateData.interviewExperiencePdf = interviewExperiencePdf;
    }

    // Get the student before update to check for status change
    const studentBefore = await Student.findById(req.params.id);
    const wasPlaced = studentBefore?.placed;
    const isNowPlaced = updateData.placed !== undefined ? updateData.placed : studentBefore?.placed;

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Send notifications for status changes
    try {
      const allUsers = await User.find();
      const userIds = allUsers.map(u => u._id);
      
      if (wasPlaced !== isNowPlaced) {
        if (isNowPlaced) {
          await notificationService.createNotification({
            userId: userIds,
            type: "student_placed",
            title: "Student Placement",
            message: `${updatedStudent.name} has been placed at ${updatedStudent.company} with a package of ₹${updatedStudent.package} LPA.`,
            relatedId: updatedStudent._id,
            relatedType: "Student",
            sendEmail: true,
          });
        }
      } else {
        // Notify for other updates
        await notificationService.createNotification({
          userId: userIds,
          type: "student_updated",
          title: "Student Information Updated",
          message: `${updatedStudent.name}'s profile has been updated.`,
          relatedId: updatedStudent._id,
          relatedType: "Student",
          sendEmail: false,
        });
      }
    } catch (notifError) {
      console.error("Failed to send notification:", notifError);
    }

    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   DELETE STUDENT
======================= */
router.delete("/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   GET PLACEMENT STATS
======================= */
router.get("/stats", async (req, res) => {
  try {
    const placedStudents = await Student.find({ placed: true });

    const totalCompanies = new Set(placedStudents.map(s => s.company)).size;
    const totalPackage = placedStudents.reduce((sum, s) => sum + s.package, 0);
    const avgLpa = placedStudents.length > 0 ? (totalPackage / placedStudents.length).toFixed(2) : 0;
    const maxLpa = placedStudents.length > 0 ? Math.max(...placedStudents.map(s => s.package)) : 0;

    const placed = await Student.countDocuments({ placed: true });
    const unplaced = await Student.countDocuments({ placed: false });
    res.json({ placed, unplaced, totalCompanies, avgLpa, maxLpa });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   GET STUDENT BY ID
======================= */
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
