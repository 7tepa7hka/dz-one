import { useState } from "react";

const Login = () => {
  const handleFormSubmit = (event) => {
    event.preventDefault();
  };

  const [username, setUsername] = useState("");
  const [relationship, setRelationship] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <div className="container">
      <form className="form" onSubmit={handleFormSubmit}>
        <h1>Contact book</h1>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Name"
        />

        <input
          type="text"
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
          placeholder="Relationship"
        />

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone"
        />

        <button type="submit">Add Contact</button>
      </form>
    </div>
  );
};

export default Login;
