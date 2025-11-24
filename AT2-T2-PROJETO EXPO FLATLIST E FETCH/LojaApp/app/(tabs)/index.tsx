import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  StyleSheet, 
  SafeAreaView,
  StatusBar 
} from 'react-native';

// Paleta Clean Girl Aesthetic
const COLORS = {
  primary: 'rgb(175, 90, 137)',     // Rosa sofisticado
  secondary: 'rgb(223, 102, 141)',  // Rosa claro
  accent: 'rgb(192, 226, 255)',     // Azul bebê suave
  text: 'rgb(80, 80, 80)',          // Cinza escuro suave
  textLight: 'rgb(140, 140, 140)',  // Cinza médio
  white: '#FFFFFF',
};

const App = () => {
  const [produtos, setProdutos] = useState([]);

  // Buscar dados da API real
  useEffect(() => {
    const buscarProdutos = async () => {
      try {
        const resposta = await fetch('https://fakestoreapi.com/products');
        const dados = await resposta.json();
        setProdutos(dados);
      } catch (erro) {
        console.error('Erro ao buscar produtos:', erro);
      }
    };

    buscarProdutos();
  }, []);

  // Componente de card do produto - Clean Girl Style
  const RenderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Imagem do produto */}
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: item.image }} 
          style={styles.imagem}
          resizeMode="contain"
        />
      </View>
      
      {/* Informações do produto */}
      <View style={styles.infoContainer}>
        {/* Título */}
        <Text style={styles.titulo} numberOfLines={2}>
          {item.title}
        </Text>
        
        {/* Preço */}
        <Text style={styles.preco}>
          $ {item.price}
        </Text>
        
        {/* Descrição */}
        <Text style={styles.descricao} numberOfLines={2}>
          {item.description}
        </Text>
        
        {/* Categoria e Avaliação em linha */}
        <View style={styles.metaContainer}>
          <View style={styles.categoriaContainer}>
            <Text style={styles.categoria}>
              {item.category}
            </Text>
          </View>
          
          <View style={styles.avaliacaoContainer}>
            <Text style={styles.avaliacao}>
              ♡ {item.rating.rate} ({item.rating.count})
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.tituloApp}>market</Text>
        <Text style={styles.subtitulo}>high quality</Text>
      </View>
      
      <FlatList
        data={produtos}
        renderItem={RenderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  tituloApp: {
    fontSize: 32,
    fontWeight: '300',
    textAlign: 'center',
    color: COLORS.primary,
    letterSpacing: 2,
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: COLORS.textLight,
    letterSpacing: 1,
    fontWeight: '300',
  },
  lista: {
    padding: 16,
    paddingTop: 8,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.03)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
    overflow: 'hidden',
  },
  imageContainer: {
    backgroundColor: 'rgba(192, 226, 255, 0.1)',
    padding: 16,
    alignItems: 'center',
  },
  imagem: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  infoContainer: {
    padding: 20,
    paddingTop: 16,
  },
  titulo: {
    fontSize: 17,
    fontWeight: '400',
    color: COLORS.text,
    marginBottom: 8,
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  preco: {
    fontSize: 20,
    fontWeight: '300',
    color: COLORS.secondary,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  descricao: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 16,
    lineHeight: 18,
    fontWeight: '300',
    letterSpacing: 0.2,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoriaContainer: {
    backgroundColor: 'rgba(175, 90, 137, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoria: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '400',
    letterSpacing: 0.5,
    textTransform: 'capitalize',
  },
  avaliacaoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avaliacao: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '300',
    letterSpacing: 0.3,
  },
  carregandoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 40,
  },
  loadingCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(175, 90, 137, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  loadingEmoji: {
    fontSize: 32,
  },
  carregandoTexto: {
    fontSize: 16,
    color: COLORS.textLight,
    fontWeight: '300',
    textAlign: 'center',
    letterSpacing: 1,
    lineHeight: 24,
  },
});

export default App;