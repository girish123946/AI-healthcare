import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout/MainLayout";

import PersonalInformation from "../pages/PersonalInformation/PersonalInformation";
import AdditionalInformation from "../pages/AdditionalInformation/AdditionalInformation";
import MedicalHistory from "../pages/MedicalHistory/MedicalHistory";
import InsuranceInformation from "../pages/InsuranceInformation/InsuranceInformation";
import HealthRecords from "../pages/HealthRecords/HealthRecords";
import ReviewComplete from "../pages/ReviewComplete/ReviewComplete";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Personal Information */}
        <Route index element={<PersonalInformation />} />

        {/* Additional Information */}
        <Route
          path="additional-information"
          element={<AdditionalInformation />}
        />

        {/* Medical History */}
        <Route
          path="medical-history"
          element={<MedicalHistory />}
        />

        {/* Insurance Information */}
        <Route
          path="insurance-information"
          element={<InsuranceInformation />}
        />

        {/* Health Records */}
        <Route
          path="health-records"
          element={<HealthRecords />}
        />

        {/* Review & Complete */}
        <Route
          path="review-complete"
          element={<ReviewComplete />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;