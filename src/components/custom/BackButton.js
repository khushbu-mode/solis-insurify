import { MoveLeft } from 'lucide-react'
import React from 'react'

const BackButton = () => {
    return (
        <div className='mt-2 cursor-pointer w-full' >
            <button
                className="flex items-center cursor-pointer gap-2 w-full bg-white shadow-sm text-sm text-gray-700 px-4 py-4 rounded-lg transition-all"
            >
                <MoveLeft size={30} />
                <span className='text-lg'>Back</span>
            </button>
        </div>
    )
}

export default BackButton