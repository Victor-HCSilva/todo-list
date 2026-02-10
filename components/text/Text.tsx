import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function NormalText({ label, type = "med" }) {
    return (
        <View style={styles.container}>
            <Text style={styles[type]}>{label}</Text>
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
    min: {
        fontSize: 12,
        color: "white",
        fontFamily: custom.font,
        textAlign: custom.textAlign,
    },
    med: {
        fontSize: 16,
        color: "white",
        fontFamily: custom.font,
        textAlign: custom.textAlign,
    },
    max: {
        fontSize: 22,
        color: "white",
        fontFamily: custom.font,
        textAlign: custom.textAlign,
    },
});
