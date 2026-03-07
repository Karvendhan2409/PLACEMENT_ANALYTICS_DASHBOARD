const express = require("express");
const router = express.Router();
const Company = require("../models/Company");
const Student = require("../models/Student");
const User = require("../models/User");
const notificationService = require("../services/notificationService");

/* =======================
   GET ALL COMPANIES
======================= */
router.get("/all", async (req, res) => {
  try {
    const filter = {};
    if (req.query.search) {
      const searchTerm = req.query.search;
      filter.$or = [
        { name: { $regex: searchTerm, $options: "i" } },
        { industry: { $regex: searchTerm, $options: "i" } },
        { location: { $regex: searchTerm, $options: "i" } },
      ];
    }
    const companies = await Company.find(filter).sort({ name: 1 });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   ADD COMPANY
======================= */
router.post("/add", async (req, res) => {
  try {
    const { studentIds, ...companyData } = req.body;
    const company = new Company(companyData);
    await company.save();

    const companyName = company.name.trim();

    // If studentIds are provided, update those students
    if (studentIds && Array.isArray(studentIds) && studentIds.length > 0) {
      await Student.updateMany(
        { _id: { $in: studentIds } },
        { $set: { company: companyName, placed: true } }
      );
    }

    // Send notifications to all users
    try {
      const allUsers = await User.find();
      const userIds = allUsers.map(u => u._id);
      await notificationService.createNotification({
        userId: userIds,
        type: "company_added",
        title: "New Company Added",
        message: `${companyName} has been added to the system with ${studentIds?.length || 0} placements.`,
        relatedId: company._id,
        relatedType: "Company",
        sendEmail: false,
      });
    } catch (notifError) {
      console.error("Failed to send notification:", notifError);
    }

    res.status(201).json(company);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   GET COMPANY BY ID
======================= */
router.get("/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).lean();
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    // Direct case-insensitive search for students linked to this company name
    const companyName = company.name.trim();
    const placedStudents = await Student.find({ 
      company: { $regex: new RegExp(`^${companyName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, "i") } 
    }).lean();
    
    res.json({ ...company, placedStudents });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   UPDATE COMPANY
======================= */
router.put("/update/:id", async (req, res) => {
  try {
    const { studentIds, ...companyData } = req.body;
    
    const oldCompany = await Company.findById(req.params.id);
    if (!oldCompany) {
      return res.status(404).json({ error: "Company not found" });
    }

    const updatedCompany = await Company.findByIdAndUpdate(
      req.params.id,
      companyData,
      { new: true, runValidators: true }
    );

    const newCompanyName = updatedCompany.name.trim();
    const oldCompanyName = oldCompany.name.trim();

    // Handle student linking if studentIds was provided
    if (studentIds && Array.isArray(studentIds)) {
      // 1. Clear association for ALL students currently linked to the OLD company name
      const escapedOldName = oldCompanyName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      await Student.updateMany(
        { company: { $regex: new RegExp(`^${escapedOldName}$`, "i") } },
        { $set: { company: "", placed: false } }
      );

      // 2. Explicitly link the new list of student IDs to the NEW company name
      if (studentIds.length > 0) {
        await Student.updateMany(
          { _id: { $in: studentIds } },
          { $set: { company: newCompanyName, placed: true } }
        );
      }
    } else if (oldCompanyName !== newCompanyName) {
      // If name changed but IDs not provided, just sync the name for existing students
      const escapedOldName = oldCompanyName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      await Student.updateMany(
        { company: { $regex: new RegExp(`^${escapedOldName}$`, "i") } },
        { $set: { company: newCompanyName } }
      );
    }

    res.json(updatedCompany);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   DELETE COMPANY
======================= */
router.delete("/delete/:id", async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }
    
    const companyName = company.name;
    await Company.findByIdAndDelete(req.params.id);

    // Reset students associated with this company
    await Student.updateMany(
      { company: companyName },
      { $set: { company: "", placed: false } }
    );

    res.json({ message: "Company deleted successfully and associated student records updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   GET RECRUITMENT STATS
======================= */
router.get("/stats/summary", async (req, res) => {
  try {
    const totalCompanies = await Company.countDocuments();
    const industryStats = await Company.aggregate([
      { $group: { _id: "$industry", count: { $sum: 1 } } }
    ]);
    res.json({ totalCompanies, industryStats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
