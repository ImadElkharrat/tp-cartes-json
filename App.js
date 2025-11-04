import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
// import nommé depuis CardList.js
import { CardList } from './components/CardList';

//composant Principal App (Export par défaut)
//c'est le point d'entrée de l'application. Il définit la structure de base de l'écran et monte le composant `CardList`.
//importe le composant `CardList` de manière **nommée**.
export default function App() {
  return (
    < View style={styles.screen}>
      <StatusBar />
      <CardList />
    </ View >
  );
}


//c'est là que les styles de l'écran principal sont définis
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
