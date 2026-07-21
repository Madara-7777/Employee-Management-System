import React from 'react'
import Button from "../components/Button";

const ButtonTest = () => {
  function buttonPressed() {
        console.log("Button was pressed")
      }

    return(
    <div>
      <button onClick={buttonPressed}>Click Me</button>
 
    </div>
  )
}

export default ButtonTest

