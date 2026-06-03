import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Keyboard } from "react-native";

export default function Sumadora() {
    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [resultado, setResultado] = useState(null);

    const realizarSuma = () => {
        const n1 = parseInt(numero1);
        const n2 = parseInt(numero2);

        if (isNaN(n1) || isNaN(n2)) {
            setResultado('Por favor, ingresa números válidos.');
        } else {
            const suma = n1 + n2;
            setResultado(`El resultado es ${suma}`);
        }
        Keyboard.dismiss();
    };

    const limpiarCampos = () => {
        setNumero1('');
        setNumero2('');
        setResultado(null);
    };

    return (
        <View style={style.container}>
            <Text style={style.titulo}>Sumadora</Text>
            <TextInput 
                style={style.input}
                placeholder="Primer número"
                keyboardType="numeric"
                value={numero1}
                onChangeText={setNumero1}
            />
            <TextInput 
                style={style.input}
                placeholder="Segundo número"
                keyboardType="numeric"
                value={numero2}
                onChangeText={setNumero2}
            />

            <View style={style.buttonContainer}>
                <Button title="Sumar"  onPress={realizarSuma} color="#6c757d" />
            </View>
            {resultado !== null && (
                <View style={style.resultadoBox}>
                    <Text style={style.resultadoText}>{resultado}</Text>
                </View>
            )}
        </View>
    );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 18,
    backgroundColor: '#f9f9f9',
  },
  buttonContainer: {
    marginVertical: 5,
    borderRadius: 8,
    overflow: 'hidden', 
  },
  resultadoBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#e9ecef',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ced4da',
  },
  resultadoTexto: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    color: '#495057',
  },
});