import api from './axios';

export const loginApi = async (correoDestinatario: string) => {
    const response = await api.post('/auth/login', { correoDestinatario });
    return response.data;
};
