import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import React from 'react';
import { useContextAlumno } from '../provider/ProviderAlumno';
import { Asignatura } from '../modelos/Asignatura';

interface Props {
    alumnoId: number;
    onEdit?: (asignatura: Asignatura) => void;
}

export default function ListaAsignatura({ alumnoId, onEdit }: Props) {
    const { asignaturas, eliminarAsignatura, obtenerAsignaturas } = useContextAlumno();

    React.useEffect(() => {
        obtenerAsignaturas(alumnoId);
    }, [alumnoId]);

    const handleDelete = (id: number) => {
        Alert.alert(
            'Eliminar asignatura',
            '¿Estás seguro?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    onPress: async () => {
                        await eliminarAsignatura(id);
                        obtenerAsignaturas(alumnoId); 
                    },
                },
            ]
        );
    };

    return (
        <FlatList
            data={asignaturas}
            keyExtractor={(item) => item.idAsignatura.toString()}
            renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                    <Text style={styles.itemText}>
                        {item.nombreAsignatura} - {item.descripcion}
                    </Text>
                    <View style={styles.buttons}>
                        <TouchableOpacity onPress={() => onEdit && onEdit(item)} style={styles.editButton}>
                            <Text style={styles.buttonText}>Editar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDelete(item.idAsignatura)} style={styles.deleteButton}>
                            <Text style={styles.buttonText}>Eliminar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
            ListEmptyComponent={<Text>No hay asignaturas para este alumno</Text>}
        />
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemText: {
        flex: 1,
    },
    buttons: {
        flexDirection: 'row',
    },
    editButton: {
        backgroundColor: 'blue',
        padding: 5,
        borderRadius: 5,
        marginRight: 5,
    },
    deleteButton: {
        backgroundColor: 'red',
        padding: 5,
        borderRadius: 5,
    },
    buttonText: {
        color: 'white',
    },
});