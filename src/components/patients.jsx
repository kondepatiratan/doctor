import React, { useEffect, useState } from 'react'
import axios from 'axios'
function Patients() {
    const [patientsList, setPatientsList] = useState([])
    const [searched, setSearched] = useState('')
    useEffect(() => {
        fetchPatients()
    }, [])
    async function fetchPatients() {
        await axios.get("https://doc-back1.onrender.com/patients")
            .then((res) => {
                console.log(res.data)
                setPatientsList(res.data)
            })
    }
    const filteredList = patientsList.filter((i) => { return i.name.toLowerCase().includes(searched.toLowerCase()) })
    console.log(filteredList)
    let datalist = searched ? filteredList : patientsList


    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder="Search by name"
                    onChange={(e) => setSearched(e.target.value)}
                />
            </div>
            {
                searched && filteredList.length === 0 ? <p>No patients found</p> : (
                    <div>
                        {datalist.map((i) => (
                            <div key={i.id}>
                                <p>Name:{i.name}</p>
                                <p>Age:{i.age}</p>
                                <p>Weight:{i.weight}</p>
                                <p>Gender:{i.gender}</p>
                                <p>Disease:{i.disease}</p>
                                <p>Doctor Name:{i.doctor.name}</p>
                                <p>Specialization:{i.doctor.specialization}</p>
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
    )
}
export default Patients