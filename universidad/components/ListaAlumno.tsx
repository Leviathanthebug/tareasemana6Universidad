import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { useContextAlumno } from '../provider/ProviderAlumno';

export default function ListaAlumno() {

  const {alumnos, eliminarAlumno} = useContextAlumno();


  return (
    <FlatList
    data={alumnos}
    renderItem={({item}) => 
        <View>
            <Text>{item.idAlumno} - {item.nombreAlumno} - {item.emailAlumno} - {item.cursoAlumno}</Text>
            <TouchableOpacity onPress={() => eliminarAlumno(item.idAlumno)} style={styles.button}>
                <Text>Eliminar</Text>
            </TouchableOpacity>
        </View>
    }
   
    keyExtractor={item => item.idAlumno.toString()}
    >


    </FlatList>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  button: {
    backgroundColor: 'red',
    color: 'white',
    padding: 10,
    borderRadius: 5,
    textAlign: 'center',
  },
});