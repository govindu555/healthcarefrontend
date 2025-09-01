import "./land.css"
import { NavLink, useNavigate } from "react-router-dom";


// this is for home page.

const LandPage=()=>{

    const nav=useNavigate()

    function technicianloginfun(){
        nav("/technicianlogin")
    }

    function dentistloginfun(){
        nav("/dentistlogin")
    }

    return(
        <div className="main2">
        <div className="main">
            <h1 className="landmain"> OralVis Healthcare</h1>
            <div className="landmain2">
                <h1 className="landhead">Technician</h1>
                <button className="landbutton" onClick={technicianloginfun}>Login</button>
                <p className="landhead">-------OR---------</p>
                <h1 className="landhead2">If has no account ? <NavLink to="/technicianform">Sign UP</NavLink></h1>
            </div>
            <div className="landmain2">
                <h1 className="landhead">Dentist</h1>
                <button className="landbutton" onClick={dentistloginfun}>Login</button>
                <p className="landhead">-------OR---------</p>
                <h1 className="landhead2">If has no account ? <NavLink to="/dentistform">Sign UP</NavLink></h1>
            </div>
        </div>
        </div>
    )
}

export default LandPage;