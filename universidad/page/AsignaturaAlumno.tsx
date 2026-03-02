import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useContextAlumno } from '../provider/ProviderAlumno';
import ListaAsignatura from '../components/ListaAsignatura';
import { Asignatura } from '../modelos/Asignatura';

export default function AsignaturasAlumno({ route, navigation }: any) {
    const { alumnoId } = route.params; 
    const { agregarAsignatura, editarAsignatura } = useContextAlumno();

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [editando, setEditando] = useState<Asignatura | null>(null);

    const handleGuardar = async () => {
        if (!nombre.trim()) {
            Alert.alert('Error', 'El nombre es obligatorio');
            return;
        }

        if (editando) {
            const asignaturaEditada: Asignatura = {
                ...editando,
                nombreAsignatura: nombre,
                descripcion,
            };
            await editarAsignatura(asignaturaEditada);
            setEditando(null);
        } else {
            const nueva: Asignatura = {
                idAsignatura: 0, 
                nombreAsignatura: nombre,
                descripcion,
                alumnoId: alumnoId,
            };
            await agregarAsignatura(nueva);
        }
        setNombre('');
        setDescripcion('');
    };

    const handleEditar = (asignatura: Asignatura) => {
        setEditando(asignatura);
        setNombre(asignatura.nombreAsignatura);
        setDescripcion(asignatura.descripcion);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Asignaturas del Alumno</Text>

            <TextInput
                placeholder="Nombre de la asignatura"
                value={nombre}
                onChangeText={setNombre}
                style={styles.input}
            />
            <TextInput
                placeholder="Descripción"
                value={descripcion}
                onChangeText={setDescripcion}
                style={styles.input}
            />

            <TouchableOpacity onPress={handleGuardar} style={styles.saveButton}>
                <Text style={styles.buttonText}>{editando ? 'Actualizar' : 'Guardar'}</Text>
            </TouchableOpacity>

            <ListaAsignatura alumnoId={alumnoId} onEdit={handleEditar} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    saveButton: {
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});