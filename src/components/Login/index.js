import {Component} from 'react'
import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showsubmitError: false,
    errormsg: '',
  }

  onchangeInput = event => {
    this.setState({username: event.target.value})
  }

  onchangepassword = event => {
    this.setState({password: event.target.value})
  }

  submitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  submitFailure = errormsg => {
    this.setState({errormsg, showsubmitError: true})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiurl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiurl, options)
    const fetchData = await response.json()
    if (response.ok) {
      this.submitSuccess(fetchData.jwt_token)
    } else {
      this.submitFailure(fetchData.error_msg)
    }
  }

  render() {
    const {username, password, showsubmitError, errormsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-container">
        <form className="form-container" onSubmit={this.onSubmitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="login-img"
          />
          <div className="input-container">
            <label className="input-label" htmlFor="username">
              USERNAME
            </label>
            <input
              type="text"
              id="username"
              className="input-name"
              onChange={this.onchangeInput}
              value={username}
              placeholder="rahul"
            />
          </div>
          <div className="input-container">
            <label className="input-label" htmlFor="password">
              PASSWORD
            </label>
            <input
              type="password"
              id="password"
              className="password-name"
              onChange={this.onchangepassword}
              value={password}
              placeholder="rahul@2021"
            />
          </div>
          <button className="login-button" type="submit">
            Login
          </button>
          {showsubmitError && <p className="error-msg">* {errormsg}</p>}
        </form>
      </div>
    )
  }
}

export default Login
