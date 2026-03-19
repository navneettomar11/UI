import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import { Header } from './components/Header';
import { ResumeReviewerComponent } from './modules/resume-viewer/resume-reviewer.component';
import GlobalLoader from './components/global-loader.component';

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
              <Route path="/about" element={<div className="container"><h1>About Me</h1><p>This is the about page.</p></div>} />
              <Route path="/projects" element={<div className="container"><h1>My Projects</h1><p>This is the projects page.</p></div>} />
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