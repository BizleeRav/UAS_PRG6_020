import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, } from "react-native";

import * as Location from "expo-location";
import { Picker } from "@react-native-picker/picker";

import api from "./api";

export default function FormTrackerScreen({ navigation }) {

  const [people, setPeople] = useState([]);
  const [idUser, setIdUser] = useState(null);

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [fotoUser, setFotoUser] = useState("");

  useEffect(() => {

    loadPeople();
    getLocation();

  }, []);

  const loadPeople = async () => {

    try {

      const response = await api.get("/people");

      setPeople(response.data);

    } catch (e) {

      console.log(e);

      Alert.alert("Gagal mengambil data user");

    }

  };

  const getLocation = async () => {

    const permission =
      await Location.requestForegroundPermissionsAsync();

    if (permission.status !== "granted") {

      Alert.alert("Izin lokasi ditolak");

      return;

    }

    const location =
      await Location.getCurrentPositionAsync({});

    setLatitude(location.coords.latitude.toString());

    setLongitude(location.coords.longitude.toString());

  };

  const simpan = async () => {

    if (!idUser) {

      Alert.alert("Pilih user terlebih dahulu");

      return;

    }

    const body = {

      people: {

        idUser: idUser,

      },

      latLoc: latitude,

      lngLoc: longitude,

    };

    try {

      await api.post("/tracker", body);

      Alert.alert("Berhasil", "Tracker berhasil disimpan");

      navigation.goBack();

    } catch (e) {

      console.log(e);

      Alert.alert("Gagal menyimpan tracker");

    }

  };

  return (

    <View style={styles.container}>

      <Text style={styles.label}>
        Pilih User
      </Text>

      <View style={styles.pickerContainer}>

        <Picker

          selectedValue={idUser}

          onValueChange={(value) => {

            setIdUser(value);

            const selected =
              people.find(item => item.idUser === value);

            if (selected) {

              setFotoUser(selected.fotoUser);

            } else {

              setFotoUser("");

            }

          }}

        >

          <Picker.Item
            label="-- Pilih User --"
            value={null}
          />

          {

            people.map((item) => (

              <Picker.Item

                key={item.idUser}

                label={item.namaUser}

                value={item.idUser}

              />

            ))

          }

        </Picker>

      </View>

      <Text style={styles.label}>
        Latitude
      </Text>

      <Text style={styles.value}>
        {latitude}
      </Text>

      <Text style={styles.label}>
        Longitude
      </Text>

      <Text style={styles.value}>
        {longitude}
      </Text>

      {

        fotoUser !== "" &&

        <Image
            source={{
                uri:
                    "http://10.1.9.133:8080/uploads/" + fotoUser
            }}
            style={styles.image}
        />

      }

      <TouchableOpacity

        style={styles.refresh}

        onPress={getLocation}

      >

        <Text style={styles.textButton}>
          Ambil Lokasi
        </Text>

      </TouchableOpacity>

      <TouchableOpacity

        style={styles.simpan}

        onPress={simpan}

      >

        <Text style={styles.textButton}>
          Simpan Tracker
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    padding: 20,

    backgroundColor: "#fff",

  },

  label: {

    fontWeight: "bold",

    fontSize: 16,

    marginTop: 15,

    marginBottom: 5,

  },

  pickerContainer: {

    borderWidth: 1,

    borderColor: "#ccc",

    borderRadius: 8,

  },

  value: {

    fontSize: 15,

    color: "#555",

    marginBottom: 10,

  },

  image: {

    width: 180,

    height: 180,

    alignSelf: "center",

    marginTop: 20,

    borderRadius: 10,

    resizeMode: "cover",

  },

  refresh: {

    backgroundColor: "#3498db",

    padding: 15,

    borderRadius: 10,

    marginTop: 20,

    alignItems: "center",

  },

  simpan: {

    backgroundColor: "green",

    padding: 15,

    borderRadius: 10,

    marginTop: 15,

    alignItems: "center",

  },

  textButton: {

    color: "white",

    fontWeight: "bold",

    fontSize: 16,

  },

});