import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonList, IonItem, IonLabel, IonButton, IonInput, IonTextarea,
  IonBackButton, IonButtons, IonImg
} from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AvisoService } from '../../services/aviso.service';

/**
 * Validador personalizado para el título.
 * Solo acepta letras y espacios — rechaza números y caracteres especiales.
 */
function soloLetras(control: any) {
  const valor = control.value;
  if (valor && !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor)) {
    return { soloNumeros: true };
  }
  return null;
}

/**
 * Validador personalizado para la descripción.
 * Exige que el texto contenga al menos una letra.
 * Acepta mezcla de texto y números (ej: "Daniel nació el 18 de abril").
 */
function contieneTexto(control: any) {
  const valor = control.value;
  if (valor && !/[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(valor)) {
    return { soloNumeros: true };
  }
  return null;
}

/**
 * Pantalla de creación de avisos.
 * Contiene el formulario reactivo con validaciones,
 * captura de foto y navegación de vuelta a home.
 */
@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.page.html',
  styleUrls: ['./formulario.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar,
    IonList, IonItem, IonLabel, IonButton, IonInput, IonTextarea,
    IonBackButton, IonButtons, IonImg, ReactiveFormsModule, NgIf]
})
export class FormularioPage implements OnInit {

  // Formulario reactivo con sus campos y validaciones
  formulario!: FormGroup;

  // Almacena temporalmente la foto capturada en formato base64
  fotoPrevia: string = '';

  constructor(
    private fb: FormBuilder,
    private avisoService: AvisoService,
    private router: Router
  ) { }

  /**
   * Inicializa el formulario con sus campos y reglas de validación.
   * La fecha no se ingresa — se genera automáticamente al guardar.
   */
  ngOnInit() {
    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5), soloLetras]],
      descripcion: ['', [Validators.required, Validators.minLength(20), contieneTexto]]
    });
  }

  /**
   * Abre la cámara del dispositivo (o explorador en web).
   * Guarda la imagen capturada en formato base64 en fotoPrevia.
   */
  async tomarFoto() {
    const foto = await Camera.getPhoto({
      quality: 80,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });
    this.fotoPrevia = foto.dataUrl || '';
  }

  /**
   * Valida el formulario y guarda el aviso si es válido.
   * Si no es válido, marca todos los campos para mostrar errores.
   */
  async guardar() {
    if (this.formulario.valid) {
      await this.avisoService.agregarAviso({
        id: 0,
        titulo: this.formulario.value.titulo,
        descripcion: this.formulario.value.descripcion,
        fecha: new Date().toISOString(),
        foto: this.fotoPrevia
      });
      this.router.navigate(['/home']);
    } else {
      this.formulario.markAllAsTouched();
    }
  }

}