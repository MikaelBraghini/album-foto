// screens/FormScreen.js
import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Image, Text } from 'react-native';
import apiClient from '../api/client';

export default function FormScreen({ route, navigation }) {
    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [uri, setUri] = useState(null);

    const fotoToEdit = route.params?.foto;
    const newImageUri = route.params?.imageUri;

    useEffect(() => {
        if (fotoToEdit) {
            setTitulo(fotoToEdit.titulo_foto);
            setDescricao(fotoToEdit.descricao_foto);
            setUri(fotoToEdit.uri);
        }
    }, [fotoToEdit]);

    useEffect(() => {
        if (newImageUri) {
            setUri(newImageUri);
        }
    }, [newImageUri]);

    const handleSave = async () => {
        if (!titulo || !descricao || !uri) {
            alert('Todos os campos são obrigatórios!');
            return;
        }

        const data = {
            titulo_foto: titulo,
            descricao_foto: descricao,
            uri: uri,
            data_foto: new Date().toISOString(),
        };

        try {
            if (fotoToEdit) {
                // Modo de Edição (Update)
                await apiClient.put(`/fotos/${fotoToEdit.id}`, data);
            } else {
                // Modo de Criação (Create)
                await apiClient.post('/fotos', data);
            }
            navigation.navigate('Home');
        } catch (error) {
            console.error("Erro ao salvar a foto:", error);
        }
    };

    return (
        <View style={styles.container}>
            <Button title="Tirar Nova Foto" onPress={() => navigation.navigate('Camera')} />

            {uri && <Image source={{ uri: uri }} style={styles.imagePreview} />}
            {!uri && <Text style={styles.placeholder}>Nenhuma imagem selecionada</Text>}

            <TextInput
                placeholder="Título da Foto"
                value={titulo}
                onChangeText={setTitulo}
                style={styles.input}
            />
            <TextInput
                placeholder="Descrição"
                value={descricao}
                onChangeText={setDescricao}
                style={styles.input}
            />
            <Button title="Salvar" onPress={handleSave} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    imagePreview: { width: '100%', height: 200, marginBottom: 20, borderRadius: 8 },
    placeholder: { textAlign: 'center', marginVertical: 20, color: 'gray' },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
});