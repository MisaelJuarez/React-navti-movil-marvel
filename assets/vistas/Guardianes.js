import { ScrollView, StyleSheet, TouchableHighlight, Text, View, Button, TextInput ,Modal, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import Nav from './nav.js';
import Card from './Card.js';

const Guardianes = () => {
  const [usuario, setusUario] = useState(null);
  const [contenido, setContenido] = useState([]);
  const [visible, setVisible] = useState(false);
  const [visibleEditar, setVisibleEditar] = useState(false);
  const [formulario, setFormulario] = useState({
    url: '',
    alias: '',
    nombre: '',
    poder: '',
    categoria: '',
    nivel_amenaza: '',
    biografia: ''
  });

  useEffect(() => {
    const obtenerToken = async () => {
      const u = await AsyncStorage.getItem("usuario");
      if (u) {
        setusUario(JSON.parse(u));
      }
    };
    obtenerToken();
  }, []);

  const manejarCambio = (campo,valor) => {
    setFormulario({
      ...formulario,
      [campo]: valor
    });
  };

  const mostrar_guardianes = () => {
    fetch("https://novenosis.xyz:3011/api_marvel/guardianes")
      .then(respuesta => respuesta.json())
      .then(respuesta => {
          setContenido(respuesta);
      }).catch(error => {
        console.log('Erro al consumir la api');
      })
  }

  useEffect(() => {
    mostrar_guardianes();    
  },[]);

  const agregar_personaje = () => {
    console.log('FORMULARIO: ',formulario);
    console.log('USUARIO: ',usuario.token);
    // Paso 1: pedir al backend que descargue la imagen
    fetch('https://novenosis.xyz:3011/api_marvel/archivo/descargar', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Autorizacion': 'Back ' + usuario.token,
      },
      body: JSON.stringify({alias: formulario.alias, url: formulario.url })
    })
    .then(res => res.json())
    .then(async resultado => {
        if (resultado.estatus !== 'correcto') {
          alert(resultado.msj);
          return;
        }

        // Paso 2: Reemplazar url por el nombre del archivo guardado
        const datosAInsertar = {
          ...formulario,
          url: resultado.archivo
        };

        // Paso 3: Insertar el personaje con la nueva URL
        fetch(`https://novenosis.xyz:3011/api_marvel/guardianes/insercion/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Autorizacion': 'Back ' + usuario.token,
          },
          body: JSON.stringify(datosAInsertar),
        })
          .then(res => res.json())
          .then(async datos => {
            alert(datos.msj);
            console.log(datosAInsertar)
            mostrar_guardianes();
            setFormulario({
              url: '',
              alias: '',
              nombre: '',
              poder: '',
              categoria: '',
              nivel_amenaza: '',
              biografia: ''
            });
            setVisible(false);
          })
          .catch(err => {
            console.log('Error al insertar personaje', err);
            alert('Error al insertar personaje');
          });
      })
      .catch(err => {
        console.log('Error al descargar imagen', err);
        alert('Error al descargar imagen');
      });
  }

  const editar_personaje = () => {
    // Si la URL ya es una imagen local (ej. 17479....jpg), no hace falta descargar
    const esImagenLocal = formulario.url && !formulario.url.includes('http');
    
    const continuarConEdicion = (nuevaURL) => {
      const datosActualizados = {
        ...formulario,
        url: nuevaURL
      };

      fetch(`https://novenosis.xyz:3011/api_marvel/guardianes/actualizar/${formulario.alias}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Autorizacion': 'Back ' + usuario.token,
        },
        body: JSON.stringify(datosActualizados),
      })
        .then(res => res.json())
        .then(async datos => {
          alert(datos.msj);
          setVisibleEditar(false);
          mostrar_guardianes();
        })
        .catch(err => {
          console.log('Error al actualizar personaje', err);
          alert('Error al actualizar personaje');
        });
    };

    if (esImagenLocal) {
      continuarConEdicion(formulario.url);
    } else {
      // Descargar imagen desde URL externa
      fetch('https://novenosis.xyz:3011/api_marvel/archivo/descargar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Autorizacion': 'Back ' + usuario.token,
        },
        body: JSON.stringify({ alias: formulario.alias, url: formulario.url })
      })
        .then(res => res.json())
        .then(async resultado => {
          if (resultado.estatus !== 'correcto') {
            alert(resultado.msj);
            return;
          }

          continuarConEdicion(resultado.archivo);
        })
        .catch(err => {
          console.log('Error al descargar imagen', err);
          alert('Error al descargar imagen');
        });
    }
  };

  const eliminar_personaje = (alias) => {
    fetch(`https://novenosis.xyz:3011/api_marvel/guardianes/eliminar/${alias}`,{
      method: 'DELETE',
      headers: {
          'Content-Type': 'application/json',
          'Autorizacion':'Back '+usuario.token,
      }
    })
    .then(res => res.json())
    .then(datos => {
        alert(datos.msj);
        mostrar_guardianes();
    })
    .catch(err => console.log('Error al eliminar personaje', err));
  }

  const confirmar_eliminacion = (alias) => {
    Alert.alert(
      "Confirmar acción",
      "¿Estás seguro de eliminar este personaje?",
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Sí, eliminar",
          onPress: () => eliminar_personaje(alias),
          style: "destructive"
        }
      ],
      { cancelable: true }
    );
  }

  const mostrar_datos_editar = (alias) => {
    fetch(`https://novenosis.xyz:3011/api_marvel/guardianes/${alias}`)
    .then(res => res.json())
    .then(datos => {
      console.log(datos);
      setFormulario({
        url: datos.url,
        alias: datos.alias,
        nombre: datos.nombre,
        poder: datos.poder,
        categoria: datos.categoria,
        nivel_amenaza: datos.nivel_amenaza,
        biografia: datos.biografia
      });
      setVisibleEditar(true);
    })
    .catch(err => console.log('Error al traer personaje individual', err));
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll} stickyHeaderIndices={[0]}> 
      <Nav />
      {/* <View style={{ alignItems: "center" }}>
        <TouchableHighlight
          onPress={() => setVisible(true)}
          style={styles.btnAgregar}
          underlayColor="#4b65e5ff"
          >
          <Text style={{color:'#ffffffff'}}>Agregar nuevo vengador</Text>
        </TouchableHighlight>
      </View> */}

      {
        usuario?.user_data?.rol == 1 && (
          <View style={{ alignItems: "center" }}>
            <TouchableHighlight
              onPress={() => setVisible(true)}
              style={styles.btnAgregar}
              underlayColor="#4b65e5ff"
            >
              <Text style={{color:'#ffffffff'}}>Agregar nuevo vengador</Text>
            </TouchableHighlight>
          </View>
          )
        }

      {
        contenido.map(personaje => (
          <Card
            key={personaje._id}
            url={personaje.url}
            alias={personaje.alias}
            nombre={personaje.nombre}
            poder={personaje.poder}
            categoria={personaje.categoria}
            biografia={personaje.biografia}
            rol={usuario.user_data.rol}
            onEditar={mostrar_datos_editar}
            onEliminar={confirmar_eliminacion}
          />
        ))
      }

      <Modal
        visible={visible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TextInput
              multiline={true}
              numberOfLines={10}
              style={styles.input}
              placeholder='Ingresa la biografia del personaje'
              value={formulario.biografia}
              onChangeText={(texto) => manejarCambio('biografia', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa la url de la imagen'
              value={formulario.url}
              onChangeText={(texto) => manejarCambio('url', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el alias del personaje'
              value={formulario.alias}
              onChangeText={(texto) => manejarCambio('alias', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el nombre del personaje'
              value={formulario.nombre}
              onChangeText={(texto) => manejarCambio('nombre', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el poder del personaje'
              value={formulario.poder}
              onChangeText={(texto) => manejarCambio('poder', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa la categoria del personaje'
              value={formulario.categoria}
              onChangeText={(texto) => manejarCambio('categoria', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el nivel de amenaza del personaje'
              value={formulario.nivel_amenaza}
              onChangeText={(texto) => manejarCambio('nivel_amenaza', texto)}
              />
            <TouchableHighlight
              onPress={() => agregar_personaje()}
              style={styles.btnAgregar}
              underlayColor="#4b65e5ff"
              >
              <Text style={{color:'#ffffffff', textAlign: 'center'}}>Agregar personaje</Text>
            </TouchableHighlight>

            <Button title="Cerrar" onPress={() => setVisible(false)} />
          </View>
        </View>
      </Modal>

      <Modal
        visible={visibleEditar}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setVisibleEditar(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TextInput
              multiline={true}
              numberOfLines={10}
              style={styles.input}
              placeholder='Ingresa la biografia del personaje'
              value={formulario.biografia}
              onChangeText={(texto) => manejarCambio('biografia', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa la url de la imagen'
              value={formulario.url}
              onChangeText={(texto) => manejarCambio('url', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el alias del personaje'
              value={formulario.alias}
              onChangeText={(texto) => manejarCambio('alias', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el nombre del personaje'
              value={formulario.nombre}
              onChangeText={(texto) => manejarCambio('nombre', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el poder del personaje'
              value={formulario.poder}
              onChangeText={(texto) => manejarCambio('poder', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa la categoria del personaje'
              value={formulario.categoria}
              onChangeText={(texto) => manejarCambio('categoria', texto)}
              />
            <TextInput
              style={styles.input}
              placeholder='Ingresa el nivel de amenaza del personaje'
              value={formulario.nivel_amenaza}
              onChangeText={(texto) => manejarCambio('nivel_amenaza', texto)}
              />
            <TouchableHighlight
              onPress={() => editar_personaje()}
              style={styles.btnAgregar}
              underlayColor="#4b65e5ff"
              >
              <Text style={{color:'#ffffffff', textAlign: 'center'}}>Editar personaje</Text>
            </TouchableHighlight>

            <Button title="Cerrar" onPress={() => setVisibleEditar(false)} />
          </View>
        </View>
      </Modal>

    </ScrollView>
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
  },
  btnAgregar: {
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#1a228eff',
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)"
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    width: 300,
    borderRadius: 10
  },
  input: { 
    backgroundColor: "#f9f4f4", 
    marginBottom: 15, 
    padding: 8, 
    borderRadius: 5,
  }
});

export default Guardianes;



// import { ScrollView, StyleSheet} from 'react-native';
// import { useState, useEffect } from 'react';
// import Nav from './nav.js';
// import Card from './Card.js';

// const Guardianes = () => {
//   const [contenido, setContenido] = useState([]);

//   useEffect(() => {
//       fetch("https://novenosis.xyz:3011/api_marvel/guardianes")
//       .then(respuesta => respuesta.json())
//       .then(respuesta => {
//           setContenido(respuesta);
//       }).catch(error => {
//         console.log('Erro al consumir la api');
//       })
//     },[]);

//   return (
//     <ScrollView contentContainerStyle={styles.scroll} stickyHeaderIndices={[0]}> 
//       <Nav />
//       {
//         contenido.map(personaje => (
//           <Card
//             key={personaje._id}
//             url={personaje.url}
//             alias={personaje.alias}
//             nombre={personaje.nombre}
//             poder={personaje.poder}
//             categoria={personaje.categoria}
//             biografia={personaje.biografia}
//           />
//         ))
//       }
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scroll: {
//     paddingVertical: 0, 
//     backgroundColor: "#111215ff"
//   },
//   text:{
//     color:'#000000ff',
//     fontSize: 15,
//     textAlign: "center",
//     padding: 5,
//     borderWidth: 2,
//     borderColor: "#000000ff"
//   }
// });

// export default Guardianes;