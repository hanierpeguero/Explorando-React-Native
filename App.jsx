import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Traductor from './screens/Traductor';
import Inicio from './screens/Inicio';
import Sumadora from './screens/Sumadora';
import Tabla from './screens/Tabla';
import Experiencia from './screens/Experiencia';


const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Inicio" component={Inicio} /> 
        <Drawer.Screen name="Sumadora" component={Sumadora} />
        <Drawer.Screen name="Traductor" component={Traductor} />
        <Drawer.Screen name="Tabla Multiplicar" component={Tabla} />  
        <Drawer.Screen name="Experiencia" component={Experiencia} />
      </Drawer.Navigator>
    </NavigationContainer>
  )
}
