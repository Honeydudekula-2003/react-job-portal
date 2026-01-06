import { useParams } from "react-router-dom";
import { useState } from "react";

function ApplyJob() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application submitted");
    alert('Applied for Job ID: ${id}\nName: ${name}\nEmail: ${email}');
  };

  const Applyjob = () => {
    return <h2>Apply Job Page</h2>
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Apply for Job</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <button type="submit">Apply</button>
      </form>
    </div>
  );
}

export default ApplyJob;