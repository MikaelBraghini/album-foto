// @ts-nocheck
// screens/CameraScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Camera } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';

export default function CameraScreen({ navigation }) {
    const [hasCameraPermission, setHasCameraPermission] = useState(null);
    const [hasMediaLibraryPermission, setHasMediaLibraryPermission] = useState(null);
    const cameraRef = useRef(null);

    useEffect(() => {
        (async () => {
            const cameraStatus = await Camera.requestCameraPermissionsAsync();
            setHasCameraPermission(cameraStatus.status === 'granted');

            const mediaLibraryStatus = await MediaLibrary.requestPermissionsAsync();
            setHasMediaLibraryPermission(mediaLibraryStatus.status === 'granted');
        })();
    }, []);

    const takePicture = async () => {
        if (cameraRef.current) {
            const { uri } = await cameraRef.current.takePictureAsync();

            if (hasMediaLibraryPermission) {
                const asset = await MediaLibrary.createAssetAsync(uri);
                // Retorna para a tela de formulário com a URI da foto salva
                navigation.navigate('Form', { imageUri: asset.uri });
            }
        }
    };

    if (hasCameraPermission === null || hasMediaLibraryPermission === null) {
        return <View />;
    }
    if (hasCameraPermission === false || hasMediaLibraryPermission === false) {
        return <Text>Sem acesso à câmera ou à galeria.</Text>;
    }

    return (
        <View style={styles.container}>
            <Camera style={styles.camera} ref={cameraRef} />
            <View style={styles.buttonContainer}>
                <Button title="Tirar Foto" onPress={takePicture} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    camera: { flex: 1 },
    buttonContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
});