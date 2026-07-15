import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, } from "react-native";

import * as ImagePicker from "expo-image-picker";
import api from "./api";

export default function FormPeopleScreen({ navigation, route }) {

  const data = route.params?.people;

  const [namaUser, setNamaUser] = useState("");
  const [jenisUser, setJenisUser] = useState("");
  const [hubunganUser, setHubunganUser] = useState("");
  const [fotoUser, setFotoUser] = useState("");

    useEffect(() => {

    if (data) {

        setNamaUser(data.namaUser);
        setJenisUser(data.jenisUser);
        setHubunganUser(data.hubunganUser);

        if (data.fotoUser != null && data.fotoUser !== "") {

        setFotoUser(
            "http://10.1.9.133:8080/uploads/" +
            data.fotoUser
        );

        }

    }

    }, []);

  const ambilFoto = async () => {

    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Izin kamera ditolak");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (!result.canceled) {
      setFotoUser(result.assets[0].uri);
    }
  };

  const pilihFoto = async () => {

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Izin galeri ditolak");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (!result.canceled) {
      setFotoUser(result.assets[0].uri);
    }
  };

    const simpan = async () => {

    if (
        namaUser.trim() === "" ||
        jenisUser.trim() === "" ||
        hubunganUser.trim() === ""
    ) {
        Alert.alert("Semua data harus diisi");
        return;
    }

    try {

        let namaFile = fotoUser;

        if (fotoUser !== "" && fotoUser.startsWith("file")) {

        const formData = new FormData();

        formData.append("file", {
            uri: fotoUser,
            name: "foto.jpg",
            type: "image/jpeg",
        });

        const upload = await api.post(
            "/upload",
            formData,
            {
            headers: {
                "Content-Type": "multipart/form-data",
            },
            }
        );

        namaFile = upload.data;

        }

        const body = {

        namaUser,

        jenisUser,

        hubunganUser,

        fotoUser: namaFile,

        };

        if (data) {

        await api.put("/people/" + data.idUser, body);

        } else {

        await api.post("/people", body);

        }

        Alert.alert("Berhasil", "Data berhasil disimpan");

        navigation.goBack();

    } catch (e) {

        console.log(e);

        Alert.alert("Gagal", "Data gagal disimpan");

    }

    };

  return (

    <View style={styles.container}>

      <Text style={styles.label}>Nama</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Nama"
        value={namaUser}
        onChangeText={setNamaUser}
      />

      <Text style={styles.label}>Jenis</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Jenis"
        value={jenisUser}
        onChangeText={setJenisUser}
      />

      <Text style={styles.label}>Hubungan</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Hubungan"
        value={hubunganUser}
        onChangeText={setHubunganUser}
      />

      <TouchableOpacity
        style={styles.kamera}
        onPress={ambilFoto}
      >
        <Text style={styles.textButton}>
          Ambil Foto
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.galeri}
        onPress={pilihFoto}
      >
        <Text style={styles.textButton}>
          Pilih Foto
        </Text>
      </TouchableOpacity>

      {
        fotoUser !== "" &&
        <Image
          source={{ uri: fotoUser }}
          style={styles.image}
        />
      }

      <TouchableOpacity
        style={styles.simpan}
        onPress={simpan}
      >
        <Text style={styles.textButton}>
          Simpan
        </Text>
      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  label: {
    marginTop: 15,
    marginBottom: 5,
    fontWeight: "bold",
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },

  kamera: {
    backgroundColor: "#e67e22",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  galeri: {
    backgroundColor: "#2980b9",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center",
  },

  simpan: {
    backgroundColor: "#27ae60",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  textButton: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  image: {
    width: 180,
    height: 180,
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 10,
    resizeMode: "cover",
  },

});