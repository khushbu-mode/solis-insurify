import { useRouter } from 'next/navigation';

const KycAlert = () => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push('/agent/kyc')}
      className="mb-4 px-4 py-3 rounded bg-[#FFFECB] text-[#E0AF12] border border-[#E0AF12] flex items-center justify-between"
      role="alert"
    >
      <span>KYC Under Process</span>
      <button
        className="ml-4 text-lg font-bold focus:outline-none"
        onClick={(e) => {
          e.stopPropagation();
          router.push('/kyc');
        }}
        aria-label="Close"
      >
        &times;
      </button>
    </div>
  );
};

export default KycAlert;
