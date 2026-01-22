import { forwardRef, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// const MyInput = forwardRef((props, ref) => (
//   <input ref={ref} {...props} />
// ))

const MyInput = forwardRef<
  HTMLInputElement,
  React.ComponentProps<'input'>
>((props, ref) => {
  return <input ref={ref} {...props} />
})

function App() {

  return (
    <>
    </>
  )
}

export default App
