import React, { useState, useEffect } from "react";
import {
    TouchableOpacity,
    Alert,
    Text,
    View,
    StyleSheet,
    TextInput,
} from "react-native";
import Auth from "../service/auth";

export default function Page() {
    // const value = "";
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const submit = async () => {
        if (username.trim() === "" || password.trim() === "") {
            Alert.alert("Erro", "Preencha todos os campos", [{ text: "Ok" }]);
            return;
        }
        Auth(username, password);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput
                style={styles.input}
                value={username}
                placeholder="Type your username"
                onChangeText={setUsername}
            />

            <TextInput
                style={styles.input}
                value={password}
                placeholder="Type your password"
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={submit}>
                <Text style={styles.buttonText}>Enter</Text>
            </TouchableOpacity>
        </View>
    );
}

const COLORS = {
    orange: "#E35336",
    white: "white",
    black: "black",
};
const button = {
    width: 340,
    height: 60,
};

const styles = StyleSheet.create({
    container: {
        flex: 1, // Faz o contêiner ocupar a tela toda
        justifyContent: "center", // Centro vertical
        alignItems: "center", // Centro horizontal
        backgroundColor: "darkred",
        textAlign: "center",
    },
    text: {
        color: COLORS.white,
        fontSize: 15,
        textAlign: "center",
    },
    title: {
        color: COLORS.white,
        fontSize: 24,
        textAlign: "center",
    },
    input: {
        marginTop: 20,
        padding: 10,
        textAlign: "center",
        backgroundColor: COLORS.white,
        color: "gray",
        borderRadius: 15,
        borderColor: "black",
        border: 4,
        width: button.width,
    },
    button: {
        backgroundColor: COLORS.orange,
        borderRadius: 15,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
        width: 170,
    },
    buttonText: {
        color: COLORS.white,
        fontWeight: "bold",
    },
});
