import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div style={{ border: "1px solid #080808ff", padding: "10px", margin: "10px 0" }}>
      <h3>{job.title}</h3>
      <p>{job.location}</p>

    
      <Link to='/job/${job.id}'>View Details</Link>
    </div>
  );
}

export default JobCard;