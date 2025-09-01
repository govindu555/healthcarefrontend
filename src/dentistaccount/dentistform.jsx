import { useState } from "react";
import "./dentistform.css"
import axios from "axios";
import {useNavigate } from "react-router-dom";

// this is for create dentist account.

const DentistFormPage=()=>{

   const [dentistdata,setDentistdata]=useState({
    name:"",
    email:"",
    password:""
   })

   function formfun(e){
    const {name,value}=e.target;
    setDentistdata({...dentistdata,[name]:value})
   }

   const nav=useNavigate()

   async function submitfun(e){
    e.preventDefault();
    await axios.post("https://healthcarebackend-jabl.onrender.com/dentistdata/",dentistdata)
      nav("/")
   }

    return(
        <div className="form">
            <div>
            <h1 className="formhead">Dentist Account</h1>
            <form onSubmit={submitfun}>
                <div className="formitems">
                    <h1 className="formitem">Name *</h1>
                    <input type="text" className="forminput" placeholder="Name" name="name" onChange={formfun} required/>
                </div>
                <div className="formitems">
                    <h1 className="formitem">Email *</h1>
                    <input type="email" className="forminput" placeholder="Email" name="email" onChange={formfun} required/>
                </div>
                <div className="formitems">
                    <h1 className="formitem">Password *</h1>
                    <input type="password" className="forminput" placeholder="Password" name="password" onChange={formfun} required/>
                </div>
                <div>
                    <input className="formsubmit" type="submit"/>
                </div>
            </form>
            </div>
        </div>
    )
}

export default DentistFormPage;