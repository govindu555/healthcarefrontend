import { useEffect, useState } from "react";
import "./details.css"
import axios from "axios";
import { BsTrash3 } from "react-icons/bs";
import { NavLink, useNavigate } from "react-router-dom";

// this is for display total patient details.

const PatientDetailsPage=()=>{

    const [patientdata,setPatientdata]=useState([])
  
    useEffect(()=>{
        patientfun()
    },[])

    async function patientfun(){
        const data=await axios.get("https://healthcarebackend-jabl.onrender.com/patientdetails")
        setPatientdata(data.data)
    }

    async function deletefun(id){
       const data= await axios.delete("https://healthcarebackend-jabl.onrender.com/delete/"+id)
        setPatientdata(data.data)
    }

    const nav=useNavigate()

    function backfun(){
        nav("/")
    }

    return(
        <div className="patientdetails">
            <div>
                <navbar>
                    <h1 className="patient">OralVis Healthcare</h1>
                </navbar>
                <sidebar>
                    <h1 className="patientname" onClick={backfun}>Home Page</h1>
                    <h1 className="patientname">Patient Details</h1>
                </sidebar>
                <div>
                    <div className="listitems">
                        <h1 className="listitem">Patient Name</h1>
                        <h1 className="listitem">Scan Type</h1>
                        <h1 className="listitem">Region</h1>
                        <h1 className="listitem">Date</h1>
                    </div>
                    <div className="lists">
                        {patientdata.map((item,index)=>(
                           <div>
                                <div className="lists3" key={index}>
                                <NavLink className="lists2" to={`/details/${item._id}`}>
                                <h1 className="list">{item.name}</h1>
                                <h1 className="list">{item.type}</h1>
                                <h1 className="list">{item.region}</h1>
                                <h1 className="list">{item.date}</h1>
                                </NavLink> 
                                <BsTrash3 className="delete" onClick={()=>deletefun(item._id)}/>
                            </div>
                            <hr className="line"/>
                      </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PatientDetailsPage;