import React, { isValidElement, useState } from 'react'
import '../App.css'

const basicForm = () => {
  const[formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
    interests: [],
    birthDate: "",
  });

  const [errors, setErrors] = useState({});

  const ValidateForm = () =>{
    let newErrors = {};

    if(!formData.firstName){
      newErrors.firstName = "First name is required";
    }

    if(!formData.lastName){
      newErrors.lastName = "Last name is required";
    }

    setErrors(newErrors);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid =  ValidateForm()
    if(isValid){
      console.log("Form Submitted", formData)
    }
    else{
      console.log("Form Validation Failed")
    }
  }

  const handleResult = (e) => {
      const {name, value} =  e.target;
      setFormData({
        ...formData,
        [name] : value,
      });
  };

  const handleCheckBoxChange = (e) => {
    const {name, checked} =  e.target;
    let updatedInterests = [...formData.interests]
    if(checked){
       updatedInterests.push(name)
    }
    else{
      updatedInterests = updatedInterests.filter((interests) => interests !== name)
    }
    setFormData({
      ...formData,
      interests: updatedInterests
    })
   
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>First Name</label>
        <input type="text" value={formData.firstName} name='firstName' placeholder='Enter your first name' onChange={handleResult} />
        {errors.firstName && <div className='error'>{errors.firstName}</div>}
      </div>

      <div className="form-group">
        <label>Last Name</label>
        <input type="text" value={formData.lastName} name='lastName' onChange={handleResult} />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleResult} />
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input type="text" name='phone' value={formData.phone} placeholder="10 digit number" onChange={handleResult} />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input type="password" value={formData.password} id="password" onChange={handleResult} name='password' />
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input type="password" id="confirmPassword" value={formData.confirmPassword} onChange={handleResult} name='confirmPassword'/>
        <div className="error" id="errorMsg"></div>
      </div>

      <div className="form-group">
        <label>Age</label>
        <input type="number" min="1" max="120" value={formData.age} onChange={handleResult} name='age'/>
      </div> 


      <div className="form-group">
        <label>Gender</label>
        <select value={formData.gender} name='gender' onChange={handleResult}>
          <option value={"male"}>Male</option>
          <option value={"female"}>Female</option>
          <option value={"other"}>Other</option>
        </select>
      </div>

      <div className="form-group">
        <label>Interests</label>
        <div className="checkbox-group">
          <label><input type="checkbox" name='coding' checked={formData.interests.includes("coding")} onChange={handleCheckBoxChange}/> Coding</label>
          <label><input type="checkbox" name='music' checked={formData.interests.includes("music")} onChange={handleCheckBoxChange}/> Music</label>
          <label><input type="checkbox" name='sports' checked={formData.interests.includes("sports")} onChange={handleCheckBoxChange}/> Sports</label>
          <label><input type="checkbox" name='travel' checked={formData.interests.includes("travel")} onChange={handleCheckBoxChange} /> Travel</label>
        </div>
      </div>
      
      <div className="form-group">
        <label>Birth Date</label>
        <input type="date" name='birthDate' value={formData.birthDate} onChange={handleResult} />
      </div>

      <button type="submit">Submit</button>
    </form>
  )
}

export default basicForm
