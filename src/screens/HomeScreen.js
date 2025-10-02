// screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet, Alert } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import apiClient from '../api/client';

export default function HomeScreen({ navigation }) {
    const [fotos, setFotos] = useState([]);
    const isFocused = useIsFocused();

    const fetchFotos = async () => {
        try {
            const response = await apiClient.get('/fotos');
            setFotos(response.data);
        } catch (error) {
            console.error("Erro ao buscar fotos:", error);
        }
    };

    useEffect(() => {
        if (isFocused) {
            fetchFotos();
        }
    }, [isFocused]);

    const handleDelete = (id) => {
        Alert.alert(
            "Confirmar Exclusão",
            "Você tem certeza que deseja excluir esta foto?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    onPress: async () => {
                        try {
                            await apiClient.delete(`/fotos/${id}`);
                            fetchFotos(); // Atualiza a lista
                        } catch (error) {
                            console.error("Erro ao deletar foto:", error);
                        }
                    },
                    style: "destructive",
                },
            ]
        );
    };

    const renderItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <Image source={{ uri: item.uri }} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{item.titulo_foto}</Text>
                <Text>{item.descricao_foto}</Text>
                <Text style={styles.date}>{new Date(item.data_foto).toLocaleDateString()}</Text>
            </View>
            <View style={styles.actionsContainer}>
                <Button title="Editar" onPress={() => navigation.navigate('Form', { foto: item })} />
                <Button title="Excluir" color="red" onPress={() => handleDelete(item.id)} />
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Button title="Adicionar Nova Foto" onPress={() => navigation.navigate('Form')} />
            <FlatList
                data={fotos}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    itemContainer: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' },
    image: { width: '100%', height: 200, borderRadius: 8 },
    textContainer: { paddingVertical: 10 },
    title: { fontSize: 18, fontWeight: 'bold' },
    date: { fontSize: 12, color: 'gray', marginTop: 5 },
    actionsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
});