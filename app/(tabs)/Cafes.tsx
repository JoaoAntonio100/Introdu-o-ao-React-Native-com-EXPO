import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/Café2.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">☕ Café: Tradição e Sabor</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🌿 Um pouco sobre o café</ThemedText>
        <ThemedText>
          <ThemedText type="defaultSemiBold"> O café é uma das bebidas mais populares do mundo, conhecido pelo aroma marcante e sabor único.
          Ele surgiu na Etiópia e se espalhou pelo mundo através do comércio árabe.</ThemedText>
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </ThemedText>{' '}
         
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
       <ThemedText type="subtitle">☕ Tipos de Grãos</ThemedText>
        <ThemedText>
          • <ThemedText type="defaultSemiBold">Arábica:</ThemedText> sabor suave e aroma complexo, menos cafeína.{"\n"}
          • <ThemedText type="defaultSemiBold">Robusta:</ThemedText> sabor forte e amargo, mais cafeína, ideal para espressos.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
           <ThemedText type="subtitle">🧑‍🍳 Melhores Maneiras de Preparar</ThemedText>
        <ThemedText>
          • Coador tradicional – café suave e equilibrado.{"\n"}
          • Prensa francesa – sabor encorpado e intenso.{"\n"}
          • Espresso – forte, cremoso e rápido.{"\n"}
          • Gelado – ótimo para dias quentes.
        </ThemedText>
      </ThemedView>

        <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🤎 Dicas para um Café Perfeito</ThemedText>
        <ThemedText>
          • Use água filtrada e evite ferver demais.{"\n"}
          • Moa os grãos na hora do preparo.{"\n"}
          • Guarde em local seco e fechado.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
