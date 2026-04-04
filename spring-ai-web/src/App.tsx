import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import { Header } from './components/header.component';
import { ResumeReviewerComponent } from './modules/resume-viewer/resume-reviewer.component';
import GlobalLoader from './components/global-loader.component';
import { InterviewSimulatorComponent } from './modules/interview-simulator/interview-simulator.component';

const App: React.FC = () => {
  
  
  return (
    <>
      <GlobalLoader /> 
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <Header />
          <main className="flex-fill">
            {/* Main content goes here */}
            <Routes>
              <Route path="/resume-reviewer" element={<ResumeReviewerComponent />} />
              <Route path="/interview-simulator" element={<InterviewSimulatorComponent />} />
            </Routes>
          </main>
          <footer className="bg-light py-3 mt-auto">
            <div className="container text-center">
              &copy; 2026 Navneet Singh. All rights reserved.
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;