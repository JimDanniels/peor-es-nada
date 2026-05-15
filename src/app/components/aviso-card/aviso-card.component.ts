import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, DatePipe } from '@angular/common';
import { ModalController } from '@ionic/angular/standalone';
import { IonItem, IonLabel, IonButton, IonImg } from '@ionic/angular/standalone';
import { Aviso } from '../../models/aviso';
import { ConfirmarModalComponent } from '../confirmar-modal/confirmar-modal.component';

/**
 * Componente hijo que representa un aviso individual.
 * Recibe el aviso desde el padre via @Input y
 * emite el id al padre via @Output cuando se elimina.
 */
@Component({
  selector: 'app-aviso-card',
  templateUrl: './aviso-card.component.html',
  styleUrls: ['./aviso-card.component.scss'],
  imports: [IonItem, IonLabel, IonButton, IonImg, NgIf, DatePipe]
})
export class AvisoCardComponent {

  // Aviso recibido desde el componente padre (home)
  @Input() aviso!: Aviso;

  // Evento que notifica al padre cuando el usuario quiere eliminar
  @Output() eliminar = new EventEmitter<number>();

  constructor(private modalController: ModalController) { }

  /**
   * Abre un modal de confirmación antes de eliminar.
   * Solo emite el evento si el usuario confirma.
   */
  async onEliminar() {
    try {
      // Crea y muestra el modal de confirmación
      const modal = await this.modalController.create({
        component: ConfirmarModalComponent,
        breakpoints: [0, 0.4],
        initialBreakpoint: 0.4
      });

      await modal.present();

      // Espera la respuesta del usuario
      const result = await modal.onDidDismiss();
      const data = result.data;

      // Solo elimina si el usuario confirmó
      if (data === true) {
        this.eliminar.emit(this.aviso.id);
      }
    } catch (e) {
      console.error('error modal:', e);
    }
  }

}