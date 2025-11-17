import axios from "axios";
import Patient from "../model/Patient";

const patientService = {

    /**
     *  Get all patients
     *  @param
     *  @return patients
     *  @throws
     * */
    getPatientList: async () => {
      const response = await axios.get('/api/v1/patients');
      return response.data.map(patient =>  Patient.fromAPI(patient));
    },
    /**
     * Create patient
     * @param
     * @return
     * @throws
     * */
    createPatient: async (patient) => {
        const response = await axios.post('/api/v1/patients', patient);
        return response.data;
    },

    /**
     * Update parient
     * @param
     * @return
     * @throws
     * */
    updatePatient: async (patient) => {
        console.log("Updated patient", patient);

        const response = await axios.put(`/api/v1/patients/${patient.id}`, patient);
        return response.data;
    },

    /**
     * Delete patient
     * @param
     * @return
     * @throws
     * */
    deletePatient: async (id) => {
        const response = await axios.delete(`/api/v1/patients/${id}`);
        return response.data;
    }
}

export default patientService;
