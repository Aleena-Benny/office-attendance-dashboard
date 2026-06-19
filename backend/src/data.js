const employees = [
  { id: 1, name: "Alice Johnson", department: "Engineering", role: "Senior Developer", avatar: "AJ" },
  { id: 2, name: "Bob Smith", department: "Marketing", role: "Marketing Manager", avatar: "BS" },
  { id: 3, name: "Carol White", department: "HR", role: "HR Specialist", avatar: "CW" },
  { id: 4, name: "David Brown", department: "Engineering", role: "DevOps Engineer", avatar: "DB" },
  { id: 5, name: "Emma Davis", department: "Design", role: "UI/UX Designer", avatar: "ED" },
  { id: 6, name: "Frank Miller", department: "Finance", role: "Financial Analyst", avatar: "FM" },
  { id: 7, name: "Grace Wilson", department: "Engineering", role: "Frontend Developer", avatar: "GW" },
  { id: 8, name: "Henry Taylor", department: "Sales", role: "Sales Executive", avatar: "HT" },
  { id: 9, name: "Iris Anderson", department: "Design", role: "Graphic Designer", avatar: "IA" },
  { id: 10, name: "Jack Thomas", department: "Marketing", role: "Content Writer", avatar: "JT" },
  { id: 11, name: "Karen Jackson", department: "HR", role: "Recruiter", avatar: "KJ" },
  { id: 12, name: "Leo Martinez", department: "Engineering", role: "Backend Developer", avatar: "LM" },
  { id: 13, name: "Mia Garcia", department: "Finance", role: "Accountant", avatar: "MG" },
  { id: 14, name: "Noah Lee", department: "Sales", role: "Sales Manager", avatar: "NL" },
  { id: 15, name: "Olivia Hall", department: "Engineering", role: "QA Engineer", avatar: "OH" },
];

const today = new Date().toISOString().split("T")[0];

const generateAttendance = () => {
  const statuses = ["present", "absent", "wfh", "present", "present", "wfh", "absent", "present", "wfh", "present", "present", "absent", "wfh", "present", "present"];
  const checkInTimes = ["09:02", "09:15", null, "08:55", "09:30", "09:10", null, "09:45", "09:00", "08:50", "09:20", null, "09:05", "09:35", "09:12"];

  return employees.map((emp, i) => ({
    employeeId: emp.id,
    date: today,
    status: statuses[i],
    checkIn: checkInTimes[i],
    checkOut: statuses[i] === "absent" ? null : statuses[i] === "present" ? "18:00" : "17:45",
    notes: statuses[i] === "wfh" ? "Working from home" : statuses[i] === "absent" ? "Leave applied" : "",
  }));
};

const generateWeeklyData = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
    days.push({
      date: dateStr,
      day: dayName,
      present: Math.floor(Math.random() * 4) + 7,
      absent: Math.floor(Math.random() * 3) + 1,
      wfh: Math.floor(Math.random() * 4) + 3,
    });
  }
  return days;
};

const departmentStats = [
  { department: "Engineering", total: 5, present: 3, absent: 1, wfh: 1 },
  { department: "Marketing", total: 2, present: 1, absent: 1, wfh: 0 },
  { department: "HR", total: 2, present: 1, absent: 0, wfh: 1 },
  { department: "Design", total: 2, present: 1, absent: 0, wfh: 1 },
  { department: "Finance", total: 2, present: 1, absent: 1, wfh: 0 },
  { department: "Sales", total: 2, present: 2, absent: 0, wfh: 0 },
];

module.exports = { employees, generateAttendance, generateWeeklyData, departmentStats };
