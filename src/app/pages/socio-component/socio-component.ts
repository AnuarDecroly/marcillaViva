import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import emailjs from '@emailjs/browser';

@Component({
    selector: 'app-socio-component',
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink, RouterLinkActive],
    templateUrl: './socio-component.html',
    styleUrl: './socio-component.css',
})
export class SocioComponent {

    socioForm: FormGroup;

    // 🔑 EmailJS (REEMPLAZA)
    serviceID = 'service_65cgrae';
    templateID = 'template_i5lvxzo';
    publicKey = 'EOMsflGprRSS18cW2';

    constructor(private fb: FormBuilder) {
        this.socioForm = this.fb.group({
            nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
            apellidos: [''],
            // dni: [''],
            domicilio: [''],
            email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
            telefono: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
            // formaPago: [''],
            aceptaPoliticas: [false, Validators.requiredTrue],
        });
    }

    enviar() {
        if (this.socioForm.valid) {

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
                },
                (error) => {
                    console.error(error);
                    alert('❌ Error al enviar la solicitud');
                }
            );
        }
    }
}
