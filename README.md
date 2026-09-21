# Student Dashboard • React + Vite

A modern, responsive, and robust **Student Dashboard** web application built with **React** and **Vite**. This application demonstrates core React concepts including reusable components, JSX, props, state management, controlled forms, component composition with `children`, multiple conditional rendering paradigms, event handling, and custom error boundaries with fallback UI.

---

## 📌 Table of Contents
- [Features & Requirements Checklist](#-features--requirements-checklist)
- [Project Architecture & Folder Structure](#-project-architecture--folder-structure)
- [Comprehensive Implementation Guide (Parts 1–10)](#-comprehensive-implementation-guide-parts-110)
- [Getting Started & Installation](#-getting-started--installation)
- [Live Development & Testing](#-live-development--testing)
- [Submission Information](#-submission-information)

---

## ✅ Features & Requirements Checklist

| Requirement | Implementation Details | Status |
| :--- | :--- | :---: |
| **Part 1: Project Setup** | React 19 + Vite initialized, organized directory structure | ✅ Complete |
| **Part 2: Navbar Component** | Reusable Navbar displaying title & dynamic student count | ✅ Complete |
| **Part 3: Student Card** | Name, Department, CGPA, Active Status + 3 JSX conditional techniques | ✅ Complete |
| **Part 4: Student List** | Initial array mapped dynamically via `students.map(...)` | ✅ Complete |
| **Part 5: Conditional Rendering** | 0 = "No Students Found", 1–5 = "Small Batch", >5 = "Large Batch" (`if...else`, `switch`, `ternary`) | ✅ Complete |
| **Part 6: Add Student Form** | Controlled inputs, `preventDefault()`, validation & list addition | ✅ Complete |
| **Part 7: Events** | Delete button on each card removing student from state | ✅ Complete |
| **Part 8: Component Composition** | `<App>` → `<Navbar />` + `<StudentList>` (uses `children`) → `<StudentCard />` | ✅ Complete |
| **Part 9: Lifting State Up** | Student array state and add/delete actions centralized in `App.jsx` | ✅ Complete |
| **Part 10: Error Boundary** | Catches intentional crash and displays required fallback UI | ✅ Complete |

---

## 📂 Project Architecture & Folder Structure

```
student_dashboard/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx            # Part 2: Dynamic header & count display
│   │   ├── StudentCard.jsx       # Part 3 & 7: Card layout, Ternary, &&, IIFE, Delete & Crash triggers
│   │   ├── StudentList.jsx       # Part 4 & 8: Composition wrapper using children prop
│   │   ├── StudentForm.jsx       # Part 6: Controlled form with validation & reset
│   │   ├── BatchStatusNotice.jsx # Part 5: Interactive showcase of if...else, switch & ternary
│   │   ├── ErrorBoundary.jsx     # Part 10: Class component lifecycle error catching
│   │   └── ErrorFallback.jsx     # Part 10: Required fallback UI
│   ├── pages/
│   │   └── Home.jsx              # Main dashboard page layout
│   ├── data/
│   │   └── students.js           # Part 4: Mock dataset of students
│   ├── utils/
│   │   └── batchUtils.js         # Part 5: Pure functions for conditional rendering logic
│   ├── App.jsx                   # Part 8 & 9: Top-level state and composition
│   ├── App.css                   # Custom responsive styling and design system
│   ├── index.css                 # CSS tokens, Google fonts, and resets
│   └── main.jsx                  # Application entry point
├── index.html                    # SEO metadata & modern Google Fonts
├── package.json
└── README.md
```

---

## 📖 Comprehensive Implementation Guide (Parts 1–10)

### 1. Project Setup
- Configured using **Vite 8** and **React 19**.
- Provides instant Hot Module Replacement (HMR) and optimized build bundling.

### 2. Navbar Component (`src/components/Navbar.jsx`)
- Reusable header that accepts `totalStudents` as a prop.
- Displays:
  - **"Student Dashboard"**
  - **"Total Students: X"** (updates in real time as students are added or deleted).

### 3. Student Card Component (`src/components/StudentCard.jsx`)
Receives props: `id`, `name`, `department`, `cgpa`, `isActive`, `onDelete`.

#### Conditional Rendering Techniques Demonstrated in JSX:
1. **Ternary Operator**:
   ```jsx
   {isActive ? (
     <><CheckCircle size={13} /> Active</>
   ) : (
     <><XCircle size={13} /> Inactive</>
   )}
   ```
2. **Logical `&&` Operator**:
   ```jsx
   {cgpa >= 3.75 && (
     <div className="honor-badge-container">
       <span className="honor-badge">
         <Award size={14} /> Dean's Honor List (Top Tier)
       </span>
     </div>
   )}
   ```
3. **Immediately Invoked Function Expression (IIFE)**:
   ```jsx
   {(() => {
     if (cgpa >= 3.8) return <span className="standing-pill standing-outstanding">🌟 Outstanding (Summa Cum Laude)</span>;
     if (cgpa >= 3.5) return <span className="standing-pill standing-merit">✨ High Merit (Magna Cum Laude)</span>;
     if (cgpa >= 3.0) return <span className="standing-pill standing-good">📘 Good Academic Standing</span>;
     return <span className="standing-pill standing-warning">⚠️ Academic Probation Support</span>;
   })()}
   ```

### 4. Student List & Initial Data (`src/data/students.js` & `src/components/StudentList.jsx`)
- Initial dataset containing 5 records.
- Rendered with standard `.map()` inside `StudentList`:
  ```jsx
  {students.map((student) => (
    <StudentCard key={student.id} {...student} onDelete={handleDeleteStudent} />
  ))}
  ```

### 5. Conditional Rendering by Batch Size (`src/utils/batchUtils.js` & `src/components/BatchStatusNotice.jsx`)
- Rule:
  - `0 students` → **"No Students Found"**
  - `1–5 students` → **"Small Batch"**
  - `> 5 students` → **"Large Batch"**
- Implemented in 3 distinct functions:
  1. **`if...else`**:
     ```javascript
     if (count === 0) return "No Students Found";
     else if (count <= 5) return "Small Batch";
     else return "Large Batch";
     ```
  2. **`switch` statement**:
     ```javascript
     switch (true) {
       case count === 0: return "No Students Found";
       case count <= 5: return "Small Batch";
       default: return "Large Batch";
     }
     ```
  3. **`ternary operator`**:
     ```javascript
     count === 0 ? "No Students Found" : count <= 5 ? "Small Batch" : "Large Batch"
     ```

### 6. Add Student Form (`src/components/StudentForm.jsx`)
- Inputs for **Student Name**, **Department**, and **CGPA** (0.00 – 4.00) plus **Active Status**.
- Fully **Controlled Components** bound to React state with `value` and `onChange`.
- Prevents page reload using `e.preventDefault()`.
- Validates inputs before calling `onAddStudent` and clears fields upon submission.

### 7. Delete Event (`src/components/StudentCard.jsx` & `src/App.jsx`)
- Each card has a delete button calling `onDelete(id)`.
- Handled in `App.jsx` via immutable state filtering:
  ```javascript
  const handleDeleteStudent = (studentId) => {
    setStudents((prev) => prev.filter((student) => student.id !== studentId));
  };
  ```

### 8. Component Composition with `children` (`src/components/StudentList.jsx`)
- Component hierarchy:
  ```jsx
  <App>
    <Navbar totalStudents={students.length} />
    <Home ...>
      <StudentList totalStudents={students.length}>
        {students.map(student => (
          <StudentCard ... />
        ))}
      </StudentList>
    </Home>
  </App>
  ```
- `StudentList` renders `{children}` inside its grid layout.

### 9. Lifting State Up (`src/App.jsx`)
- State (`students`) is maintained at the root `App` component.
- Functions `handleAddStudent` and `handleDeleteStudent` are passed down to child components via props.

### 10. Error Boundary (`src/components/ErrorBoundary.jsx` & `src/components/ErrorFallback.jsx`)
- Class component utilizing `static getDerivedStateFromError` and `componentDidCatch`.
- When an intentional crash is triggered via the **"Test Crash"** button on any card, the error is isolated to display:
  > **Something went wrong.**
  > **Please reload the application.**
- Includes a "Try Again" recovery button and a "Reload Page" button.

---

## 🚀 Getting Started & Installation

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### Steps
1. Clone or navigate to the project directory:
   ```bash
   cd f:/ostad/assignment/student_dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:5173`).

5. Build for production:
   ```bash
   npm run build
   ```

---

## 🧪 Testing the Assignment Features

1. **Test Dynamic Total Count**:
   - Notice the total count starts at `5` ("Small Batch").
   - Add a 6th student using the form: The count updates to `6` and the badge dynamically transitions to `"Large Batch"`.
2. **Test Delete Event**:
   - Click the trash icon on any student card. Notice the student is removed and the total count decreases.
   - Delete all students to observe the `"No Students Found"` empty state.
3. **Test Conditional Rendering**:
   - Inspect the **Batch Capacity Status** panel to see all 3 approaches (`if...else`, `switch`, and `ternary`) evaluate the same count in parallel.
4. **Test Error Boundary**:
   - Click the **"Test Crash"** button on any student card.
   - The card will safely unmount and display the required message:
     ```
     Something went wrong.
     Please reload the application.
     ```
   - Click **"Try Again"** to reset the error boundary.

---

## 🌐 Submission Information
- **Project**: Student Dashboard Using React + Vite
- **Repository Link**: [Insert Your GitHub Repository URL Here]
- **Author**: Student Submission
