import axios from "axios";
import "./technicianlogin.css"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


// this is for technician login.


const TechnicianLoginPage=()=>{

    const [storedata,setStoredata]=useState([])

    const [emailstatus,setEmailstatus]=useState(false)
    const [passwordstatus,setPasswordstatus]=useState(false)

    useEffect(()=>{
       loginfun()
    },[])

    async function loginfun(){
         const data= await axios.get("https://healthcarebackend-jabl.onrender.com/gettechnician")
         setStoredata(data.data)
    }


    const [userdata,setUserdata]=useState({
        email:"",
        password:""
    }) 

    function formfun(e){
        const {name,value}=e.target;
        setUserdata({...userdata,[name]:value})
    }

    const nav=useNavigate()

    function submitfun(e){
        e.preventDefault();
        setEmailstatus(false)
        setEmailstatus(false)
         const result=storedata.find(i=>i.email==userdata.email || i.password==userdata.password)
        if (result.email==userdata.email){
            if(result.password==userdata.password){
                  nav("/technicianpage")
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
                <h1 className="loginhead">Technician Login</h1>
                <form onSubmit={submitfun}>
                    <div className="loginitems">
                        <h1 className="loginitem">Email *</h1>
                        <input className="logininput" type="email" name="email" onChange={formfun} placeholder="Email" required/>
                        {emailstatus?<p className="status">Sorry, Email is wrong Try again...</p>:<></>}
                    </div>
                    <div className="loginitems">
                        <h1 className="loginitem">Password *</h1>
                        <input className="logininput" type="password" name="password" onChange={formfun} placeholder="Password" required/>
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

export default TechnicianLoginPage;