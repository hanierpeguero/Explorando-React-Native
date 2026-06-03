import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Keyboard }  from 'react-native';

export default function Tabla() {
    const [numero, setNumero] = useState('');
    const [resultado, setResultado] = useState('');
    const [lineasTabla, setLineasTabla] = useState([]);

    const calcularTabla = () => {
        const num = parseInt(numero);

        if (isNaN(num)) {
            setResultado('Por favor, ingresa un número válido.');
            setLineasTabla([]);
            return;
        } 

        setResultado(`Tabla del número ${num}: `)

        const nuevasLineas = [];
        for (let i = 1; i <= 13; i++) {
            nuevasLineas.push({
                id: i,
                texto: `${num} x ${i} = ${num * i}`
            });
        }

        setLineasTabla(nuevasLineas);
        Keyboard.dismiss();
    };

    return (
        <View style={style.container}>
            <Text style ={style.titulo}>Tablas de Multiplicar</Text>

            <TextInput 
                style={style.input}
                placeholder="¿Cuál tabla?"
                keyboardType="numeric"
                value={numero}
                onChangeText={setNumero}
            />
            <Button title="Generar Tabla" onPress={calcularTabla} color="#0056b3" />
            {resultado !== '' && (
                <Text style={style.subtitulo}>{resultado}</Text>
            )}

            <ScrollView style={style.scrollContainer} showsHorizontalScrollIndicator={false}>
                {lineasTabla.map((item) => (
                    <View key={item.id} style={style.fila}>
                        <Text style={style.textoFila}>{item.texto}</Text>
                    </View>
                ))}
            </ScrollView>

        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#fff',
        paddingTop: 30
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottn: 20,
        textAlign: 'center',
        color: '#333'
    },
    input:{
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        marginBotton: 15,
        borderRadius: 8,
        fontSize: 18,
        backgroundColor: '#f9f9f9'
    },
    subtitulo: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 20,
        marginBottom: 10,
        color: '#555'
    },
    scrollContainer: {
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 8
    },
    fila: {
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        backgroundColor: '#fafafa'
    },
    textoFila:{
        fontSize: 18,
        color: '#333',
        fontWeightL: '500',
        fontFamily: 'Platform' === 'ios' ? 'Courier' : 'monospace'
    },
});