## 🧠 Scheduling Algorithm Simulator

A **Single-Page Web Application** built with **Angular Standalone Components**, **Tailwind CSS**, and **TypeScript**,  
designed to simulate and visualize various **CPU Scheduling Algorithms** interactively.

---

## 🚀 Overview

This project provides an interactive environment to simulate **CPU Scheduling Algorithms** used in operating systems.  
Users can input process details, choose an algorithm, and visualize how the CPU schedules each process over time using an interactive **Gantt Chart** and performance metrics.

Developed as part of the **Operating Systems (OS)** course to demonstrate the concept of process scheduling through real-time visualization.

---

## 🧩 Supported Algorithms

1. **FCFS (First Come, First Served)**
2. **SJF (Shortest Job First)**
3. **SRTF (Shortest Remaining Time First)**
4. **LJF (Longest Job First)**
5. **LRTF (Longest Remaining Time First)**
6. **Priority Scheduling**
7. **Round Robin (RR)** – with adjustable Quantum Time

---

## 💡 Key Features

- Interactive process input and control bar
- Real-time Gantt chart visualization
- Automatic calculation of waiting time, turnaround time, and CPU utilization
- Custom quantum setting for Round Robin algorithm
- Responsive design for all screen sizes
- One-click reset (with confirmation modal)

---

## 🧱 Project Structure

src/
├── core/
│ ├── algorithms/ # Algorithm logic (FCFS, SJF, RR, etc.)
│ ├── models/ # Interfaces for Process, GanttBlock, Metrics
│ └── utils/ # Helper utilities
├── state/
│ └── app.store.ts # State management using Angular Signals
├── components/
│ ├── controls-bar/ # Algorithm selector and Run/Clear buttons
│ ├── process-table/ # Table for process creation and management
│ ├── gantt-chart/ # CPU execution timeline visualization
│ └── metrics-summary/ # Summary of average waiting/turnaround times
├── assets/
│ └── angular-logo.svg # Angular logo in the header
├── styles.css # Tailwind styles + custom color variables
├── app.component.html/ts # Main layout and component structure
└── main.ts # Application bootstrap entry

---

## 🛠️ Tech Stack

| Category               | Technology                                        |
| ---------------------- | ------------------------------------------------- |
| **Frontend Framework** | Angular CLI 18+ (Standalone Components + Signals) |
| **Language**           | TypeScript                                        |
| **Styling**            | Tailwind CSS                                      |
| **Build Tool**         | Vite                                              |
| **Visualization**      | Custom Gantt Chart (HTML/CSS)                     |
| **Package Manager**    | npm                                               |

---

## ⚙️ System Requirements

Before running this project, ensure the following tools are installed on your computer:

- [Node.js](https://nodejs.org/en/download) (version 18+ recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Git](https://git-scm.com/downloads)

To verify installation:

```bash
node -v
npm -v
git -v

---

💻 Installation & Run Guide
1. Clone the Repository :
git clone https://github.com/<your-username>/scheduling-algorithm-simulator.git
cd scheduling-algorithm-simulator

2. Install Dependencies : npm install

3. Run the Development Server : npm run start
/ If using Vite instead of Angular default builder: npm run dev

4. Then open your browser and go to: http://localhost:4200
If using Vite instead of Angular default builder:

---

🌱 Future Enhancements
1. Add backend to save user data and simulation history
2. Enable exporting results to CSV or PDF
3. Add interactive charts using Chart.js or Graph.js
4. Deploy the web app for public use with online data storage

---

👨‍💻 Developer
- 65200254 Phakim Sanguanpat
- Faculty of Industrial Education and Technology King Mongkut's Institute of Technology Ladkrabang Prince of Chumphon Campus (KMITL PCC)
- Course: Operating Systems (OS)
Project Build Time: approximately 40+ hours
Year: 2025
License: MIT (Open Source)

```
