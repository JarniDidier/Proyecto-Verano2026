import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { RegistroErrors, RegistroUser, UsuariosService } from '../../services/usuarios-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-screen',
  imports: [...SHARED_IMPORTS],
  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  public user!: RegistroUser;
  public errors: RegistroErrors = {};
  public isLoading = false;

  /* Visibilidad contraseña 1 */
  public hide_1 = true;
  public inputType_1: 'password' | 'text' = 'password';

  /* Visibilidad contraseña 2 */
  public hide_2 = true;
  public inputType_2: 'password' | 'text' = 'password';

  /* Edades */
  public edades: Array<{ value: number }> = [];

  /* GRADO DE ESTUDIOS */
  public gradosEstudios = [
    { value: 'preparatoria', label: 'Preparatoria' },
    { value: 'licenciatura', label: 'Licenciatura' },
    { value: 'maestria', label: 'Maestría' },
    { value: 'doctorado', label: 'Doctorado' },
  ];

  /* ESTADOS DE LA REPUBLICA */
  public estados: string[] = [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche',
    'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima',
    'Durango', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco',
    'Estado de México', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León',
    'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
    'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala',
    'Veracruz', 'Yucatán', 'Zacatecas'
  ];

  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.user = this.usuariosService.esquemaUser();
    this.llenarArrayEdades();
  }

  private llenarArrayEdades(): void {
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  // VALIDACIONES


  // LETRAS Y ESPACIOS
  public soloLetras(event: KeyboardEvent): boolean {
    const char = String.fromCharCode(event.charCode);
    const regex = /^[a-zA-ZÀ-ÿ\s]$/;
    return regex.test(char);
  }

  //ALFANUMERICO
  public soloAlfanumerico(event: KeyboardEvent): boolean {
    const char = String.fromCharCode(event.charCode);
    const regex = /^[a-zA-Z0-9]$/;
    return regex.test(char);
  }

  //DIRECCION
  public soloDireccion(event: KeyboardEvent): boolean {
    const char = String.fromCharCode(event.charCode);
    const regex = /^[a-zA-ZÀ-ÿ0-9\s,.\-#]$/;
    return regex.test(char);
  }

  //FORZRA MAYUSCULAS PARA CURP Y RFC
  public forzarMayusculas(campo: 'curp' | 'rfc', event: Event): void {
    const input = event.target as HTMLInputElement;
    const valor = input.value.toUpperCase();
    input.value = valor;
    this.user[campo] = valor;
  }

  //VISIBILIDAD DE CONTRASEÑAS
  public showPassword(): void {
    this.hide_1 = !this.hide_1;
    this.inputType_1 = this.hide_1 ? 'password' : 'text';
  }

  public showPassword2(): void {
    this.hide_2 = !this.hide_2;
    this.inputType_2 = this.hide_2 ? 'password' : 'text';
  }



  //Validaciones al enviar
  public registrar(): void {
    if (this.isLoading) return;

    this.errors = {};

    // Nombre
    if (!this.user.first_name?.trim()) {
      this.errors['first_name'] = 'El nombre es requerido.';
    }

    // Apellidos
    if (!this.user.last_name?.trim()) {
      this.errors['last_name'] = 'Los apellidos son requeridos.';
    }

    // ID
    if (!this.user.id_usuario) {
      this.errors['id_usuario'] = 'El ID de usuario es requerido.';
    } else if (!/^[a-zA-Z0-9]{8}$/.test(this.user.id_usuario)) {
      this.errors['id_usuario'] = 'El ID debe tener exactamente 8 caracteres alfanuméricos.';
    }

    // Correo
    if (!this.user.email) {
      this.errors['email'] = 'El correo es requerido.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.user.email)) {
      this.errors['email'] = 'Ingresa un correo electrónico válido.';
    }

    // Contraseña
    if (!this.user.password) {
      this.errors['password'] = 'La contraseña es requerida.';
    } else if (this.user.password.length < 8) {
      this.errors['password'] = 'La contraseña debe tener al menos 8 caracteres.';
    }

    // Confirmar contraseña
    if (!this.user.confirmar_password) {
      this.errors['confirmar_password'] = 'Confirma tu contraseña.';
    } else if (this.user.password !== this.user.confirmar_password) {
      this.errors['confirmar_password'] = 'Las contraseñas no coinciden.';
    }

    // CURP
    if (!this.user.curp) {
      this.errors['curp'] = 'La CURP es requerida.';
    } else if (!/^[A-Z0-9]{18}$/.test(this.user.curp)) {
      this.errors['curp'] = 'La CURP debe tener exactamente 18 caracteres alfanuméricos en mayúsculas.';
    }

    // RFC
    if (!this.user.rfc) {
      this.errors['rfc'] = 'El RFC es requerido.';
    } else if (!/^[A-Z0-9]{12,13}$/.test(this.user.rfc)) {
      this.errors['rfc'] = 'El RFC debe tener 12 o 13 caracteres alfanuméricos en mayúsculas.';
    }

    // Telefono
    if (!this.user.telefono) {
      this.errors['telefono'] = 'El teléfono es requerido.';
    }

    // Ciudad
    if (!this.user.ciudad?.trim()) {
      this.errors['ciudad'] = 'La ciudad es requerida.';
    }

    // Direccion
    if (!this.user.direccion?.trim()) {
      this.errors['direccion'] = 'La dirección es requerida.';
    }

    // Estado
    if (!this.user.estado) {
      this.errors['estado'] = 'Selecciona un estado.';
    }

    // Grado de estudios
    if (!this.user.grado_estudios) {
      this.errors['grado_estudios'] = 'Selecciona un grado de estudios.';
    }

    // Edad
    if (!this.user.edad) {
      this.errors['edad'] = 'Selecciona tu edad.';
    }

    // érminos y condiciones
    if (!this.user.terminos_condiciones) {
      this.errors['terminos_condiciones'] = 'Debes aceptar los Términos y Condiciones.';
    }

    // Si hay errores, detener
    if (Object.keys(this.errors).length > 0) return;

    // Sin errores → continuar con el registro
    this.isLoading = true;
    console.log('Registro de usuario:', this.user);
    // Aqui llamas a tu servicio de registro
  }

  public terminosCondiciones(): void {
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public goLogin(): void {
    this.router.navigate(['']);
  }
}
