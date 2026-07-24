import React from "react";
import DoctorCard from "./Doctorcards";
export default function Home() {
  return (
    <div>
        <h1>All doctors (Home page)</h1>
        <DoctorCard name="Dr. John Doe" 
        specialization="Cardiologist"
        gentle="Male" 
        />
        <DoctorCard name="Dr. Jane Smith"
        specialization="Dermatologist"
        gentle="Female"
        />
        <DoctorCard name="Dr. Michael Johnson"
        specialization="Pediatrician"
        gentle="Male"
        />
    </div>
  );
}