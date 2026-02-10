import React, { useState } from "react";
import { StyleSheet, TextInput, View, Alert, Text } from "react-native";
// Importando o botão (supondo que esteja no mesmo diretório ou usando um Touchable)
import { TouchableOpacity } from "react-native";

export default function InputForm({ label, onSave }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");

    const handleSubmit = () => {
        if (name === "" || phone === "") {
            Alert.alert("Erro", "Por favor, preencha todos os campos");
            return;
        }

        // Executa a função que foi passada via props enviando os dados
        if (onSave) {
            onSave({ name, phone });
        }

        console.log("Dados enviados:", { name, phone });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Nome:</Text>
            <TextInput
                style={styles.input}
                onChangeText={setName}
                value={name}
                placeholder="Digite seu nome"
            />

            <Text style={styles.label}>Telefone:</Text>
            <TextInput
                style={styles.input}
                onChangeText={setPhone}
                value={phone}
                placeholder="(00) 00000-0000"
                keyboardType="numeric"
            />

            {/* Botão para executar a ação */}
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>SALVAR DADOS</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        width: "100%",
    },
    label: {
        fontWeight: "bold",
        marginBottom: 5,
        marginLeft: 10,
    },
    input: {
        borderRadius: 15,
        backgroundColor: "white",
        height: 45,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#ddd",
        paddingHorizontal: 15,
    },
    button: {
        backgroundColor: "#007AFF",
        borderRadius: 15,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
});
