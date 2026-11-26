import { useState, forwardRef } from "react";

interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>(
  ({ label, name, ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <label
          htmlFor={name}
          style={{
            fontSize: "14px",
            fontWeight: 500,
            color: focused ? "dodgerblue" : "#555",
            transition: "color 0.2s ease",
          }}
        >
          {label}
        </label>
        <input
          id={name}
          name={name}
          ref={ref} // penting buat react-hook-form
          {...props} // spread biar register masuk
          style={focused ? { ...baseInput, ...focusStyle } : baseInput}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </div>
    );
  }
);

CustomInput.displayName = "CustomInput"; // penting biar ga warning di React devtools
export default CustomInput;

/* === Styles === */
const baseInput: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "14px",
  background: "#f9f9f9",
  outline: "none",
  transition: "all 0.2s ease",
  width: "100%",
  boxSizing: "border-box",
  color: "#8f8f8fff",
};

const focusStyle: React.CSSProperties = {
  borderColor: "#1e90ff",
  boxShadow: "0 0 6px rgba(30,144,255,0.4)",
  background: "#fff",
};
