import { createContext } from "react";
import { Alumno } from "../modelos/Alumno";
import { Asignatura } from "../modelos/Asignatura";

export interface AppContextType {
    alumnos: Alumno[];
    agregarAlumno: (alumno: Alumno) => void;
    obtenerAlumnos: () => void;
    eliminarAlumno: (id: number) => void;
    // Asignaturas
    asignaturas: Asignatura[];
    obtenerAsignaturas: (alumnoId: number) => void;
    agregarAsignatura: (asignatura: Asignatura) => void;
    editarAsignatura: (asignatura: Asignatura) => void;
    eliminarAsignatura: (id: number) => void;
}

export const contextAlumno = createContext<AppContextType>({
    alumnos: [],
    agregarAlumno: () => {},
    obtenerAlumnos: () => {},
    eliminarAlumno: () => {},
    asignaturas: [],
    obtenerAsignaturas: () => {},
    agregarAsignatura: () => {},
    editarAsignatura: () => {},
    eliminarAsignatura: () => {},
});