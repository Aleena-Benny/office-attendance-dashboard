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
]

const statuses = ["present","absent","wfh","present","present","wfh","absent","present","wfh","present","present","absent","wfh","present","present"]
const checkIns = ["09:02","09:15",null,"08:55","09:30","09:10",null,"09:45","09:00","08:50","09:20",null,"09:05","09:35","09:12"]

const today = new Date().toISOString().split("T")[0]

export const attendance = employees.map((emp, i) => ({
  ...emp,
  employeeId: emp.id,
  date: today,
  status: statuses[i],
  checkIn: checkIns[i],
  checkOut: statuses[i] === "absent" ? null : statuses[i] === "present" ? "18:00" : "17:45",
  notes: statuses[i] === "wfh" ? "Working from home" : statuses[i] === "absent" ? "Leave applied" : "",
}))

export const summary = {
  total: 15,
  present: statuses.filter(s => s === "present").length,
  absent: statuses.filter(s => s === "absent").length,
  wfh: statuses.filter(s => s === "wfh").length,
  date: today,
}

export const weekly = (() => {
  const seed = [
    { present: 10, absent: 2, wfh: 3 },
    { present: 9, absent: 3, wfh: 3 },
    { present: 11, absent: 1, wfh: 3 },
    { present: 8, absent: 4, wfh: 3 },
    { present: 10, absent: 2, wfh: 3 },
    { present: 7, absent: 3, wfh: 5 },
    { present: summary.present, absent: summary.absent, wfh: summary.wfh },
  ]
  return seed.map((s, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return { ...s, date: d.toISOString().split("T")[0], day: d.toLocaleDateString("en-US", { weekday: "short" }) }
  })
})()

export const departments = [
  { department: "Engineering", total: 5, present: 3, absent: 1, wfh: 1 },
  { department: "Marketing",   total: 2, present: 1, absent: 1, wfh: 0 },
  { department: "HR",          total: 2, present: 1, absent: 0, wfh: 1 },
  { department: "Design",      total: 2, present: 1, absent: 0, wfh: 1 },
  { department: "Finance",     total: 2, present: 1, absent: 1, wfh: 0 },
  { department: "Sales",       total: 2, present: 2, absent: 0, wfh: 0 },
]
