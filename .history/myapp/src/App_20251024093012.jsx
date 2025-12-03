import { useState } from 'react'
import { useForm } from "react-hook-form";
import './App.css'

function App() {
const { register, handleSubmit, formState: { errors } } = useForm();



  const onSubmit = (data) => {
    console.log("Form məlumatları:", data);
  };

  return (
    <>
     
    </>
  )
}

export default App
