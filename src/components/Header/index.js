import {Link, withRouter} from 'react-router-dom'
import {FiLogOut} from 'react-icons/fi'
import {AiFillHome} from 'react-icons/ai'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-header-container">
      <div className="nav-container">
        <div className="nav-mobile-container">
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="website-logo"
            />
          </Link>

          <ul className="nav-mobile-logo-container">
            <li>
              <Link to="/">
                <AiFillHome className="nav-mobile-icons" />
              </Link>
            </li>
            <li>
              <Link to="/jobs">
                <BsFillBriefcaseFill className="nav-mobile-icons" />
              </Link>
            </li>
            <li>
              <button
                className="nav-mobile-button"
                type="button"
                onClick={onClickLogout}
              >
                <FiLogOut className="nav-mobile-icons" />
              </button>
            </li>
          </ul>
        </div>

        <div className="nav-lg-container">
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="website-logo"
            />
          </Link>
          <ul className="nav-list">
            <li className="nav-logo-list">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-logo-list">
              <Link className="nav-link" to="/jobs">
                Jobs
              </Link>
            </li>
          </ul>
          <Link to="/login">
            <button
              className="logout-button"
              type="button"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header)
