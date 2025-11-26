import { StyleSheet, View, TouchableHighlight, Text } from 'react-native';
import { useState } from 'react';
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from '@react-navigation/native';

const Nav = ({}) => {
   const navigation = useNavigation();
  const [mostarNav,setMostrarNav] = useState(false);

  const redirigir_vengadores = () => {
    navigation.navigate('Vengadores');
  }

  const redirigir_guardianes = () => {
    navigation.navigate('Guardianes');
  }
  const redirigir_xmen = () => {
    navigation.navigate('Xmen');
  }

  const logout = async () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <View style={{ marginBottom: 20, backgroundColor:'#fff' }}>
    <TouchableHighlight style={{padding: 15}} onPress={() => setMostrarNav(!mostarNav)} underlayColor="#f8f8f8ff">
        {
        (mostarNav) ?
            <MaterialIcons name="close" size={30} color="#000000ff" />
            :
            <MaterialIcons name="density-medium" size={30} color="#000000ff" />
        }
    </TouchableHighlight> 
    {
        (mostarNav) ? 
        <View>
        <TouchableHighlight onPress={() => redirigir_vengadores()}>
            <Text style={styles.text}>Vengadores</Text>
        </TouchableHighlight> 
        <TouchableHighlight onPress={() => redirigir_guardianes()}>
            <Text style={styles.text}>Guardianes</Text>
        </TouchableHighlight> 
        <TouchableHighlight onPress={() => redirigir_xmen()}>
            <Text style={styles.text}>X men</Text>
        </TouchableHighlight> 
        <TouchableHighlight onPress={() => logout()}>
            <Text style={styles.text}>Cerrar sesion</Text>
        </TouchableHighlight> 
        </View>
        :
        ''
    }

    </View> 
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingVertical: 0, 
    backgroundColor: "#111215ff"
  },
  text:{
    color:'#000000ff',
    fontSize: 15,
    textAlign: "center",
    padding: 5,
    borderWidth: 2,
    borderColor: "#000000ff"
  }
});

export default Nav;