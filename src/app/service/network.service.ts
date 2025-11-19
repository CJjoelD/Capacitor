import { Injectable } from '@angular/core';
import { Network, ConnectionStatus } from '@capacitor/network';

@Injectable({
  providedIn: 'root',
})
export class NetworkService {

  async estadoActual(): Promise<ConnectionStatus> {
    const status = await Network.getStatus();
    return status;
  }
  escucharCambios(callback: (status: ConnectionStatus) => void) {
    Network.addListener('networkStatusChange', (status) => {
      callback(status);
    });
  }
}
