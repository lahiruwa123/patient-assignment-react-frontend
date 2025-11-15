class Patient {
    constructor(data = {}) {
        this.id = data.id || null;
        this.firstName = data.firstName || '';
        this.lastName = data.lastName || '';
        this.address = data.address || '';
        this.city = data.city || '';
        this.state = data.state || '';
        this.zipCode = data.zipCode || '';
        this.phoneNumber = data.phoneNumber || '';
        this.email = data.email || '';
        this.createdAt = data.createdAt || null;
        this.updatedAt = data.updatedAt || null;
    }

    // Validation method
    validate() {
        const errors = {};

        if (!this.firstName?.trim()) {
            errors.firstName = 'First name is required.';
        }

        if (!this.lastName?.trim()) {
            errors.lastName = 'Last name is required.';
        }

        if (!this.address?.trim()) {
            errors.address = 'Address is required.';
        }

        if (!this.city?.trim()) {
            errors.city = 'City is required.';
        }

        if (!this.state?.trim()) {
            errors.state = 'State is required.';
        }

        if (!this.zipCode?.trim()) {
            errors.zipCode = 'ZIP code is required.';
        } else if (!/^\d{5}(-\d{4})?$/.test(this.zipCode)) {
            errors.zipCode = 'ZIP code must be in format 12345 or 12345-6789';
        }

        if (!this.phoneNumber?.trim()) {
            errors.phoneNumber = 'Phone number is required.';
        } else if (!/^\+?1?\s*\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/.test(this.phoneNumber)) {
            errors.phoneNumber = 'Phone number must be valid (e.g., 123-456-7890)';
        }

        if (!this.email?.trim()) {
            errors.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
            errors.email = 'Email should be valid.';
        } else if (this.email.length > 100) {
            errors.email = 'Email must not exceed 100 characters.';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    // Convert to JSON for API requests
    toJSON() {
        return {
            id: this.id,
            firstName: this.firstName,
            lastName: this.lastName,
            address: this.address,
            city: this.city,
            state: this.state,
            zipCode: this.zipCode,
            phoneNumber: this.phoneNumber,
            email: this.email,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }

    // Create from API response
    static fromAPI(data) {
        return new Patient({
            id: data.id,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            city: data.city,
            state: data.state,
            zipCode: data.zipCode,
            phoneNumber: data.phoneNumber,
            email: data.email,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt
        });
    }

    // Get full name
    getFullName() {
        return `${this.firstName} ${this.lastName}`.trim();
    }

    // Format phone number for display
    getFormattedPhone() {
        const phone = this.phoneNumber.replace(/\D/g, '');
        if (phone.length === 10) {
            return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        }
        return this.phoneNumber;
    }
}

export default Patient;