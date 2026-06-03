import React from 'react';
import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Keyboard } from 'react-native';

export default function Traductor() {
    const [numero, setNumero] = useState('');
    const [resultado, setResultado] = useState('');

    const convertirALetras = (num) => {
        if (num === 1000) return 'mil';
        if (num === 0) return 'cero';
        const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
        const decenas = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
        const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
        const especiales = { 11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce', 15: 'quince', 16: 'dieciséis', 
            17: 'diecisiete', 18: 'dieciocho', 19: 'diecinueve', 21: 'veintiuno', 22: 'veintidos',
            23: 'veintitres', 24: 'veinticuatro', 25: 'veinticinco', 26: 'veintiséis', 27: 'veintisiete',
            28: 'veintiocho', 29: 'veintinueve'
         };
         let texto = '';
         if (num >= 100) {
            texto += centenas[Math.floor(num / 100)] + ' ';
            num %= 100;
         }
         if (num > 0) {
            if (especiales[num]) {
                texto += especiales[num] + ' ';
                num = 0;
            } else if (num >= 10) {
                texto += decenas[Math.floor(num / 10)];
                if (num % 10 > 0) texto += ' y ';
                num %= 10;
            }
            texto += unidades[num];
         }
         return texto.trim();
    };

    const manejarTraduccion = () => {
        const valor = parseInt(numero);
        if (isNaN(valor) || valor < 1 || valor > 1000) {
            setResultado('Por favor, ingresa un número válido entre 1 y 1000.')
        } else {
            setResultado(convertirALetras(valor).toUpperCase());
        }
        Keyboard.dismiss();
    };

    return (
        <View style={style.container}>
             <Text style={style.titulo}>Traductor de Números</Text>
            <TextInput
                style={style.input}
                placeholder="Ingresa un número del 1 al 1000"
                keyboardType="numeric"
                value={numero}
                onChangeText={setNumero} 
            />
            <Button title="Traducir a letras" onPress={manejarTraduccion} />
            {resultado !== '' && <Text style={style.resultado}>{resultado}</Text>}
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#fff'
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 20,
        textAlign: 'center'
    },
    resultado: {
        fontSize: 22,
        marginTop: 20,
        color: '#0056b3',
        textAlign: 'center',
        fontWeight: '600'
    }
});