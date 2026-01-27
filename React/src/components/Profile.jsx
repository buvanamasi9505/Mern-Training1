import React from "react";

const Profile = ({ name, age, skills }) => {
  return (
    <div>
      <h1>
        {" "}
        i am {name} {age} years old
      </h1>
      <h2>Skills:</h2>
      <ul>
        {skills.map((skill) => (
          <li> {skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default Profile;
