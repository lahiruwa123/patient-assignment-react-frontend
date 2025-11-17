import logo from './logo.svg';
import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import './App.css';
import 'react-toastify/dist/ReactToastify.css'; //
import patientService from "./services/patientService";
import PatientTable from "./components/PatientTable";
import PatientForm from "./components/PatientForm";

function App() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);

    // Load patients on component mount
    useEffect(() => { loadPatients(); }, []);
    const notify = () => toast.success('Patient was successfully created!');

    /**
     * Patient Create Handler
     * */
    const handleCreatePatient = async (patientData) => {
        try {
            await patientService.createPatient(patientData);
            await loadPatients();
            setShowForm(false);
        } catch (err) {
            setError('Failed to create patient.');
            console.error('Error creating patient:', err);
        }
    };

    /**
     * Patient Update Handler
     * */
    const handleUpdatePatient = async (id, patientData) => {
        try {
            await patientService.updatePatient(patientData);
            toast.info('Patient was successfully updated!');
            await loadPatients();

        } catch (err) {
            setError(err);
            toast.error('Error updating patient.');
            console.error('Error updating patient:', err);
            throw err;
        }
    };

    /**
     * Patient Delete Handler
     * */
    const handleDeletePatient = async (id) => {
        try {
            await patientService.deletePatient(id);
            toast.info('Patient was successfully deleted!');
            await loadPatients();
        } catch (err) {
            // setError(err);
            toast.error('Failed to delete patient.');
            console.error('Error deleting patient:', err);
            throw err;
        }
    };

    /**
     * Patient Load Handler
     * */
    const loadPatients = async () => {
        try {
            setLoading(true);
            const data = await patientService.getPatientList();
            console.log("Patient List " + data);
            setPatients(data);
            setError(null);
        } catch (err) {
            setError('Failed to load patients. Please check if the server is running.');
            console.error('Error loading patients:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid py-4">
            <ToastContainer />
            <div className="row">
                <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h1 className="h3">Patient Dashboard</h1>
                        <button
                            className={`btn ${showForm ? 'btn-secondary' : 'btn-primary'}`}
                            onClick={() => setShowForm(!showForm)}
                        >
                            {showForm ? 'Cancel' : 'Add New Patient'}
                        </button>
                    </div>

                    {error && (
                        <div className="alert alert-danger alert-dismissible fade show" role="alert">
                            {error}
                            <button
                                type="button"
                                className="btn-close"
                                onClick={() => setError(null)}
                            ></button>
                        </div>
                    )}

                    {showForm && (
                        <div className="row mb-4">
                            <div className="col-12">
                                <PatientForm
                                    onSubmit={handleCreatePatient}
                                    onCancel={() => setShowForm(false)}
                                />
                            </div>
                        </div>
                    )}

                    <div className="card">
                        <div className="card-header">
                            <h5 className="card-title mb-0">Patient List</h5>
                        </div>
                        <div className="card-body">
                            {loading ? (
                                <div className="text-center py-4">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    <p className="mt-2">Loading patients...</p>
                                </div>
                            ) : (
                                <PatientTable
                                    patients={patients}
                                    onUpdate={handleUpdatePatient}
                                    onDelete={handleDeletePatient}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
