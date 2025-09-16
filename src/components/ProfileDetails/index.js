import {Component} from 'react'
import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'
import './index.css'

const apistatusConstant = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  inprogress: 'IN_PROGRESS',
  success: 'SUCCESS',
}

class ProfileDetails extends Component {
  state = {
    apistatus: apistatusConstant.initial,
    profileData: [],
  }

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    this.setState({apistatus: apistatusConstant.inprogress})
    const jwtToken = Cookies.get('jwt_token')
    const urlapi = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(urlapi, options)
    if (response.ok === true) {
      const data = await response.json()
      const profileData = {
        name: data.profile_details.name,
        profileImg: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({apistatus: apistatusConstant.success, profileData})
    } else {
      this.setState({apistatus: apistatusConstant.failure})
    }
  }

  renderprofileView = () => {
    const {profileData} = this.state
    const {name, profileImg, shortBio} = profileData
    return (
      <div className="profile-container">
        <img src={profileImg} className="profile-img" alt="profile" />
        <h1 className="profile-heading">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderLodingProfile = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailedProfile = () => (
    <div className="profile-failed-container">
      <button
        className="profile-failed-button"
        type="button"
        id="button"
        onClick={this.getProfile}
      >
        Retry
      </button>
    </div>
  )

  render() {
    const {apistatus} = this.state
    switch (apistatus) {
      case apistatusConstant.success:
        return this.renderprofileView()
      case apistatusConstant.failure:
        return this.renderFailedProfile()
      case apistatusConstant.inprogress:
        return this.renderLodingProfile()
      default:
        return null
    }
  }
}

export default ProfileDetails
