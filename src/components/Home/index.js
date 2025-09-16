import {Link} from 'react-router-dom'

import Header from '../Header'

import './index.css'

const Home = () => (
  <>
    <Header />
    <div className="home-container">
      <div className="container">
        <h1 className="home-header">Find the Job That Fits Your Life</h1>
        <p className="para">
          Millions of People are searching for jobs, salary information,company
          reviews. Find ths job that fits your abilities and potential
        </p>
        <Link to="/jobs">
          <button className="button" type="button">
            Find Jobs
          </button>
        </Link>
      </div>
    </div>
  </>
)

export default Home
