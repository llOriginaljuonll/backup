// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function MyButton({ title }: { title: string }) {
  return (
    <button>{title}</button>
  )
}

function MyApp() {

  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton title="I'm a button" />
    </div>
  )
}

export default MyApp
