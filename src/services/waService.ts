import { apiClient } from '@/api/api-client';
import type { ConnectStatus, QrWaResponse, SendMessageResponse, SendMessageWa, WaContact, WaGroup } from '@/types/wa';

export const waService = {
  getQrWa: async () => {
    return apiClient<QrWaResponse>('/whatsapp/qr');
  },
  logoutWa: async () => {
    return apiClient<ConnectStatus>('/logout');
  },
  statusConnect: async () => {
    return apiClient<ConnectStatus>('/status');
  },
  getContacts: async () => {
    return apiClient<WaContact[]>('/contacts');
  },
  getGroups: async () => {
    return apiClient<WaGroup[]>('/groups');
  },
  sendMessage: async (data: SendMessageWa) => {
    return apiClient<SendMessageResponse>('/send-message', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};
