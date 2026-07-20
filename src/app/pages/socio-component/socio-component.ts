import { Component, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import emailjs from '@emailjs/browser';

@Component({
    selector: 'app-socio-component',
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink, RouterLinkActive],
    templateUrl: './socio-component.html',
    styleUrl: './socio-component.css',
})
export class SocioComponent implements AfterViewInit {

    socioForm: FormGroup;

    // 🔑 EmailJS (REEMPLAZA)
    serviceID = 'service_65cgrae';
    templateID = 'template_i5lvxzo';
    publicKey = 'EOMsflGprRSS18cW2';

    constructor(private fb: FormBuilder) {
        this.socioForm = this.fb.group({
            nombre: [''],
            apellidos: [''],
            // dni: [''],
            domicilio: [''],
            email: [''],
            telefono: [''],
            // formaPago: [''],
            aceptaPoliticas: [false],
        });
    }

    ngAfterViewInit(): void {

        const validarInput = (input: HTMLInputElement, pattern: string) => {
            const regex = new RegExp(pattern);
            return regex.test(input.value);
        };

        const convertirAMayusculas = (input: HTMLInputElement) => {
            input.value = input.value.toUpperCase();
        };

        const addBlur = (id: string, pattern: string, upper = false) => {
            const el = document.getElementById(id) as HTMLInputElement;
            if (el) {
                el.addEventListener('blur', () => {
                    if (upper) convertirAMayusculas(el);
                    this.verificarFormulario();
                });
            }
        };

        addBlur('nombre', "^[A-ZÁÉÍÓÚÑ ]+$", true);
        addBlur('apellidos', "^[A-ZÁÉÍÓÚÑ ]+$", true);
        // addBlur('dni', "^\\d{8}[A-Za-z]$");
        addBlur('domicilio', "^[A-Z0-9ÁÉÍÓÚÑ ]+$", true);
        addBlur('email', "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");
        addBlur('telefono', "^\\d{9}$");
    }

    verificarFormulario() {
        const campos = [
            // { id: 'nombre', pattern: /^[A-ZÁÉÍÓÚÑ ]+$/ },
            // { id: 'apellidos', pattern: /^[A-ZÁÉÍÓÚÑ ]+$/ },
            //   { id: 'dni', pattern: /^\d{8}[A-Za-z]$/ },
            // { id: 'domicilio', pattern: /^[A-Z0-9ÁÉÍÓÚÑ ]+$/ },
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

        const btn = document.getElementById('enviarBtn') as HTMLButtonElement;

        if (!btn.disabled) {

            const data = {
                nombre: this.socioForm.value.nombre,
                apellidos: this.socioForm.value.apellidos,
                // dni: this.socioForm.value.dni,
                domicilio: this.socioForm.value.domicilio,
                email: this.socioForm.value.email,
                telefono: this.socioForm.value.telefono,
                // forma_pago: this.socioForm.value.formaPago
            };

            emailjs.send(
                this.serviceID,
                this.templateID,
                data,
                this.publicKey
            ).then(
                () => {
                    alert('✅ Solicitud enviada correctamente');
                    this.socioForm.reset();
                    btn.disabled = true;
                },
                (error) => {
                    console.error(error);
                    alert('❌ Error al enviar la solicitud');
                }
            );
        }
    }
}
