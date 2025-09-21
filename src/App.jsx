import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Form from './components/Form'
import Listgroup from './Listgroup'
import { TodoProvider } from './components/TodoContext'




function App() {

  


  return (
    <TodoProvider>
      <div className=" w-full  h-screen bg-gradient-to-r from-cyan-500 to-blue-500 flex justify-center  items-center ">



        <div className={`'w-1/2 bg-white h-[600px]'`}>

         
          <h1 className='font-bold text-5xl text-center my-5 text-blue-500 '>TODO</h1>
          <Form  />

          <Listgroup />


        </div>


      </div>
    </TodoProvider>
  )
}

export default App
