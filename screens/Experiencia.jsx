import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';




export default function Experiencia() {
    const [playing, setPlaying] = useState(false);

    const onStateChange = useCallback((state) => {
        if (state === 'ended')
            setPlaying(false);
    })

    return (
        <ScrollView contentContainerStle={style.container}>
            <Text style={style.titulo}>Mi experiencia</Text>
            <View style={style.videoContainer}>
                <YoutubePlayer
                    height={230}
                    play={playing}
                    videoId={'Vmbmpj7h7Ts'}
                    onChangeState={onStateChange}
                />
            </View>

            <View style={style.tarjetaTexto}>
                <Text style={style.subtitulo}>Sobre este proyecto</Text>
                <Text style={style.parrafo}>
                    En este video explico la experiencia al desarrollar mi primera aplicación en React Native.
                </Text>
            </View>
        </ScrollView>
    )
}

const style = StyleSheet.create({
    container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
    marginTop: 10,
  },
  videoContainer: {
    borderRadius: 10,
    overflow: 'hidden', 
    marginBottom: 20,
    elevation: 4,
    backgroundColor: '#000', 
  },
  tarjetaTexto: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#000000',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  parrafo: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
    marginBottom: 15,
  },
});