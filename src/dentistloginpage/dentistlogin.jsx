import { useEffect, useState } from "react";
import "./dentistlogin.css"
import axios from "axios";
import { useNavigate } from "react-router-dom";


// this is for dentist login.

const DentistLoginPage=()=>{

    const [storedata,setStoredata]=useState([])

    const [userdata,setUserdata]=useState({
        email:"",
        password:""
    })

    const [emailstatus,setEmailstatus]=useState(false)
    const [passwordstatus,setPasswordstatus]=useState(false)

    useEffect(()=>{
        loginfun()
    },[])

    async function loginfun(){
      const data=await axios.get("https://healthcarebackend-jabl.onrender.com/getdentistdata")
      setStoredata(data.data)
    }

    function formfun(e){
        const {name,value}=e.target;
        setUserdata({...userdata,[name]:value})
    }

    const nav=useNavigate()

    function submitfun(e){
        console.log(storedata)
         e.preventDefault();
        setEmailstatus(false)
        setPasswordstatus(false)
        const result=storedata.find(i=>i.email==userdata.email || i.password==userdata.password)
        console.log(userdata)
        if(result.email==userdata.email){
            if(result.password==userdata.password){
                 nav("/patientdetails")
            }
            else{
                setPasswordstatus(true)
            }
        }
        else{
            setEmailstatus(true)
        }
    }

    return(
        <div className="technicianlogin">
            <div>
                <h1 className="loginhead">Dentist Login</h1>
                <form onSubmit={submitfun}>
                    <div className="loginitems">
                        <h1 className="loginitem">Email *</h1>
                        <input className="logininput" type="email" placeholder="Email" name="email" onChange={formfun} required/>
                        {emailstatus?<p className="status">Sorry, Email is wrong Try again...</p>:<></>}
                    </div>
                    <div className="loginitems">
                        <h1 className="loginitem">Password *</h1>
                        <input className="logininput" type="password" placeholder="Password" name="password" onChange={formfun} required/>
                        {passwordstatus?<p className="status">Sorry, Password is wrong Try again...</p>:<></>}
                    </div>
                    <div>
                        <input className="loginsubmit" type="submit"/>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default DentistLoginPage;