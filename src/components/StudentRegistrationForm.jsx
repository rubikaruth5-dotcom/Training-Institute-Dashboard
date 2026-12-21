import { useState } from "react";

function StudentRegistrationForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [phone, setPhone] = useState("");

  const [error, setError] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  function validateForm() {
    const newError = {};

    if (name.trim() === "") {
      newError.name = "Name is required";
    } else if (name.trim().length < 3) {
      newError.name = "Name must contain at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === "") {
      newError.email = "Email is required";
    } else if (!emailRegex.test(email.trim())) {
      newError.email = "Enter a valid email address";
    }

    if (course.trim() === "") {
      newError.course = "Course is required";
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (phone.trim() === "") {
      newError.phone = "Phone number is required";
    } else if (!phoneRegex.test(phone.trim())) {
      newError.phone = "Enter a valid 10-digit phone number";
    }

    setError(newError);

    return Object.keys(newError).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      course: course.trim(),
      phone: phone.trim()
    };

    setIsSubmitting(true);

    try {
      const success = await onAddStudent(newStudent);

      if (success) {
        setName("");
        setEmail("");
        setCourse("");
        setPhone("");
        setError({});
      } else {
        setError({
          submit: "Registration failed. Please try again."
        });
      }
    } catch (error) {
      console.error(error);

      setError({
        submit: "Something went wrong. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="registration-container">
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="studentName">Student Name:</label>

          <input
            type="text"
            id="studentName"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          {error.name && (
            <p className="error-message">{error.name}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="studentEmail">Student Email:</label>

          <input
            type="email"
            id="studentEmail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          {error.email && (
            <p className="error-message">{error.email}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="studentCourse">Student Course:</label>

          <select
            id="studentCourse"
            value={course}
            onChange={(event) => setCourse(event.target.value)}
          >
            <option value="">Select course</option>
            <option value="React JS">React JS</option>
            <option value="Python">Python</option>
            <option value="Django">Django</option>
            <option value="Java">Java</option>
            <option value="JavaScript">JavaScript</option>
          </select>

          {error.course && (
            <p className="error-message">{error.course}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="studentPhone">Student Phone:</label>

          <input
            type="tel"
            id="studentPhone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />

          {error.phone && (
            <p className="error-message">{error.phone}</p>
          )}
        </div>

        {error.submit && (
          <p className="error-message">{error.submit}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register Student"}
        </button>
      </form>
    </div>
  );
}

export default StudentRegistrationForm;