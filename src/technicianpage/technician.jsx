import { useNavigate } from "react-router-dom";
import "./technician.css"


// this is for technician page.


const TechnicianPage=()=>{

   const nav=useNavigate()

    function formfun(){
      nav("/patientform")
    }

    function homefun(){
        nav("/")
    }

    return(
        <div>
            <div>
                <navbar>
                    <h1 className="patient">OralVis Healthcare</h1>
                </navbar>
                <sidebar>
                    <h1 className="patientname" onClick={homefun}>Home Page</h1>
                    <h1 className="patientname">Patient Form</h1>
                </sidebar>
                <div className="technician">
                    <p className="technician1">Hii, welcome Any patient detatils add in this.</p>
                    <button className="button" onClick={formfun}>Add patient Details</button>
                </div>
            </div>
        </div>
    )
}

export default TechnicianPage;