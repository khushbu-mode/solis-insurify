'use client';

import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, ChevronDown, ChevronUp } from 'lucide-react';
import { Calendar } from 'lucide-react';


export const CustomFilePicker = ({
  label = "Upload File",
  accept,
  maxSize,
  onChange,
  name,
  file,
  defaultUrl,
}) => {
  return (
    <div className="">
      <label className="flex items-center w-full border border-gray-300 whitespace-nowrap rounded-md cursor-pointer overflow-hidden hover:border-gray-400">
        <div className="bg-gray-400 text-white px-4 py-3 flex items-center gap-2">
          <UploadCloud size={16} />
          <span className="text-sm font-medium">Choose file</span>
        </div>

        <div className="px-4 text-sm text-gray-700 py-3 w-full whitespace-nowrap overflow-hidden text-ellipsis">
          {!file && !defaultUrl ? (
            <>
              {label}
              {(accept || maxSize) && (
                <span className="text-xs text-gray-500 ml-1">
                  ({accept ? accept : ''}{accept && maxSize ? '/' : ''}{maxSize ? `${maxSize} Max` : ''})
                </span>
              )}
            </>
          ) : defaultUrl ? (
            <a
              href={defaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 text-sm underline"
            >
              View
            </a>
          ) : (
            <span className="text-xs text-gray-600 truncate">{file.name}</span>
          )}
        </div>

        <input
          type="file"
          accept={accept}
          name={name}
          onChange={onChange}
          className="hidden"
        />
      </label>
    </div>
  );
};



export const CustomTextInput = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="block mb-1 text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-4 py-3 border border-gray-300 rounded-md text-sm
          ${disabled
            ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
            : 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
          }`}
      />
    </div>
  );
};



export const CustomDropdown = ({
  label,
  options = [],
  value,
  onChange,
  name,
  placeholder = 'Select',
  required = false
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="w-full relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 text-left border border-gray-300 rounded-md bg-white text-sm cursor-pointer flex justify-between items-center focus:outline-none"
      >
        <span className={value ? 'text-gray-900' : 'text-gray-400'}>
          {value || placeholder}
        </span>
        {open ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md py-1 text-sm border border-gray-200">
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => {
                onChange({ target: { name, value: option } });
                setOpen(false);
              }}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const CustomDatePicker = ({
  label,
  name,
  value,
  onChange,
  required = false,
  disabled = false,
}) => {
  const inputRef = useRef(null);

  const handleClick = () => {
    if (inputRef.current && !disabled) {
      inputRef.current.showPicker?.();
      inputRef.current.focus();
    }
  };

  return (
    <div className="mb-4 w-full">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}

      <div
        className={`relative rounded-md border border-gray-300 bg-white ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''
          }`}
        onClick={handleClick}
      >
        {/* Left calendar icon */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
          <Calendar size={16} />
        </div>

        <input
          ref={inputRef}
          type="date"
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`pl-10 pr-3 py-2 w-full text-sm text-gray-800 rounded-md focus:outline-none ${disabled ? 'bg-gray-100' : 'bg-white'
            }`}
        />
      </div>
    </div>
  );
};

export const CustomCheckbox = ({ label, checked, onChange }) => {
  return (
    <label className="inline-flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 border-gray-300 rounded-sm text-blue-600 focus:ring-blue-500"
      />
      <span>{label}</span>
    </label>
  );
};


export const CustomAutocompleteInput = ({ label, name, value, onChange, options = [] }) => {
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef(null);

  const handleInputChange = (e) => {
    const val = e.target.value;
    onChange(e);
    if (val.trim() === '') {
      setFilteredOptions([]);
      setShowDropdown(false);
    } else {
      const filtered = options.filter((opt) =>
        opt.toLowerCase().includes(val.toLowerCase())
      );
      setFilteredOptions(filtered);
      setShowDropdown(true);
    }
  };

  const handleSelect = (option) => {
    onChange({ target: { name, value: option } });
    setFilteredOptions([]);
    setShowDropdown(false);
  };

  return (
    <div className="relative w-full mb-2" ref={containerRef}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        type="text"
        name={name}
        value={value}
        onChange={handleInputChange}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
        placeholder="Eg. DL01-Delhi"
        autoComplete="off"
      />
      {showDropdown && filteredOptions.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-sm max-h-40 overflow-y-auto text-sm">
          {filteredOptions.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};


export const CustomRadioGroup = ({ label, name, options = [], value, onChange }) => {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="flex gap-6 mt-1">
        {options.map((option) => (
          <label
            key={option}
            className={`flex items-center gap-2 text-sm cursor-pointer ${value === option ? 'text-gray-900' : 'text-gray-600'
              }`}
          >
            <div
              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${value === option ? 'border-orange-500' : 'border-gray-400'
                }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${value === option ? 'bg-orange-500' : 'bg-transparent'
                  }`}
              />
            </div>
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              className="hidden"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
};




