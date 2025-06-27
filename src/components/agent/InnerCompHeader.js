import { ArrowLeft, MoveLeft } from 'lucide-react'
import React from 'react'

const InnerCompHeader = ({heading}) => {
    return (
        <div className = "w-full border-b flex items-center border-gray-300  mb-6 h-10" >
          <ArrowLeft className='cursor-pointer'/>  <h1 className="text-2xl font-semibold text-gray-800 px-4">{heading}</h1>
        </div>
  )
}

export default InnerCompHeader