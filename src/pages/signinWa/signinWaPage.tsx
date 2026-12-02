import { useQrWhatsApp, useStatusConnectWa } from '@/hooks/use-whatsapp';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect } from 'react';

function WhatsAppPage() {
  const { data: qrData, loading: qrLoading, error: qrError, fetchQrWa } = useQrWhatsApp();

  const { data: statusData, loading: statusLoading, error: statusError, fetchStatusConnect } = useStatusConnectWa();
  const connectionState = statusData?.state;
  const isConnected = connectionState === 'CONNECTED';
  const isPollingStatus = Boolean(connectionState && !isConnected);

  useEffect(() => {
    void fetchStatusConnect();
  }, [fetchStatusConnect]);

  useEffect(() => {
    if (connectionState && !isConnected && !qrData?.qr) {
      void fetchQrWa();
    }
  }, [connectionState, isConnected, fetchQrWa, qrData?.qr]);

  useEffect(() => {
    if (!connectionState || isConnected) {
      return;
    }

    void fetchStatusConnect();
    const pollingInterval = window.setInterval(() => {
      void fetchStatusConnect();
    }, 2000);

    return () => {
      window.clearInterval(pollingInterval);
    };
  }, [connectionState, isConnected, fetchStatusConnect]);

  return (
    <div>
      <h1>WhatsApp Management</h1>

      <section>
        <h2>Status WhatsApp</h2>

        {statusLoading && <p>Memeriksa status...</p>}

        {!statusLoading && statusError && <p>{statusError}</p>}

        {!statusError && statusData && (
          isConnected ? (
            <p>CONNECTED</p>
          ) : (
            <>
              <p>Status: {statusData.state}</p>

              <h2>Scan QR WhatsApp</h2>

              {isPollingStatus && <p>Memeriksa koneksi setelah pemindaian QR...</p>}

              {qrLoading && <p>Memuat QR Code...</p>}

              {qrError && <p>{qrError}</p>}

              {qrData?.qr && <QRCodeSVG value={qrData.qr} />}

              <button onClick={() => void fetchQrWa()} disabled={qrLoading}>
                Ambil QR Code
              </button>
            </>
          )
        )}

        <button onClick={() => void fetchStatusConnect()} disabled={statusLoading}>
          Periksa Status
        </button>
      </section>
    </div>
  );
}

export default WhatsAppPage;
