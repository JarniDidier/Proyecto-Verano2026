import { Injectable } from '@angular/core';

export interface RegistroUser {
  first_name: string;
  last_name: string;
  id_usuario: string;
  email: string;
  password: string;
  confirmar_password: string;
  curp: string;
  rfc: string;
  telefono: string;
  ciudad: string;
  direccion: string;
  estado: string;
  grado_estudios: string;
  edad: number | null;
  terminos_condiciones: boolean;
}

export interface PerfilUsuarioUI {
  first_name: string;
  last_name: string;
  email: string;
  telefono: string;
  estado: string;
  ciudad: string;
  edad: number | null;

  // extras para UI
  codigo?: string;
  fecha_registro?: string;
  photoUrl?: string;
  rolEtiqueta?: string;
}

// Al extender RegistroUser, RegistroErrors ahora incluye automáticamente
// todos los campos nuevos gracias a "keyof RegistroUser"
export type RegistroErrors = Partial<Record<keyof RegistroUser, string>>;

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {

  public esquemaUser(): RegistroUser {
    return {
      first_name: '',
      last_name: '',
      id_usuario: '',
      email: '',
      password: '',
      confirmar_password: '',
      curp: '',
      rfc: '',
      telefono: '',
      ciudad: '',
      direccion: '',
      estado: '',
      grado_estudios: '',
      edad: null,
      terminos_condiciones: false,
    };
  }

}
