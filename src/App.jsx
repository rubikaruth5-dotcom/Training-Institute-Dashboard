import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import RegisterStudent from "./pages/RegisterStudent";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";

import { Routes, Route } from "react-router-dom";


const demoCourses = ["Python","React JS","Java","Django","JavaScript","Python","React JS","Java","Django","JavaScript"];


function App() {
  const [students, setStudents] = useState([]);

 
  // GET: Fetch students when the application loads
  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch student data");
        }

        const data = await response.json();

        const formattedStudents = data.map((user,index) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          course: demoCourses[index],
          phone: user.phone
        }));

        setStudents(formattedStudents);
      } catch (error) {
        console.error(error);
      }
    }

    fetchStudents();
  },[]);

  // POST: Add a new student
  async function addStudents(newStudent) {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: newStudent.name,
            email: newStudent.email,
            phone: newStudent.phone
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to register student");
      }

      await response.json();

      const studentToAdd = {
        ...newStudent,
        id: Date.now()
      };

      setStudents((previousStudents) => [
        ...previousStudents,
        studentToAdd
      ]);

      console.log("Student added:", studentToAdd);

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  // DELETE: Delete a student
  async function deleteStudent(studentId) {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${studentId}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      setStudents((previousStudents) =>
        previousStudents.filter(
          (student) => student.id !== studentId
        )
      );
    } catch (error) {
      console.error(error);
    }
  }

  // PATCH: Update a student's course
  async function editStudentCourse(studentId) {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${studentId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            course: "React JS"
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update course");
      }

      await response.json();

      setStudents((previousStudents) =>
        previousStudents.map((student) =>
          student.id === studentId
            ? { ...student, course: "React JS" }
            : student
        )
      );
    } catch (error) {
      console.error(error);
    }
  }

  // PUT: Replace student details
  async function updateStudents(studentId) {
    try {
      const updatedDetails = {
        name: "Rubika",
        email: "rubika@gmail.com",
        course: "React JS",
        phone: "6879456790"
      };

      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${studentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updatedDetails)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update student details");
      }

      const data = await response.json();

      setStudents((previousStudents) =>
        previousStudents.map((student) =>
          student.id === studentId
            ? {
                ...student,
                name: data.name,
                email: data.email,
                course: data.course,
                phone: data.phone
              }
            : student
        )
      );
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="app-container">
      <h1>Training Institute Dashboard</h1>

      <h2>Total Students: {students.length}</h2>

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/students"
            element={
              <Students
                students={students}
                onDeleteStudent={deleteStudent}
                onEditStudent={editStudentCourse}
                onUpdateStudents={updateStudents}
              />
            }
          />

          <Route path="/students/:id" element={
            <StudentDetails
            students={students} />
          }></Route>

          <Route
            path="/register"
            element={
              <RegisterStudent onAddStudent={addStudents} />
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
          

        </Routes>
      </main>
    </div>
  );
}

export default App;








