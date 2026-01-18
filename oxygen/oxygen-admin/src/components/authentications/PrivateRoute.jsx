import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ children }) {
    const token = localStorage.getItem('token'); // or 'vendorToken' if you renamed it

    return token ? children : <Navigate to="/" replace />;
}
