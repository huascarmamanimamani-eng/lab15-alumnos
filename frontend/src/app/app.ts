
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alumno, AlumnoService } from './alumno.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {

  alumnos: Alumno[] = [];
  nuevoAlumno: Alumno = { nombre: '', carrera: '' };
  cargando = false;
  mensajeError = '';

  constructor(private alumnoService: AlumnoService) {}

  ngOnInit(): void {
    this.cargarAlumnos();
  }

  cargarAlumnos(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.alumnoService.listar().subscribe({
      next: (data) => {
        this.alumnos = data;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error al cargar alumnos:', error);
        this.mensajeError = 'No se pudo cargar la lista de alumnos.';
        this.cargando = false;
      },
    });
  }

  registrarAlumno(): void {
    if (!this.nuevoAlumno.nombre.trim() ||
        !this.nuevoAlumno.carrera.trim()) {
      return;
    }

    this.mensajeError = '';

    this.alumnoService.crear(this.nuevoAlumno).subscribe({
      next: () => {
        this.nuevoAlumno = { nombre: '', carrera: '' };
        this.cargarAlumnos();
      },
      error: (error) => {
        console.error('Error al registrar alumno:', error);
        this.mensajeError = 'No se pudo registrar el alumno.';
      },
    });
  }

  borrarAlumno(id?: number): void {
    if (id === undefined) return;

    this.mensajeError = '';

    this.alumnoService.eliminar(id).subscribe({
      next: () => this.cargarAlumnos(),
      error: (error) => {
        console.error('Error al eliminar alumno:', error);
        this.mensajeError = 'No se pudo eliminar el alumno.';
      },
    });
  }
}
