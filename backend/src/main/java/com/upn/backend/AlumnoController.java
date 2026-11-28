
package com.upn.backend;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alumnos")
public class AlumnoController {

    private final AlumnoRepository repository;

    public AlumnoController(AlumnoRepository repository) {
        this.repository = repository;
    }

    // Listar todos los alumnos
    @GetMapping
    public List<Alumno> listar() {
        return repository.findAll(Sort.by("id"));
    }

    // Registrar un nuevo alumno
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Alumno registrar(@RequestBody Alumno alumno) {
        alumno.setId(null);
        return repository.save(alumno);
    }

    // Eliminar un alumno por su ID
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            throw new org.springframework.web.server.ResponseStatusException(
                HttpStatus.NOT_FOUND, "Alumno no encontrado"
            );
        }

        repository.deleteById(id);
    }
}
