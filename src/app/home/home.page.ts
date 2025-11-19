import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GeolocationService } from 'src/app/service/geolocation.service';
import { CameraService } from 'src/app/service/camera.service';
import { NetworkService } from 'src/app/service/network.service';
import { DeviceService } from 'src/app/service/device.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './home.page.html',
})
export class HomePage {

  latitude: number | null = null;
  longitude: number | null = null;

  foto: string | null = null;

  deviceInfo: any = null;
  deviceId: any = null;

  networkStatus: any = null;

  constructor(
    private geoService: GeolocationService,
    private cameraService: CameraService,
    private deviceService: DeviceService,
    private networkService: NetworkService
  ) {}

  async obtenerUbicacion() {
    const position = await this.geoService.obtenerUbicacion();
    this.latitude = position.coords.latitude;
    this.longitude = position.coords.longitude;
  }

  async tomarFoto() {
    this.foto = await this.cameraService.tomarFoto();
  }


  async obtenerInfoDispositivo() {
    this.deviceInfo = await this.deviceService.obtenerInfo();
    this.deviceId = await this.deviceService.obtenerId();
    console.log('INFO:', this.deviceInfo);
    console.log('ID:', this.deviceId);
  }

  async verificarEstadoRed() {
    this.networkStatus = await this.networkService.estadoActual();
    console.log('Estado de red:', this.networkStatus);
  }

  ngOnInit() {

    this.networkService.escucharCambios((status) => {
      this.networkStatus = status;
      console.log('Cambio de red:', status);
    });
  }
}
