import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import Header from './components/Header';
import Home from './pages/Home';
import Editor from './pages/Editor';
import './index.css';

function App() {
    return (
        <ResumeProvider>
            <Router>
                <div className="app-container">
                    <Header />
                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/editor" element={<Editor />} />
                            {/* Add more routes as needed */}
                        </Routes>
                    </main>
                </div>
            </Router>
        </ResumeProvider>
    );
}

export default App;
