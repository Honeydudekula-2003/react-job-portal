import { useParams, useNavigate } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Job Details Page</h2>
      <p>Job ID: {id}</p>

    
      <button onClick={() => navigate('/apply/${id}')}>
        Apply
      </button>
    </div>
  );
};

export default JobDetails;