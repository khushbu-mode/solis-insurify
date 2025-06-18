import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEye } from '@fortawesome/free-solid-svg-icons';


const AgentTable = ({ agents }) => (
    <table className="w-full">
        <thead>
            <tr className="bg-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Agent Name</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Code</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Total Premium</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Issued Premium</th>
                <th className="text-center py-3 px-4 font-medium text-gray-600">Action</th>
            </tr>
        </thead>
        <tbody>
            {agents.map((agent, idx) => (
                <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer">
                    <td className="py-3 px-4">{agent.name}</td>
                    <td className="py-3 px-4">{agent.code}</td>
                    <td className="py-3 px-4">{agent.totalPremium}</td>
                    <td className="py-3 px-4">{agent.issuedPremium}</td>
                    <td className="py-3 px-4 flex justify-center space-x-3">
                        <button className="text-blue-600 hover:text-blue-800 !rounded-button whitespace-nowrap cursor-pointer">
                            <FontAwesomeIcon icon={faPhone} />
                        </button>
                        <button className="text-blue-600 hover:text-blue-800 !rounded-button whitespace-nowrap cursor-pointer">
                            <FontAwesomeIcon icon={faEye} />
                        </button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

export default AgentTable;