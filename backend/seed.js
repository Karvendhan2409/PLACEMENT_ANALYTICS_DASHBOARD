const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Student = require("./models/Student");

connectDB();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Student = require("./models/Student");

connectDB();

const indianNames = [
  "Arun Kumar", "Priya Sharma", "Ravi Teja", "Kavya R", "Suresh Babu",
  "Anitha Devi", "Vignesh S", "Meera Iyer", "Karthik M", "Divya P",
  "Ajay Kumar", "Sneha R", "Rohit Singh", "Anjali Verma", "Arjun Nair",
  "Bhavna Khanna", "Chirag Patel", "Deepika Reddy", "Eshan Gupta", "Farida Khan",
  "Gaurav Sharma", "Harshita Desai", "Isha Malhotra", "Jatin Kapoor", "Kavita Tiwari",
  "Lokesh Pillai", "Megha Bhat", "Nikhil Joshi", "Ojaswini Rao", "Pranav Sharma",
  "Quentin Lewis", "Rajesh Kumar", "Swati Singh", "Tarun Verma", "Uma Nair",
  "Varun Mishra", "Wanda Williams", "Xenith Xavier", "Yatin Mallik", "Zara Sheikh",
  "Aarav Kapoor", "Bhavesh Nair", "Chhavi Singh", "Dheeraj Tiwari", "Eira Dutta",
  "Faizan Ahmed", "Grishma Patel", "Harsh Varma", "Iris Sharma", "Jaya Kumari",
];

const companies = {
  highPaying: [
    { name: "PayPal", minPackage: 20, maxPackage: 24 },
    { name: "Juspay", minPackage: 18, maxPackage: 24 },
    { name: "Uber", minPackage: 18, maxPackage: 22 },
    { name: "Amazon", minPackage: 15, maxPackage: 20 },
    { name: "Google", minPackage: 16, maxPackage: 24 },
    { name: "Microsoft", minPackage: 15, maxPackage: 22 },
  ],
  midPaying: [
    { name: "TCS", minPackage: 5, maxPackage: 8 },
    { name: "Infosys", minPackage: 5, maxPackage: 8 },
    { name: "Wipro", minPackage: 5, maxPackage: 7 },
    { name: "HCL", minPackage: 5, maxPackage: 7 },
    { name: "Accenture", minPackage: 5.5, maxPackage: 8 },
    { name: "Cognizant", minPackage: 5, maxPackage: 7 },
    { name: "Tech Mahindra", minPackage: 5, maxPackage: 6.5 },
    { name: "Zoho", minPackage: 8, maxPackage: 12 },
    { name: "IBM", minPackage: 6, maxPackage: 9 },
    { name: "Capgemini", minPackage: 5, maxPackage: 7 },
  ],
  companiesAttended: [
    "TCS", "Infosys", "Wipro", "HCL", "Accenture", "Cognizant",
    "Tech Mahindra", "Zoho", "IBM", "Capgemini", "Oracle", "SAP",
    "Persistent Systems", "Mindtree", "LTTS", "Mphasis"
  ]
};

function getRandomPackage(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}

function getRandomCompanyAttended() {
  const num = Math.floor(Math.random() * 3) + 1; // 1-3 companies
  const attended = [];
  const availableCompanies = [...companies.companiesAttended];
  for (let i = 0; i < num; i++) {
    const idx = Math.floor(Math.random() * availableCompanies.length);
    attended.push(availableCompanies[idx]);
    availableCompanies.splice(idx, 1);
  }
  return attended;
}

const studentsData = [
  // High paying company placements
  {
    name: "Arun Kumar",
    branch: "CSE",
    company: "PayPal",
    package: 23.5,
    year: 2024,
    placed: true,
    companiesAttended: ["TCS", "Infosys", "Accenture"],
  },
  {
    name: "Priya Sharma",
    branch: "IT",
    company: "Juspay",
    package: 22.0,
    year: 2024,
    placed: true,
    companiesAttended: ["Infosys", "Wipro"],
  },
  {
    name: "Ravi Teja",
    branch: "ECE",
    company: "Amazon",
    package: 19.5,
    year: 2024,
    placed: true,
    companiesAttended: ["HCL", "Tech Mahindra"],
  },
  {
    name: "Kavya R",
    branch: "CSE",
    company: "Google",
    package: 24.0,
    year: 2024,
    placed: true,
    companiesAttended: ["TCS", "Infosys"],
  },
  {
    name: "Vignesh S",
    branch: "CSE",
    company: "Microsoft",
    package: 21.0,
    year: 2024,
    placed: true,
    companiesAttended: ["Wipro", "Accenture"],
  },
  {
    name: "Meera Iyer",
    branch: "IT",
    company: "Zoho",
    package: 11.5,
    year: 2024,
    placed: true,
    companiesAttended: ["TCS", "Infosys"],
  },
  {
    name: "Karthik M",
    branch: "ECE",
    company: "Infosys",
    package: 7.8,
    year: 2024,
    placed: true,
    companiesAttended: ["HCL", "Tech Mahindra"],
  },
  {
    name: "Divya P",
    branch: "CSE",
    company: "TCS",
    package: 6.5,
    year: 2024,
    placed: true,
    companiesAttended: ["Wipro", "Cognizant"],
  },
  {
    name: "Varun Mishra",
    branch: "IT",
    company: "Uber",
    package: 20.5,
    year: 2024,
    placed: true,
    companiesAttended: ["Accenture", "IBM"],
  },
  {
    name: "Anjali Verma",
    branch: "CSE",
    company: "IBM",
    package: 8.5,
    year: 2024,
    placed: true,
    companiesAttended: ["TCS", "Capgemini"],
  },
];

// Add non-placed students
const nonPlacedNames = [
  "Suresh Babu",
  "Anitha Devi",
  "Ajay Kumar",
  "Sneha R",
  "Rohit Singh",
  "Bhavna Khanna",
  "Eshan Gupta",
  "Farida Khan",
  "Harshita Desai",
  "Jatin Kapoor",
  "Lokesh Pillai",
  "Nikhil Joshi",
  "Pranav Sharma",
  "Rajesh Kumar",
  "Tarun Verma",
  "Wanda Williams",
  "Yatin Mallik",
  "Aarav Kapoor",
  "Chhavi Singh",
  "Dheeraj Tiwari",
  "Grishma Patel",
  "Iris Sharma",
  "Jaya Kumari",
];

for (let i = 0; i < nonPlacedNames.length; i++) {
  studentsData.push({
    name: nonPlacedNames[i],
    branch: ["CSE", "IT", "ECE", "EEE", "MECH"][i % 5],
    company: "",
    package: 0,
    year: 2024,
    placed: false,
    companiesAttended: getRandomCompanyAttended(),
  });
}

// Generate remaining placed students
const remainingNames = indianNames.filter(
  name => !studentsData.some(s => s.name === name)
);

for (let i = 0; i < remainingNames.length; i++) {
  const isHighPaying = Math.random() > 0.7;
  const companyList = isHighPaying
    ? companies.highPaying
    : companies.midPaying;
  const selectedCompany = companyList[Math.floor(Math.random() * companyList.length)];
  const pkg = getRandomPackage(
    selectedCompany.minPackage,
    selectedCompany.maxPackage
  );

  studentsData.push({
    name: remainingNames[i],
    branch: ["CSE", "IT", "ECE", "EEE", "MECH"][i % 5],
    company: selectedCompany.name,
    package: pkg,
    year: 2024,
    placed: true,
    companiesAttended: getRandomCompanyAttended(),
  });
}

async function seedDatabase() {
  try {
    // Clear ALL existing students
    await Student.deleteMany({});
    console.log("✅ Cleared ALL existing students!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error clearing students:", error);
    process.exit(1);
  }
}


seedDatabase();
