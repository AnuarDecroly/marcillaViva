import { Component, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-socio-component',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './socio-component.html',
  styleUrl: './socio-component.css',
})
export class SocioComponent implements AfterViewInit {

  socioForm: FormGroup;

  formasPago = ['Bizum', 'Transferencia', 'PayPal'];

  constructor(private fb: FormBuilder) {
    // SIN VALIDATORS: validación manual con JS
    this.socioForm = this.fb.group({
      nombre: [''],
      apellidos: [''],
      dni: [''],
      domicilio: [''],
      email: [''],
      telefono: [''],
      formaPago: [''],
      aceptaPoliticas: [false],
    });
  }

  ngAfterViewInit(): void {
    // ------ FUNCIONES DE VALIDACIÓN ------
    const validarInput = (input: HTMLInputElement, pattern: string, errorMsg: string) => {
      const regex = new RegExp(pattern);
      if (!regex.test(input.value)) {
        input.classList.add('error');
        input.placeholder = errorMsg;
        return false;
      } else {
        input.classList.remove('error');
        return true;
      }
    };

    const convertirAMayusculas = (input: HTMLInputElement) => {
      input.value = input.value.toUpperCase();
    };

    // ------ EVENTOS POR CAMPO ------
    const addBlur = (id: string, pattern: string, msg: string, upper = false) => {
      const el = document.getElementById(id) as HTMLInputElement;
      if (el) {
        el.addEventListener('blur', () => {
          if (upper) convertirAMayusculas(el);
          validarInput(el, pattern, msg);
          this.verificarFormulario();
        });
      }
    };

    addBlur('nombre', "^[A-ZÁÉÍÓÚÑ ]+$", "Solo letras en MAYÚSCULAS", true);
    addBlur('apellidos', "^[A-ZÁÉÍÓÚÑ ]+$", "Solo letras en MAYÚSCULAS", true);
    addBlur('dni', "^\\d{8}[A-Za-z]$", "8 números y 1 letra");
    addBlur('domicilio', "^[A-Z0-9ÁÉÍÓÚÑ ]+$", "Dirección en MAYÚSCULAS", true);
    addBlur('email', "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$", "Formato email inválido");
    addBlur('telefono', "^\\d{9}$", "Exactamente 9 dígitos");
  }

  // ------ ACTIVAR O DESACTIVAR EL BOTÓN ------
  verificarFormulario() {
    const campos = [
      { id: 'nombre', pattern: /^[A-ZÁÉÍÓÚÑ ]+$/ },
      { id: 'apellidos', pattern: /^[A-ZÁÉÍÓÚÑ ]+$/ },
      { id: 'dni', pattern: /^\d{8}[A-Za-z]$/ },
      { id: 'domicilio', pattern: /^[A-Z0-9ÁÉÍÓÚÑ ]+$/ },
      { id: 'email', pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ },
      { id: 'telefono', pattern: /^\d{9}$/ }
    ];

    let valido = true;

    for (let c of campos) {
      const el = document.getElementById(c.id) as HTMLInputElement;
      if (!el || !c.pattern.test(el.value)) {
        valido = false;
        break;
      }
    }

    const politicas = document.getElementById('aceptaPoliticas') as HTMLInputElement;
    if (!politicas?.checked) valido = false;

    const btn = document.getElementById('enviarBtn') as HTMLButtonElement;
    if (btn) btn.disabled = !valido;
  }

  enviar() {
    this.verificarFormulario();

    if (document.getElementById('enviarBtn')?.getAttribute('disabled') === null) {
      console.log("Datos enviados:", this.socioForm.value);
      /*this.redirigirPago();*/
    } else {
      console.log("Formulario incorrecto.");
    }
  }
 
  /*
  redirigirPago() {
    window.location.href = "https://buy.stripe.com/test_abc123";
  }
    */
}
