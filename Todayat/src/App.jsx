import React, { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    course: "",
    rating: "",
    comments: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSuccess("");              // clear old success message while typing
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.course.trim()) newErrors.course = "Course is required";
    if (!form.rating) newErrors.rating = "Rating is required";
    else if (Number(form.rating) < 1 || Number(form.rating) > 5) {
      newErrors.rating = "Rating must be between 1 and 5";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSuccess("");
      return; 
    }

    
    console.log("Feedback form data:", form);

    
    setSuccess("Feedback submitted successfully! Thank you ");

    
    setForm({
      name: "",
      course: "",
      rating: "",
      comments: "",
    });
  };

  return (
    <div style={styles.container}>
      <h2>Course Feedback Form</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Name */}
        <label style={styles.label}>
          Name:
          <input
            style={styles.input}
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </label>
        {errors.name && <p style={styles.error}>{errors.name}</p>}

        {/* Course */}
        <label style={styles.label}>
          Course:
          <input
            style={styles.input}
            type="text"
            name="course"
            value={form.course}
            onChange={handleChange}
          />
        </label>
        {errors.course && <p style={styles.error}>{errors.course}</p>}

        {/* Rating */}
        <label style={styles.label}>
          Rating (1–5):
          <select
            style={styles.input}
            name="rating"
            value={form.rating}
            onChange={handleChange}
          >
            <option value="">Select rating</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very Good</option>
            <option value="5">5 - Excellent</option>
          </select>
        </label>
        {errors.rating && <p style={styles.error}>{errors.rating}</p>}

        {/* Comments */}
        <label style={styles.label}>
          Comments:
          <textarea
            style={{ ...styles.input, height: "80px" }}
            name="comments"
            value={form.comments}
            onChange={handleChange}
          />
        </label>

        <button type="submit" style={styles.button}>
          Submit Feedback
        </button>
      </form>

      {success && <p style={styles.success}>{success}</p>}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    fontFamily: "sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  label: {
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
    fontWeight: "600",
  },
  input: {
    marginTop: "4px",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    backgroundColor: "#2563eb",
    color: "white",
  },
  error: {
    color: "red",
    fontSize: "12px",
    marginTop: "-6px",
  },
  success: {
    marginTop: "12px",
    color: "green",
    fontWeight: "600",
  },
};
