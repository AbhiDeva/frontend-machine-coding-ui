import React from 'react';
import { InputField } from '../components/InputField';
import { PasswordField } from '../components/PasswordField';
import { SubmitButton } from '../components/SubmitButton';
import { Mail } from 'lucide-react';

export const LoginForm = ({ formData, handleInputChange, showPassword, setShowPassword, handleLogin }) => (
    <div className="space-y-6">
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
        <SubmitButton onClick={handleLogin}>Sign In</SubmitButton>
    </div>
);