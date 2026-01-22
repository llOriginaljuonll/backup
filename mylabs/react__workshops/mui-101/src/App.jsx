import { useState } from 'react'
import Icon from '@mui/material/Icon';
import './App.css'
import { Autocomplete, Button, TextField } from '@mui/material';

function App() {

  return (
    <>
      {/* <Icon sx={{fontSize: 100}} color='primary'>description</Icon> */}
      {/* <Button variant='contained'>Hello World</Button> */}
      <Autocomplete
        disablePortal={true}
        options={["Peach maker", "Fast of furious"]}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Movie" />}
      />
    </>
  )
}

export default App
