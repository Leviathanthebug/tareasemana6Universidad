import React, { useContext, useState } from 'react';
import { Plantilla } from '../modelos/Plantilla';
import { Alumno } from '../modelos/Alumno';
import { Asignatura } from '../modelos/Asignatura';
import { contextAlumno } from '../context/ContextAlumno';

export default function ProviderAlumno({ children }: Plantilla) {
    const [alumnos, setAlumnos] = useState<Alumno[]>([]);
    const [asignaturas, setAsignaturas] = useState<Asignatura[]>([]);

    async function obtenerAlumnos() {
        try {
            const response = await fetch('http://localhost:5000/api/alumnos');
            const data = await response.json();
            setAlumnos(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function agregarAlumno(alumno: Alumno) {
        try {
            const response = await fetch('http://localhost:5000/api/alumnos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(alumno),
            });
            const data = await response.json();
            alert('Alumno agregado correctamente');
            obtenerAlumnos();
        } catch (error) {
            console.error(error);
        }
    }

    async function eliminarAlumno(id: number) {
        try {
            const response = await fetch(`http://localhost:5000/api/alumnos/${id}`, {
                method: 'DELETE',
            });
            const data = await response.json();
            alert('Alumno eliminado correctamente');
            obtenerAlumnos();
        } catch (error) {
            console.error(error);
        }
    }

    async function obtenerAsignaturas(alumnoId: number) {
        try {
            const response = await fetch(`http://localhost:5000/api/asignaturas/alumno/${alumnoId}`);
            const data = await response.json();
            setAsignaturas(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function agregarAsignatura(asignatura: Asignatura) {
        try {
            const response = await fetch('http://localhost:5000/api/asignaturas', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(asignatura),
            });
            const data = await response.json();
            alert('Asignatura agregada correctamente');
        
        } catch (error) {
            console.error(error);
        }
    }

    async function editarAsignatura(asignatura: Asignatura) {
        try {
            const response = await fetch(`http://localhost:5000/api/asignaturas/${asignatura.idAsignatura}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(asignatura),
            });
            const data = await response.json();
            alert('Asignatura actualizada correctamente');
            obtenerAsignaturas(asignatura.alumnoId);
        } catch (error) {
            console.error(error);
        }
    }

    async function eliminarAsignatura(id: number) {
        try {
            const response = await fetch(`http://localhost:5000/api/asignaturas/${id}`, {
                method: 'DELETE',
            });
            const data = await response.json();
            alert('Asignatura eliminada correctamente');
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <contextAlumno.Provider value={{
            alumnos,
            agregarAlumno,
            obtenerAlumnos,
            eliminarAlumno,
            asignaturas,
            obtenerAsignaturas,
            agregarAsignatura,
            editarAsignatura,
            eliminarAsignatura,
        }}>
            {children}
        </contextAlumno.Provider>
    );
}

export const useContextAlumno = () => {
    return useContext(contextAlumno);
};