import React from 'react'

const BlueButton = ({onClickFn=()=>{},isDisabled,text}) => {
    // console.log("isDisabled", isDisabled)
    return (
        <div>
        <button
            onClick={onClickFn}
            disabled={isDisabled}
            className={`${isDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary cursor-pointer'} text-white py-2 px-7 rounded-sm hover:bg-gray-400 transition-colors duration-300`}
        >
            {text}
        </button>
        </div>
    )
}

export default BlueButton