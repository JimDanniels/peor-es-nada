import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../models/aviso';

/**
 * Servicio central de avisos.
 * Actúa como bodeguero — todas las pantallas pasan por aquí
 * para obtener, agregar o eliminar avisos.
 */
@Injectable({
  providedIn: 'root',
})
export class AvisoService {

  // Lista en memoria de todos los avisos cargados
  private avisos: Aviso[] = [];

  // Contador para generar ids únicos y consecutivos
  private contadorId: number = 1;

  // Clave usada para guardar/recuperar datos en Preferences
  private readonly CLAVE = 'avisos';

  /**
   * Carga los avisos guardados en el dispositivo.
   * Se llama al iniciar la pantalla principal.
   */
  async cargarAvisos(): Promise<void> {
    const resultado = await Preferences.get({ key: this.CLAVE });
    if (resultado.value) {
      this.avisos = JSON.parse(resultado.value);
      // Recalcula el contador para evitar ids duplicados
      if (this.avisos.length > 0) {
        this.contadorId = Math.max(...this.avisos.map(a => a.id)) + 1;
      }
    }
  }

  /**
   * Guarda la lista completa en el dispositivo.
   * Se llama internamente cada vez que hay un cambio.
   */
  private async guardarAvisos(): Promise<void> {
    await Preferences.set({
      key: this.CLAVE,
      value: JSON.stringify(this.avisos)
    });
  }

  // Retorna la lista actual de avisos
  obtenerAvisos(): Aviso[] {
    return this.avisos;
  }

  // Agrega un aviso nuevo y lo persiste
  async agregarAviso(aviso: Aviso): Promise<void> {
    aviso.id = this.contadorId++;
    this.avisos.push(aviso);
    await this.guardarAvisos();
  }

  /**
   * Elimina un aviso por su id usando splice().
   * Se usa splice en lugar de filter para mutar el array original
   * y mantener la referencia que tiene la pantalla principal.
   */
  async eliminarAviso(id: number): Promise<void> {
    const index = this.avisos.findIndex(a => a.id === id);
    if (index !== -1) {
      this.avisos.splice(index, 1);
      await this.guardarAvisos();
    }
  }

}