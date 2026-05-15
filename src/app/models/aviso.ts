/**
 * Interfaz Aviso — define la estructura de datos de un aviso comunitario.
 * Actúa como contrato: todo objeto de tipo Aviso debe tener estos campos.
 */
export interface Aviso {
    id: number;        // Identificador único generado automáticamente
    titulo: string;    // Título del aviso (solo letras, mínimo 5 caracteres)
    descripcion: string; // Descripción detallada (mínimo 20 caracteres, debe contener letras)
    fecha: string;     // Fecha de creación en formato ISO, generada automáticamente
    foto: string;      // Imagen en formato base64 capturada con la cámara
}