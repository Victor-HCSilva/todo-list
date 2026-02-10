import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";

export default function Page() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <TextInput style={styles.input}>username</TextInput>
      <TextInput style={styles.input}>password</TextInput>
      <TextInput style={styles.confirmButton}>Enter</TextInput>
      <Text style={styles.text}>sig in</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
    backgroundColor: "darkred",
    textAlign: "center",
  },
  text: {
    color: "red",
    textAlign: "center",
  },
  title: {
    color: "orange",
    fontSize: 24,
    marginBottom: 10,
    textAlign: "center",
  },
  input: {
    borderRadius: 10,
    color: "white",
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    textAlign: "center",
  },
  confirmButton: {
    borderRadius: 10,
    color: "black",
    borderWidth: 1,
    padding: 6,
    marginBottom: 10,
    textAlign: "center",
    backgroundColor: "white",
  },
  button: {
    borderRadius: 10,
    backgroundColor: "gray",
  },
});
