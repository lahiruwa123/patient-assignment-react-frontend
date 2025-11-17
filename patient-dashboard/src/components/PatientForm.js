import React, { useState } from 'react';
import Patient from '../model/Patient';
import {toast} from "react-toastify";

const PatientForm = ({ onSubmit, onCancel }) => {
    const [formData, setFormData] = useState(new Patient());
    const [errors, setErrors] = useState({});

    /**
     * Detect changes and act
     * */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updatedPatient = new Patient({ ...prev, [name]: value });
            return updatedPatient;
        });

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    /**
     * Handle the Submit
     * */
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate the form data using Patient model
        const validation = formData.validate();
        setErrors(validation.errors);

        if (validation.isValid) {
            onSubmit(formData);
            setFormData(new Patient()); // Reset to empty Patient instance
            setErrors({});
        }
    };

    /**
     * Handle Cancel
     * */
    const handleCancel = () => {
        setFormData(new Patient());
        setErrors({});
        if (onCancel) {
            onCancel();
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="card-title mb-0">Add New Patient</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    {/* First Name & Last Name */}
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label htmlFor="firstName" className="form-label">First Name *</label>
                            <input
                                type="text"
                                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                            {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                        </div>
                        <div className="col-md-6 mb-3">
                            <label htmlFor="lastName" className="form-label">Last Name *</label>
                            <input
                                type="text"
                                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                            {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                        </div>
                    </div>

                    {/* Email & Phone */}
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label htmlFor="email" className="form-label">Email *</label>
                            <input
                                type="email"
                                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                        </div>
                        <div className="col-md-6 mb-3">
                            <label htmlFor="phoneNumber" className="form-label">Phone Number *</label>
                            <input
                                type="tel"
                                className={`form-control ${errors.phoneNumber ? 'is-invalid' : ''}`}
                                id="phoneNumber"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                placeholder="123-456-7890"
                                required
                            />
                            {errors.phoneNumber && <div className="invalid-feedback">{errors.phoneNumber}</div>}
                        </div>
                    </div>

                    {/* Address */}
                    <div className="mb-3">
                        <label htmlFor="address" className="form-label">Address *</label>
                        <input
                            type="text"
                            className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                        {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                    </div>

                    {/* City, State, ZIP Code */}
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <label htmlFor="city" className="form-label">City *</label>
                            <input
                                type="text"
                                className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                                id="city"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                            {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                        </div>
                        <div className="col-md-4 mb-3">
                            <label htmlFor="state" className="form-label">State *</label>
                            <input
                                type="text"
                                className={`form-control ${errors.state ? 'is-invalid' : ''}`}
                                id="state"
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                maxLength={2}
                                placeholder="CA"
                                style={{ textTransform: 'uppercase' }}
                                required
                            />
                            {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                        </div>
                        <div className="col-md-4 mb-3">
                            <label htmlFor="zipCode" className="form-label">ZIP Code *</label>
                            <input
                                type="text"
                                className={`form-control ${errors.zipCode ? 'is-invalid' : ''}`}
                                id="zipCode"
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleChange}
                                placeholder="12345 or 12345-6789"
                                required
                            />
                            {errors.zipCode && <div className="invalid-feedback">{errors.zipCode}</div>}
                        </div>
                    </div>

                    <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-primary">
                            Add Patient
                        </button>
                        {onCancel && (
                            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PatientForm;