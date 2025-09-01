import {BrowserRouter, Routes,Route} from "react-router-dom"
import LandPage from "./landpage/land"
import TechnicianFormPage from "./technicianaccount/technicianform"
import TechnicianLoginPage from "./technicianloginpage/technicianlogin"
import DentistFormPage from "./dentistaccount/dentistform"
import DentistLoginPage from "./dentistloginpage/dentistlogin"
import PatientFormPage from "./patientform/patient"
import PatientDetailsPage from "./patientdetails/details"
import FinalPage from "./finalpage/final"
import TechnicianPage from "./technicianpage/technician"


//This is for navigation from one component to another component.

const  App=()=>{

  return (
    <>
     <div>
      <BrowserRouter>
         <Routes>
           <Route path="/" Component={LandPage}/>
           <Route path="/technicianform" Component={TechnicianFormPage}/>
           <Route path="/technicianlogin" Component={TechnicianLoginPage}/>
           <Route path="/technicianpage" Component={TechnicianPage}/>
           <Route path="/dentistform" Component={DentistFormPage}/>
           <Route path="/dentistlogin" Component={DentistLoginPage}/>
           <Route path="/patientform" Component={PatientFormPage}/>
           <Route path="/patientdetails" Component={PatientDetailsPage}/>
           <Route path="/details/:id?" Component={FinalPage}/>
         </Routes>
      </BrowserRouter>
     </div>
    </>
  )
}

export default App;
