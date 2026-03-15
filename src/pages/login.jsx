import "./styles.css";
import {useNavigate} from "react-router-dom";
function Login() {
  const navigate= useNavigate();
  function signin(){
    navigate("/profile")
  }
  
  return (
    <>
      <div className="box">
        <h1 className="heading">
          Login
        </h1>
        <label className="labels" >
          Email
        </label>
        <input className="input"></input>
        <label className="labels">
          Password
        </label>
        <input className="input"></input>
        <button className="button" onClick={signin}>
          Sign in
        </button>
        <a href="/register" className="link">
          Not signed in? Click here
        </a>
      </div>
      
      
    </>
  )
}

export default Login
