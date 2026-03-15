import "./styles.css"
import {useState} from "react";
function Profile() {
  const [name,setName]=useState("gtfr");
  const [phone,setPhone] = useState("");
  //const [format, function]=useState("");
  function update(){
    console.log("inside update function");
    const nameVal = document.getElementById("name").value;
    console.log(nameVal);
    setName(nameVal);
    const phVal = document.getElementById("phone").value;
    console.log(phVal);
    setPhone(phVal);
  }
  return (
    <>
      <div className="box">
        <h1 className="heading">
          Profile
        </h1>
        <label className="labels" >
          Name {name}
        </label>
        <input className="input" id="name"></input>
        <label className="labels">
          Phone no {phone}
        </label>
        <input className="input" id="phone"></input>

        <button className="button" onClick={update}>
          Update
        </button>
      </div>
      
    </>
  )
}

export default Profile
