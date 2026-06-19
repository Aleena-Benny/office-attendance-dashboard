const express = require("express");
const cors = require("cors");
const { employees, generateAttendance, generateWeeklyData, departmentStats } = require("./data");

const app = express();
app.use(cors());
app.use(express.json());

// Get all employees
app.get("/api/employees", (req, res) => {
  res.json(employees);
});

// Get today's attendance
app.get("/api/attendance/today", (req, res) => {
  const attendance = generateAttendance();
  const enriched = attendance.map((a) => {
    const emp = employees.find((e) => e.id === a.employeeId);
    return { ...a, ...emp };
  });
  res.json(enriched);
});

// Get attendance summary stats
app.get("/api/attendance/summary", (req, res) => {
  const attendance = generateAttendance();
  const total = attendance.length;
  const present = attendance.filter((a) => a.status === "present").length;
  const absent = attendance.filter((a) => a.status === "absent").length;
  const wfh = attendance.filter((a) => a.status === "wfh").length;
  res.json({ total, present, absent, wfh, date: new Date().toISOString().split("T")[0] });
});

// Get weekly trend data
app.get("/api/attendance/weekly", (req, res) => {
  res.json(generateWeeklyData());
});

// Get department-wise stats
app.get("/api/attendance/departments", (req, res) => {
  res.json(departmentStats);
});

// Update attendance status
app.put("/api/attendance/:employeeId", (req, res) => {
  const { status, notes } = req.body;
  res.json({ success: true, employeeId: parseInt(req.params.employeeId), status, notes });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
