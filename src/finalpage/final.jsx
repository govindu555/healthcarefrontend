import { useEffect, useState } from "react";
import "./final.css"
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { BsArrowLeft } from "react-icons/bs";

// this is for display only one patient detail.

const FinalPage=()=>{

    const [patient,setPatient]=useState({})

    const p=useParams()
    const id=p.id

    useEffect(()=>{
        patientdetails()
    },[])

    async function patientdetails(){
         const data=await axios.get("https://healthcarebackend-jabl.onrender.com/getpatient/"+id)
         setPatient(data.data)
    }

    const nav=useNavigate()

    function backfun(){
         nav("/patientdetails")
    }

    return(
        <div className="final">
            <div className="final2">
                <h1 className="finalhead"><BsArrowLeft className="back" onClick={backfun}/>Hii, Welcome...</h1>
                <div className="finalitems">
                    <div>
                      <h1 className="finalitem2">Patient ID</h1>
                       <h1 className="finalitem">{patient.id}</h1>
                    </div>
                    <div>
                        <h1 className="finalitem2">Patient Name</h1>
                         <h1 className="finalitem">{patient.name}</h1>
                    </div>
                    <div>
                        <h1 className="finalitem2">Scan Type</h1>
                         <h1 className="finalitem">{patient.type}</h1>
                    </div>
                    <div>
                        <h1 className="finalitem2">Region</h1>
                          <h1 className="finalitem">{patient.region}</h1>
                    </div>
                    <div>
                        <h1 className="finalitem2">Date</h1>
                        <h1 className="finalitem">{patient.date}</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FinalPage;