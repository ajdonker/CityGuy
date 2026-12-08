import { Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage";
import FindPlacePage from "./pages/FindPlacePage";
import AddNeedsPage from "./pages/AddNeedsPage";
import ResultsPage from "./pages/ResultsPage";

import PlaceDetailsPage from "./pages/PlaceDetailsPage";
import DirectionsPage from "./pages/DirectionsPage";
import ArrivalPage from "./pages/ArrivalPage";

import ContributePage from "./pages/ContributePage";
import AddReviewPage from "./pages/AddReviewPage";
import AddReportPage from "./pages/AddReportPage";
import SuccessPage from "./pages/SuccessPage";

import AIChatPage from "./pages/AIChatPage";

import ProfilePage from "./pages/ProfilePage";
import ContributionsPage from "./pages/ContributionsPage";
import FeedbackPage from "./pages/FeedbackPage";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/find" element={<FindPlacePage />} />

      <Route path="/needs" element={<AddNeedsPage />} />

      <Route path="/results" element={<ResultsPage />} />

      <Route path="/places/:placeId" element={<PlaceDetailsPage />} />

      <Route path="/directions/:placeId" element={<DirectionsPage />} />

      <Route path="/arrival/:placeId" element={<ArrivalPage />} />

      <Route path="/contribute" element={<ContributePage />} />

      <Route path="/review/:placeId" element={<AddReviewPage />} />

      <Route path="/report/:placeId" element={<AddReportPage />} />

      <Route path="/success/:type/:contributionId" element={<SuccessPage />} />

      <Route path="/ai" element={<AIChatPage />} />

      <Route path="/profile" element={<ProfilePage />} />

      <Route path="/profile/contributions" element={<ContributionsPage />} />

      <Route path="/profile/feedback" element={<FeedbackPage />} />

      <Route path="/about" element={<AboutPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
