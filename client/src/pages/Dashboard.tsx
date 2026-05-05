import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { Search } from 'lucide-react';

export const Dashboard = () => {
    const user = useAuthStore(state => state.user);
    const [searchCorrelativo, setSearchCorrelativo] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const { data: kpis } = useQuery({
        queryKey: ['kpis'],
        queryFn: async () => {
            const res = await api.get('/tracking/kpis');
            return res.data;
        }
    });

    const { data: timeline, isLoading: loadingTimeline, error } = useQuery({
        queryKey: ['timeline', searchQuery],
        queryFn: async () => {
            if (!searchQuery) return null;
            const res = await api.get(`/tracking/timeline/${searchQuery}`);
            return res.data;
        },
        enabled: !!searchQuery,
        retry: false
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchCorrelativo.trim()) {
            setSearchQuery(searchCorrelativo.trim());
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Bienvenido, {user?.nombreApellido}</h1>
            
            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-corporate">
                    <h3 className="text-lg font-semibold text-gray-700">Pendientes (Nuevas)</h3>
                    <p className="text-3xl font-bold text-corporate mt-2">{kpis?.pendientes || 0}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
                    <h3 className="text-lg font-semibold text-gray-700">En Proceso Global</h3>
                    <p className="text-3xl font-bold text-yellow-500 mt-2">{kpis?.enProceso || 0}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
                    <h3 className="text-lg font-semibold text-gray-700">Finalizadas (Mes)</h3>
                    <p className="text-3xl font-bold text-green-500 mt-2">{kpis?.finalizadasMes || 0}</p>
                </div>
            </div>

            {/* Tracking Search */}
            <div className="bg-white p-6 rounded shadow border-t-4 border-corporate">
                <h2 className="text-xl font-bold text-corporate mb-4">Rastreo de Documento</h2>
                <form onSubmit={handleSearch} className="flex gap-2 mb-6">
                    <input 
                        type="text" 
                        placeholder="Ej. DI-001-2026"
                        className="flex-1 p-2 border rounded-md focus:ring-corporate focus:border-corporate"
                        value={searchCorrelativo}
                        onChange={e => setSearchCorrelativo(e.target.value)}
                    />
                    <button type="submit" className="bg-corporate text-white px-4 py-2 rounded-md hover:bg-opacity-90 flex items-center gap-2">
                        <Search size={18} /> Buscar
                    </button>
                </form>

                {/* Timeline Results */}
                {loadingTimeline && <p className="text-gray-500">Buscando correlativo...</p>}
                {error && <p className="text-red-500 bg-red-50 p-3 rounded">No se encontró el correlativo especificado.</p>}
                
                {timeline && (
                    <div className="mt-6 border-t pt-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800">
                                Correlativo: {timeline.correlativo}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-bold ${timeline.estadoGlobal === 'Resuelto' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                Estado Global: {timeline.estadoGlobal}
                            </span>
                        </div>
                        
                        <div className="relative border-l-2 border-gray-200 ml-3 mt-4 space-y-6">
                            {timeline.historial.map((item: any, index: number) => (
                                <div key={index} className="relative pl-6">
                                    <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-corporate border-2 border-white"></span>
                                    <div className="bg-gray-50 p-4 rounded shadow-sm border border-gray-100">
                                        <div className="flex justify-between text-sm text-gray-500 mb-1">
                                            <span className="font-semibold text-corporate">{item.accion}</span>
                                            <span>{new Date(item.fecha).toLocaleString()}</span>
                                        </div>
                                        <p className="text-gray-800">{item.comentario}</p>
                                        <p className="text-xs text-gray-400 mt-2">Por: {item.usuario}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
