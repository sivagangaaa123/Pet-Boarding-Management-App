import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewAllPets = () => {
const [data, changeData] = useState([])
   const fetchData = () => {
      axios
      .post("http://localhost:4040/view-all-pets")
      .then((response) => {
        changeData(response.data)
      })
      .catch((error) => {
        console.log(error)
      })
  }
  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
        <div>
    <NavigationBar/>
      <h1><center>View All Pets</center></h1>
      <div className="container">
        <div className="row">
          <div className="col col-12">
            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                    <th>Booking ID</th>
                    <th>Pet Name</th>
                    <th>Pet Type</th>
                    <th>Breed</th>
                    <th>Age</th>
                    <th>Weight</th>
                    <th>Vaccination Status</th>
                    <th>Owner Name</th>
                    <th>Owner Phone</th>
                    <th>Owner Email</th>
                    <th>Check in Date</th>
                    <th>Check out Date</th>
                    <th>Kennel Number</th>
                </tr>  
              </thead>

              <tbody>
                {data.map((value, index) => (
                  <tr key={index}>
                    <td>{value.BookingID}</td>
                    <td>{value.PetName}</td>
                    <td>{value.PetType}</td>
                    <td>{value.Breed}</td>
                    <td>{value.Age}</td>
                    <td>{value.Weight}</td>
                    <td>{value.VaccinationStatus}</td>
                    <td>{value.OwnerName}</td>
                    <td>{value.OwnerPhone}</td>
                    <td>{value.OwnerEmail}</td>
                    <td>{value.CheckinDate}</td>
                    <td>{value.CheckoutDate}</td>
                    <td>{value.KennelNumber}</td>
                    <td>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
  
</div>    




    </div>
  )
}

export default ViewAllPets


    
