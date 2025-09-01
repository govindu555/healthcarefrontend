import { useState } from "react";
import "./patient.css"
import { useNavigate } from "react-router-dom";
import axios from "axios"


// this is for store patient details.

const PatientFormPage=()=>{

   const [patientdata,setPatientdata]=useState({
    name:"",
    id:"",
    type:"",
    region:"",
    date:""
   })

   function formfun(e){
    const {name,value}=e.target;
    setPatientdata({...patientdata,[name]:value})
   }

   const nav=useNavigate()

   async function submitfun(e){
    e.preventDefault();
    const confirm=window.confirm("Are You sure...")
    if(confirm==true){
      await axios.post("https://healthcarebackend-jabl.onrender.com/patientdata/",patientdata)
       nav("/technicianpage")
    }
   }


    return(
        <div className="patientmain">
            <div>
                <h1 className="patienthead">Enter Patient Details</h1>
                <form onSubmit={submitfun}>
                    <div className="patientitems">
                        <h1 className="patientitem">Patient Name *</h1>
                        <input className="patientinput" type="text" placeholder="Name" name="name" onChange={formfun} required/>
                    </div>
                    <div className="patientitems">
                        <h1 className="patientitem">Patient ID *</h1>
                        <input className="patientinput" type="text" placeholder="number" name="id" onChange={formfun} required/>
                    </div>
                    <div className="patientitems">
                        <h1 className="patientitem">Scan Type *</h1>
                        <input className="patientinput" type="text" placeholder="Scan Type" name="type" onChange={formfun} required/>
                    </div>
                    <div className="patientitems">
                        <h1 className="patientitem">Region *</h1>
                        <select className="patientinput" name="region" onChange={formfun} required>
                            <option>region</option>
                            <option> Frontal </option>
                            <option>Upper Arch</option>
                            <option> Lower Arch</option>
                        </select>
                    </div>
                    <div className="patientitems">
                        <h1 className="patientitem">Date *</h1>
                        <input className="patientinput" type="date" placeholder="date" name="date" onChange={formfun} required/>
                    </div>
                    <div>
                        <input className="patientsubmit" type="submit"/>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default PatientFormPage;