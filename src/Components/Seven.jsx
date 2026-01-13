/*import React, { useEffect, useState } from 'react'

const Seven = () => {

    const [text, settext] = useState("")

    useEffect(() => {
        console.log("Enter Text:", text)
    })

    const handleInputChange = (event) => {
        settext(event.target.value)
    }

    const handleAlert = () => {
        alert(`handle: ${text}`)
    }
    return (
        <div className='h-[100vh] bg-black '>
            <div>
                <div>
                    <input type="text" value={text} onChange={handleInputChange} />
                    <button onClick={handleAlert} className='bg-green-600 p-[10px] rounded ml-3'>alert</button>
                </div>
            </div>
        </div>
    )
}

export default Seven*/


/*Second Practice*/
/*import React, { useEffect, useState } from 'react'

const Seven = () => {

    const [Input, setInput] = useState('')

    useEffect(() => {
        console.log("text field:- ", Input)
    })

    const handlechange = (event) => {
        setInput(event.target.value)
    }

    const handler=()=>{
        prompt(`new msg:- ${Input}`)
    }
    return (
        <div className='bg-black h-[100vh]'>
            <input type="text" value={Input} onChange={handlechange} />
            <button onClick={handler} className='bg-red-500 p-[10px]'>input</button>
        </div>
    )
}

export default Seven */

/*Third Practice*/
/*import React, { useEffect, useState } from 'react'

const Seven = () => {

    const [textfield, settextfield] = useState('')

    useEffect(() => {
        const textfield = prompt("Enter msg:-")
        console.log("text field:- ", textfield)
        if (textfield !== null) {
            settextfield(textfield)
        }
    })


    return (
        <div className='h-[100vh] bg-black'>
            <div>
                <div>
                    <p className='bg-red-700 p-5'>{textfield}</p>

                </div>
            </div>
        </div>
    )
}

export default Seven*/
import React from 'react'

const Seven = () => {
    return (
        <div>Seven</div>
    )
}

export default Seven