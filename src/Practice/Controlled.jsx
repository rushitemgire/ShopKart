import React from "react";
import { useForm } from "react-hook-form";


function Controlled() {
    const {register, handleSubmit, formState:{errors}} = useForm();
  return(
    <>
    <form onSubmit={handleSubmit((data) => console.log(data))}>
        <input {...register("name", {required: true})} placeholder="Username" />
        <input {...register("email", {required: true})} placeholder="Email" />
        <input type="password" {...register("password", {required: true, minLength: 6})} placeholder="Username" />
        { errors.password?.type === "required" && <p>Password is Required</p> }
        { errors.password?.type === "minLength" && <p>Minimum 6 Characters are required.</p> }
        <button>Submit</button>
    </form>

    </>
  )
}

export default Controlled;
