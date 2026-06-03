import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function Inicio() {
    return (
        <View style={style.container}>
            <View style={style.card}>
                <Image source={require('../assets/foto2x2.jpeg')} style={style.image} />
                <Text style={style.nombre}>Hanier Enrique Peguero Sánchez</Text>
                <Text style={style.matricula}>Matricula 2024-0012</Text>

                <View style={style.divisor} />
                <Text style={style.subtitle}>Desarrollo software - ITLA</Text>
                <Text style={style.skills}>Backend Developer (.NET)</Text>
            </View>
        </View>
    );
}

const style = StyleSheet.create({
    
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f4f4f4',
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 30,
        alignItems: 'center',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5, 
    },
    image: {
        width: 150,
        height: 150,
        borderRadius: 75, 
        marginBottom: 20,
        borderWidth: 3,
        borderColor: '#0c0c0c',
    },
    nombre: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#333',
        marginBottom: 5,
    },
    matricula: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    divisor: {
        height: 1,
        backgroundColor: '#eee',
        width: '100%',
        marginVertical: 15,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#444',
        marginBottom: 5,
        textAlign: 'center',
    },
    skills: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
    }
});
