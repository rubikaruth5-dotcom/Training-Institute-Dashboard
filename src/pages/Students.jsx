import StudentList from "../components/StudentList";

function Students({
  students,
  onDeleteStudent,
  onEditStudent,
  onUpdateStudents
}) {
  return (
    <div className="students-page">
      <h1>Students List</h1>

      <StudentList
        students={students}
        onDeleteStudent={onDeleteStudent}
        onEditStudent={onEditStudent}
        onUpdateStudents={onUpdateStudents}
      />
    </div>
  );
}

export default Students;
