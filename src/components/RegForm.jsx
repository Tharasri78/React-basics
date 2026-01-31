import { useState } from "react"

export const RegForm = () => {
   const [user,setuser]= useState({
    name:"Thara",
    age:25,
    gender:"Male",
    isMarried:true

   })
   function changeHandler(e){
    const name=e.target.name;
    const value=e.target.type==="checkbox"?e.target.checked:e.target.value;

    setuser({...user,[name]:value});
    

   }

  return (
    <div>

        <table>
            <tbody>
                <tr>
                    <td>Name</td>
                    <td>{user.name}</td>
                </tr>
                 <tr>
                    <td>Age</td>
                    <td>{user.age}</td>
                </tr>
                 <tr>
                    <td>Gender</td>
                    <td>{user.gender}</td>
                </tr>
                 <tr>
                    <td>Is Married</td>
                    <td>{user.isMarried}</td>
                </tr>
            </tbody>
        </table>
        <h2>Registration Form</h2>

    <label htmlFor="name">Full Name:</label>
    <input type="text" name="name" placeholder="Enter your name" onChange={changeHandler} value={user.name}/>
<br />
    <label htmlFor="age">Age:</label>
    <input type="number" name="age" placeholder="Enter your age"onChange={changeHandler} value={user.age}/>
<br />
    <label>Gender:</label>
      <input type="radio" name="gender" id="male" value="Male"onChange={changeHandler} checked={user.gender=="Male"}/>
      <label htmlFor="male">Male</label>

      <input type="radio" name="gender" id="female" value="Female"onChange={changeHandler} checked={user.gender=="Female"}/>
      <label htmlFor="female">Female</label>
    
    <br />
      <input type="checkbox" name="married"  onChange={changeHandler}  checked={user.isMarried}/>
      Is Married
    
    </div>
    
  )
}
