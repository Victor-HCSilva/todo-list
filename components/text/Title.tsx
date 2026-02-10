import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Title({ label }) {
    return (
        <View style={styles.container}>
            <Text style={styles.max}>{label}</Text>
        </View>
    );
}

// NOTE: Verificar qual fonte está sendo usada
const custom = {
    font: "Arial",
    textAlign: "center",
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    max: {
        fontSize: 22,
        color: "white",
        fontFamily: custom.font,
        textAlign: custom.textAlign,
        textDecoration: "underline",
    },
});
