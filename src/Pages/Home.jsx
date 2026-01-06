import jobsData from "../data/jobs";
import JobCard from "../components/JobCard";

function Home() {
  return (
    <div>
      <h2>Available Jobs</h2>

      {jobsData.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
      <button onClick={() => navigate('/job/${job.id}')}>
  View Details
</button>
    </div>
  );
}

export default Home;