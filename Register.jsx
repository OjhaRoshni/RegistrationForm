
import React from 'react'


const Register = () => {
  return (
    <div className="container">

      <div className="form-container">

        <div className="form-header">
          <h1>Student Registration</h1>
          <p>Fill the details, as early as possible</p>
        </div>

        <form>

          <h3>Personal Information</h3>

          <div className="form-grid">

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter your phone number" />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

          </div>

          <h3>Academic Information</h3>

          <div className="form-grid">

            <div className="form-group">
              <label>Control ID</label>
              <input type="text" placeholder="Enter your control ID" />
            </div>

            <div className="form-group">
              <label>Course</label>
              <select>
                <option value="">Select Course</option>
                <option value="IT">TYIT</option>
                <option value="BT">TYBT</option>
                <option value="BCom">TYBCom</option>
                <option value="BMS">TYBMS</option>
                <option value="BAF">TYBAF</option>
              </select>
            </div>

          </div>

          <button type="submit">Register</button>

        </form>

        <p className="form-footer">
          Student Registration form 
        </p>

      </div>

    </div>
  )
}

export default Register
