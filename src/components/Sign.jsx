import { Button, TextField } from '@mui/material'
import React from 'react'

const Sign = () => {
  return (
    <div>signup
        <h1>signup</h1>
       
      <TextField label="name" variant="outlined" /><br />
      <TextField label="age" variant="outlined" /><br />
      <TextField label="address" variant="outlined" /><br />
      <TextField label="city" variant="outlined" /><br />
      <Button variant="contained">Contained</Button><br />

    </div>
    


  )
}

export default Sign