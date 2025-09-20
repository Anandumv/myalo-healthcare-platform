import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Check, AlertCircle, Shield, Clock } from 'lucide-react';
import Button from './Button';
import screeningConfig from '../data/screeningConfig.json';

interface ScreeningFormProps {
  onComplete: (data: any) => void;
}

const ScreeningForm: React.FC<ScreeningFormProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(-1); // -1 for age verification
  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [ageVerified, setAgeVerified] = useState(false);
  const [isMinor, setIsMinor] = useState(false);

  const config = screeningConfig.screening;
  const totalSteps = config.sections.length;

  // Auto-save functionality
  useEffect(() => {
    if (config.settings.autoSave && Object.keys(formData).length > 0) {
      localStorage.setItem('myalo-screening-form', JSON.stringify(formData));
    }
  }, [formData]);

  useEffect(() => {
    if (config.settings.autoSave) {
      const savedData = localStorage.getItem('myalo-screening-form');
      if (savedData) {
        setFormData(JSON.parse(savedData));
      }
    }
  }, []);

  const handleAgeVerification = (ageGroup: string) => {
    if (ageGroup === 'minor') {
      setIsMinor(true);
    } else {
      setAgeVerified(true);
      setCurrentStep(0);
    }
  };

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));

    // Clear error when user starts typing
    if (errors[fieldId]) {
      setErrors(prev => ({
        ...prev,
        [fieldId]: ''
      }));
    }
  };

  const validateCurrentStep = (): boolean => {
    const currentSection = config.sections[currentStep];
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    if (currentSection.fields) {
      currentSection.fields.forEach(field => {
        // Check conditional logic
        if (field.conditional) {
          const conditionField = field.conditional.field;
          const conditionValue = formData[conditionField];
          
          if (field.conditional.hasAnyValue && (!conditionValue || (Array.isArray(conditionValue) && conditionValue.length === 0))) {
            return; // Skip validation for hidden fields
          }
        }

        if (field.required && (!formData[field.id] || (Array.isArray(formData[field.id]) && formData[field.id].length === 0))) {
          newErrors[field.id] = 'This field is required';
          isValid = false;
        }
      });
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // Complete screening
        const completionData = {
          ...formData,
          completedAt: new Date().toISOString(),
          screeningType: 'clinical'
        };
        localStorage.removeItem('myalo-screening-form');
        onComplete(completionData);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderField = (field: any) => {
    // Check conditional logic
    if (field.conditional) {
      const conditionField = field.conditional.field;
      const conditionValue = formData[conditionField];
      
      if (field.conditional.hasAnyValue && (!conditionValue || (Array.isArray(conditionValue) && conditionValue.length === 0))) {
        return null;
      }
    }

    const value = formData[field.id] || (field.type === 'multiple_choice' && field.multiple ? [] : '');
    const error = errors[field.id];

    switch (field.type) {
      case 'text':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg ${
                error ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </p>
            )}
          </div>
        );

      case 'date':
        const dateValue = field.defaultValue === 'today' && !value ? 
          new Date().toISOString().split('T')[0] : value;
        
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="date"
              value={dateValue}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg ${
                error ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </p>
            )}
          </div>
        );

      case 'multiple_choice':
        const isMultiple = field.multiple;
        const selectedValues = isMultiple ? (value || []) : value;

        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="space-y-3">
              {field.choices?.map((choice: any) => (
                <label key={choice.id} className="flex items-start p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type={isMultiple ? 'checkbox' : 'radio'}
                    name={field.id}
                    value={choice.id}
                    checked={isMultiple ? selectedValues.includes(choice.id) : value === choice.id}
                    onChange={(e) => {
                      if (isMultiple) {
                        const newValues = e.target.checked
                          ? [...selectedValues, choice.id]
                          : selectedValues.filter((v: string) => v !== choice.id);
                        handleInputChange(field.id, newValues);
                      } else {
                        handleInputChange(field.id, choice.id);
                      }
                    }}
                    className="mr-3 mt-1 text-purple-600 focus:ring-purple-500 flex-shrink-0"
                  />
                  <span className="text-gray-700 leading-relaxed">{choice.label}</span>
                </label>
              ))}
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </p>
            )}
          </div>
        );

      case 'yes_no':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer flex-1">
                <input
                  type="radio"
                  name={field.id}
                  value="yes"
                  checked={value === 'yes'}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  className="mr-3 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-gray-700">Yes</span>
              </label>
              <label className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer flex-1">
                <input
                  type="radio"
                  name={field.id}
                  value="no"
                  checked={value === 'no'}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  className="mr-3 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-gray-700">No</span>
              </label>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </p>
            )}
          </div>
        );

      case 'long_text':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              value={value}
              onChange={(e) => handleInputChange(field.id, e.target.value)}
              placeholder={field.placeholder}
              rows={4}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg resize-vertical ${
                error ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // Age verification screen
  if (!ageVerified && !isMinor) {
    return (
      <div className="min-h-screen bg-white py-8 px-4 pt-24">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-purple-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              {config.ageVerification.title}
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {config.ageVerification.description}
            </p>
            <div className="space-y-4">
              {config.ageVerification.options.map((option) => (
                <Button
                  key={option.id}
                  onClick={() => handleAgeVerification(option.id)}
                  className="w-full justify-center text-lg py-4"
                  variant={option.id === 'adult' ? 'primary' : 'outline'}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Minor redirect screen
  if (isMinor) {
    return (
      <div className="min-h-screen bg-white py-8 px-4 pt-24">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">Thank You for Your Interest</h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {config.ageVerification.options.find(opt => opt.id === 'minor')?.redirectMessage}
            </p>
            <div className="space-y-4">
              <Button
                onClick={() => window.location.href = 'tel:1-888-251-4488'}
                className="w-full justify-center text-lg py-4"
              >
                Call 1-888-251-4488
              </Button>
              <Button
                onClick={() => window.location.href = '/'}
                variant="outline"
                className="w-full justify-center text-lg py-4"
              >
                Return to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentSection = config.sections[currentStep];
  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-white py-8 px-4 pt-24">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        {config.settings.showProgressBar && (
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStep + 1} of {totalSteps}</span>
              <span>{Math.round(progressPercentage)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Form Content */}
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          {currentSection.type === 'completion' ? (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                {currentSection.title}
              </h1>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {currentSection.description}
              </p>
              <Button size="lg" onClick={handleNext} className="px-8">
                Complete Screening
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{currentSection.title}</h2>
                {currentSection.description && (
                  <p className="text-gray-600 text-lg">{currentSection.description}</p>
                )}
              </div>

              <div className="space-y-6">
                {currentSection.fields?.map(renderField)}
              </div>
            </>
          )}

          {/* Navigation */}
          {currentSection.type !== 'completion' && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="flex items-center"
              >
                <ChevronLeft size={20} className="mr-2" />
                Previous
              </Button>

              <Button
                onClick={handleNext}
                className="flex items-center"
              >
                {currentStep === totalSteps - 1 ? (
                  'Complete Screening'
                ) : (
                  <>
                    Next
                    <ChevronRight size={20} className="ml-2" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScreeningForm;