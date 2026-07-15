import React, { useCallback, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import api from "./api";

export default function PeopleScreen({ navigation }) {
  const [people, setPeople] = useState([]);

  const loadData = async () => {
    try {
      const response = await api.get("/people");
      setPeople(response.data);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal mengambil data");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const deleteData = (id) => {
    Alert.alert(
      "Konfirmasi",
      "Yakin ingin menghapus data?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Hapus",
          onPress: async () => {
            try {
              await api.delete(`/people/${id}`);
              loadData();
            } catch (error) {
              console.log(error);
              Alert.alert("Error", "Gagal menghapus data");
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nama}>{item.namaUser}</Text>

      <Text>Jenis : {item.jenisUser}</Text>
      <Text>Hubungan : {item.hubunganUser}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#3498db" }]}
          onPress={() =>
            navigation.navigate("FormPeople", {
              people: item,
            })
          }
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#e74c3c" }]}
          onPress={() => deleteData(item.idUser)}
        >
          <Text style={styles.buttonText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.tambah}
        onPress={() => navigation.navigate("FormPeople")}
      >
        <Text style={styles.textTambah}>+ Tambah People</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tracker}
        onPress={() => navigation.navigate("Tracker")}
      >
        <Text style={styles.textTambah}>Lihat Tracker</Text>
      </TouchableOpacity>

      <FlatList
        data={people}
        keyExtractor={(item) => item.idUser.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  nama: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },

  button: {
    padding: 10,
    borderRadius: 8,
    width: "48%",
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  tambah: {
    backgroundColor: "green",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  tracker: {
    backgroundColor: "#8e44ad",
    padding: 15,
    marginBottom: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  textTambah: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});