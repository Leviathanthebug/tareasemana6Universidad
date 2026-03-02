import { View, Text } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from '../page/Home';
import ListadoAlumno from '../page/ListadoAlumno';
import AsignaturasAlumno from '../page/AsignaturaAlumno';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function AlumnoStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="ListaAlumnos" component={ListadoAlumno} options={{ title: 'Alumnos' }} />
            <Stack.Screen name="AsignaturasAlumno" component={AsignaturasAlumno} options={{ title: 'Asignaturas' }} />
        </Stack.Navigator>
    );
}

export default function NavBar() {
    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Home" component={Home} />
                <Tab.Screen name="Alumnos" component={AlumnoStack} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}