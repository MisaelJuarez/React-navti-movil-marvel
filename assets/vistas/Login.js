import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableHighlight } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import main from '../main/main.js';

const Login = ({navigation}) => {
  const [usuario,setUsuario] = useState('');
  const [pass,setPass] = useState('');
  const [envio,setEnvio] = useState(false);

  const iniciar_sesion = () => {
    if (!usuario || !pass) {
      return alert('Debes ingresar un usuario y una contraseña')
    }
    setEnvio(true);
  }

  const redirigir_registro = () => {
    navigation.navigate('Registro');
  }

  useEffect(() => {
    if (envio) {
      fetch('https://novenosis.xyz:3011/api_marvel/login',{
        method:'POST',
        body:JSON.stringify({'usuario':usuario,'password':pass}),
        credentials: 'include',
        headers: {
          'Content-type': 'application/json',
        }
      })
      .then(respuesta => respuesta.json())
      .then(async respuesta => {
        setEnvio(false);
        console.log(respuesta);
        if (!respuesta.token) {
          alert("Credenciales incorrectas");
          return;
        }
        await AsyncStorage.setItem("usuario",JSON.stringify(respuesta));

        navigation.reset({
          index: 0,
          routes: [{ name: "Home" }],
        });
      })
    }
  },[envio]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.container}>
        <View style={styles.containerForm}>
          <Text style={styles.title}>Login</Text>
          <TextInput
            style={styles.input}
            placeholder='Ingresa tu nombre'
            value={usuario}
            onChangeText={setUsuario}
            />
          <TextInput
            style={styles.input}
            placeholder='Ingresa tu contraseña'
            value={pass}
            onChangeText={setPass}
            />
          <TouchableHighlight
            onPress={() => iniciar_sesion()}
            style={styles.button}
            underlayColor="#4b65e5ff"
            >
            <Text style={styles.textButton}>Ingresar</Text>
          </TouchableHighlight>
          <TouchableHighlight
            onPress={() => redirigir_registro()}
            style={styles.buttonRegistrar}
            underlayColor="#4b65e5ff"
            >
            <Text style={styles.textButton}>Registrarse</Text>
          </TouchableHighlight>


        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create(main)
export default Login;