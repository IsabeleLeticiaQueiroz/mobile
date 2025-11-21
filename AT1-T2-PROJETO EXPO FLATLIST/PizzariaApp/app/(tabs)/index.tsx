import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const pizzaData = [
  {
    id: '1',
    nome: 'Margherita',
    descricao: 'Molho de tomate San Marzano, mussarela di bufala, manjericão fresco',
    valor: 'R$ 52,90',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0KFDZkjY8zVpr1ftr2n7Rm_OLf0Eq3inoxw&s'
  },
  {
    id: '2',
    nome: 'Calabresa',
    descricao: 'Calabresa italiana, mussarela, cebola roxa, orégano',
    valor: 'R$ 58,90',
    imagem: 'https://i.metroimg.com/FzSfQUACvU44tyzUcF9ebwZfAkDbgr6Rp1M_JwJvvDo/w:1200/q:85/f:webp/plain/2021/07/13144404/Pizza-Calabresa-Picante-Massa-de-Pizza-com-Cachaca-e-Mel-1.jpg'
  },
  {
    id: '3',
    nome: 'Quattro Queijos',
    descricao: 'Mussarela, gorgonzola, parmesão e provolone dolce',
    valor: 'R$ 65,90',
    imagem: 'https://blog.pizzaprime.com.br/wp-content/uploads/2018/12/img-4.jpg'
  },
  {
    id: '4',
    nome: 'Portuguesa',
    descricao: 'Presunto parma, ovos caipiras, cebola, azeitonas pretas',
    valor: 'R$ 59,90',
    imagem: 'https://receitasde.com.br/wp-content/uploads/2024/07/Pizza-Portuguesa.jpg'
  },
  {
    id: '5',
    nome: 'Cioccolato',
    descricao: 'Chocolate belga, morangos frescos, leite condensado',
    valor: 'R$ 49,90',
    imagem: 'https://img.freepik.com/fotos-premium/pizza-de-chocolate-brasileira-doce-pizzaxa_253722-110.jpg?semt=ais_hybrid&w=740&q=80'
  }
];

function renderItem({ item }: { item: typeof pizzaData[0] }) {
  return (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.imagem }} style={styles.pizzaImage} resizeMode="cover" />

      <View style={styles.infoContainer}>
        <Text style={styles.nomeText}>{item.nome}</Text>
        <Text style={styles.descricaoText}>{item.descricao}</Text>
        <Text style={styles.valorText}>{item.valor}</Text>

        <TouchableOpacity style={styles.botao} onPress={() => console.log(`Adicionado: ${item.nome}`)}>
          <Text style={styles.botaoTexto}>Adicionar Item</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ListHeader() {
  return (
    <View>
      <View style={styles.welcomeSection}>
        <View style={styles.welcomeContent}>
          <Text style={styles.welcomeTitle}>Benvenuti ao nosso Menu</Text>
          <Text style={styles.welcomeSubtitle}>Sabores da Itália</Text>
        </View>
        <View style={styles.logoBackground}>
          <Image source={require('@/assets/images/quattro-logo.jpg')} style={styles.logoImage} resizeMode="contain" />
        </View>
      </View>

      <Text style={styles.menuTitle}>Nossas Pizzas</Text>
    </View>
  );
}

export default function PizzariaScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>QUATTRO</Text>
        <Text style={styles.subLogoText}>PASTA & PIZZA</Text>
      </View>

      <FlatList
        data={pizzaData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={ListHeader}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4e9e3',
    paddingTop: StatusBar.currentHeight || 0,
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 24,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e8ded7',
    shadowColor: 'rgba(54, 75, 19, 0.08)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  logoText: {
    fontSize: 36,
    fontFamily: 'Georgia',
    fontWeight: 'normal',
    color: '#364b13',
    letterSpacing: 3,
    marginBottom: 4,
    fontStyle: 'italic',
  },
  subLogoText: {
    fontSize: 11,
    color: '#364b13',
    letterSpacing: 8,
    opacity: 0.8,
    fontWeight: '300',
  },
  welcomeSection: {
    backgroundColor: '#364b13',
    margin: 20,
    marginBottom: 0,
    borderRadius: 16,
    padding: 24,
    height: 140,
    overflow: 'hidden',
    position: 'relative',
  },
  welcomeContent: {
    zIndex: 2,
    position: 'relative',
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f4e9e3',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#f4e9e3',
    opacity: 0.9,
    fontStyle: 'italic',
  },
  logoBackground: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    width: 100,
    height: 100,
  },
  logoImage: {
    width: '100%',
    height: '100%',
    opacity: 0.15,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#364b13',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 30,
    letterSpacing: 1,
  },
  lista: {
    paddingBottom: 30,
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: 'rgba(54, 75, 19, 0.1)',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f0e6df',
  },
  pizzaImage: {
    width: '100%',
    height: 180,
  },
  infoContainer: {
    padding: 20,
  },
  nomeText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#364b13',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  descricaoText: {
    fontSize: 14,
    color: '#5d6d7e',
    marginBottom: 12,
    lineHeight: 20,
    letterSpacing: 0.2,
  },
  valorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#364b13',
    marginBottom: 16,
  },
  botao: {
    backgroundColor: '#364b13',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2d3f10',
  },
  botaoTexto: {
    color: '#f4e9e3',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});