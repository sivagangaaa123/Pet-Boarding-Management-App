import axios from 'axios'
import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const AddPet = () => {
      const[input, changeInput]=useState({

        BookingID: "",
        PetName: "",
        PetType: "",
        Breed: "",
        Age: "",
        Weight: "",
        VaccinationStatus: "",
        OwnerName: "",
        OwnerPhone: "",
        OwnerEmail: "",
        CheckinDate: "",
        CheckoutDate: "",
        KennelNumber: ""
  
        })

    const inputhandler=(event)=>{
        changeInput({
            ...input,[event.target.name]:event.target.value
        })
    }
    const readValue= () =>{
        console.log(input)
        axios.post("http://localhost:4040/add-pet",input).then(
            (Response) =>{
                console.log(Response.data)
                alert("Pet Added Successfully")
            }
        ).catch(
            (Error) =>{
                console.log(Error)
            }
        )
    }

  return (
     <div>
        <NavigationBar/>
<h1><center>Add Pet</center></h1>
<div className="row g-3">

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Booking ID</label>
    <input
        type="text"
        className="form-control"
        name="BookingID"
        value={input.BookingID}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Pet Name</label>
    <input
        type="text"
        className="form-control"
        name="PetName"
        value={input.PetName}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Pet Type</label>
    <input
        type="text"
        className="form-control"
        name="PetType"
        value={input.PetType}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Breed</label>
    <input
        type="text"
        className="form-control"
        name="Breed"
        value={input.Breed}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Age</label>
    <input
        type="number"
        className="form-control"
        name="Age"
        value={input.Age}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Weight</label>
    <input
        type="number"
        className="form-control"
        name="Weight"
        value={input.Weight}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Vaccination Status</label>
    <input
        type="text"
        className="form-control"
        name="VaccinationStatus"
        value={input.VaccinationStatus}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Owner Name</label>
    <input
        type="text"
        className="form-control"
        name="OwnerName"
        value={input.OwnerName}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Owner Phone</label>
    <input
        type="text"
        className="form-control"
        name="OwnerPhone"
        value={input.OwnerPhone}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Owner Email</label>
    <input
        type="email"
        className="form-control"
        name="OwnerEmail"
        value={input.OwnerEmail}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Check-in Date</label>
    <input
        type="date"
        className="form-control"
        name="CheckinDate"
        value={input.CheckinDate}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Check-out Date</label>
    <input
        type="date"
        className="form-control"
        name="CheckoutDate"
        value={input.CheckoutDate}
        onChange={inputhandler}
    />
</div>

<div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
    <label className="form-label">Kennel Number</label>
    <input
        type="text"
        className="form-control"
        name="KennelNumber"
        value={input.KennelNumber}
        onChange={inputhandler}
    />
</div>

<div className="col-12 text-center">
    <button className="btn btn-success" onClick={readValue}>
        Submit
    </button>
</div>

</div> </div>

  )
}



export default AddPet