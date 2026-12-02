import { waService } from '@/services/waService';
import type { ConnectStatus, QrWaResponse, SendMessageResponse, SendMessageWa, WaContact, WaGroup } from '@/types/wa';
import { useCallback, useState } from 'react';

export function useQrWhatsApp() {
  const [data, setData] = useState<QrWaResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQrWa = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await waService.getQrWa();

      setData(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Gagal ambil data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    fetchQrWa,
    refetch: fetchQrWa,
  };
}

export function useLogoutWhatsApp() {
  const [data, setData] = useState<ConnectStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const actionSend = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await waService.logoutWa();
      setData(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Gagal ambil data');
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    actionSend,
    refetch: actionSend,
  };
}

export function useStatusConnectWa() {
  const [data, setData] = useState<ConnectStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatusConnect = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await waService.statusConnect();

      setData(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Gagal ambil data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    fetchStatusConnect,
    refetch: fetchStatusConnect,
  };
}

export function useWaContacts() {
  const [data, setData] = useState<WaContact[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchContact = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await waService.getContacts();

      setData(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Gagal ambil data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    fetchContact,
    refetch: fetchContact,
  };
}

export function useWaGroups() {
  const [data, setData] = useState<WaGroup[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQrWa = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await waService.getGroups();

      setData(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Gagal ambil data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    fetchQrWa,
    refetch: fetchQrWa,
  };
}

export function useSendMessage() {
  const [data, setData] = useState<SendMessageResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const actionSend = async (payload: SendMessageWa) => {
    try {
      setLoading(true);
      setError(null);

      const result = await waService.sendMessage(payload);

      setData(result);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Gagal ambil data');
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    actionSend,
    refetch: actionSend,
  };
}
