import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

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
        <Route index element={<PersonalInformation />} />

        <Route
          path="additional-info"
          element={<AdditionalInformation />}
        />

        <Route
          path="medical-history"
          element={<MedicalHistory />}
        />

        <Route
          path="insurance-information"
          element={<InsuranceInformation />}
        />

        <Route
          path="health-records"
          element={<HealthRecords />}
        />

        <Route
          path="review-complete"
          element={<ReviewComplete />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;