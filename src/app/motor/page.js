import WithoutRegistration from '../../components/motor/WithoutRegistration'
import LayoutWithouSide from "../../components/layouts/LayoutWithouSide"
import WithRegistration from "../../components/motor/WithRegistration"

const MotorHome = () => {
    return (
        <LayoutWithouSide>
            <WithoutRegistration />
            {/* <WithRegistration /> */}

        </LayoutWithouSide>
    )
}

export default MotorHome