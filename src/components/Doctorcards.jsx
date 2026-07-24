import React from 'react'

function DoctorCard(props) {
  return (
    <div className="doctor-card">
      <h2  className="doctor-specialization">Specialization: {props.specialization}</h2>
      <p className="doctor-name">Name: {props.name}</p>
      <p className="doctor-gender">Gender: {props.gentle}</p>
    </div>
  )
}
export default DoctorCard