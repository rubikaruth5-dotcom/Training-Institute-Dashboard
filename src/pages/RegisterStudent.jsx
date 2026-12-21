import { useNavigate } from "react-router-dom";

import StudentRegistrationForm from "../components/StudentRegistrationForm";

function RegisterStudent({ onAddStudent }) {
  const navigate = useNavigate();

  async function handleStudentRegistration(newStudent) {
    const success = await onAddStudent(newStudent);

    if (success) {
      navigate("/students");
    }

    return success;
  }

  return (
    <div className="register-page">
      <StudentRegistrationForm
        onAddStudent={handleStudentRegistration}
      />
    </div>
  );
}

export default RegisterStudent;
  