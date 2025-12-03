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



// 1. {errors.name && <p>Ad sahəsi boş ola bilməz!</p>} nə edir?

// errors → React Hook Form-un validation səhvlərini saxlayan obyektidir.

// errors.name → əgər “name” input-u boş buraxılıbsa və required: true varsa, burada bir obyekt olur:

// errors.name = { type: "required", message: "Ad sahəsi boş ola bilməz" }


// {errors.name && <p>...</p>} → JavaScript-də && operatoru deyir:

// Əgər errors.name varsa, <p> göstər

// Əks halda heç nə göstərmə