import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home-component/home-component';
import { AboutUsComponent } from './pages/about-us-component/about-us-component';
import { ProjectsComponent } from './pages/projects-component/projects-component';
import { ContactComponent } from './pages/contact-component/contact-component';
import { SocioComponent } from './pages/socio-component/socio-component';
import { BlogComponent } from './pages/blog-component/blog-component';
import { NoticiaComponent } from './pages/noticia-component/noticia-component';
import { RelatoComponent } from './pages/relato-component/relato-component';
import { ContenedorComponent } from './pages/contenedor-component/contenedor-component';
import { PoliticaPrivacidad } from './pages/politica-privacidad/politica-privacidad';
import { Error404 } from './error404/error404';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'inicio' },
    { path: 'Error404', component: Error404 },
    { path: 'inicio', component: HomeComponent },
    { path: 'nosotros', component: AboutUsComponent },
    { path: 'proyectos', component: ProjectsComponent },
    { path: 'contacto', component: ContactComponent },
    { path: 'blog', component: BlogComponent },
    { path: 'relatos', component: RelatoComponent },
    { path: 'socio', component: SocioComponent },
    { path: 'politica-privacidad', component: PoliticaPrivacidad },
    { path: 'relato/:id', component: ContenedorComponent },
    { path: 'noticia/:id', component: NoticiaComponent },
    { path: 'estacion', loadComponent: () => import('./pages/estacion/estacion').then(m => m.EstacionComponent) },
    { path: '**', redirectTo: 'Error404' }
];
