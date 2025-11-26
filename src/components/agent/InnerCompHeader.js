import { ArrowLeft, MoveLeft } from 'lucide-react'
import { useRouter } from 'next/navigation';
import React from 'react'

const InnerCompHeader = ({heading}) => {
  const router = useRouter();
    return (
        <div className = "w-full border-b flex items-center border-gray-300  mb-6 h-10 " >
          <ArrowLeft  onClick={() => router.push('/agent-profile')} className='cursor-pointer text-gray-700'/>  <h1 className="lg:text-2xl text-[16px] font-semibold text-gray-800 px-4">{heading}</h1>
        </div>
  )
}

export default InnerCompHeader