import logo from './logo.svg';
import React, { useState, useEffect } from 'react';
import './App.css';
import patientService from "./services/patientService";
import PatientTable from "./components/PatientTable";
import PatientForm from "./components/PatientForm";

function App() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);

    // Load patients on component mount
    useEffect(() => {
        loadPatients();
    }, []);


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

    const handleCreatePatient = async (patientData) => {
        try {
            await patientService.createPatient(patientData);
            await loadPatients(); // Reload the list
            setShowForm(false);
        } catch (err) {
            setError('Failed to create patient.');
            console.error('Error creating patient:', err);
        }
    };

    return (
        <div className="container-fluid py-4">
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
                                    // onUpdate={handleUpdatePatient}
                                    // onDelete={handleDeletePatient}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

  // return (
  //   <div className="App">
  //     <header className="App-header">
  //       <img src={logo} className="App-logo" alt="logo" />
  //       <p>
  //         Edit <code>src/App.js</code> and save to reload.
  //       </p>
  //       <a
  //         className="App-link"
  //         href="https://reactjs.org"
  //         target="_blank"
  //         rel="noopener noreferrer"
  //       >
  //         Learn React
  //       </a>
  //     </header>
  //   </div>
  // );
}

export default App;
