"use client";

import { useEffect, useState } from "react";
import {
  Upload,
  User,
  Camera,
  CreditCard,
  FileText,
  IdCard,
  FolderIcon,
  Building2,
  Info,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useGetProfileAgentQuery,
  useUpdateProfileMutation,
} from "../../redux/api/profileApi";
import {
  useUploadKycMutation,
  usePatchUploadKycMutation,
  useSubmitTrainingMutation,
} from "../../redux/api/agentApi";
import toast from "react-hot-toast";
import { getAllStates, getDistricts } from "india-state-district";

// Helper function to format filename: show first part and extension only
const formatFileName = (fileName, maxLength = 12) => {
  if (!fileName || fileName.length <= maxLength) return fileName;

  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex === -1) {
    return `${fileName.substring(0, maxLength - 3)}...`;
  }

  const extension = fileName.substring(lastDotIndex);
  const nameWithoutExt = fileName.substring(0, lastDotIndex);
  const maxNameLength = maxLength - extension.length - 3; // 3 for "..."

  if (nameWithoutExt.length <= maxNameLength) {
    return fileName;
  }

  return `${nameWithoutExt.substring(0, maxNameLength)}...${extension}`;
};

export default function AgentProfile() {
  const [marksheet, setMarksheet] = useState(null);
  const [passportPhoto, setPassportPhoto] = useState(null);
  const [marksheetNo, setMarksheetNo] = useState("");
  const [aadhaarFront, setAadhaarFront] = useState(null);
  const [aadhaarBack, setAadhaarBack] = useState(null);
  const [panCard, setPanCard] = useState(null);
  const [additionalDoc, setAdditionalDoc] = useState(null);
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [address, setAddress] = useState("");
  const [address2, setAddress2] = useState("");
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [errors, setErrors] = useState({});
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [selectedStateCode, setSelectedStateCode] = useState("");
  const draftKey = "agent-profile-draft";

  const router = useRouter();
  const {
    data: profileData,
    isLoading,
    error,
    refetch,
  } = useGetProfileAgentQuery();
  const [updateProfile, { isLoading: isSaving }] = useUpdateProfileMutation();
  const [uploadKyc, { isLoading: isUploading }] = useUploadKycMutation();
  const [patchUploadKyc, { isLoading: isPatchUploading }] = usePatchUploadKycMutation();
  const [submitTraining, { isLoading: isSubmittingTraining }] = useSubmitTrainingMutation();
  const existingAadhaarFront =
    profileData?.documents?.aadhaarCardFront ||
    profileData?.documents?.aadhaarFront;
  const existingAadhaarBack =
    profileData?.documents?.aadhaarCardBack ||
    profileData?.documents?.aadhaarBack;
  const existingPan = profileData?.documents?.panCard;
  const existingProfilePhoto =
    profilePhotoPreview ||
    profileData?.profilePhoto ||
    profileData?.documents?.profilePhoto ||
    profileData?.documents?.passportPhoto;
  const existingMarksheet =
    profileData?.marksheetUrl || profileData?.documents?.marksheet;

  // Load Indian states on component mount
  useEffect(() => {
    const indianStates = getAllStates();
    setStates(indianStates);
  }, []);

  // Load districts when state changes
  useEffect(() => {
    if (selectedStateCode && selectedStateCode !== "Select") {
      const stateDistricts = getDistricts(selectedStateCode);
      setDistricts(stateDistricts);
    } else {
      setDistricts([]);
      setDistrict("");
    }
  }, [selectedStateCode]);

  useEffect(() => {
    const savedDraft = localStorage.getItem(draftKey);
    const draft = savedDraft ? JSON.parse(savedDraft) : {};
    const pick = (draftVal, apiVal) => {
      const cleanedDraft =
        typeof draftVal === "string" ? draftVal.trim() : draftVal;
      if (cleanedDraft && cleanedDraft !== "undefined" && cleanedDraft !== "null") {
        return cleanedDraft;
      }
      if (apiVal) return apiVal;
      return "";
    };

    setFirstName(pick(draft.firstName, profileData?.firstName));
    setLastName(pick(draft.lastName, profileData?.lastName));
    setEmail(pick(draft.email, profileData?.email || profileData?.user?.email));
    setAadhaarNumber(pick(draft.aadhaarNumber, profileData?.aadhaarNumber));
    setPanNumber(pick(draft.panNumber, profileData?.panNumber));
    setAddress(pick(draft.address, profileData?.address));
    setAddress2(
      pick(draft.address2, profileData?.address2 || profileData?.address_line_2)
    );
    setPincode(
      pick(draft.pincode, profileData?.pincode || profileData?.postal_code)
    );
    setCity(pick(draft.city, profileData?.city));
    setDistrict(pick(draft.district, profileData?.district));
    const loadedState = pick(draft.state, profileData?.state);
    setState(loadedState);
    setMarksheetNo(pick(draft.marksheetNo, profileData?.marksheetNo || ""));

    // Set the state code when loading state from API/draft so districts can be fetched
    if (loadedState && loadedState !== "Select") {
      const stateObj = states.find(s => s.name === loadedState);
      if (stateObj) {
        setSelectedStateCode(stateObj.code);
      }
    }

    setProfilePhotoPreview(
      profileData?.profilePhoto || profileData?.documents?.profilePhoto || null
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileData]);

  // Auto-save textual fields (not files) for draft recovery
  useEffect(() => {
    const draft = {
      firstName,
      lastName,
      email,
      aadhaarNumber,
      panNumber,
      address,
      address2,
      pincode,
      city,
      district,
      state,
      marksheetNo,
    };
    localStorage.setItem(draftKey, JSON.stringify(draft));
  }, [firstName, lastName, email, aadhaarNumber, panNumber, address, address2, pincode, city, district, state, marksheetNo]);

  // Cleanup object URL when unmounting or replacing preview
  useEffect(() => {
    return () => {
      if (profilePhotoPreview && profilePhotoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(profilePhotoPreview);
      }
    };
  }, [profilePhotoPreview]);

  const handleSubmitProfile = async () => {
    let validationErrors = {};

    // 1️⃣ Name validation
    // if (!firstName || !lastName) {
    //   toast.error("Please fill in your name.");
    //   return;
    // }

    // 2️⃣ Address validation
    if (!address || !pincode) {
      toast.error("Please fill address and pincode.");
      return;
    }

    // 3️⃣ Aadhaar validation - exactly 12 digits
    if (!aadhaarNumber || aadhaarNumber.trim() === '') {
      validationErrors.aadhaarNumber = 'Aadhaar number is required.';
      toast.error('Please enter Aadhaar number');
      setErrors(validationErrors);
      return;
    }

    const plainAadhaar = aadhaarNumber.replace(/\D/g, '');
    if (plainAadhaar.length !== 12) {
      validationErrors.aadhaarNumber = 'Aadhaar number must be exactly 12 digits.';
      toast.error('Invalid Aadhaar Number — must be exactly 12 digits');
      setErrors(validationErrors);
      return;
    }

    // 4️⃣ PAN validation - 5 letters + 4 digits + 1 letter (e.g., ABCDE1234F)
    if (!panNumber || panNumber.trim() === '') {
      validationErrors.panNumber = 'PAN number is required.';
      toast.error('Please enter PAN number');
      setErrors(validationErrors);
      return;
    }

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(panNumber)) {
      validationErrors.panNumber = 'Invalid PAN format (e.g., ABCDE1234F).';
      toast.error('Invalid PAN format — must be 5 letters + 4 digits + 1 letter (e.g., ABCDE1234F)');
      setErrors(validationErrors);
      return;
    }

    const hasAadhaarFront = aadhaarFront || existingAadhaarFront;
    const hasAadhaarBack = aadhaarBack || existingAadhaarBack;
    const hasPan = panCard || existingPan;
    const hasPassport = passportPhoto || existingProfilePhoto;
    const hasMarksheet = marksheet || existingMarksheet;

    if (!hasAadhaarFront || !hasAadhaarBack || !hasPan || !hasPassport || !hasMarksheet) {
      toast.error("Please upload all required KYC documents.");
      return;
    }

    // 5️⃣ Marksheet validation for training API
    if (!marksheetNo || marksheetNo.trim() === "") {
      toast.error("Please enter marksheet registration number.");
      return;
    }

    // Clear errors if all validation passes
    setErrors({});

    try {
      // 1) Update basic profile
      const profileForm = new FormData();
      profileForm.append("firstName", firstName);
      profileForm.append("lastName", lastName);
      // Use email from profileData if state email is empty
      const emailToSubmit = email || profileData?.email || profileData?.user?.email || "";
      profileForm.append("email", emailToSubmit);
      profileForm.append("address", address);
      if (address2) profileForm.append("address2", address2);
      profileForm.append("pincode", pincode);
      profileForm.append("city", city);
      profileForm.append("district", district);
      profileForm.append("state", state);
      if (profilePhotoFile) {
        profileForm.append("profilePhoto", profilePhotoFile);
      }
      await updateProfile(profileForm).unwrap();

      // 2) Upload KYC documents
      const fd = new FormData();
      fd.append("aadhaarNumber", aadhaarNumber);
      fd.append("panNumber", panNumber);
      if (marksheetNo) fd.append("marksheetNo", marksheetNo);
      if (aadhaarFront) fd.append("aadhaarFront", aadhaarFront);
      if (aadhaarBack) fd.append("aadhaarBack", aadhaarBack);
      if (panCard) fd.append("panCard", panCard);
      if (marksheet) fd.append("marksheet", marksheet);
      if (passportPhoto) fd.append("passportPhoto", passportPhoto);
      if (additionalDoc) {
        fd.append("additionalDocument", additionalDoc);
      }
      // Use PATCH when nothing new to upload, otherwise POST with files
      const hasNewUploads =
        aadhaarFront ||
        aadhaarBack ||
        panCard ||
        marksheet ||
        passportPhoto ||
        additionalDoc;
      const hasExistingDocs =
        existingProfilePhoto ||
        existingPan ||
        existingAadhaarFront ||
        existingAadhaarBack ||
        existingMarksheet;

      if (hasNewUploads) {
        await uploadKyc(fd).unwrap();
      } else {
        // fall back to PATCH to re-submit existing doc URLs when nothing new
        if (hasExistingDocs) {
          const payload = {
            panNumber,
            aadhaarNumber,
            kycStatus: "PENDING",
            documents: {
              profilePhoto: existingProfilePhoto || undefined,
              panCard: existingPan || undefined,
              aadhaarCardFront: existingAadhaarFront || undefined,
              aadhaarCardBack: existingAadhaarBack || undefined,
              marksheet: existingMarksheet || undefined,
            },
          };
          await patchUploadKyc(payload).unwrap();
        } else {
          // No new uploads and no existing docs; still attempt POST to enforce validation
          await uploadKyc(fd).unwrap();
        }
      }

      // 3) Submit training material (marksheet)
      const trainingForm = new FormData();
      trainingForm.append("educationLevel", ""); // Send empty string as required by API
      trainingForm.append("marksheetRegistrationNo", marksheetNo);
      if (marksheet) {
        trainingForm.append("marksheet", marksheet);
      }

      const trainingResponse = await submitTraining(trainingForm).unwrap();
      console.log("Training submission response:", trainingResponse);

      localStorage.removeItem(draftKey);
      toast.success("All documents and training material submitted successfully!");
      router.push("/verification-details");
    } catch (err) {
      console.error("Failed to save profile", err);
      toast.error("Could not complete submission. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 mt-4">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    console.error("Profile loading error:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));

    // If unauthorized, redirect to login
    if (error?.status === 401 || error?.status === 403) {
      router.push("/");
      return null;
    }

    // Check if it's a network error
    if (error?.status === 'FETCH_ERROR' || error?.error) {
      return (
        <div className="p-6 mt-4">
          <p className="text-red-500 mb-2">Network Error</p>
          <p className="text-sm text-gray-600 mb-3">
            Unable to connect to the server. Please check your internet connection and try again.
          </p>
          <button
            onClick={() => refetch()}
            className="px-3 py-2 bg-[#2D1E63] text-white rounded-md text-sm hover:bg-[#1f1444] transition"
          >
            Retry
          </button>
        </div>
      );
    }

    return (
      <div className="p-6 mt-4">
        <p className="text-red-500 mb-2">Failed to load profile.</p>
        <p className="text-sm text-gray-600 mb-3">
          {error?.data?.message || error?.message || "Please check your connection and try again."}
        </p>
        <button
          onClick={() => refetch()}
          className="px-3 py-2 bg-[#2D1E63] text-white rounded-md text-sm hover:bg-[#1f1444] transition"
        >
          Retry
        </button>
      </div>
    );
  }

  const fullName =
    `${profileData?.firstName || ""} ${profileData?.lastName || ""}`.trim() ||
    "—";
  const agentCode = profileData?.agentId || profileData?.temp_id || "—";
  const mobile =
    profileData?.mobile ||
    profileData?.phone ||
    profileData?.user?.mobile ||
    "—";
  const displayEmail =
    profileData?.email || profileData?.user?.email || email || "—";
  const manager = profileData?.referredByRmName || "Not assigned yet";
  const referredBy =
    profileData?.referredBy || profileData?.referredByRmName || "—";
  const referredByTemp = profileData?.referredBy || profileData?.referredByRmName || "N/A";
  const referredById = profileData?.referredById || profileData?.referredByCode || profileData?.agentId || "";
  const avatarSrc =
    profilePhotoPreview ||
    profileData?.profilePhoto ||
    profileData?.documents?.profilePhoto;
  const kycStatus = profileData?.kycStatus || "PENDING";

  return (
    <div className="p-6 mt-8">

      <h2 className="text-xl font-regular text-gray-800 mb-6">Agent Profile</h2>

      {/* =============================== */}
      {/* CARD 1: PROFILE HEADER          */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6">

        {/* Profile section */}
        <div className="flex items-center justify-between pb-6 border-b">
          <div className="flex items-center gap-4">
            <div className="relative">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt="Profile"
                  className="w-16 h-16 rounded-full object-cover border"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                  <User size={30} className="text-gray-600" />
                </div>
              )}
              <label className="absolute bottom-0 right-0 w-6 h-6 bg-white border rounded-full flex items-center justify-center shadow cursor-pointer">
                <span className="text-gray-500 text-xs">✎</span>
                <input
                  type="file"
                  className="hidden"
                  accept=".jpg,.jpeg,.png"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    if (profilePhotoPreview && profilePhotoPreview.startsWith("blob:")) {
                      URL.revokeObjectURL(profilePhotoPreview);
                    }
                    setProfilePhotoFile(file);
                    setProfilePhotoPreview(file ? URL.createObjectURL(file) : (profileData?.profilePhoto || profileData?.documents?.profilePhoto || null));
                  }}
                />
              </label>
            </div>

            <div>
              <h3 className="text-[18px] font-semibold text-[#1A1A1A] leading-tight">
                {fullName}
              </h3>
              <p className="text-[13px] text-[#6B7280]">
                Agent Code: {agentCode}
              </p>

              <span className="px-3 py-[3px] text-[11px] bg-[#FEECDC] text-[#EA580C] rounded-full inline-block mt-2 font-medium">
                KYC {kycStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">

          <InfoBlock label="Mobile No." value={mobile} />
          <EmailInfoBlock label="Email" value={displayEmail} />

          <div className="flex items-center gap-1">
            <div>
              <p className="text-[13px] text-[#6B7280] mb-1">Manager Name</p>
              <p className="text-[14px] text-[#6B7280]">{manager}</p>
            </div>
            {/* <Info size={18} className="text-gray-400 mt-4 cursor-help" /> */}
          </div>

          <InfoBlock label="Referred By" value={referredBy} />

        </div>
      </div>

      {/* =============================== */}
      {/* CARD 2: ADDRESS SECTION         */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6 text-gray-600">

        <SectionTitle title="Address" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Address 1"
            placeholder="Enter address 1"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <Input
            label="Address 2"
            placeholder="Enter address 2"
            value={address2}
            onChange={(e) => setAddress2(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <Input
            label="Pincode"
            placeholder="eg: 151201"
            required
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          />
          <Input
            label="City"
            placeholder="Enter city name"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Select
            label="State"
            options={["Select", ...states.map(s => s.name)]}
            required
            value={state}
            onChange={(e) => {
              const selectedStateName = e.target.value;
              setState(selectedStateName);
              const stateObj = states.find(s => s.name === selectedStateName);
              if (stateObj) {
                setSelectedStateCode(stateObj.code);
              } else {
                setSelectedStateCode("");
              }
            }}
          />
          <Select
            label="District"
            options={["Select", ...districts]}
            required
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            disabled={!selectedStateCode || selectedStateCode === "Select"}
          />
        </div>

      </div>

      {/* =============================== */}
      {/* CARD 3: DOCUMENT UPLOAD         */}
      {/* =============================== */}
     <div className="bg-white shadow-sm rounded-xl p-6 mb-6">

  <SectionTitle title="Document Upload for KYC" />

  {/* Marksheet & Passport */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">

    {/* Marksheet Wrapper */}
    <div className="flex flex-col">
      <div className="border border-gray-300 rounded-xl p-4 h-[140px] flex flex-col">
        <div className="flex items-start gap-3 mb-4">
          <FileText size={22} className="text-gray-700" />

          <div>
            <p className="font-medium text-gray-800 text-sm flex items-center gap-1">
              Marksheet <span className="text-red-500">*</span>
            </p>
            <p className="text-[11px] text-gray-500">
              IRDAI mandates that minimum SSC (10th) level of education is required to become a POSP.
            </p>
          </div>
        </div>

        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-2 focus-within:border-black">
          <input
            className="flex-1 px-3 py-2 text-sm text-gray-700 outline-none"
            placeholder="Marksheet Reg. No. (Max 20 chars)"
            value={marksheetNo}
            onChange={(e) => {
              const value = e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 20);
              setMarksheetNo(value);
            }}
            maxLength={20}
          />

          {/* <button className="px-2.5 py-1 bg-[#2D1E63]/10 text-[#2D1E63] border rounded-md text-xs">
            Digi Locker
          </button> */}

          <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1 mr-0.5">
            Upload <Upload size={14} />
            <input
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setMarksheet(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        {/* Character counter for marksheet number - only show when typing (not at 0 or 20) */}
        {marksheetNo && marksheetNo.length > 0 && marksheetNo.length < 20 && (
          <p className="text-xs text-gray-500 mt-1">
            {marksheetNo.length}/20 characters
          </p>
        )}
      </div>

      {/* Show uploaded file OUTSIDE border */}
      {marksheet && (
        <div className="mt-2 flex items-center gap-2 bg-gray-100 px-2 rounded-lg w-[154px] h-[28px] cursor-pointer hover:bg-gray-200 transition">
          <span
            className="text-xs text-gray-700 flex-1 truncate"
            title={marksheet.name}
            onClick={() => window.open(URL.createObjectURL(marksheet), '_blank')}
          >
            {formatFileName(marksheet.name, 15)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMarksheet(null);
            }}
            className="text-gray-500 hover:text-red-500 text-xs font-bold flex-shrink-0"
            title="Remove file"
          >
            ✕
          </button>
        </div>
      )}
    </div>

    {/* Passport Photo Wrapper */}
    <div className="flex flex-col">
      <div className="border border-gray-300 rounded-xl p-4 h-[140px] flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <Camera size={18} className="text-gray-700" />
          <p className="text-sm font-medium text-gray-700 flex gap-1">
            Upload Passport size Photo <span className="text-red-500">*</span>
          </p>
        </div>

        <div className="flex justify-end">
          <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1">
            Upload <Upload size={14} />
            <input
              type="file"
              className="hidden"
              accept=".jpg,.jpeg,.png"
              onChange={(e) => setPassportPhoto(e.target.files?.[0] || null)}
            />
          </label>
        </div>
      </div>

      {/* Show uploaded file OUTSIDE border */}
      {passportPhoto && (
        <div className="mt-2 flex items-center gap-2 bg-gray-100 px-2 rounded-lg w-[154px] h-[28px] cursor-pointer hover:bg-gray-200 transition">
          <span
            className="text-xs text-gray-700 flex-1 truncate"
            title={passportPhoto.name}
            onClick={() => window.open(URL.createObjectURL(passportPhoto), '_blank')}
          >
            {formatFileName(passportPhoto.name, 15)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setPassportPhoto(null);
            }}
            className="text-gray-500 hover:text-red-500 text-xs font-bold flex-shrink-0"
            title="Remove file"
          >
            ✕
          </button>
        </div>
      )}
    </div>

  </div>

  {/* Aadhaar + PAN */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 items-stretch">

    {/* Aadhaar Wrapper */}
    <div className="flex flex-col">
      <div className="border border-gray-300 rounded-xl p-4 h-[175px]">

        <p className="font-medium text-gray-800 flex gap-2">
          <IdCard size={18} /> Aadhaar Card <span className="text-red-500">*</span>
        </p>
        <p className="text-xs text-gray-500 mb-2">Upload both sides</p>

        {/* Aadhaar Front */}
        <div className="flex items-center border border-gray-300 rounded-lg mb-3 overflow-hidden focus-within:border-2 focus-within:border-black">
          <input
            className="flex-1 px-3 py-2 text-sm text-gray-600 outline-none"
            placeholder="Enter Aadhaar No. (12 digits)"
            value={aadhaarNumber}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 12);
              setAadhaarNumber(value);
              if (value.length > 0 && value.length < 12) {
                setErrors((prev) => ({ ...prev, aadhaarNumber: 'Aadhaar must be exactly 12 digits.' }));
              } else {
                setErrors((prev) => ({ ...prev, aadhaarNumber: '' }));
              }
            }}
            maxLength={12}
          />

          {/* <button className="px-2.5 py-1 bg-[#2D1E63]/10 text-[#2D1E63] border rounded-md text-xs">
            Digi Locker
          </button> */}

          <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1 mr-0.5">
            Upload Front <Upload size={14} />
            <input
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setAadhaarFront(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        {/* Aadhaar Back */}
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-2 focus-within:border-black">
          <input
            className="flex-1 px-3 py-2 text-sm text-gray-600 outline-none"
            placeholder="Enter Aadhaar No. (12 digits)"
            value={aadhaarNumber}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 12);
              setAadhaarNumber(value);
              if (value.length > 0 && value.length < 12) {
                setErrors((prev) => ({ ...prev, aadhaarNumber: 'Aadhaar must be exactly 12 digits.' }));
              } else {
                setErrors((prev) => ({ ...prev, aadhaarNumber: '' }));
              }
            }}
            maxLength={12}
          />

          {/* <button className="px-2.5 py-1 bg-[#2D1E63]/10 text-[#2D1E63] border rounded-md text-xs">
            Digi Locker
          </button> */}

          <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1 mr-0.5">
            Upload Back <Upload size={14} />
            <input
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setAadhaarBack(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        {/* Error and character counter for Aadhaar */}
        {errors.aadhaarNumber && (
          <p className="text-xs text-red-500 mt-2">{errors.aadhaarNumber}</p>
        )}
        {!errors.aadhaarNumber && aadhaarNumber && aadhaarNumber.length < 12 && (
          <p className="text-xs text-gray-500 mt-2">
            {aadhaarNumber.length}/12 digits
          </p>
        )}
      </div>

      {/* Show uploaded files OUTSIDE border - Front and Back side by side */}
      {(aadhaarFront || aadhaarBack) && (
        <div className="flex gap-2 mt-2">
        {aadhaarFront && (
          <div className="flex items-center gap-2 bg-gray-100 px-2 rounded-lg w-[154px] h-[28px] cursor-pointer hover:bg-gray-200 transition">
            <span
              className="text-xs text-gray-700 flex-1 truncate"
              title={aadhaarFront.name}
              onClick={() => window.open(URL.createObjectURL(aadhaarFront), '_blank')}
            >
              {formatFileName(aadhaarFront.name, 12)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setAadhaarFront(null);
              }}
              className="text-gray-500 hover:text-red-500 text-xs font-bold flex-shrink-0"
              title="Remove file"
            >
              ✕
            </button>
          </div>
        )}

        {aadhaarBack && (
          <div className="flex items-center gap-2 bg-gray-100 px-2 rounded-lg w-[154px] h-[28px] cursor-pointer hover:bg-gray-200 transition">
            <span
              className="text-xs text-gray-700 flex-1 truncate"
              title={aadhaarBack.name}
              onClick={() => window.open(URL.createObjectURL(aadhaarBack), '_blank')}
            >
              {formatFileName(aadhaarBack.name, 12)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setAadhaarBack(null);
              }}
              className="text-gray-500 hover:text-red-500 text-xs font-bold flex-shrink-0"
              title="Remove file"
            >
              ✕
            </button>
          </div>
        )}
        </div>
      )}
    </div>

    {/* PAN Card Wrapper */}
    <div className="flex flex-col">
      <div className="border border-gray-300 rounded-xl p-4 text-gray-600 h-[175px]">
        <p className="font-medium text-gray-700 mb-2 flex gap-2">
          <CreditCard size={16} /> PAN Card <span className="text-red-500">*</span>
        </p>

        <input
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-2 mt-4"
          placeholder="Name"
          value={`${firstName} ${lastName}`.trim()}
          onChange={(e) => {
            const [first = "", ...rest] = e.target.value.split(" ");
            setFirstName(first);
            setLastName(rest.join(" "));
          }}
        />

        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:border-2 focus-within:border-black">
          <input
            className="flex-1 px-3 py-2 text-sm outline-none"
            placeholder="PAN No. (e.g., ABCDE1234F)"
            value={panNumber}
            onChange={(e) => {
              const value = e.target.value
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, "")
                .slice(0, 10);
              setPanNumber(value);

              if (value.length > 0 && value.length < 10) {
                setErrors((prev) => ({ ...prev, panNumber: 'PAN number should be 10 characters.' }));
              } else if (value.length === 10 && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) {
                setErrors((prev) => ({ ...prev, panNumber: 'Invalid PAN format (e.g., ABCDE1234F).' }));
              } else {
                setErrors((prev) => ({ ...prev, panNumber: '' }));
              }
            }}
            maxLength={10}
          />

          {/* <button className="px-2.5 py-1 bg-[#2D1E63]/10 text-[#2D1E63] border rounded-md text-xs">
            Digi Locker
          </button> */}

          <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1 mr-0.5">
            Upload <Upload size={14} />
            <input
              type="file"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setPanCard(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        {/* Error and character counter for PAN */}
        {errors.panNumber && (
          <p className="text-xs text-red-500 mt-2">{errors.panNumber}</p>
        )}
        {!errors.panNumber && panNumber && panNumber.length < 10 && (
          <p className="text-xs text-gray-500 mt-2">
            {panNumber.length}/10 characters (Format: 5 letters + 4 digits + 1 letter)
          </p>
        )}
      </div>

      {/* Show uploaded file OUTSIDE border */}
      {panCard && (
        <div className="flex gap-2 mt-2">
          <div className="flex items-center gap-2 bg-gray-100 px-2 rounded-lg w-[154px] h-[28px] cursor-pointer hover:bg-gray-200 transition">
            <span
              className="text-xs text-gray-700 flex-1 truncate"
              title={panCard.name}
              onClick={() => window.open(URL.createObjectURL(panCard), '_blank')}
            >
              {formatFileName(panCard.name, 15)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPanCard(null);
              }}
              className="text-gray-500 hover:text-red-500 text-xs font-bold flex-shrink-0"
              title="Remove file"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  </div>

  {/* Additional Documents */}
  <div className="flex flex-col mt-4">
    <div className="border rounded-lg w-full flex justify-between px-4 py-3 bg-white">
      <div className="flex items-center gap-2">
        <FolderIcon size={18} className="text-gray-600" />
        <p className="text-sm text-gray-700">Additional Documents</p>
      </div>

      <label className="cursor-pointer bg-[#2D1E63] text-white text-xs px-4 py-2 rounded-lg flex gap-1">
        Upload <Upload size={14} />
        <input
          type="file"
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => setAdditionalDoc(e.target.files?.[0] || null)}
        />
      </label>
    </div>

    {/* Show uploaded file OUTSIDE border */}
    {additionalDoc && (
      <div className="flex gap-2 mt-2">
        <div className="flex items-center gap-2 bg-gray-100 px-2 rounded-lg w-[154px] h-[28px] cursor-pointer hover:bg-gray-200 transition">
          <span
            className="text-xs text-gray-700 flex-1 truncate"
            title={additionalDoc.name}
            onClick={() => window.open(URL.createObjectURL(additionalDoc), '_blank')}
          >
            {formatFileName(additionalDoc.name, 15)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setAdditionalDoc(null);
            }}
            className="text-gray-500 hover:text-red-500 text-xs font-bold flex-shrink-0"
            title="Remove file"
          >
            ✕
          </button>
        </div>
      </div>
    )}
  </div>

</div>


      {/* =============================== */}
      {/* CARD 4: BANK DETAILS + REFERRED */}
      {/* =============================== */}
      <div className="bg-white shadow-sm rounded-xl p-6 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Bank Details */}
          <div>
            <SectionTitle title="Bank Details" />

            <div className="bg-gray-50 border rounded-xl p-5 flex justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <Building2 size={20} className="text-gray-700" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {profileData?.bankName || "Bank Name"} <span className="text-red-500">*</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    {profileData?.accountNumber
                      ? `XXXXX${profileData.accountNumber.slice(-4)}`
                      : "Account Number"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => router.push(
                  profileData?.bankName && profileData?.accountNumber
                    ? "/add-bank-details?edit=true"
                    : "/add-bank-details"
                )}
                className="px-4 py-1 bg-[#EAE6FF] text-[#5A4AE3] text-sm rounded-full"
              >
                {profileData?.bankName && profileData?.accountNumber ? "Edit" : "Add"}
              </button>
            </div>
          </div>

          {/* Referred By */}
          <div>
            <div className="flex items-center justify-between">
              <SectionTitle title="Referred by" />
              <span className="text-xs text-gray-400">T&C</span>
            </div>

              <div className="bg-gray-50 border rounded-xl p-5 flex justify-between mt-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <User size={20} className="text-gray-700" />
                  </div>
                  <p className="text-sm font-medium text-gray-800">
                    {referredByTemp}{" "}
                    {referredById && (
                      <span className="text-[#9A9A6A]">({referredById})</span>
                    )}
                  </p>
                </div>

                <button className="px-4 py-1 bg-gray-200 text-gray-600 text-sm rounded-full">
                  Share
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* =============================== */}
      {/* SUBMIT BUTTON (BOTTOM)          */}
      {/* =============================== */}
      <div className="w-full flex justify-center mt-8">
        <button
          onClick={handleSubmitProfile}
          className="bg-[#2D1E63] text-white px-6 py-3 rounded-lg text-sm flex items-center gap-2 disabled:opacity-60"
          disabled={isSaving || isUploading || isPatchUploading}
        >
          {isSaving || isUploading || isPatchUploading
            ? "Submitting..."
            : "Submit Documents →"}
        </button>
      </div>
    </div>
  );
}

/* -------------------- SMALL COMPONENTS -------------------- */

const InfoBlock = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-500">{label}</p>
    <p className="font-medium text-gray-800">{value}</p>
  </div>
);

const EmailInfoBlock = ({ label, value }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  // Extract the first part of email before @
  const truncatedEmail = value && value.includes('@')
    ? value.split('@')[0] + '...'
    : value;

  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <div className="relative">
        <div
          className="font-medium text-gray-800"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          {truncatedEmail}
        </div>

        {/* Tooltip - appears below */}
        {showTooltip && (
          <div className="absolute z-10 bg-gray-800 text-white text-xs rounded py-1 px-2 top-full left-0 mt-1 whitespace-nowrap">
            {value}
            <div className="absolute bottom-full left-4 -mb-1">
              <div className="border-4 border-transparent border-b-gray-800"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SectionTitle = ({ title }) => (
  <h3 className="text-md text-gray-800 font-semibold mb-3">{title}</h3>
);

const Input = ({ label, placeholder, required, value, onChange }) => (
  <div>
    <label className="text-sm text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </div>
);

const Select = ({ label, options, required, value, onChange, disabled }) => (
  <div>
    <label className="text-sm text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <select
      className="w-full mt-1 border border-gray-300 rounded-lg px-3 py-2 text-sm disabled:bg-gray-100 disabled:cursor-not-allowed p-6"
      value={value}
      onChange={onChange}
      disabled={disabled}
    >
      {options.map((o, i) => (
        <option key={i} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);
