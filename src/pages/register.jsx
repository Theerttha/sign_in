import "./styles.css";
import {useNavigate} from "react-router-dom";
import Profile from "./profile";
function Register() {
  const navigate = useNavigate();
  function submit(){
    navigate("../")
  }
  
  return (
    <>
      <div className="box">
        <h1 className="heading">
          Register
        </h1>
        <label className="labels" >
          Name
        </label>
        <input className="input"></input>
        <label className="labels">
          Phone no
        </label>
        <input className="input"></input>
        <label className="labels" >
          Email
        </label>
        <input className="input"></input>
        <label className="labels">
          Password
        </label>
        <input className="input"></input>
        <button className="button" onClick={submit}>
          Register
        </button>
      </div>
    
      
    </>
  )
}

export default Register
