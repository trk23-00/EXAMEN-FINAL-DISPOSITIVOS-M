import { StyleSheet, View } from 'react-native';

import Referencia from '@/components/examen/Referencia';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';


export default function HomeScreen() {
  return (
    <View style = {styles.container}>
      <View style = {styles.contenedor_inferior}>
        <Referencia 
          dir_img= {require('../../assets/examen/ubi.png')}
          description='Connaught Place, Delhi, 110001'
        />
        <Referencia 
          dir_img={require('../../assets/examen/time.png')}
          description='08-00 to 22-00 ,  All days of week'
        />
        <Referencia 
          dir_img={require('../../assets/examen/call.png')}
          description='1800-420-8400'
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor_inferior:{
    flexDirection: 'column',
    gap: 20
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 64,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  text: {
    textAlign: 'center',
    color: 'balck'
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
