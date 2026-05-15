import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonButton
} from '@ionic/angular/standalone';
import { AvisoService } from '../services/aviso.service';
import { Aviso } from '../models/aviso';
import { AvisoCardComponent } from '../components/aviso-card/aviso-card.component';

/**
 * Pantalla principal — padre de la arquitectura de componentes.
 * Coordina la carga de avisos y la comunicación con el servicio.
 */
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonButton, NgIf, NgFor, AvisoCardComponent],
})
export class HomePage implements OnInit {

  // Lista de avisos que se muestra en la pantalla
  avisos: Aviso[] = [];

  constructor(
    private avisoService: AvisoService,
    private router: Router
  ) { }

  /**
   * Se ejecuta al cargar la pantalla.
   * Carga los avisos persistidos en el dispositivo.
   */
  async ngOnInit() {
    await this.avisoService.cargarAvisos();
    this.avisos = this.avisoService.obtenerAvisos();
  }

  // Recibe el id desde el componente hijo y llama al servicio
  eliminarAviso(id: number) {
    this.avisoService.eliminarAviso(id);
  }

  // Navega a la pantalla de creación de avisos
  irAFormulario() {
    this.router.navigate(['/formulario']);
  }

}