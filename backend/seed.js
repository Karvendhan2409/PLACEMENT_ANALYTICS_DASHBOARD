const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Student = require("./models/Student");
const Company = require("./models/Company");

connectDB();

const companyData = [
  {
    name: "PayPal",
    website: "https://www.paypal.com",
    industry: "Fintech",
    location: "Chennai/Bangalore",
    description: "PayPal Holdings, Inc. is an American multinational financial technology company operating an online payments system in the majority of countries that support online money transfers.",
    contactPerson: {
      name: "Suresh Raina",
      email: "suresh.r@paypal.com",
      phone: "+91 9876543210",
      designation: "University Relations Manager"
    },
    hiringHistory: [
      { year: 2023, positions: ["Software Engineer", "Data Scientist"], numberOfStudentsPlaced: 12, averagePackage: 21.5 },
      { year: 2024, positions: ["SDE Intern", "Software Engineer"], numberOfStudentsPlaced: 8, averagePackage: 23.5 }
    ]
  },
  {
    name: "Amazon",
    website: "https://www.amazon.jobs",
    industry: "E-commerce/Cloud",
    location: "Hyderabad/Bangalore",
    description: "Amazon.com, Inc. is an American multinational technology company which focuses on e-commerce, cloud computing, digital streaming, and artificial intelligence.",
    contactPerson: {
      name: "Anjali Gupta",
      email: "anjali.g@amazon.com",
      phone: "+91 9123456789",
      designation: "Lead Recruiter"
    },
    hiringHistory: [
      { year: 2023, positions: ["SDE 1", "Cloud Support Associate"], numberOfStudentsPlaced: 25, averagePackage: 18.5 },
      { year: 2024, positions: ["SDE 1", "QA Engineer"], numberOfStudentsPlaced: 15, averagePackage: 19.5 }
    ]
  },
  {
    name: "Zoho",
    website: "https://www.zoho.com",
    industry: "SaaS",
    location: "Chennai/Tenkasi",
    description: "Zoho Corporation is an Indian multinational technology company that makes web-based business tools.",
    contactPerson: {
      name: "Karthik Raja",
      email: "karthik.r@zohocorp.com",
      phone: "+91 9445566778",
      designation: "HR Head"
    },
    hiringHistory: [
      { year: 2023, positions: ["Software Developer", "QA Engineer"], numberOfStudentsPlaced: 45, averagePackage: 8.5 },
      { year: 2024, positions: ["Software Developer", "Product Consultant"], numberOfStudentsPlaced: 50, averagePackage: 11.5 }
    ]
  },
  {
    name: "TCS",
    website: "https://www.tcs.com",
    industry: "IT Services",
    location: "Pan India",
    description: "Tata Consultancy Services is an Indian multinational information technology services and consulting company.",
    contactPerson: {
      name: "Priya V",
      email: "priya.v@tcs.com",
      phone: "+91 8887776665",
      designation: "Campus Lead"
    },
    hiringHistory: [
      { year: 2023, positions: ["Ninja", "Digital"], numberOfStudentsPlaced: 150, averagePackage: 5.5 },
      { year: 2024, positions: ["Digital", "Prime"], numberOfStudentsPlaced: 120, averagePackage: 7.2 }
    ]
  }
];

const studentsData = [
  { name: "Arun Kumar", branch: "CSE", company: "PayPal", package: 23.5, year: 2024, placed: true },
  { name: "Priya Sharma", branch: "IT", company: "Amazon", package: 19.5, year: 2024, placed: true },
  { name: "Kavya R", branch: "CSE", company: "Google", package: 24.0, year: 2024, placed: true },
  { name: "Meera Iyer", branch: "IT", company: "Zoho", package: 11.5, year: 2024, placed: true },
  { name: "Divya P", branch: "CSE", company: "TCS", package: 6.5, year: 2024, placed: true },
  { name: "Suresh Babu", branch: "ECE", company: "", package: 0, year: 2024, placed: false },
  { name: "Anitha Devi", branch: "EEE", company: "", package: 0, year: 2024, placed: false }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await Student.deleteMany({});
    await Company.deleteMany({});
    console.log("✅ Cleared existing data!");

    // Insert companies
    await Company.insertMany(companyData);
    console.log("✅ Seeded companies!");

    // Insert students
    await Student.insertMany(studentsData);
    console.log("✅ Seeded students!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
