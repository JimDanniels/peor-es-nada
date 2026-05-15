import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular/standalone';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonButtons
} from '@ionic/angular/standalone';

/**
 * Componente modal de confirmación de eliminación.
 * Se muestra antes de borrar un aviso para evitar
 * eliminaciones accidentales.
 */
@Component({
  selector: 'app-confirmar-modal',
  templateUrl: './confirmar-modal.component.html',
  styleUrls: ['./confirmar-modal.component.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonButtons]
})
export class ConfirmarModalComponent {

  constructor(private modalController: ModalController) { }

  // Cierra el modal enviando true — el usuario confirmó
  confirmar() {
    this.modalController.dismiss(true);
  }

  // Cierra el modal enviando false — el usuario canceló
  cancelar() {
    this.modalController.dismiss(false);
  }

}