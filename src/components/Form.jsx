import React, { useContext, useEffect, useState } from 'react'
import {  FaPlus } from 'react-icons/fa'
import TodoContext from './TodoContext'

const Form = () => {
let {dispatch , edit} = useContext(TodoContext)

    let [text , setText] = useState('')
    let handleSubmit = (e) =>{
        e.preventDefault()

       if(edit.isEdit === false){
         dispatch({
            type : 'ADD_TODO',
            payload : {id : crypto.randomUUID() , text}
        })

       }else{
        dispatch({
            type : 'UPDATE_TODO',
            payload : {id:edit.todo.id , text}
        })
       }

        setText('')

    }
    useEffect(()=>{
setText(edit.todo.text)
    },[edit])



    return (
        <>
            <form onSubmit={(e)=>handleSubmit(e)} className='flex  h-[100px] m-5 items-center justify-center gap-5'>
                <input value={text} onChange={(e)=>setText(e.target.value)} type="text" placeholder='Enter your Todo....' className='border border-gray-300 w-[50%] rounded-md text-center outline-none py-3    ' />
                <button className='p-3 bg-blue-500 text-white hover:scale-150 duration-200'><FaPlus /></button>

            </form>
        </>
    )
}

export default Form
