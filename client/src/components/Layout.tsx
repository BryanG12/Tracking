import { Outlet, Navigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const Layout = () => {
    const user = useAuthStore(state => state.user);
    const logout = useAuthStore(state => state.logout);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="w-64 bg-corporate text-white flex flex-col">
                <div className="h-16 flex items-center justify-center font-bold text-xl border-b border-blue-900">
                    Correspondencia
                </div>
                <nav className="flex-1 px-2 py-4 space-y-2">
                    <Link to="/dashboard" className="block px-4 py-2 rounded hover:bg-blue-800">Dashboard</Link>
                    <Link to="/nueva-solicitud" className="block px-4 py-2 rounded hover:bg-blue-800">Nueva Solicitud</Link>
                    <Link to="/bandeja" className="block px-4 py-2 rounded hover:bg-blue-800">Bandeja de Trabajo</Link>
                </nav>
                <div className="p-4 border-t border-blue-900 text-sm">
                    <p>{user.nombreApellido}</p>
                    <button onClick={logout} className="mt-2 text-red-300 hover:text-red-100 w-full text-left">
                        Cerrar Sesión
                    </button>
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white shadow flex items-center px-6">
                    <h2 className="text-xl font-semibold text-gray-800">Sistema de Tracking de Documentos</h2>
                </header>
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
