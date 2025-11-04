import React from "react";
import { InputField } from "../components/InputField";
import { PasswordField } from "../components/PasswordField";
import { PrivacyCheckbox } from "../components/CheckBox";
import { SubmitButton } from "../components/SubmitButton";


export const RegisterForm = ({ formData, handleInputChange, showPassword, setShowPassword, handleRegister }) => (
    <div className="space-y-6">
        <InputField
            label="Username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            placeholder="Enter your username"
            icon={User}
        />
        <InputField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email"
            icon={Mail}
        />
        <PasswordField
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Enter your password"
            showPassword={showPassword}
            togglePassword={() => setShowPassword(!showPassword)}
        />
        <PrivacyCheckbox
            checked={formData.agreeToPrivacy}
            onChange={handleInputChange}
        />
        <SubmitButton onClick={handleRegister}>Create Account</SubmitButton>
    </div>
);