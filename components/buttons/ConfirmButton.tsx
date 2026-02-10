import React from "react";
import { View, Text, StyleSheet, onPress } from "react-native";

export default function ConfirmButton({ label }) {
    return (
        <View style={styles.container}>
            <Text style={styles.button}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 15,
        color: "white",
        borderWidth: 1,
        padding: 6,
        marginBottom: 5,
        textAlign: "center",
        backgroundColor: "black",
    },
});
