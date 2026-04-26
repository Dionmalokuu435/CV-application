import { useState } from "react";

function Experience() {
  const [isEditing, setIsEditing] = useState(true);

  const [experience, setExperience] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    to: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setExperience({
      ...experience,
      [name]: value,
    });
  };

  return (
    <section>
      <h2>Experience</h2>

      {isEditing ? (
        <div>
          <input
            name="company"
            placeholder="Company Name"
            value={experience.company}
            onChange={handleChange}
          />

          <input
            name="position"
            placeholder="Position Title"
            value={experience.position}
            onChange={handleChange}
          />

          <textarea
            name="responsibilities"
            placeholder="Main Responsibilities"
            value={experience.responsibilities}
            onChange={handleChange}
          />

          <input
            name="from"
            placeholder="From"
            value={experience.from}
            onChange={handleChange}
          />

          <input
            name="to"
            placeholder="To"
            value={experience.to}
            onChange={handleChange}
          />

          <button onClick={() => setIsEditing(false)}>Submit</button>
        </div>
      ) : (
        <div>
          <h3>{experience.company}</h3>
          <p>{experience.position}</p>
          <p>{experience.responsibilities}</p>
          <p>
            {experience.from} - {experience.to}
          </p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </section>
  );
}

export default Experience;