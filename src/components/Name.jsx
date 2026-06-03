import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'

const Name = () => {

    var[name,setName]=useState()

    var inpt1=()=>{
        setName("react")
    }
    var inpt2=()=>{
        setName("java")

    }
    var inpt3=()=>{
        setName("python")
    }
    useEffect(()=>{
        inpt2()

    },[])

  return (
    <div>
        <h1>Welcome {name} </h1>
        <Button variant='contained' color='success' onClick={inpt1}>react</Button> &nbsp;&nbsp;
         <Button variant='contained' color='warning' onClick={inpt2}>java</Button> &nbsp;&nbsp;
          <Button variant='contained' color='error' onClick={inpt3}>python</Button> &nbsp;&nbsp;
    </div>
  )
}

export default Name