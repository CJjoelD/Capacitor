import { Injectable } from '@angular/core';
import { Device } from '@capacitor/device';

@Injectable({
  providedIn: 'root',
})
export class DeviceService {
  async obtenerInfo() {
    return await Device.getInfo();
  }

  async obtenerId() {
    return await Device.getId();
  }
}
