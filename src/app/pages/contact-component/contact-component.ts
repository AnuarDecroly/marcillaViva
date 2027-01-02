import { Component } from '@angular/core';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact-component',
  templateUrl: './contact-component.html',
  styleUrls: ['./contact-component.css'],
})
export class ContactComponent {
    mapa = false;

  // ⬇️ Datos de EmailJS (reemplázalos)
  serviceID = 'service_65cgrae';
  templateID = 'template_68uuu6c';
  publicKey = 'EOMsflGprRSS18cW2';

  sendEmail(event: Event) {
    event.preventDefault(); // evita recargar la página

    const form = event.target as HTMLFormElement;

    emailjs.sendForm(
      this.serviceID,
      this.templateID,
      form,
      this.publicKey
    ).then(
      () => {
        alert('✅ Mensaje enviado correctamente');
        form.reset();
      },
      (error) => {
        console.error(error);
        alert('❌ Error al enviar el mensaje');
      }
    );
  }
}
