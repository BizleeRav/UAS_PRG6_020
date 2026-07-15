import React, { useCallback, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert, } from "react-native";

import { useFocusEffect } from "@react-navigation/native";
import api from "./api";

export default function TrackerScreen({ navigation }) {

  const [tracker, setTracker] = useState([]);

  const loadData = async () => {

    try {

      const response = await api.get("/tracker");

      setTracker(response.data);

    } catch (e) {

      console.log(e);

      Alert.alert("Gagal mengambil data");

    }

  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <Text style={styles.nama}>
        {item.people?.namaUser}
      </Text>

      <Text>
        Latitude : {item.latLoc}
      </Text>

      <Text>
        Longitude : {item.lngLoc}
      </Text>

      {

        item.people?.fotoUser != null &&
        item.people?.fotoUser != "" &&

        <Image
            source={{
                uri:
                    "http://10.1.9.133:8080/uploads/" + item.people.fotoUser
            }}
            style={styles.image}
        />

      }

    </View>

  );

  return (

    <View style={styles.container}>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("FormTracker")}
      >

        <Text style={styles.textButton}>
          Tambah Tracker
        </Text>

      </TouchableOpacity>

      <FlatList
        data={tracker}
        keyExtractor={(item) => item.idTrs.toString()}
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

  button: {
    backgroundColor: "#27ae60",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },

  textButton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#ecf0f1",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  nama: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
  },

  image: {
    width: 150,
    height: 150,
    marginTop: 10,
    borderRadius: 10,
    alignSelf: "center",
  },

});