import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableHighlight } from 'react-native';
import main from '../main/main.js';

const Registro = ({navigation}) => {
  const [usuario,setUsuario] = useState('');
  const [pass,setPass] = useState('');
  const [envio,setEnvio] = useState(false);

  const iniciar_sesion = () => {
    if (!usuario || !pass) {
      return alert('Debes ingresar un usuario y una contraseña')
    }
    setEnvio(true);
  }

  useEffect(() => {
    if (envio) {
      fetch('https://novenosis.xyz:3011/api_marvel/registro/2',{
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
        if (respuesta.status) {
          alert(`${respuesta.msj}`);
          navigation.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        } else {
            alert(`${respuesta.msj}`);
        }

      })
    }
  },[envio]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.container}>
        <View style={styles.containerForm}>
          <Text style={styles.title}>Registro de usuario</Text>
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
            <Text style={styles.textButton}>Registrar</Text>
          </TouchableHighlight>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create(main)
export default Registro;