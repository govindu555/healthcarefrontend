import "./technicianform.css"
import { useState } from "react";
import axios from "axios"
import { useNavigate } from "react-router-dom";


// this is for create technician account.

const TechnicianFormPage=()=>{

    const [account,setAccount]=useState({
        name:"",
        email:"",
        password:""
    })

    function formfun(e){
        const {name,value}=e.target;
        setAccount({...account,[name]:value})
    }

    const nav=useNavigate()

    async function submitfun(e){
         e.preventDefault();
         const conform=window.confirm("Are you sure...")
         if(conform==true){
         await axios.post("https://healthcarebackend-jabl.onrender.com/techniciandata/",account)
         nav("/")
         }
    }


    return(
        <div className="form" onSubmit={submitfun}>
            <div>
            <h1 className="formhead">Technician Account</h1>
            <form>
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

export default TechnicianFormPage;