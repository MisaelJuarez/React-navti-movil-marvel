// import { useRef, useState } from "react";
// import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from "react-native";
// import Markdown from "react-native-markdown-display";

// const Card = ({ url, alias, nombre, poder, categoria, biografia, rol, onEditar, onEliminar }) => {
//   const animatedValue = useRef(new Animated.Value(0)).current;
//   const [volteado, setVolteado] = useState(false);

//   // Interpolaciones
//   const frente = animatedValue.interpolate({
//     inputRange: [0, 180],
//     outputRange: ["0deg", "180deg"],
//   });

//   const atras = animatedValue.interpolate({
//     inputRange: [0, 180],
//     outputRange: ["180deg", "360deg"],
//   });

//   const girar = () => {
//     Animated.timing(animatedValue, {
//       toValue: volteado ? 0 : 180,
//       duration: 600,
//       useNativeDriver: true,
//     }).start(() => {
//       setVolteado(!volteado);
//     });
//   };

//   return (
//     <View style={styles.card}>

//       {/* PARTE FRONTAL */}
//       <Animated.View style={[styles.cara, { transform: [{ rotateY: frente }] }]}>
//         <TouchableOpacity onPress={girar} activeOpacity={0.8}>
//           <Image
//             source={{ uri: `https://novenosis.xyz:3011/uploads/${url}` }}
//             style={{ width: '100%', height: undefined, aspectRatio: 1 }}
//             resizeMode="cover"
//           />
//         </TouchableOpacity>

//         <Text style={styles.alias}>{alias}</Text>
//         <Text style={styles.info}><Text style={styles.label}>Nombre: </Text>{nombre}</Text>
//         <Text style={styles.info}><Text style={styles.label}>Poder: </Text>{poder}</Text>
//         <Text style={styles.info}><Text style={styles.label}>Categoría: </Text>{categoria}</Text>

//         {rol == 1 && (
//           <View style={styles.contenedorBtns}>
//             <TouchableOpacity onPress={() => onEditar(alias)} style={styles.btnEditar}>
//               <Text style={styles.textoBtn}>Editar</Text>
//             </TouchableOpacity>
//             <TouchableOpacity onPress={() => onEliminar(alias)} style={styles.btnEliminar}>
//               <Text style={styles.textoBtn}>Eliminar</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </Animated.View>

//       {/* PARTE TRASERA */}
//       <Animated.View style={[styles.cara, styles.caraAtras, { transform: [{ rotateY: atras }] }]}>
//         <TouchableOpacity onPress={girar} activeOpacity={0.8}>
//           <Text style={styles.tituloBio}>Biografía</Text>
//         </TouchableOpacity>

//         <Markdown style={estilosMarkdown}>{biografia}</Markdown>
//       </Animated.View>

//     </View>
//   );
// };

// export default Card;

// const styles = StyleSheet.create({
//   card: {
//     width: "90%",
//     alignSelf: "center",
//     height: 550,
//     marginVertical: 15,
//     perspective: 1000, // IMPORTANTE PARA 3D
//   },

//   // Cara base (frente y atrás)
//   cara: {
//     position: "absolute",
//     width: "100%",
//     height: "100%",
//     backfaceVisibility: "visible",
//     backgroundColor: "#0a166e",
//     borderRadius: 15,
//     padding: 15,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   // Cara trasera (biografía)
//   caraAtras: {
//     backgroundColor: "#081044",
//     padding: 20,
//     transform: [{ rotateY: "180deg" }],
//   },

//   image: {
//     width: "100%",
//     height: 350,
//     borderRadius: 10,
//     marginBottom: 15,
//     borderWidth: 3,
//     borderColor: "#eee",
//   },

//   alias: {
//     fontSize: 22,
//     fontWeight: "900",
//     marginBottom: 10,
//     color: "#d04949",
//     textAlign: "center",
//   },

//   info: {
//     fontSize: 16,
//     color: "#b1b1b1",
//     marginBottom: 4,
//     textAlign: "center",
//   },

//   label: {
//     fontWeight: "700",
//     color: "white",
//   },

//   tituloBio: {
//     fontSize: 26,
//     fontWeight: "900",
//     color: "white",
//     marginBottom: 15,
//   },

//   contenedorBtns: {
//     flexDirection: "row",
//     gap: 10,
//     marginTop: 20,
//   },

//   btnEditar: {
//     backgroundColor: "#9e9515",
//     padding: 10,
//     borderRadius: 5,
//   },

//   btnEliminar: {
//     backgroundColor: "#9e1515",
//     padding: 10,
//     borderRadius: 5,
//   },

//   textoBtn: {
//     color: "white",
//     fontSize: 18,
//   },
// });

// // Estilos de Markdown
// const estilosMarkdown = {
//   body: { color: "white", fontSize: 16 },
//   paragraph: { color: "white" },
// };



import { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableHighlight } from "react-native";
import Markdown from 'react-native-markdown-display';

const Card = ({ url, alias, nombre, poder, categoria, biografia,rol, onEditar, onEliminar }) => {
  const [volteado, setVolteado] = useState(false);
  return (
    <View style={[styles.card,styles.fondo]}>
      <View style={styles.content}>
        {/* Imagen */}
        <Image
          source={{ uri: `https://novenosis.xyz:3011/uploads/${url}` }}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Título / alias */}
        <Text style={styles.alias}>{alias}</Text>
        {/* Información */}
        <Text style={styles.info}><Text style={styles.label}>Nombre: </Text>{nombre}</Text>
        <Text style={styles.info}><Text style={styles.label}>Poder: </Text>{poder}</Text>
        <Text style={styles.info}><Text style={styles.label}>Categoría: </Text>{categoria}</Text>
      </View>

      <View style={styles.content}>
        <Markdown style={estilosMarkdown}>{biografia}</Markdown>
      </View>

      {
        (rol == '1') ?
        <View style={styles.contenedorBtns}>
          <TouchableHighlight
            onPress={() => onEditar(alias)}
            style={{backgroundColor: '#9e9515ff', padding: 10,borderRadius: 5}}
            underlayColor="#c5ba1bff"
            >
            <Text style={{color:'#ffffffff', fontSize: 20}}>Editar</Text>
          </TouchableHighlight>
          <TouchableHighlight
            onPress={() => onEliminar(alias)}
            style={{backgroundColor: '#9e1515ff', padding: 10, borderRadius: 5}}
            underlayColor="#c61919ff"
            >
            <Text style={{color:'#ffffffff', fontSize: 20}}>Eliminar</Text>
          </TouchableHighlight>
        </View>
        : ''
      }

      
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    paddingVertical: 20,
    alignItems: "center",
    elevation: 5, 
    shadowColor: "#000000ff",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  fondo: {
    backgroundColor:"#0a166eff"
  },  

  contenerdoPrincipal: {
    position: "relative",
    width: "100%",
    height: "100%",
    transition: "transform 0.6s",
    transformStyle: "preserve-3d",
  },

  content: {
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
  },

  image: {
    width: "100%",
    height: 400,
    borderRadius: 0,      // redonda estilo avatar
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#eee",
  },

  alias: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 10,
    textAlign: "center",
    color: "#d04949ff",
  },

  info: {
    fontSize: 16,
    marginBottom: 4,
    color: "#b1b1b1ff",
    textAlign: "center",
  },

  label: {
    fontWeight: "700",
    color: "#fffdfdff",
  },

  contenedorBtns: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 10
  }
});

const estilosMarkdown = {
  body: {
    color: '#ffffff',   // blanco
    fontSize: 16,
  },
  paragraph: {
    color: '#ffffff',
  },
  text: {
    color: '#ffffff',
  }
};