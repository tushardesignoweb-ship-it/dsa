import React, { useState, useEffect } from 'react';

const formConfig = [
  {
    id: 1,
    title: "Personal Information",
    fields: [
      { name: "firstName", label: "First Name", type: "text", required: true, placeholder: "Enter your first name" },
      { name: "lastName", label: "Last Name", type: "text", required: true, placeholder: "Enter your last name" },
      { name: "email", label: "Email", type: "email", required: true, pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", placeholder: "Enter your email" }
    ]
  },
  {
    id: 2,
    title: "Address Details",
    fields: [
      { name: "address", label: "Address", type: "text", required: true, placeholder: "Enter your street address" },
      { name: "city", label: "City", type: "text", required: true, placeholder: "Enter your city" },
      { name: "zipCode", label: "Zip Code", type: "number", required: true, placeholder: "Enter zip code" }
    ]
  },
  {
    id: 3,
    title: "Preferences",
    fields: [
      { name: "newsletter", label: "Subscribe to Newsletter", type: "checkbox", required: false },
      { name: "theme", label: "Preferred Theme", type: "select", options: ["Light", "Dark", "System"], required: true }
    ]
  }
];

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('multiStepFormData');
    const savedStep = localStorage.getItem('multiStepFormStep');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
    if (savedStep) {
      setCurrentStep(parseInt(savedStep, 10));
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('multiStepFormData', JSON.stringify(formData));
    localStorage.setItem('multiStepFormStep', currentStep.toString());
  }, [formData, currentStep]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateStep = () => {
    const currentFields = formConfig[currentStep].fields;
    const newErrors = {};
    
    currentFields.forEach(field => {
      const value = formData[field.name];
      
      if (field.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
        newErrors[field.name] = `${field.label} is required`;
      } else if (field.pattern && value && !new RegExp(field.pattern).test(value)) {
        newErrors[field.name] = `Invalid ${field.label.toLowerCase()} format`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < formConfig.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    console.log("Form Submitted:", formData);
    setIsSubmitted(true);
    // Clear localStorage on success
    localStorage.removeItem('multiStepFormData');
    localStorage.removeItem('multiStepFormStep');
  };

  const renderField = (field) => {
    const { name, label, type, options, placeholder } = field;
    const value = formData[name] || (type === 'checkbox' ? false : '');

    return (
      <div key={name} className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
        
        {type === 'select' ? (
          <select
            name={name}
            value={value}
            onChange={handleChange}
            className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors[name] ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">Select an option</option>
            {options.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : type === 'checkbox' ? (
          <input
            type="checkbox"
            name={name}
            checked={!!value}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            placeholder={placeholder}
            onChange={handleChange}
            className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors[name] ? 'border-red-500' : 'border-gray-300'}`}
          />
        )}
        
        {errors[name] && (
          <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
        )}
      </div>
    );
  };

  if (isSubmitted) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg text-center border">
        <h2 className="text-2xl font-bold text-green-600 mb-4">Submission Successful!</h2>
        <p className="text-gray-600 mb-6">Thank you for your response.</p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({});
            setCurrentStep(0);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Start New Form
        </button>
      </div>
    );
  }

  const stepProgress = ((currentStep + 1) / formConfig.length) * 100;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg border">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold text-gray-800">{formConfig[currentStep].title}</h2>
          <span className="text-sm text-gray-500">Step {currentStep + 1} of {formConfig.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${stepProgress}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        {formConfig[currentStep].fields.map(field => renderField(field))}

        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`px-4 py-2 rounded-md border ${currentStep === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            {currentStep === formConfig.length - 1 ? 'Submit' : 'Next'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MultiStepForm;
