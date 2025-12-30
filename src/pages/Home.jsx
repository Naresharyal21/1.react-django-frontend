import React from 'react'
import { Link } from 'react-router'
import { useState , useEffect } from 'react'
import axios from "axios";



const Home = () => {

const[employee , showemployee] = useState([])


useEffect(()=>{
  async function getAllEmployee(){
    try{
const Employee = await axios.get("http://127.0.0.1:8000/firstapp/employee/")
showemployee(Employee.data)
 
}
    catch(error){
     console.log("error has occured")
    }
  }
  getAllEmployee()
},[])

  return (
    <>
      <Link to="/dashboard">DashBoaard</Link>
      
      <br></br>
      {/* <ul>
        {employee?.map((emp, idx) => (
          <li key={emp.id ?? idx}>{emp.name ?? JSON.stringify(emp)}</li>
        ))} {
    "id": 1,
    "eno": 1,
    "ename": "naresh aryal",
    "esal": 20,
    "eaddr": "plp"
}
      </ul> */}
     
      {
  employee.map((emp, i) => (
    <div key={emp.id ?? i}>
      {emp.id} {emp.eno} {emp.ename} {emp.esal} {emp.eaddr}
    </div>
  ))
}

    </>
  )
}

export default Home
