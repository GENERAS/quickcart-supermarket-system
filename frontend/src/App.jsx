
// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import Navigation from './components/Navigation';
// import Auth from './components/Auth';
// import Home from './pages/Home';
// import Products from './pages/Products';
// import Sales from './pages/Sales';
// import Customers from './pages/Customers';
// import Reports from './pages/Reports';

// function App() {
//     const [isAuthenticated, setIsAuthenticated] = useState(false);

//     useEffect(() => {
//         const token = localStorage.getItem('token');
//         if (token) {
//             setIsAuthenticated(true);
//         }
//     }, []);

//     if (!isAuthenticated) {
//         return <Auth onAuth={setIsAuthenticated} />;
//     }

//     return (
//         <Router>
//             <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//                 <Toaster position="top-right" />
//                 <Navigation />
//                 <div className="container mx-auto">
//                     <Routes>
//                         <Route path="/" element={<Home />} />
//                         <Route path="/products" element={<Products />} />
//                         <Route path="/sales" element={<Sales />} />
//                         <Route path="/customers" element={<Customers />} />
//                         <Route path="/reports" element={<Reports />} />
//                         <Route path="*" element={<Navigate to="/" />} />
//                     </Routes>
//                 </div>
//             </div>
//         </Router>
//     );
// }

// export default App;
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navigation from './components/Navigation';
import Auth from './components/Auth';
import Home from './pages/Home';
import Products from './pages/Products';
import Sales from './pages/Sales';
import Customers from './pages/Customers';
import Reports from './pages/Reports';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    // If not authenticated, show Auth component INSIDE Router
    if (!isAuthenticated) {
        return (
            <Router>
                <Toaster position="top-right" />
                <Auth onAuth={setIsAuthenticated} />
            </Router>
        );
    }

    // If authenticated, show full app with Navigation
    return (
        <Router>
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <Toaster position="top-right" />
                <Navigation />
                <div className="container mx-auto">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/sales" element={<Sales />} />
                        <Route path="/customers" element={<Customers />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;