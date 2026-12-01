import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
type Ref = {
  dir_img: ImageSourcePropType;
  description: string;
};

export default function Referencia({dir_img, description}: Ref) {
  return (
    <View style = {styles.contenedor}>
      <Image
        source={  dir_img }
        style = {styles.image}
      />
      <Text style= {styles.text}>{description}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    gap: 14
  },

  image: {
    width: 24,
    height: 24,
    resizeMode: 'contain'
  },
  text: {
    fontSize: 20,
    fontWeight: 600
  }
});
