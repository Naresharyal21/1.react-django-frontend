import React from "react";
import { useForm } from "react-hook-form";
import Api from "./Api";

const Form = () => {

  const defaultValues = {
    eno: '',
    ename: '',
    eaddr: '',
    esal: '',
  }


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues });

  const onSubmit = (data) => {
   
    Api.post(`employee/`,{
      eno:data.eno,
      ename:data.ename,
      eaddr:data.eaddr,
      esal:data.esal,
    })
    reset(); // clear only after valid submit
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Enter Enumber</label>
      <input
        {...register("eno", { required: "Employee number is required" })}
      />
      {errors.eno && <p style={{ color: "red" }}>{errors.eno.message}</p>}
<br></br>
      <label>Enter Name</label>
      <input
        {...register("ename", { required: "Name is required" })}
      />
      {errors.ename && <p style={{ color: "red" }}>{errors.ename.message}</p>}
<br></br>
      <label>Enter Address</label>
      <input
        {...register("eaddr", { required: "Address is required" })}
      />
      {errors.eaddr && <p style={{ color: "red" }}>{errors.eaddr.message}</p>}
<br></br>
      <label>Enter Salary</label>
      <input
        type="number"
        {...register("esal", {
          required: "Salary is required",
          valueAsNumber: true,
          min: { value: 1, message: "Salary must be greater than 0" },
        })}
      />
      {errors.esalr && (
        <p style={{ color: "red" }}>{errors.esal.message}</p>
      )}
<br></br>
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;
