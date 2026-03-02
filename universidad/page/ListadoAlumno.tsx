import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { useContextAlumno } from '../provider/ProviderAlumno';

export default function ListadoAlumno({ navigation }: any) {
    const { alumnos, obtenerAlumnos } = useContextAlumno();

    useEffect(() => {
        obtenerAlumnos();
    }, []);

    const irAAsignaturas = (alumnoId: number) => {
        navigation.navigate('AsignaturasAlumno', { alumnoId });
    };

    return (
        <FlatList
            data={alumnos}
            keyExtractor={(item) => item.idAlumno.toString()}
            renderItem={({ item }) => (
                <TouchableOpacity onPress={() => irAAsignaturas(item.idAlumno)} style={styles.item}>
                    <Text>{item.nombreAlumno} - {item.emailAlumno} - {item.cursoAlumno}</Text>
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderColor: '#ccc',
    },
});