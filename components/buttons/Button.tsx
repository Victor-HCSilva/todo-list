import React, { useState } from "react";
// Importamos TouchableOpacity para detectar o toque
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function CustomButton({ label, onPressAction }) {
    // Sintaxe correta do useState: [valor, funçãoParaAtualizar]
    const [message, setMessage] = useState("");

    const handlePress = () => {
    // 1. Executa uma ação local (mudar o estado)
        setMessage("Você clicou!");

        // 2. Executa uma ação que veio via props (se existir)
        if (onPressAction) {
            onPressAction();
        }

        console.log("Botão pressionado!");
    };

    return (
        <View style={styles.container}>
            {/* TouchableOpacity permite que o componente responda ao clique */}
            <TouchableOpacity style={styles.button} onPress={handlePress}>
                <Text style={styles.buttonText}>{label}</Text>
            </TouchableOpacity>

            {/* Exibe a mensagem se o estado mudar */}
            {message ? <Text style={styles.statusText}>{message}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
    },
    button: {
        borderRadius: 10,
        borderWidth: 1,
        padding: 10,
        marginBottom: 10,
        backgroundColor: "white",
        width: 200,
    },
    buttonText: {
        color: "black",
        textAlign: "center",
        fontWeight: "bold",
    },
    statusText: {
        marginTop: 10,
        color: "blue",
    },
});
