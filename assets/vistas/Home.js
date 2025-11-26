import { ScrollView, StyleSheet ,Image} from 'react-native';
import fondo from '../img/fondo-marvel.png';
import Nav from './nav.js';

const Home = () => {

  return (
    <ScrollView contentContainerStyle={styles.scroll}> 
      <Nav/>
      <Image
        source={fondo}
        style={styles.image}
        resizeMode="contain"
      />
    </ScrollView>
  );
}

export default Home;

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 400,
    marginBottom: 10,
  },
  scroll: {
    flexGrow: 1,
    backgroundColor: "#111215ff",
  }
});