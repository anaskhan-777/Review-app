import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Form from './components/Form'
import ListGroup from './components/ListGroup'

function App() {
  
  
const [theme , setTheme ] = useState()

  // theme function

  const switchTheme = () => {

    if(theme){
      setTheme(false)
    } else{
     setTheme(true)
    }

  }


  return (
    <>
  <Navbar switchTheme = {switchTheme} theme={theme} />
  <div className= { theme ? " bg-gray-400 font-black"  :  "  bg-gray-900  placeholder:text-gray-700 font-black"}>

<div className= "md:flex">
     <div className='p-8 '>
     <Form />
   </div> 
<ListGroup /> 
</div>
  </div>

    </>
  )
}

export default App
