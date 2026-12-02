
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  // TELA PRINCIPAL
  scroll: {
    flex: 1,
    backgroundColor: '#111111',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  container: {
    flex: 1,
    backgroundColor: '#111111',
    alignItems: 'center',
    padding: 15,
  },

  // TÍTULO
  negrito: {
    fontWeight: 'bold',
    fontSize: 25,
    marginBottom: 10,
    color: '#C6A15B',
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 25,
    textAlign: 'center',
  },

  // SEÇÕES
  tituloSecao: {
    fontWeight: 'bold',
    fontSize: 19,
    marginVertical: 15,
    color: '#FFFFFF',
    alignSelf: 'flex-start',
  },

  // CAMPO DE PESQUISA
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#444444',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    color: '#FFFFFF',
    backgroundColor: '#222222',
    fontSize: 15,
  },

  // BOTÕES
  botao: {
    width: '100%',
    padding: 20,
    marginVertical: 6,
    borderRadius: 10,
  },

  // CARREGAMENTO
  carregamento: {
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 15,
  },

  textoCarregando: {
    marginTop: 10,
    color: '#C6A15B',
    fontWeight: 'bold',
  },

  // RESULTADOS
  areaResultado: {
    width: '100%',
    marginTop: 20,
  },

  quantidade: {
    fontSize: 14,
    color: '#C6A15B',
    marginBottom: 15,
  },

  // CARTÕES
  cardResultado: {
    width: '100%',
    backgroundColor: '#202020',
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#383838',
  },

  nomeResultado: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#C6A15B',
    marginBottom: 10,
  },

  textoResultado: {
    fontSize: 13,
    color: '#CCCCCC',
    marginTop: 7,
  },

  // JSON
  resultado: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'left',
  },

  // SEM RESULTADOS
  semResultado: {
    color: '#AAAAAA',
    textAlign: 'center',
    margin: 20,
    fontSize: 14,
  },

});

export default styles;
