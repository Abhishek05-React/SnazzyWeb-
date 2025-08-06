import { useState } from "react";

const Input = ({ info }) => {
  const { label, type, name } = info;
  const [isInputFocused, setIsInputFocused] = useState(false);
  return (
    <div className="form-filed relative flex-1">
      <input
        type={type}
        name={name}
        required
        onFocus={() => setIsInputFocused(true)}
        onBlur={() => setIsInputFocused(false)}
        className="relative h-14 w-full rounded  border border-[#edeff2] bg-white px-4 pt-5 text-base text-text outline-btn-primary-bg"
      />
      <label
        htmlFor="first_name"
        className={`group-hover:  pointer-events-none absolute left-[14px] top-1/2 z-40 translate-y-[-50%]  text-[#a7abb6]  transition-all duration-100 ease-linear 
                        ${
                          isInputFocused ? "translate-y-[-100%] scale-90" : ""
                        }`}
      >
        {label}
        <span className="pointer-events-none text-lg text-[#a7abb6]">*</span>
      </label>
    </div>
  );
};

export default Input;
