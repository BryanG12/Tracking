import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { UploadCloud, CheckCircle } from 'lucide-react';
import api from '../api/axios';

interface BandejaItem {
    idAsignacion: number;
    idSolicitud: number;
    correlativo: string;
    fechaDocumento: string;
    fechaRecepcion: string;
    estado: string;
    fechaAsignacion: string;
}

const columnHelper = createColumnHelper<BandejaItem>();

export const Bandeja = () => {
    const queryClient = useQueryClient();
    const [selectedItem, setSelectedItem] = useState<BandejaItem | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [comentario, setComentario] = useState('');

    const { data: items = [], isLoading } = useQuery<BandejaItem[]>({
        queryKey: ['bandeja'],
        queryFn: async () => {
            const res = await api.get('/bandeja/pendientes');
            return res.data;
        }
    });

    const mutation = useMutation({
        mutationFn: async (formData: FormData) => {
            const res = await api.post('/bandeja/resolver', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bandeja'] });
            setSelectedItem(null);
            setFile(null);
            setComentario('');
            alert('¡Resolución cargada exitosamente!');
        },
        onError: (err: any) => {
            alert(err.response?.data?.message || 'Error al resolver.');
        }
    });

    const handleResolve = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedItem || !file) return;

        const formData = new FormData();
        formData.append('IdAsignacion', selectedItem.idAsignacion.toString());
        formData.append('IdSolicitud', selectedItem.idSolicitud.toString());
        formData.append('Comentario', comentario);
        formData.append('DocumentoResolucion', file);

        mutation.mutate(formData);
    };

    const columns = [
        columnHelper.accessor('correlativo', { header: 'Correlativo' }),
        columnHelper.accessor('fechaRecepcion', { 
            header: 'F. Recepción', 
            cell: info => new Date(info.getValue()).toLocaleDateString() 
        }),
        columnHelper.accessor('estado', { 
            header: 'Estado',
            cell: info => (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-semibold">
                    {info.getValue()}
                </span>
            )
        }),
        columnHelper.accessor('fechaAsignacion', { 
            header: 'Asignado el',
            cell: info => new Date(info.getValue()).toLocaleDateString() 
        }),
        columnHelper.display({
            id: 'acciones',
            header: 'Acciones',
            cell: props => (
                <button 
                    onClick={() => setSelectedItem(props.row.original)}
                    className="flex items-center gap-1 text-sm text-corporate hover:text-blue-800 font-medium"
                >
                    <CheckCircle size={16} /> Resolver
                </button>
            )
        })
    ];

    const table = useReactTable({
        data: items,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (isLoading) return <div className="p-4">Cargando bandeja...</div>;

    return (
        <div className="bg-white p-6 rounded shadow border-t-4 border-corporate">
            <h2 className="text-2xl font-bold text-corporate mb-4">Bandeja de Trabajo</h2>
            
            <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm whitespace-nowrap">
                    <thead className="uppercase tracking-wider border-b-2 border-gray-200 bg-gray-50 text-gray-600">
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id} className="px-6 py-4 font-semibold">
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="text-center p-4 text-gray-500">
                                    No hay solicitudes pendientes en esta unidad.
                                </td>
                            </tr>
                        )}
                        {table.getRowModel().rows.map(row => (
                            <tr key={row.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                                {row.getVisibleCells().map(cell => (
                                    <td key={cell.id} className="px-6 py-4">
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal for Resolving */}
            {selectedItem && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-bold text-corporate mb-4">
                            Resolver Solicitud {selectedItem.correlativo}
                        </h3>
                        <form onSubmit={handleResolve} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Comentario</label>
                                <textarea 
                                    className="mt-1 block w-full p-2 border rounded border-gray-300"
                                    rows={3} 
                                    required
                                    value={comentario} 
                                    onChange={e => setComentario(e.target.value)} 
                                    placeholder="Detalle la resolución..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Archivo de Respuesta (PDF)</label>
                                <input 
                                    type="file" 
                                    accept="application/pdf"
                                    required
                                    onChange={e => setFile(e.target.files?.[0] || null)}
                                    className="mt-1 block w-full p-2 border rounded"
                                />
                            </div>
                            <div className="flex justify-end gap-2 pt-4">
                                <button type="button" onClick={() => setSelectedItem(null)} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-100">
                                    Cancelar
                                </button>
                                <button type="submit" disabled={mutation.isPending} className="px-4 py-2 bg-corporate text-white rounded hover:bg-opacity-90 flex items-center gap-2">
                                    <UploadCloud size={18} />
                                    {mutation.isPending ? 'Cargando...' : 'Subir Resolución'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
