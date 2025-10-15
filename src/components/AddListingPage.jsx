import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SuccessMessage from './SuccessMessage';
import { Step1, Step2, Step3 } from './FormStep2';
import AuthModal from './AuthModal';
import { useAuth } from '../context/AuthContext';
import './HeavyVehicleListing.css';

const cities = [
  'Islamabad', 'Karachi', 'Lahore', 'Rawalpindi', 'Faisalabad', 
  'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala'
];

const title = [
  'Honda Civic', 'Toyota Corolla', 'Suzuki Alto', 'Honda City', 'Toyota Yaris'
];

const insuranceTypes = [
  'Comprehensive', 'Third Party', 'None'
];

const brands = [
  'Honda', 'Toyota', 'Suzuki', 'Hyundai', 'KIA', 'Nissan', 'Mitsubishi', 'Other'
];

const transmission = [
  'Manual', 'Automatic', 'Semi-automatic'
];
const fuelType = [
  'Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG', 'LPG'
];
const types = [
  'Sedan', 'Hatchback', 'SUV', 'Crossover', 'Coupe', 'Convertible', 'Wagon', 'Pickup', 'Van', 'Other'
];

const currentYear = new Date().getFullYear();
const years = Array.from({length: 30}, (_, i) => currentYear - i);

const AddListingPage= () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [formData, setFormData] = useState({
    //Basic Information
    title: '',
    year: '',
    kilometers: '',
    city: '',
    description: '',
    transmission: '',
    brand: '',
    carType: '',
    fuelType: '',
    insuranceType: '',
    excelFile: null,
    photos: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [progress, setProgress] = useState(33);

  // Check authentication status
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setShowAuthModal(true);
    }
  }, [isAuthenticated, authLoading]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    console.log('Field changed:', { name, value });
    
    // For file inputs, handle photo upload with limit
    if (type === 'file' && name === 'photos') {
      const selectedFiles = Array.from(files);
      const currentPhotos = formData.photos || [];
      const totalPhotos = currentPhotos.length + selectedFiles.length;
      
      if (totalPhotos > 20) {
        setErrors(prev => ({
          ...prev,
          photos: 'You can upload a maximum of 20 photos'
        }));
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        [name]: [...currentPhotos, ...selectedFiles]
      }));
    } else {
      // For non-file inputs
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when field is being edited
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step) => {
    console.log('Validating step:', step);
    console.log('Current formData:', formData);
    const newErrors = {};
    
    // Reset previous errors
    setErrors({});
    
    switch(step) {
      case 1:
        if (!formData.title) newErrors.title = 'Please enter a title';
        if (!formData.year) newErrors.year = 'Please select a year';
        if (!formData.kilometers) {
          newErrors.kilometers = 'Please enter kilometers';
        } else if (formData.kilometers < 0 || formData.kilometers > 2000000) {
          newErrors.kilometers = 'Please enter a valid mileage';
        }
        // Temporarily comment out insurance validation for testing
        // if (!formData.insuranceType) newErrors.insuranceType = 'Please select insurance type';
        // if (formData.insuranceType === 'comprehensive' && !formData.insuranceValidity) {
        //   newErrors.insuranceValidity = 'Please enter insurance validity date';
        // }
        if (!formData.city) newErrors.city = 'Please select a city';
        if (!formData.description) newErrors.description = 'Please enter a description';
        if (!formData.carType) newErrors.carType = 'Please select a car type';
        if (!formData.brand) newErrors.brand = 'Please enter a brand';
        if (!formData.transmission) newErrors.transmission = 'Please select a transmission type';
        if (!formData.fuelType) newErrors.fuelType = 'Please select a fuel type';
        break;
        
      case 2:
        // Photos are required
        if (!formData.photos || formData.photos.length === 0) {
          newErrors.photos = 'Please upload at least one photo';
        }
        console.log('📸 Step 2 validation - Photos:', formData.photos?.length || 0);
        break;
        
      case 3:
        if (!formData.price) {
          newErrors.price = 'Please enter a price';
        } else if (formData.price < 0) {
          newErrors.price = 'Price cannot be negative';
        }
        break;
        
      default:
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Only validate and submit on the final step
    if (formStep === 3) {
      if (!validateStep(3)) {
        const firstError = Object.keys(errors)[0];
        if (firstError) {
          document.getElementById(firstError)?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }
        return;
      }
      
      // Handle final form submission
      handleFormSubmission();
    } else {
      // For steps 1 and 2, move to next step
      nextStep();
    }
  };
  
  const handleFormSubmission = async () => {
    setIsSubmitting(true);
    
    // Clear any previous errors
    setErrors({});

    try {
      console.log('🚀 Starting form submission with data:', formData);
      
      // First, let's validate that we have all required data
      const requiredFields = {
        title: formData.title,
        year: formData.year,
        city: formData.city,
        kilometers: formData.kilometers,
        transmission: formData.transmission,
        brand: formData.brand,
        fuelType: formData.fuelType,
        carType: formData.carType,
        price: formData.price
      };
      
      console.log('🔍 Required fields check:', requiredFields);
      
      const missingFields = Object.entries(requiredFields)
        .filter(([key, value]) => !value || value === '')
        .map(([key]) => key);
      
      if (missingFields.length > 0) {
        const errorMsg = `Missing required fields: ${missingFields.join(', ')}`;
        console.error('❌ Client-side validation failed:', errorMsg);
        setErrors({ submit: errorMsg });
        alert(errorMsg);
        return;
      }
      
      const formDataToSend = new FormData();
      
      // Map form fields to server expected names
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description || 'No description provided');
      formDataToSend.append('seller', user?.name || 'Anonymous Seller');
      formDataToSend.append('seller_id', user?.id || 1);
      formDataToSend.append('year', formData.year);
      formDataToSend.append('city', formData.city);
      formDataToSend.append('kilometers', formData.kilometers);
      formDataToSend.append('transmission', formData.transmission.toLowerCase());
      formDataToSend.append('brand', formData.brand);
      formDataToSend.append('fuel_type', formData.fuelType.toLowerCase());
      formDataToSend.append('car_type', formData.carType.toLowerCase());
      formDataToSend.append('price', formData.price);

      // Debug: Log what we're sending
      console.log('📤 Form data being sent:');
      for (let [key, value] of formDataToSend.entries()) {
        console.log(`  ${key}: ${value}`);
      }

      // Append photos
      if (formData.photos && formData.photos.length > 0) {
        console.log(`📸 Processing ${formData.photos.length} photos...`);
        formData.photos.forEach((file, index) => {
          console.log(`  📎 Photo ${index + 1}:`, {
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified
          });
          
          // Check if file is valid
          if (file instanceof File) {
            formDataToSend.append('photos', file);
            console.log(`  ✅ Added photo ${index + 1} to form data`);
          } else {
            console.error(`  ❌ Invalid file object at index ${index}:`, file);
          }
        });
      } else {
        console.log('  📸 No photos to upload');
      }

      console.log('📡 Sending request to server...');
      
      const response = await axios({
        method: 'POST',
        url: 'http://localhost:5000/listings',
        data: formDataToSend,
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        timeout: 10000 // 10 second timeout
      });

      console.log('✅ Server response:', response.data);
      console.log('🎉 Light vehicle listing submitted successfully!');
      setIsSubmitted(true);

    } catch (error) {
      console.error('❌ Error submitting form:', error);
      
      let errorMessage = 'There was an error submitting your listing. Please try again.';
      
      if (error.response) {
        // Server responded with error status
        console.error('📋 Server Error Response:', {
          status: error.response.status,
          statusText: error.response.statusText,
          data: error.response.data
        });
        
        errorMessage = error.response.data?.error || 
                      error.response.data?.details || 
                      `Server error (${error.response.status}): ${error.response.statusText}`;
                      
      } else if (error.request) {
        // Request was made but no response received
        console.error('📋 Network Error - No response received');
        errorMessage = 'Network error: Could not connect to server. Please check if the server is running.';
        
      } else {
        // Something else happened
        console.error('📋 Request Setup Error:', error.message);
        errorMessage = `Request error: ${error.message}`;
      }
      
      console.error('📋 Final error message:', errorMessage);
      setErrors({ submit: errorMessage });
      
      // Show alert for immediate feedback
      alert(`Submission failed: ${errorMessage}`);
      
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update progress based on form step
  useEffect(() => {
    const calculatedProgress = Math.min(100, Math.max(0, (formStep / 3) * 100));
    setProgress(calculatedProgress);
  }, [formStep]);

  const nextStep = (e) => {
    if (e) e.preventDefault();
    
    // First validate the current step
    const isValid = validateStep(formStep);
    console.log('Next step validation:', { formStep, isValid, errors });
    
    if (isValid) {
      // Only proceed to next step if validation passes
      setFormStep(prev => {
        const nextStep = Math.min(3, prev + 1);
        console.log('Moving to step:', nextStep);
        return nextStep;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // If validation fails, show errors
      console.log('Validation failed. Errors:', errors);
      // Force a re-render to show the errors
      setErrors({...errors});
      
      // Scroll to the first error after a small delay to ensure the DOM is updated
      setTimeout(() => {
        const firstError = Object.keys(errors).find(key => errors[key]);
        console.log('First error field:', firstError);
        if (firstError) {
          const element = document.getElementById(firstError);
          console.log('Error element:', element);
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
            element.focus();
          }
        }
      }, 100);
    }
  };

  const prevStep = () => {
    setFormStep(prev => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="heavy-vehicle-listing">
        <SuccessMessage 
          title="Listing Submitted Successfully!"
          message="Your heavy vehicle listing has been received and is under review. We'll notify you once it's live on our platform."
          buttonText="Back to Home"
          buttonLink="/"
        />
      </div>
    );
  }

  // Show loading while checking auth
  if (authLoading) {
    return (
      <div className="heavy-vehicle-listing" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <div className="heavy-vehicle-listing">
      <AuthModal 
        open={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        registrationType="seller"
      />
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="content-card">
        <div className="steps-header">
          <h1>Sell your Light Vehicle With 3 Easy & Simple Steps!</h1>
          <p>It's takes less than a minute</p>
        </div>
        
        <div className="steps-container">
          {[1, 2, 3].map((step) => (
            <div key={step} className={`step ${formStep >= step ? 'active' : ''}`}>
              <div className="step-icon">
                {formStep > step ? '✓' : step}
              </div>
              <p>
                {step === 1 && 'Vehicle Info'}
                {step === 2 && 'Upload Photos'}
                {step === 3 && 'Set Price'}
              </p>
            </div>
          ))}
        </div>
        
        <div className="info-container">
          <h2>
            {formStep === 1 && 'Basic Vehicle Information'}
            {formStep === 2 && 'Vehicle Photos'}
            {formStep === 3 && 'Pricing & Final Details'}
          </h2>

          
          {/* Show submission error if any */}
          {errors.submit && (
            <ErrorAlert 
              error={errors.submit} 
              onClose={() => setErrors(prev => ({ ...prev, submit: null }))}
              className="mb-4"
            />
          )}
          
          <form className="vehicle-form" onSubmit={handleSubmit} noValidate onClick={(e) => e.stopPropagation()}>
            {/* Step 1: Basic Information */}
            {formStep === 1 && (
              <Step1 
                formData={formData}
                errors={errors}
                handleChange={handleChange}
                models={title}
                years={years}
                cities={cities}
                kilometers={formData.kilometers}
                brands={brands}
                fuelTypes={fuelType}
                transmission={transmission}
                types={types}
                insuranceTypes={insuranceTypes}
                insuranceValidity={formData.insuranceValidity}
                description={formData.description}
              />
            )}
            
            {/* Step 2: Photos */}
            {formStep === 2 && (
              <Step2
              formData={formData}
              photos={formData.photos}
              errors={errors}
              handleChange={handleChange}
              />
            )}
            
            {/* Step 3: Pricing & Details */}
            {formStep === 3 && (
              <Step3 
                formData={formData}
                price={formData.price}
                errors={errors}
                handleChange={handleChange}          
              />
            )}
            
            {/* Navigation Buttons */}
            <div className="form-navigation">
              <div className="nav-buttons-container">
                {formStep > 1 && (
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={prevStep}
                  >
                    ← Back
                  </button>
                )}
                
                <div className="flex-grow"></div>
                
                {formStep < 3 ? (
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    onClick={nextStep}
                  >
                    Next →
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    className="btn btn-primary submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Listing'}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}



export default AddListingPage;
