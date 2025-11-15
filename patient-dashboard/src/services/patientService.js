import axios from "axios";
import Patient from "../model/Patient";

const API_BASE_URL = '';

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
     * Get patient by Id
     * @param Id
     * @return
     * @throws
     * */


}

export default patientService;
