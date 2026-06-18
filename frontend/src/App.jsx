import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AssessmentProvider } from './context/AssessmentContext';
import LoginView from './views/LoginView';
import ProfileView from './views/ProfileView';

import QuestionnaireView from './views/QuestionnaireView';
import ProcessingView from './views/ProcessingView';
import ReportView from './views/ReportView';

function App() {
  return (
    <AssessmentProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginView />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="/assessment" element={<QuestionnaireView />} />
          <Route path="/processing" element={<ProcessingView />} />
          <Route path="/report" element={<ReportView />} />
        </Routes>
      </HashRouter>
    </AssessmentProvider>
  );
}

export default App;