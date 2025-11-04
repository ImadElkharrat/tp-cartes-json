import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CardItem from './CardItem';

// import du JSON local
import cards from '../data/cards.json';

//composant CardList (Export nommé)
//Ce composant est responsable de l'affichage de la liste complète des cartes
//en utilisant le composant optimisé `FlatList` de React Native.
//il importe les données depuis 'cards.json'.
//importe les données `cards` depuis le fichier JSON local.
//définit la fonction `renderItem` qui prend un élément (`item`) du tableau de données.
//`renderItem` retourne un composant `CardItem`, en lui passant les propriétés (`title`, `description`, `image`) 
// de l'objet de données courant.
export function CardList() {
    //fonction qui sera appelée par FlatList pour rendre chaque élément du tableau 'cards'
  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

//définition des styles pour le composant CardList
const styles = StyleSheet.create({
  container: { flex: 1 }
});
