import React from 'react'

const InputTest = () => {
 function handleInputChange(event) {
    console.log(event.target.value);
  }
    return (
    <div>
      <input type="text" placeholder="Enter your name" onChange={handleInputChange} />
    </div>
  )
}

export default InputTest
