import { Link } from "react-router-dom"
import { useParams } from "react-router-dom"

export default function JobList(){
    const JobList = [
        {id: 1, JobName: 'Software Engineer'},
        {id: 2, JobName: 'Data Scientist'},
        {id: 3, JobName: 'Backend Developer'},
    ]
    return(
        <>
            <h1>Job List</h1>   
            <ul>
                {JobList.map((job) => 
                    <li key = {job.id}>
                        <Link to = {`/jobs/${job.id}`}>{job.JobName}</Link>
                    </li>
                )}
            </ul>
        </>
    )
}

export function JobDetail() {
    //destructuring
    const { id } = useParams()
    console.log(id)
    return(
        <>
            <h1>Job Detail Page</h1>
            <h5>Day la Job Detail cua Job co id = {id}</h5>
        </>
    )
}