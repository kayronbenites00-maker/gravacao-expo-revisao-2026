
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#101010',
  },

  content: {
    padding: 18,
    paddingTop: 28,
    paddingBottom: 40,
  },

  // CABEÇALHO

  header: {
    marginBottom: 25,
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  logoBox: {
    width: 57,
    height: 57,
    backgroundColor: '#302719',
    borderWidth: 1,
    borderColor: '#A8874D',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    color: '#D8B66F',
    fontSize: 20,
    fontWeight: 'bold',
  },

  headerInfo: {
    flex: 1,
  },

  headerLabel: {
    color: '#C6A15B',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 5,
  },

  title: {
    color: '#F0E9DB',
    fontSize: 17,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#999999',
    fontSize: 13,
    marginTop: 14,
  },

  goldLine: {
    height: 1,
    backgroundColor: '#59482B',
    marginTop: 18,
  },

  // APRESENTAÇÃO

  hero: {
    backgroundColor: '#1D1B17',
    borderWidth: 1,
    borderColor: '#55452B',
    borderRadius: 12,
    padding: 21,
    marginBottom: 27,
  },

  heroLabel: {
    color: '#C6A15B',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 13,
  },

  heroTitle: {
    color: '#F0E9DB',
    fontSize: 27,
    fontWeight: 'bold',
    lineHeight: 35,
  },

  heroDescription: {
    color: '#AAAAAA',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
    marginBottom: 20,
  },

  heroButton: {
    backgroundColor: '#C6A15B',
    borderRadius: 7,
    paddingVertical: 13,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  heroButtonText: {
    color: '#17130C',
    fontWeight: 'bold',
    fontSize: 11,
    letterSpacing: 0.8,
  },

  // PESQUISA

  searchArea: {
    marginBottom: 29,
  },

  sectionTitle: {
    color: '#F0E9DB',
    fontSize: 19,
    fontWeight: 'bold',
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202020',
    borderWidth: 1,
    borderColor: '#414141',
    borderRadius: 8,
    paddingHorizontal: 14,
    marginTop: 13,
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    paddingVertical: 14,
    paddingLeft: 11,
    fontSize: 13,
  },

  // CATEGORIAS

  sectionHeader: {
    marginBottom: 15,
  },

  sectionSubtitle: {
    color: '#8D805F',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 6,
  },

  grid: {
    gap: 12,
  },

  categoryCard: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#39352D',
    borderRadius: 10,
    padding: 17,
  },

  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#302719',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  cardTitle: {
    color: '#F0E9DB',
    fontSize: 17,
    fontWeight: 'bold',
  },

  cardDescription: {
    color: '#999999',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#343434',
    marginTop: 17,
    paddingTop: 13,
  },

  cardLink: {
    color: '#C6A15B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  // DESTAQUE

  featureCard: {
    backgroundColor: '#1D1B17',
    borderWidth: 1,
    borderColor: '#55452B',
    borderRadius: 10,
    padding: 19,
    marginTop: 25,
  },

  featureTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  featureLabel: {
    color: '#C6A15B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  featureTitle: {
    color: '#F0E9DB',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
  },

  featureDescription: {
    color: '#999999',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },

  featureLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 18,
  },

  featureLinkText: {
    color: '#C6A15B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },

  // RODAPÉ

  footer: {
    marginTop: 35,
    alignItems: 'center',
  },

  footerTitle: {
    color: '#C6A15B',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 17,
  },

  footerDescription: {
    color: '#777777',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 7,
  },

  // EXPLORAR

  exploreHeader: {
    marginTop: 25,
    marginBottom: 28,
  },

  headerLabel: {
    color: '#C06A61',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 9,
  },

  goldLine: {
    height: 1,
    backgroundColor: '#63383D',
    marginTop: 20,
  },

  sectionHeader: {
    marginBottom: 17,
  },

  sectionTitle: {
    color: '#F0E5DF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  sectionSubtitle: {
    color: '#A58D87',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 6,
  },

  categoryIconBox: {
    width: 55,
    height: 55,
    borderRadius: 9,
    backgroundColor: '#421D24',
    borderWidth: 1,
    borderColor: '#754047',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },

  card: {
    backgroundColor: '#241719',
    borderWidth: 1,
    borderColor: '#493034',
    borderRadius: 10,
    padding: 15,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  cardTitle: {
    color: '#F0E5DF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  cardDescription: {
    color: '#B49A91',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  cardLink: {
    color: '#D6A15D',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 12,
  },

  exploreFeature: {
    backgroundColor: '#30191D',
    borderWidth: 1,
    borderColor: '#704047',
    borderRadius: 10,
    padding: 19,
    marginTop: 18,
  },

  featureTitle: {
    color: '#F0E5DF',
    fontSize: 19,
    fontWeight: 'bold',
    lineHeight: 26,
    marginTop: 13,
  },

  featureDescription: {
    color: '#B49A91',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },

  featureButton: {
    backgroundColor: '#6E3038',
    borderRadius: 7,
    padding: 13,
    alignItems: 'center',
    marginTop: 17,
  },

  featureButtonText: {
    color: '#F4E6D7',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 27,
    padding: 13,
  },

  backText: {
    color: '#D6A15D',
    fontWeight: 'bold',
    fontSize: 13,
  },

});

export default styles;
