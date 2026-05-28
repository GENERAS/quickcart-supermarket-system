// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Package, LogIn, UserPlus, Mail, Lock, User, Phone } from 'lucide-react';
// import toast from 'react-hot-toast';
// import API from '../api';

// const Auth = ({ isLogin, onAuth }) => {
//     const navigate = useNavigate();
//     const [mode, setMode] = useState('login');
//     const [formData, setFormData] = useState({
//         username: '',
//         password: '',
//         email: '',
//         full_name: '',
//         phone: ''
//     });

//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         try {
//             if (mode === 'login') {
//                 const response = await API.post('/login', {
//                     username: formData.username,
//                     password: formData.password
//                 });
                
//                 localStorage.setItem('token', response.data.token);
//                 localStorage.setItem('user', JSON.stringify(response.data.user));
//                 toast.success('Welcome back! 🎉');
//                 onAuth(true);
//                 navigate('/');
//             } else {
//                 await API.post('/register', {
//                     username: formData.username,
//                     password: formData.password,
//                     email: formData.email,
//                     full_name: formData.full_name
//                 });
//                 toast.success('Account created! Please login.');
//                 setMode('login');
//                 setFormData({ username: '', password: '', email: '', full_name: '' });
//             }
//         } catch (error) {
//             toast.error(error.response?.data?.error || 'Authentication failed');
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
//             <div className="card max-w-md w-full p-8">
//                 <div className="text-center mb-8">
//                     <div className="inline-flex p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
//                         <Package className="w-12 h-12 text-white" />
//                     </div>
//                     <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                         QuickCart
//                     </h1>
//                     <p className="text-gray-600 mt-2">Supermarket Management System</p>
//                 </div>

//                 <div className="flex gap-2 mb-6">
//                     <button
//                         onClick={() => setMode('login')}
//                         className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${
//                             mode === 'login' 
//                                 ? 'bg-blue-600 text-white shadow-md' 
//                                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                         }`}
//                     >
//                         <LogIn className="inline w-4 h-4 mr-2" />
//                         Login
//                     </button>
//                     <button
//                         onClick={() => setMode('register')}
//                         className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${
//                             mode === 'register' 
//                                 ? 'bg-blue-600 text-white shadow-md' 
//                                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                         }`}
//                     >
//                         <UserPlus className="inline w-4 h-4 mr-2" />
//                         Register
//                     </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                             <User className="inline w-4 h-4 mr-1" /> Username
//                         </label>
//                         <input
//                             type="text"
//                             className="input-field"
//                             value={formData.username}
//                             onChange={(e) => setFormData({...formData, username: e.target.value})}
//                             required
//                         />
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">
//                             <Lock className="inline w-4 h-4 mr-1" /> Password
//                         </label>
//                         <input
//                             type="password"
//                             className="input-field"
//                             value={formData.password}
//                             onChange={(e) => setFormData({...formData, password: e.target.value})}
//                             required
//                         />
//                     </div>

//                     {mode === 'register' && (
//                         <>
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     <User className="inline w-4 h-4 mr-1" /> Full Name
//                                 </label>
//                                 <input
//                                     type="text"
//                                     className="input-field"
//                                     value={formData.full_name}
//                                     onChange={(e) => setFormData({...formData, full_name: e.target.value})}
//                                     required
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     <Mail className="inline w-4 h-4 mr-1" /> Email
//                                 </label>
//                                 <input
//                                     type="email"
//                                     className="input-field"
//                                     value={formData.email}
//                                     onChange={(e) => setFormData({...formData, email: e.target.value})}
//                                 />
//                             </div>
//                         </>
//                     )}

//                     <button type="submit" className="btn-primary w-full">
//                         {mode === 'login' ? 'Login to Dashboard' : 'Create Account'}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Auth;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, LogIn, UserPlus, Mail, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api';

// This component MUST be used inside a Router
const Auth = ({ onAuth }) => {
    const navigate = useNavigate();
    const [mode, setMode] = useState('login');
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        email: '',
        full_name: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            if (mode === 'login') {
                const response = await API.post('/login', {
                    username: formData.username,
                    password: formData.password
                });
                
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                toast.success('Welcome back! 🎉');
                onAuth(true);
                navigate('/');
            } else {
                await API.post('/register', {
                    username: formData.username,
                    password: formData.password,
                    email: formData.email,
                    full_name: formData.full_name
                });
                toast.success('Account created! Please login.');
                setMode('login');
                setFormData({ username: '', password: '', email: '', full_name: '' });
            }
        } catch (error) {
            toast.error(error.response?.data?.error || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
            <div className="card max-w-md w-full p-8">
                <div className="text-center mb-8">
                    <div className="inline-flex p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4">
                        <Package className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        QuickCart
                    </h1>
                    <p className="text-gray-600 mt-2">Supermarket Management System</p>
                </div>

                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => setMode('login')}
                        className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${
                            mode === 'login' 
                                ? 'bg-blue-600 text-white shadow-md' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                        <LogIn className="inline w-4 h-4 mr-2" />
                        Login
                    </button>
                    <button
                        onClick={() => setMode('register')}
                        className={`flex-1 py-2 rounded-lg font-medium transition-all duration-200 ${
                            mode === 'register' 
                                ? 'bg-blue-600 text-white shadow-md' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                        <UserPlus className="inline w-4 h-4 mr-2" />
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <User className="inline w-4 h-4 mr-1" /> Username
                        </label>
                        <input
                            type="text"
                            className="input-field"
                            value={formData.username}
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Lock className="inline w-4 h-4 mr-1" /> Password
                        </label>
                        <input
                            type="password"
                            className="input-field"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            required
                        />
                    </div>

                    {mode === 'register' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <User className="inline w-4 h-4 mr-1" /> Full Name
                                </label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={formData.full_name}
                                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Mail className="inline w-4 h-4 mr-1" /> Email
                                </label>
                                <input
                                    type="email"
                                    className="input-field"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn-primary w-full">
                        {mode === 'login' ? 'Login to Dashboard' : 'Create Account'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Auth;