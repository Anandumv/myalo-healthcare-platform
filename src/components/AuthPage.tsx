import React, { useState } from 'react';
import { Mail, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import Button from './Button';
import Logo from './Logo';

interface AuthPageProps {
  screeningData?: any;
}

const AuthPage: React.FC<AuthPageProps> = ({ screeningData }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone' | 'phone_signup'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    firstName: '',
    lastName: '',
    verificationCode: ''
  });
  const [codeSent, setCodeSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSendCode = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setCodeSent(true);
    setIsLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Here you would handle the actual authentication
    console.log('Auth data:', formData);
    console.log('Screening data:', screeningData);
    
    setIsLoading(false);
    // Redirect to dashboard
    window.location.href = '/dashboard';
  };

  const handleGoogleAuth = () => {
    // Handle Google authentication
    console.log('Google auth initiated');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 pt-24">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-white px-6 py-6 text-center border-b border-gray-200">
            <div className="mb-6 flex justify-center items-center">
              <Logo height={50} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold gradient-text mb-4">
              {isSignUp ? 'Create Your Account' : 'Welcome Back!'}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {isSignUp 
                ? 'Complete your registration to access your personalized care plan'
                : 'Sign in to continue your mental wellness journey'
              }
            </p>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-8 space-y-6">
            {!isSignUp && (
              <div className="text-center">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Hi, Welcome!</h2>
                <p className="text-gray-600 text-sm sm:text-base">Choose your preferred sign-in method</p>
              </div>
            )}

            {/* Login Method Selection (Sign In Only) */}
            {!isSignUp && (
              <div className="grid grid-cols-2 gap-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setLoginMethod('email')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                    loginMethod === 'email'
                      ? 'bg-white text-accent-500 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Mail size={16} className="inline mr-2" />
                  Email
                </button>
                <button
                  onClick={() => setLoginMethod('phone')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                    loginMethod === 'phone'
                      ? 'bg-white text-accent-500 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Phone size={16} className="inline mr-2" />
                  Phone
                </button>
              </div>
            )}

            {/* Sign Up Method Selection */}
            {isSignUp && (
              <div>
                <p className="text-gray-600 text-xs sm:text-sm mb-3">Choose your preferred registration method:</p>
                <div className="grid grid-cols-2 gap-2 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setLoginMethod('email')}
                    className={`py-2 px-4 rounded-md text-sm font-medium transition-all ${
                      loginMethod === 'email'
                        ? 'bg-white text-accent-500 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <Mail size={16} className="inline mr-2" />
                    Email
                  </button>
                  <button
                    onClick={() => setLoginMethod('phone_signup')}
                    className={`py-2 px-4 rounded-md text-sm font-medium transition-all ${
                      loginMethod === 'phone_signup'
                        ? 'bg-white text-accent-500 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <Phone size={16} className="inline mr-2" />
                    Phone
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Sign Up Fields */}
              {isSignUp && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                        placeholder="First name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                        placeholder="Last name"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Email Fields */}
              {((isSignUp && loginMethod === 'email') || (!isSignUp && loginMethod === 'email')) && (
                <>
                  <div>
                    <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="w-full px-3 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                        placeholder="Enter your password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  {isSignUp && (
                    <div>
                      <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                        Confirm Password *
                      </label>
                      <input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                        placeholder="Confirm your password"
                        required
                      />
                    </div>
                  )}
                </>
              )}

              {/* Phone Fields */}
              {((isSignUp && loginMethod === 'phone_signup') || (!isSignUp && loginMethod === 'phone')) && (
                <>
                  <div>
                    <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>

                  {!codeSent ? (
                    <Button
                      type="button"
                      onClick={handleSendCode}
                      disabled={!formData.phone || isLoading}
                      className="w-full justify-center"
                      variant="outline"
                    >
                      {isLoading ? 'Sending...' : 'Send Code'}
                    </Button>
                  ) : (
                    <div>
                      <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                        Verification Code *
                      </label>
                      <input
                        type="text"
                        value={formData.verificationCode}
                        onChange={(e) => handleInputChange('verificationCode', e.target.value)}
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                        placeholder="Enter 6-digit code"
                        maxLength={6}
                        required
                      />
                      <div className="flex justify-between items-center mt-2">
                        <button
                          type="button"
                          onClick={handleSendCode}
                          className="text-accent-500 text-sm hover:underline"
                        >
                          Resend code
                        </button>
                        <span className="text-xs text-gray-500">
                          Code sent to {formData.phone}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Password for phone signup */}
                  {isSignUp && loginMethod === 'phone_signup' && codeSent && (
                    <>
                      <div>
                        <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                          Create Password *
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className="w-full px-3 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                            placeholder="Create a secure password"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-gray-700 text-xs sm:text-sm font-medium mb-2">
                          Confirm Password *
                        </label>
                        <input
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 text-sm"
                          placeholder="Confirm your password"
                          required
                        />
                      </div>
                    </>
                  )}
                </>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading || (loginMethod.includes('phone') && !codeSent)}
                className="w-full justify-center"
                size="lg"
              >
                {isLoading ? 'Processing...' : isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
            </form>

            {/* Google Auth */}
            <div>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">or</span>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleGoogleAuth}
                variant="outline"
                className="w-full justify-center mt-4"
                size="lg"
              >
                <img
                  src="https://developers.google.com/identity/images/g-logo.png"
                  alt="Google"
                  className="w-5 h-5 mr-2"
                />
                Continue with Google
              </Button>
            </div>

            {/* Toggle Sign In/Sign Up */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-accent-500 hover:underline text-sm"
              >
                {isSignUp 
                  ? 'Already have an account? Sign in' 
                  : "Don't have an account? Sign up"
                }
              </button>
            </div>

            {/* Terms and Privacy */}
            {isSignUp && (
              <div className="text-center pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  By creating an account, you accept our{' '}
                  <a href="/terms" className="text-accent-500 hover:underline">
                    Terms of Use
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-accent-500 hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            )}

            {/* Additional Info for Phone Registration */}
            {isSignUp && loginMethod === 'phone_signup' && !codeSent && (
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                <p className="text-primary-800 text-sm">
                  <strong>📱 Phone Registration:</strong> We'll send a 6-digit verification code to your phone number. Standard messaging rates may apply.
                </p>
              </div>
            )}

            {/* SMS Confirmation Notice */}
            {loginMethod.includes('phone') && codeSent && (
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                <p className="text-primary-800 text-sm">
                  <strong>✓ Code Sent!</strong> Check your phone for a 6-digit verification code. It may take up to 2 minutes to arrive.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => window.location.href = '/'}
            className="text-gray-600 hover:text-gray-800 text-sm flex items-center justify-center"
          >
            <ArrowLeft size={16} className="mr-1" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;