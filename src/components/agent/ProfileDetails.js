import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';

const ProfileHeader = ({ userData }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex flex-wrap">
        <div className="flex items-start">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-400 rounded-full overflow-hidden" />
            <button className="absolute bottom-0 right-0 bg-primary-grey rounded-full shadow-md cursor-pointer">
              <FontAwesomeIcon icon={faPen} className="text-gray-600 text-[10px] px-2 pt-1" />
            </button>
          </div>
          <div className="ml-6 flex gap-3">
            <div>
              <h2 className="text-xl font-semibold">{userData?.name || "John Doe"}</h2>
              <p className="text-sm text-gray-500">Agent Code: {userData?.temp_id || "93930"}</p>
            </div>
            <div>
              <span className="inline-block mt-2 px-3 py-1 orange-primary text-xs font-medium rounded-full">
                KYC Pending
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
