'use client'
import MainLayout from '@components/layouts/MainLayouts'
import KycVerificationComp from '../../../components/agent/KycVerificationComp'
import { useRouter } from 'next/navigation'

const KycVerification = () => {
    const router = useRouter()
    const sellFunc =()=>{
        router.push("/agent/sell-categories")
    }
    
    return (

        <MainLayout sellFunc={sellFunc}>
            <KycVerificationComp />
        </MainLayout>
    )
}

export default KycVerification