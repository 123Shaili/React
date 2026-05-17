import React from 'react'

function New() {

  var name="Shaili"
  function abc(){
    alert("function is called")
  }
  function xyz(a,b){
     alert('sum of two number is ${a+b}')
  }
  function getvalue(event){
    console.log(event.target.value)
  }
  return (
    <>
    <h1>my name is {name}</h1>

    <input type="text" onChange={getvalue} name='username' className='border py-1 px-2 rounded'/>
    <button onClick={abc} className='border px-4 py-1 rounded  bg-blue-950  text-white text lg'>click</button>
    <button onClick={()=>{xyz(17,18)}} className='border px-4 py-1 rounded  bg-red-950  text-white text lg'>click</button>
    </>
  )
}

export default New