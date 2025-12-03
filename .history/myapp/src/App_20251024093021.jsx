import { useState } from 'react'
import { useForm } from "react-hook-form";
import './App.css'

function App() {
const { register, handleSubmit, formState: { errors } } = useForm();



  const onSubmit = (data) => {
    console.log("Form məlumatları:", data);
  };
 return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Ad:</label>
      <input {...register("name", { required: true })} />
      {errors.name && <p>Ad sahəsi boş ola bilməz!</p>}

      <label>Email:</label>
      <input {...register("email", { required: true })} />
      {errors.email && <p>Email tələb olunur!</p>}

      <button type="submit">Göndər</button>
    </form>
  );
 
}

export default App
