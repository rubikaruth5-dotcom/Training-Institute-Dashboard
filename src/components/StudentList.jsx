import { useState } from "react";
import { Link } from "react-router-dom";


function StudentList({
  students,
  onDeleteStudent,
  onEditStudent,
  onUpdateStudents
}) {

  const [showStudents, setShowStudents] = useState(false);
  const [sortType, setSortType] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");

  // Get unique courses
  const courses = [
    ...new Set(
      students
        .map((student) => student.course)
        .filter(Boolean)
    )
  ];

  // Filter students by course
  const filteredStudents = students.filter((student) => {
    return (
      selectedCourse === "All" ||
      student.course === selectedCourse
    );
  });

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {

    switch (sortType) {

      case "ascending":
        return (a.name || "").localeCompare(b.name || "");

      case "descending":
        return (b.name || "").localeCompare(a.name || "");

      case "low-high":
        return Number(a.id) - Number(b.id);

      case "high-low":
        return Number(b.id) - Number(a.id);

      default:
        return 0;
    }
  });

  return (
    <div className="student-list-container">

      {/* Show / Hide Students */}

      <div className="student-toggle">

        <button
          type="button"
          className="toggle-btn"
          onClick={() => setShowStudents(!showStudents)}
        >
          {showStudents ? "Hide Students" : "Show Students"}
        </button>

      </div>

      {showStudents && (

        <div className="student-content">

          {/* Sorting and Filtering */}

          <div className="student-toolbar">

            <div className="sort-group">

              <button
                type="button"
                className={sortType === "ascending" ? "sort-btn selected" : "sort-btn"}
                onClick={() => setSortType("ascending")}
              >
                Name Ascending
              </button>

              <button
                type="button"
                className={sortType === "descending" ? "sort-btn selected" : "sort-btn"}
                onClick={() => setSortType("descending")}
              >
                Name Descending
              </button>

              <button
                type="button"
                className={sortType === "low-high" ? "sort-btn selected" : "sort-btn"}
                onClick={() => setSortType("low-high")}
              >
                ID Low to High
              </button>

              <button
                type="button"
                className={sortType === "high-low" ? "sort-btn selected" : "sort-btn"}
                onClick={() => setSortType("high-low")}
              >
                ID High to Low
              </button>

            </div>

            {/* Course Filter */}

            <div className="course-filter">

              <label htmlFor="course">
                Filter by Course
              </label>

              <select
                id="course"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >

                <option value="All">All Courses</option>

                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}

              </select>

            </div>

          </div>

          {/* Student Count */}

          <div className="student-count">
            Showing {sortedStudents.length} Students
          </div>

          {/* Student Details */}

          <div className="student-records">

            {sortedStudents.length > 0 ? (

              sortedStudents.map((student) => (

                <div className="student-record" key={student.id}>

                  {/* One Row Student Information */}

                  <div className="student-info">

                    <div className="info-item id-info">
                      <span>{student.id}</span>
                    </div>

                    <div className="info-item name-info">
                      <span>{student.name}</span>
                    </div>

                    <div className="info-item email-info">
                      <span>{student.email}</span>
                    </div>

                    <div className="info-item course-info">
                      <span>{student.course || "Not assigned"}</span>
                    </div>

                    <div className="info-item phone-info">
                      <span>{student.phone || "Not available"}</span>
                    </div>

                  </div>

                  {/* Student Action Buttons */}

                  <div className="student-action">

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => onDeleteStudent(student.id)}
                    >
                      Delete
                    </button>

                    <Link
                      className="view-btn"
                      to={`/students/${student.id}`}
                    >
                      View Details
                    </Link>

                    <button
                      type="button"
                      className="change-btn"
                      onClick={() => onEditStudent(student.id)}
                    >
                      Change Course to React
                    </button>

                    <button
                      type="button"
                      className="update-btn"
                      onClick={() => onUpdateStudents(student.id)}
                    >
                      Change Student Details
                    </button>

                  </div>

                </div>

              ))

            ) : (

              <div className="empty-message">
                No Students Found
              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default StudentList;