import {BsStarFill} from 'react-icons/bs'
import './index.css'

const SimilarJobs = props => {
  const {jobDetails} = props
  const {companyLogoUrl, title, rating, jobDescription} = jobDetails
  return (
    <li className="list-items3">
      <div className="jobs-structure">
        <div className="about-company">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-container">
            <h1 className="title">{title}</h1>
            <div className="rating-ctn">
              <BsStarFill className="star" />
              <p>{rating}</p>
            </div>
          </div>
        </div>
        <h1 className="similar-Description-heading">Description</h1>
        <p>{jobDescription}</p>
      </div>
    </li>
  )
}

export default SimilarJobs
