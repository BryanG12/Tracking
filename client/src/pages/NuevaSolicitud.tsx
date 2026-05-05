import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../api/axios';

const schema = yup.object().shape({
    fechaDocumento: yup.string().required('Requerido'),
    idEntidad: yup.number().required('Requerido').min(1, 'Seleccione Entidad'),
    idTipoSolicitud: yup.number().required('Requerido').min(1, 'Seleccione Tipo'),
    idImportancia: yup.number().required('Requerido').min(1, 'Seleccione Importancia'),
    idSensibilidad: yup.number().required('Requerido').min(1, 'Seleccione Sensibilidad'),
    posibleFechaVencimiento: yup.string().nullable(),
});

export const NuevaSolicitud = () => {
    const { control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { idEntidad: 0, idTipoSolicitud: 0, idImportancia: 0, idSensibilidad: 0 }
    });
    const [file, setFile] = useState<File | null>(null);
    const [mensaje, setMensaje] = useState('');

    const onSubmit = async (data: any) => {
        if (!file) {
            setMensaje('Debe adjuntar un documento PDF.');
            return;
        }

        const formData = new FormData();
        formData.append('FechaDocumento', data.fechaDocumento);
        formData.append('IdEntidad', data.idEntidad.toString());
        formData.append('IdTipoSolicitud', data.idTipoSolicitud.toString());
        formData.append('IdImportancia', data.idImportancia.toString());
        formData.append('IdSensibilidad', data.idSensibilidad.toString());
        if (data.posibleFechaVencimiento) formData.append('PosibleFechaVencimiento', data.posibleFechaVencimiento);
        formData.append('DocumentoPDF', file);
        // Mock units
        formData.append('UnidadesDestino[0]', '1');

        try {
            const res = await api.post('/solicitud', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setMensaje(`Éxito! Correlativo generado: ${res.data.correlativo}`);
        } catch (error: any) {
            setMensaje(error.response?.data?.message || 'Error al crear la solicitud.');
        }
    };

    return (
        <div className="bg-white p-6 rounded shadow border-t-4 border-corporate">
            <h2 className="text-2xl font-bold text-corporate mb-4">Ingresar Nueva Solicitud</h2>
            {mensaje && <div className="mb-4 p-3 bg-blue-100 text-blue-800 rounded">{mensaje}</div>}
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Fecha del Documento</label>
                        <Controller name="fechaDocumento" control={control} render={({ field }) => (
                            <input type="date" {...field} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-corporate focus:ring-corporate sm:text-sm p-2 border" />
                        )} />
                        {errors.fechaDocumento && <p className="text-red-500 text-xs mt-1">{errors.fechaDocumento.message}</p>}
                    </div>
                    {/* Mocked Selects for catalogs */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Entidad Solicitante</label>
                        <Controller name="idEntidad" control={control} render={({ field }) => (
                            <select {...field} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                                <option value={0}>Seleccione...</option>
                                <option value={1}>Entidad Mock 1</option>
                            </select>
                        )} />
                        {errors.idEntidad && <p className="text-red-500 text-xs mt-1">{errors.idEntidad.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tipo de Solicitud</label>
                        <Controller name="idTipoSolicitud" control={control} render={({ field }) => (
                            <select {...field} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                                <option value={0}>Seleccione...</option>
                                <option value={1}>Tipo Mock 1</option>
                            </select>
                        )} />
                        {errors.idTipoSolicitud && <p className="text-red-500 text-xs mt-1">{errors.idTipoSolicitud.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Importancia</label>
                        <Controller name="idImportancia" control={control} render={({ field }) => (
                            <select {...field} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                                <option value={0}>Seleccione...</option>
                                <option value={1}>Alta</option>
                            </select>
                        )} />
                        {errors.idImportancia && <p className="text-red-500 text-xs mt-1">{errors.idImportancia.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Sensibilidad</label>
                        <Controller name="idSensibilidad" control={control} render={({ field }) => (
                            <select {...field} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                                <option value={0}>Seleccione...</option>
                                <option value={1}>Pública</option>
                            </select>
                        )} />
                        {errors.idSensibilidad && <p className="text-red-500 text-xs mt-1">{errors.idSensibilidad.message}</p>}
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Archivo Adjunto (PDF)</label>
                        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="mt-1 block w-full p-2 border rounded" />
                    </div>
                </div>
                <button type="submit" className="bg-corporate text-white px-4 py-2 rounded shadow hover:bg-blue-800">
                    Registrar y Enrutar
                </button>
            </form>
        </div>
    );
};
