import { Outlet,Link } from "react-router-dom";

 const list1={ margin:"10px",padding:"10px"}
function Navbars(){
    return <>
    <div style={{background:"white",height:"8vh",width:"100vw"}}>
       <ul style={{display:"flex",justifyItems:"center"}}>
        <li style={list1}>
            <Link to="/">Allen</Link>
        </li>
        <li style={list1} >
            <Link to="/Courses">Courses</Link>
        </li>
        <li  style={list1}>
            <Link to="/Scholarships">Scholarships</Link>
        </li>
        <li style={list1}>
            <Link to="/Studymaterials">Studymaterials</Link>
        </li>
        <li style={list1}>
            <Link to="/TestSeries">TestSeries</Link>
        </li>
        <li style={list1}>
            <Link to="/Aboutus">Aboutus</Link>
        </li>
        <li style={list1}>
            <Link to="/Talktous">Talk to us</Link>
        </li>
        <li style={list1}>
            <Link to="/Login">Login</Link>
        </li>
       </ul>
    </div>
       <div style={{height:"90vh",width:"100vw"}}>
       <Outlet/>
       </div>
    </>
}



export default Navbars;