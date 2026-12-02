export interface QrWaResponse {
  success: boolean;
  status: string;
  qr: string;
}

export interface ConnectStatus {
  success: boolean;
  ready: boolean;
  state: string;
}

export interface WaGroup {
  id: string;
  chatId: string;
  name: string;
}

export interface WaContact {
  id: string;
  name: string;
  number: string;
}

export interface SendMessageWa {
  chatId: string;
  message: string;
}

export interface SendMessageResponse {
  success: boolean;
  message: string;
  data: string | null;
}
