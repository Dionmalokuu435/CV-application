import { useState } from "react";

function Education() {
  const [isEditing, setIsEditing] = useState(true);

  const [education, setEducation] = useState({
    school: "",
    studyTitle: "",
    studyDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEducation({
      ...education,
      [name]: value,
    });
  };

  return (
    <section>
      <h2>Education</h2>

      {isEditing ? (
        <div>
          <input
            name="school"
            placeholder="School Name"
            value={education.school}
            onChange={handleChange}
          />

          <input
            name="studyTitle"
            placeholder="Title of Study"
            value={education.studyTitle}
            onChange={handleChange}
          />

          <input
            name="studyDate"
            placeholder="Date of Study"
            value={education.studyDate}
            onChange={handleChange}
          />

          <button onClick={() => setIsEditing(false)}>Submit</button>
        </div>
      ) : (
        <div>
          <h3>{education.school}</h3>
          <p>{education.studyTitle}</p>
          <p>{education.studyDate}</p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </section>
  );
}

export default Education;