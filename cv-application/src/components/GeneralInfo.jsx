import { useState } from "react";

function GeneralInfo({ generalInfo, setGeneralInfo }) {
  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setGeneralInfo({
      ...generalInfo,
      [name]: value,
    });
  };

  return (
    <section>
      <h2>General Information</h2>

      {isEditing ? (
        <div>
          <input
            name="name"
            placeholder="Full Name"
            value={generalInfo.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={generalInfo.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={generalInfo.phone}
            onChange={handleChange}
          />

          <button onClick={() => setIsEditing(false)}>Submit</button>
        </div>
      ) : (
        <div>
          <h3>{generalInfo.name}</h3>
          <p>{generalInfo.email}</p>
          <p>{generalInfo.phone}</p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </section>
  );
}

export default GeneralInfo;