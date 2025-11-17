import patient from "../model/Patient";
import 'bootstrap/dist/css/bootstrap.min.css';
import {useState} from "react";
import Patient from "../model/Patient";
import {toast} from "react-toastify";

const PatientTable = ({ patients, onEdit, onDelete, onUpdate }) => {
    const [ editId, setEditId ] = useState(null);
    const [ editForm, setEditForm] = useState(new Patient());
    const [ errors,  setErrors ] = useState({});

    const handleEditClick = (patient) => {
      setEditId(patient.id);
      setEditForm(new Patient(patient));
      setErrors({});
    };

    const handleCancelEdit = () => {
        setEditId(null);
        setEditForm(new Patient());
        setErrors({});
    }

    const handleSaveEdit = async () => {
        const validation = editForm.validate(patient);
        setErrors(validation.errors);

        if (validation.isValid) {
            try {
                await onUpdate(editId, editForm);
                setEditId(null);
                setEditForm(new Patient());
                setErrors({})

            }catch (e) {
                console.log('Error updating patient', e);
            }
        }
    }

    /**
     *Ditect Input Changes
     * */
    const handleInputChange = (field, value) => {
        setEditForm(prev => {
            const updatedPatient = new Patient({ ...prev, [field]: value });
            return updatedPatient;
        });

        // Clear error for this field when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>City</th>
                    <th>State</th>
                    <th>ZIP Code</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {patients.map(patient => (
                    <tr key={patient.id}>
                        <td>{patient.id}</td>

                        {/* First Name */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="text"
                                        className={`form-control form-control-sm ${errors.firstName ? 'is-invalid' : ''}`}
                                        value={editForm.firstName || ''}
                                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                                    />
                                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                                </div>
                            ) : (
                                patient.firstName
                            )}
                        </td>

                        {/* Last Name */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="text"
                                        className={`form-control form-control-sm ${errors.lastName ? 'is-invalid' : ''}`}
                                        value={editForm.lastName || ''}
                                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                                    />
                                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                                </div>
                            ) : (
                                patient.lastName
                            )}
                        </td>

                        {/* Email */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="email"
                                        className={`form-control form-control-sm ${errors.email ? 'is-invalid' : ''}`}
                                        value={editForm.email || ''}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                    />
                                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                </div>
                            ) : (
                                patient.email
                            )}
                        </td>

                        {/* Phone */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="tel"
                                        className={`form-control form-control-sm ${errors.phoneNumber ? 'is-invalid' : ''}`}
                                        value={editForm.phoneNumber || ''}
                                        onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                                        placeholder="123-456-7890"
                                    />
                                    {errors.phoneNumber && <div className="invalid-feedback">{errors.phoneNumber}</div>}
                                </div>
                            ) : (
                                patient.getFormattedPhone()
                            )}
                        </td>

                        {/* Address */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="text"
                                        className={`form-control form-control-sm ${errors.address ? 'is-invalid' : ''}`}
                                        value={editForm.address || ''}
                                        onChange={(e) => handleInputChange('address', e.target.value)}
                                    />
                                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                                </div>
                            ) : (
                                patient.address
                            )}
                        </td>

                        {/* City */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="text"
                                        className={`form-control form-control-sm ${errors.city ? 'is-invalid' : ''}`}
                                        value={editForm.city || ''}
                                        onChange={(e) => handleInputChange('city', e.target.value)}
                                    />
                                    {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                                </div>
                            ) : (
                                patient.city
                            )}
                        </td>

                        {/* State */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="text"
                                        className={`form-control form-control-sm ${errors.state ? 'is-invalid' : ''}`}
                                        value={editForm.state || ''}
                                        onChange={(e) => handleInputChange('state', e.target.value)}
                                        maxLength={2}
                                        placeholder="CA"
                                        style={{ textTransform: 'uppercase' }}
                                    />
                                    {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                                </div>
                            ) : (
                                patient.state
                            )}
                        </td>

                        {/* ZIP Code */}
                        <td>
                            {editId === patient.id ? (
                                <div>
                                    <input
                                        type="text"
                                        className={`form-control form-control-sm ${errors.zipCode ? 'is-invalid' : ''}`}
                                        value={editForm.zipCode || ''}
                                        onChange={(e) => handleInputChange('zipCode', e.target.value)}
                                        placeholder="12345 or 12345-6789"
                                    />
                                    {errors.zipCode && <div className="invalid-feedback">{errors.zipCode}</div>}
                                </div>
                            ) : (
                                patient.zipCode
                            )}
                        </td>

                        {/* Actions */}
                        <td>
                            {editId === patient.id ? (
                                <div className="btn-group btn-group-sm">
                                    <button
                                        className="btn btn-success"
                                        onClick={handleSaveEdit}
                                    >
                                        Save
                                    </button>
                                    <button
                                        className="btn btn-secondary"
                                        onClick={handleCancelEdit}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div className="btn-group btn-group-sm">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEditClick(patient)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => onDelete(patient.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            {patients.length === 0 && (
                <div className="text-center py-4">
                    <p className="text-muted">No patients found.</p>
                </div>
            )}
        </div>
    );
};

export default PatientTable;
