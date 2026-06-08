# 🎓 Smart Attendance & Food Distribution Monitoring System

An intelligent RFID-based student attendance and food distribution monitoring platform designed to reduce food wastage, eliminate duplicate meal claims, and provide real-time analytics for educational institutions.

The system combines classroom attendance verification, mess hall monitoring, duplicate scan detection, CCTV integration, and live dashboard analytics into a single platform.

---

## 🚀 Project Overview

Many educational institutions face two major challenges:

1. Manual attendance tracking.
2. Food wastage due to inaccurate meal planning and duplicate food collection.

This project solves both problems using RFID technology and a centralized monitoring dashboard.

Every student must:

- Scan their RFID card inside the classroom.
- Scan their RFID card again at the mess entrance.

The system compares both scans and determines:

- Whether the student attended class.
- Whether they are eligible for food.
- Whether they attempted multiple food collections.

All data is displayed in real time through a modern analytics dashboard.

---

## 🎯 Problem Statement

Traditional attendance systems:

- Require manual verification.
- Consume faculty time.
- Produce inaccurate records.

Mess management systems:

- Cannot accurately predict food demand.
- Struggle to detect duplicate food collection.
- Result in food wastage and increased operational costs.

This system addresses these issues through automated RFID tracking and analytics.

---

## 🏗 System Architecture

```text
┌─────────────────────┐
│ RFID Classroom Scan │
└──────────┬──────────┘
           │
           ▼
    Attendance Database
           │
           ▼
┌─────────────────────┐
│ RFID Mess Entrance  │
└──────────┬──────────┘
           │
           ▼
 Duplicate Verification
           │
           ▼
┌─────────────────────┐
│ Analytics Dashboard │
└──────────┬──────────┘
           │
           ▼
   Reports & Alerts
```

---

## ✨ Key Features

### 📚 Attendance Verification

Students scan RFID cards inside classrooms.

The system records:

- Student ID
- Student Name
- Department
- Timestamp
- Attendance Status

---

### 🍽 Mess Entry Verification

Before collecting food, students scan again at the mess entrance.

The system verifies:

- Attendance eligibility
- Student identity
- Previous food collection status

---

### 🚨 Duplicate Scan Detection

One of the most important features of this project.

The system automatically detects:

- Multiple scans from the same RFID card.
- Students attempting to collect food more than once.
- Suspicious activity.

Duplicate scans are highlighted immediately on the dashboard.

---

### 📷 CCTV Camera Evidence

When duplicate scans are detected:

- Administrators can open camera footage.
- CCTV evidence can be reviewed.
- Misuse can be investigated quickly.

This creates accountability and prevents fraud.

---

### 📊 Real-Time Dashboard

The dashboard continuously updates and displays:

- Classroom Scans
- Mess Scans
- Duplicate Scans
- Unique Students

Real-time monitoring enables administrators to track system activity instantly.

---

## 📈 Dashboard Analytics

### Scan Comparison Chart

Compares:

- Classroom attendance scans
- Mess hall scans

Helps identify attendance-to-food consumption patterns.

### Department Distribution

Visualizes participation across departments.

Examples:

- ECE
- CSE
- IT
- Mechanical
- Civil

### Time-Based Scan Trends

Tracks:

- Peak attendance hours
- Peak mess usage hours
- Student movement patterns

Useful for resource planning.

---

## 🔍 Smart Filtering System

Dashboard filters include:

- Date Selection
- Department Filter
- Year Filter
- Duplicate Only View
- Student Search
- UID Search

This enables quick investigation of attendance records.

---

## 📑 Monitoring Modules

### Recent Scan Activity

Displays:

- Student Name
- UID
- Department
- Location
- Scan Time
- Status

Locations:

- Classroom
- Mess

Status:

- Valid
- Duplicate

### Duplicate Scan Alerts

Dedicated alert table showing:

- Student information
- Duplicate scan timestamp
- Department
- Academic year
- CCTV access button

This helps staff investigate suspicious activities efficiently.

---

## 📤 Export & Reporting

The dashboard supports:

- Attendance Report Generation
- CSV Export
- Data Download
- Historical Analysis

Reports can be used by:

- Faculty
- Administration
- Food Management Teams

---

## 🛠 Technology Stack

### Frontend

- React.js
- TypeScript
- Vite
- Tailwind CSS
- ShadCN UI
- Recharts
- React Router
- TanStack Query

### Hardware

- ESP32
- RFID RC522 Reader
- RFID Cards
- LCD Display
- Buzzer

### Cloud Services

- Google Sheets
- Google Apps Script

### Future Integration

- Firebase
- MySQL
- AWS
- Azure

---

## 📊 Benefits

### Educational Institutions

✔ Automated attendance management

✔ Reduced administrative workload

✔ Real-time monitoring

✔ Improved transparency

### Food Management

✔ Accurate meal planning

✔ Reduced food wastage

✔ Prevent duplicate food collection

✔ Better resource utilization

---

## 🔮 Future Enhancements

### AI-Based Face Verification

Capture faces during scans and verify identity using computer vision.

### Food Demand Prediction

Use machine learning to predict:

- Daily food requirements
- Attendance trends
- Peak demand periods

### Mobile Application

Allow students to:

- View attendance
- Check eligibility
- Receive notifications

### AI Fraud Detection

Analyze scan behavior patterns and automatically identify suspicious activity.
<h2>📷 Dashboard Screenshots</h2>

<p align="center">
  <img src="images/dashboard.png" width="48%" />
  <img src="images/analytics.png" width="48%" />
</p>

<p align="center">
  <img src="images/duplicate-detection.png" width="48%" />
  <img src="images/camera-feed.png" width="48%" />
</p>

## 🎓 Academic Relevance

This project combines concepts from:

- Internet of Things (IoT)
- RFID Systems
- Embedded Systems
- Cloud Computing
- Data Analytics
- Human-Computer Interaction
- Machine Learning (Future Scope)

---

## 👨‍💻 Author

**Vishal M**

Electronics & Communication Engineering

Sathyabama Institute of Science and Technology

GitHub: https://github.com/vishal-1415

LinkedIn: [https://linkedin.com/in/your-linkedin-id](https://www.linkedin.com/in/vishalm1415/)

---

## ⭐ Impact

By integrating attendance tracking with food distribution monitoring, the system not only digitizes attendance but also helps institutions significantly reduce food wastage, improve accountability, and make data-driven operational decisions.

If fully deployed across a campus, the system can provide valuable insights into student attendance patterns, mess utilization, and resource optimization while serving as a foundation for future AI-powered smart campus solutions.
