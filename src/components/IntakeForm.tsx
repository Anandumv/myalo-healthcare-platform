import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Check, AlertCircle } from 'lucide-react';
import Button from './Button';
import intakeFormConfig from '../data/intakeFormConfig.json';

interface FormField {
  id: string;
  type: string;
  title: string;
  description?: string;
  required?: boolean;
  placeholder?: string;
  choices?: Array<{ id: string; label: string; allowOther?: boolean }>;
  multiple?: boolean;
  conditional?: {
    field: string;
    value?: string;
    contains?: string;
  };
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    minAge?: number;
    maxAge?: number;
    format?: string;
  };
  scale?: {
    min: number;
    max: number;
    minLabel: string;
    maxLabel: string;
  };
  content?: string;
  acceptText?: string;
}

interface FormGroup {
  id: string;
  type: string;
  title: string;
  description?: string;
  fields?: FormField[];
  buttonText?: string;
  properties?: {
    showButton?: boolean;
    image?: string;
    redirectUrl?: string;
    buttonText?: string;
  };
}

const IntakeForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formConfig = intakeFormConfig.form;
  const totalSteps = formConfig.fields.length;

  // Auto-save functionality
  useEffect(() => {
    if (formConfig.settings.autoSave) {
      const savedData = localStorage.getItem('myalo-intake-form');
      if (savedData) {
        setFormData(JSON.parse(savedData));
      }
    }
  }, []);

  useEffect(() => {
    if (formConfig.settings.autoSave && Object.keys(formData).length > 0) {
      localStorage.setItem('myalo-intake-form', JSON.stringify(formData));
    }
  }, [formData]);

  const currentGroup = formConfig.fields[currentStep] as FormGroup;

  const validateField = (field: FormField, value: any): string | null => {
    if (field.required && (!value || (Array.isArray(value) && value.length === 0))) {
      return 'This field is required';
    }

    if (field.validation) {
      const { minLength, maxLength, pattern, minAge, maxAge } = field.validation;

      if (minLength && value && value.length < minLength) {
        return `Minimum length is ${minLength} characters`;
      }

      if (maxLength && value && value.length > maxLength) {
        return `Maximum length is ${maxLength} characters`;
      }

      if (pattern && value && !new RegExp(pattern).test(value)) {
        return 'Invalid format';
      }

      if (field.type === 'date' && value) {
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        if (minAge && age < minAge) {
          return `Minimum age is ${minAge}`;
        }
        
        if (maxAge && age > maxAge) {
          return `Maximum age is ${maxAge}`;
        }
      }
    }

    return null;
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
    if (currentGroup.type === 'welcome_screen' || currentGroup.type === 'thank_you_screen') {
      return true;
    }

    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    if (currentGroup.fields) {
      currentGroup.fields.forEach(field => {
        // Check conditional logic
        if (field.conditional) {
          const conditionField = field.conditional.field;
          const conditionValue = formData[conditionField];
          
          if (field.conditional.value && conditionValue !== field.conditional.value) {
            return; // Skip validation for hidden fields
          }
          
          if (field.conditional.contains && (!Array.isArray(conditionValue) || !conditionValue.includes(field.conditional.contains))) {
            return; // Skip validation for hidden fields
          }
        }

        const error = validateField(field, formData[field.id]);
        if (error) {
          newErrors[field.id] = error;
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
        handleSubmit();
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear saved data
      localStorage.removeItem('myalo-intake-form');
      
      // Move to thank you screen
      setCurrentStep(totalSteps - 1);
      
      console.log('Form submitted:', formData);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    // Check conditional logic
    if (field.conditional) {
      const conditionField = field.conditional.field;
      const conditionValue = formData[conditionField];
      
      if (field.conditional.value && conditionValue !== field.conditional.value) {
        return null;
      }
      
      if (field.conditional.contains && (!Array.isArray(conditionValue) || !conditionValue.includes(field.conditional.contains))) {
        return null;
      }
    }

    const value = formData[field.id] || '';
    const error = errors[field.id];

    switch (field.type) {
      case 'short_text':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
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

      case 'email':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
            <input
              type="email"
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

      case 'phone_number':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
            <input
              type="tel"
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
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
            <input
              type="date"
              value={value}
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
      case 'dropdown':
        const isMultiple = field.multiple;
        const selectedValues = isMultiple ? (value || []) : value;

        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
            
            {field.type === 'dropdown' ? (
              <select
                value={value}
                onChange={(e) => handleInputChange(field.id, e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg ${
                  error ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select an option...</option>
                {field.choices?.map((choice) => (
                  <option key={choice.id} value={choice.id}>
                    {choice.label}
                  </option>
                ))}
              </select>
            ) : (
              <div className="space-y-3">
                {field.choices?.map((choice) => (
                  <label key={choice.id} className="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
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
                      className="mr-3 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-gray-700">{choice.label}</span>
                  </label>
                ))}
              </div>
            )}
            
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
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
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
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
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

      case 'opinion_scale':
        return (
          <div key={field.id} className="mb-6">
            <label className="block text-gray-700 text-lg font-medium mb-3">
              {field.title}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {field.description && (
              <p className="text-gray-600 mb-3 text-sm">{field.description}</p>
            )}
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{field.scale?.minLabel}</span>
                <span>{field.scale?.maxLabel}</span>
              </div>
              <div className="flex justify-between">
                {Array.from({ length: (field.scale?.max || 10) - (field.scale?.min || 1) + 1 }, (_, i) => {
                  const scaleValue = (field.scale?.min || 1) + i;
                  return (
                    <label key={scaleValue} className="flex flex-col items-center cursor-pointer">
                      <input
                        type="radio"
                        name={field.id}
                        value={scaleValue}
                        checked={value === scaleValue}
                        onChange={(e) => handleInputChange(field.id, parseInt(e.target.value))}
                        className="mb-2 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium">{scaleValue}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center">
                <AlertCircle size={16} className="mr-1" />
                {error}
              </p>
            )}
          </div>
        );

      case 'legal':
        return (
          <div key={field.id} className="mb-6">
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <h3 className="font-medium text-gray-800 mb-2">{field.title}</h3>
              <div className="text-sm text-gray-600 leading-relaxed max-h-32 overflow-y-auto">
                {field.content}
              </div>
            </div>
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                checked={value === true}
                onChange={(e) => handleInputChange(field.id, e.target.checked)}
                className="mt-1 mr-3 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-gray-700">
                {field.acceptText}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </span>
            </label>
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

  const renderWelcomeScreen = () => (
    <div className="text-center">
      {currentGroup.properties?.image && (
        <div className="mb-8">
          <img
            src={currentGroup.properties.image}
            alt="Welcome"
            className="w-full max-w-md mx-auto rounded-xl shadow-lg"
          />
        </div>
      )}
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
        {currentGroup.title}
      </h1>
      <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
        {currentGroup.description}
      </p>
      <Button size="lg" onClick={handleNext} className="px-8">
        {currentGroup.buttonText || 'Get Started'}
      </Button>
    </div>
  );

  const renderThankYouScreen = () => (
    <div className="text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10 text-green-600" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
        {currentGroup.title}
      </h1>
      <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
        {currentGroup.description}
      </p>
      {currentGroup.properties?.redirectUrl && (
        <a href={currentGroup.properties.redirectUrl}>
          <Button size="lg" className="px-8">
          {currentGroup.properties.buttonText || 'Continue'}
          </Button>
        </a>
      )}
    </div>
  );

  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-white py-8 px-4 pt-24">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        {formConfig.settings.showProgressBar && currentGroup.type !== 'welcome_screen' && currentGroup.type !== 'thank_you_screen' && (
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStep} of {totalSteps - 2}</span>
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
          {currentGroup.type === 'welcome_screen' && renderWelcomeScreen()}
          {currentGroup.type === 'thank_you_screen' && renderThankYouScreen()}
          
          {currentGroup.type === 'group' && (
            <>
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">{currentGroup.title}</h2>
                {currentGroup.description && (
                  <p className="text-gray-600 text-lg">{currentGroup.description}</p>
                )}
              </div>

              <div className="space-y-6">
                {currentGroup.fields?.map(renderField)}
              </div>
            </>
          )}

          {/* Navigation */}
          {currentGroup.type !== 'welcome_screen' && currentGroup.type !== 'thank_you_screen' && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0 || !formConfig.settings.allowBackNavigation}
                className="flex items-center"
              >
                <ChevronLeft size={20} className="mr-2" />
                Previous
              </Button>

              <Button
                onClick={handleNext}
                disabled={isSubmitting}
                className="flex items-center"
              >
                {isSubmitting ? (
                  'Submitting...'
                ) : currentStep === totalSteps - 2 ? (
                  'Submit Form'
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

export default IntakeForm;