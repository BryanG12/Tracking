import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';
import { loginApi } from '../api/auth';
import { useAuthStore } from '../store/authStore';

const schema = yup.object().shape({
    correoDestinatario: yup.string().email('Debe ser un correo válido').required('El correo es obligatorio'),
});

export const Login = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const login = useAuthStore(state => state.login);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await schema.validate({ correoDestinatario: email });
            const data = await loginApi(email);
            login({ usuarioId: data.usuarioId, nombreApellido: data.nombreApellido }, data.token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || 'Error al iniciar sesión');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg w-full max-w-sm rounded-lg border-t-4 border-corporate">
                <h3 className="text-2xl font-bold text-center text-corporate">Iniciar Sesión</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mt-4">
                        <div>
                            <label className="block text-gray-700" htmlFor="email">Correo Electrónico</label>
                            <input type="text" placeholder="Email" id="email"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-corporate"
                                value={email} onChange={e => setEmail(e.target.value)} />
                            {error && <span className="text-xs tracking-wide text-red-600">{error}</span>}
                        </div>
                        <div className="flex items-baseline justify-between">
                            <button className="px-6 py-2 mt-4 text-white bg-corporate rounded-lg hover:bg-opacity-90 w-full" type="submit">
                                Entrar
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};
