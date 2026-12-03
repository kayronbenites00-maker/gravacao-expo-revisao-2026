
import { useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Animated,
  PanResponder,
} from 'react-native';

import Svg, {
  Polygon,
  Line,
  Circle,
  Text as SvgText,
} from 'react-native-svg';

import { Ionicons } from '@expo/vector-icons';

// Dados disponíveis
const DADOS = [4, 6, 8, 10, 12, 20, 100];

const CORES = [
  { nome: 'Vermelho', valor: '#B52D3B' },
  { nome: 'Vinho', valor: '#791F2B' },
  { nome: 'Roxo', valor: '#7546A8' },
  { nome: 'Azul', valor: '#3976B8' },
  { nome: 'Verde', valor: '#43845A' },
];

// Gera um número aleatório
function sortear(lados) {
  return Math.floor(Math.random() * lados) + 1;
}

// Desenho do dado em SVG
function DesenhoDado({ lados, cor, numero }) {
  if (lados === 20) {
    return (
      <Svg width="230" height="210" viewBox="0 0 230 210">
        <Polygon
          points="115,8 211,65 193,166 115,202 37,166 19,65"
          fill={cor}
          stroke="#E8B6B9"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        <Polygon
          points="115,8 115,105 19,65"
          fill="#FFFFFF"
          opacity="0.12"
        />

        <Polygon
          points="115,8 211,65 115,105"
          fill="#000000"
          opacity="0.18"
        />

        <Polygon
          points="19,65 115,105 37,166"
          fill="#000000"
          opacity="0.12"
        />

        <Polygon
          points="211,65 193,166 115,105"
          fill="#FFFFFF"
          opacity="0.08"
        />

        <Polygon
          points="37,166 115,105 115,202"
          fill="#FFFFFF"
          opacity="0.09"
        />

        <Polygon
          points="115,105 193,166 115,202"
          fill="#000000"
          opacity="0.2"
        />

        <Line x1="115" y1="8" x2="115" y2="105" stroke="#F5D9DA" opacity="0.55" />
        <Line x1="19" y1="65" x2="115" y2="105" stroke="#F5D9DA" opacity="0.4" />
        <Line x1="211" y1="65" x2="115" y2="105" stroke="#F5D9DA" opacity="0.4" />
        <Line x1="37" y1="166" x2="115" y2="105" stroke="#F5D9DA" opacity="0.4" />
        <Line x1="193" y1="166" x2="115" y2="105" stroke="#F5D9DA" opacity="0.4" />
        <Line x1="115" y1="202" x2="115" y2="105" stroke="#F5D9DA" opacity="0.4" />

        <SvgText
          x="115"
          y="116"
          fontSize="43"
          fontWeight="bold"
          fill="#FFFFFF"
          textAnchor="middle"
        >
          {numero}
        </SvgText>
      </Svg>
    );
  }

  if (lados === 4) {
    return (
      <Svg width="210" height="190" viewBox="0 0 210 190">
        <Polygon
          points="105,8 198,174 12,174"
          fill={cor}
          stroke="#E8B6B9"
          strokeWidth="3"
        />
        <Line x1="105" y1="8" x2="105" y2="174" stroke="#FFFFFF" opacity="0.4" />
        <Line x1="12" y1="174" x2="105" y2="100" stroke="#FFFFFF" opacity="0.4" />
        <Line x1="198" y1="174" x2="105" y2="100" stroke="#000000" opacity="0.3" />
        <SvgText x="105" y="125" fontSize="35" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
          {numero}
        </SvgText>
      </Svg>
    );
  }

  return (
    <Svg width="210" height="190" viewBox="0 0 210 190">
      <Polygon
        points="45,15 165,15 200,95 165,175 45,175 10,95"
        fill={cor}
        stroke="#E8B6B9"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <Polygon
        points="45,15 105,95 10,95"
        fill="#FFFFFF"
        opacity="0.12"
      />

      <Polygon
        points="45,15 165,15 105,95"
        fill="#FFFFFF"
        opacity="0.07"
      />

      <Polygon
        points="165,15 200,95 105,95"
        fill="#000000"
        opacity="0.15"
      />

      <Polygon
        points="10,95 105,95 45,175"
        fill="#000000"
        opacity="0.12"
      />

      <Polygon
        points="200,95 165,175 105,95"
        fill="#000000"
        opacity="0.2"
      />

      <Line x1="45" y1="15" x2="105" y2="95" stroke="#FFFFFF" opacity="0.35" />
      <Line x1="165" y1="15" x2="105" y2="95" stroke="#FFFFFF" opacity="0.35" />
      <Line x1="10" y1="95" x2="105" y2="95" stroke="#FFFFFF" opacity="0.35" />
      <Line x1="200" y1="95" x2="105" y2="95" stroke="#FFFFFF" opacity="0.35" />
      <Line x1="45" y1="175" x2="105" y2="95" stroke="#FFFFFF" opacity="0.35" />
      <Line x1="165" y1="175" x2="105" y2="95" stroke="#FFFFFF" opacity="0.35" />

      <SvgText x="105" y="108" fontSize="37" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
        {numero}
      </SvgText>
    </Svg>
  );
}

export default function Dados() {
  const [dadoSelecionado, setDadoSelecionado] = useState(20);
  const [corSelecionada, setCorSelecionada] = useState('#B52D3B');
  const [quantidade, setQuantidade] = useState(1);
  const [modificador, setModificador] = useState(0);
  const [modo, setModo] = useState('normal');

  const [resultados, setResultados] = useState([]);
  const [historico, setHistorico] = useState([]);
  const [rolando, setRolando] = useState(false);

  const rotacao = useRef(new Animated.Value(0)).current;
  const escala = useRef(new Animated.Value(1)).current;

  const configuracoes = useRef({});
  const rolarRef = useRef(null);

  configuracoes.current = {
    dadoSelecionado,
    quantidade,
    modificador,
    modo,
  };

  function rolar() {
    if (rolando) return;

    const config = configuracoes.current;
    const novosResultados = [];

    for (let i = 0; i < config.quantidade; i++) {
      let valor;
      let alternativas = [];

      if (
        config.modo !== 'normal' &&
        config.dadoSelecionado === 20
      ) {
        const primeiro = sortear(20);
        const segundo = sortear(20);

        alternativas = [primeiro, segundo];

        valor =
          config.modo === 'vantagem'
            ? Math.max(primeiro, segundo)
            : Math.min(primeiro, segundo);
      } else {
        valor = sortear(config.dadoSelecionado);
      }

      novosResultados.push({
        valor,
        alternativas,
      });
    }

    const soma = novosResultados.reduce(
      (total, item) => total + item.valor,
      0
    );

    const total = soma + config.modificador;

    const critico =
      config.dadoSelecionado === 20 &&
      config.quantidade === 1 &&
      novosResultados[0].valor === 20;

    const falha =
      config.dadoSelecionado === 20 &&
      config.quantidade === 1 &&
      novosResultados[0].valor === 1;

    const resultado = {
      dados: novosResultados,
      soma,
      modificador: config.modificador,
      total,
      critico,
      falha,
      lados: config.dadoSelecionado,
      modo: config.modo,
    };

    setRolando(true);
    setResultados([]);

    rotacao.setValue(0);
    escala.setValue(0.8);

    Animated.parallel([
      Animated.timing(rotacao, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.spring(escala, {
          toValue: 1.15,
          useNativeDriver: true,
          friction: 4,
        }),
        Animated.spring(escala, {
          toValue: 1,
          useNativeDriver: true,
          friction: 5,
        }),
      ]),
    ]).start(() => {
      setResultados([resultado]);

      setHistorico((anterior) => [
        resultado,
        ...anterior,
      ].slice(0, 12));

      setRolando(false);
    });
  }

  rolarRef.current = rolar;

  const movimento = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesto) =>
        Math.abs(gesto.dx) > 15 ||
        Math.abs(gesto.dy) > 15,

      onPanResponderRelease: (_, gesto) => {
        if (
          Math.abs(gesto.dx) > 45 ||
          Math.abs(gesto.dy) > 45
        ) {
          rolarRef.current?.();
        }
      },
    })
  ).current;

  const rotacaoInterpolada = rotacao.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  const ultimoResultado = resultados[0];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Rolagem de Dados</Text>
        <Text style={styles.subtitulo}>
          Prepare seus dados e role para descobrir seu destino.
        </Text>
      </View>

      {/* Área principal do dado */}
      <View style={styles.areaDado}>
        <Text style={styles.nomeDado}>
          D{dadoSelecionado}
        </Text>

        <View
          style={styles.dadoToque}
          {...movimento.panHandlers}
        >
          <Animated.View
            style={{
              transform: [
                { rotate: rotacaoInterpolada },
                { scale: escala },
              ],
            }}
          >
            <DesenhoDado
              lados={dadoSelecionado}
              cor={corSelecionada}
              numero={
                ultimoResultado
                  ? ultimoResultado.dados[0].valor
                  : dadoSelecionado
              }
            />
          </Animated.View>
        </View>

        <Text style={styles.dicaArrastar}>
          <Ionicons name="move-outline" size={15} color="#999" />
          {'  '}Arraste o dado para rolar
        </Text>

        <Pressable
          style={[
            styles.botaoRolar,
            rolando && styles.botaoDesativado,
          ]}
          onPress={rolar}
          disabled={rolando}
        >
          <Ionicons name="dice-outline" size={22} color="#FFF" />
          <Text style={styles.textoBotao}>
            {rolando ? 'ROLANDO...' : 'ROLAR DADOS'}
          </Text>
        </Pressable>
      </View>

      {/* Resultado */}
      {ultimoResultado && (
        <View style={styles.resultadoBox}>
          <Text style={styles.resultadoTitulo}>
            RESULTADO
          </Text>

          {ultimoResultado.critico && (
            <View style={styles.mensagemCritica}>
              <Ionicons name="sparkles" size={19} color="#F1C16B" />
              <Text style={styles.textoCritico}>
                SUCESSO CRÍTICO!
              </Text>
              <Ionicons name="sparkles" size={19} color="#F1C16B" />
            </View>
          )}

          {ultimoResultado.falha && (
            <View style={styles.mensagemFalha}>
              <Ionicons name="skull-outline" size={19} color="#E56B72" />
              <Text style={styles.textoFalha}>
                FALHA CRÍTICA!
              </Text>
            </View>
          )}

          {ultimoResultado.dados.map((item, index) => (
            <View key={index} style={styles.linhaResultado}>
              <Text style={styles.textoResultado}>
                Dado {index + 1}
              </Text>

              <View>
                <Text style={styles.valorResultado}>
                  {item.valor}
                </Text>

                {item.alternativas.length > 0 && (
                  <Text style={styles.alternativas}>
                    Rolagens: {item.alternativas.join(' e ')}
                  </Text>
                )}
              </View>
            </View>
          ))}

          <View style={styles.divisor} />

          <View style={styles.linhaResultado}>
            <Text style={styles.textoResultado}>
              Soma dos dados
            </Text>
            <Text style={styles.valorResultado}>
              {ultimoResultado.soma}
            </Text>
          </View>

          <View style={styles.linhaResultado}>
            <Text style={styles.textoResultado}>
              Modificador
            </Text>
            <Text style={styles.valorResultado}>
              {ultimoResultado.modificador >= 0 ? '+' : ''}
              {ultimoResultado.modificador}
            </Text>
          </View>

          <View style={styles.totalBox}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValor}>
              {ultimoResultado.total}
            </Text>
          </View>
        </View>
      )}

      {/* Seleção de dados */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>ESCOLHER DADO</Text>

        <View style={styles.listaDados}>
          {DADOS.map((dado) => (
            <Pressable
              key={dado}
              style={[
                styles.itemDado,
                dadoSelecionado === dado &&
                  styles.itemDadoAtivo,
              ]}
              onPress={() => {
                setDadoSelecionado(dado);
                setResultados([]);
              }}
            >
              <Text
                style={[
                  styles.textoItemDado,
                  dadoSelecionado === dado &&
                    styles.textoItemAtivo,
                ]}
              >
                D{dado}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Configurações */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>CONFIGURAÇÕES</Text>

        <View style={styles.configLinha}>
          <Text style={styles.configTitulo}>Quantidade</Text>

          <View style={styles.controleNumero}>
            <Pressable
              style={styles.botaoNumero}
              onPress={() =>
                setQuantidade((q) => Math.max(1, q - 1))
              }
            >
              <Ionicons name="remove" size={19} color="#FFF" />
            </Pressable>

            <Text style={styles.numeroConfig}>
              {quantidade}
            </Text>

            <Pressable
              style={styles.botaoNumero}
              onPress={() =>
                setQuantidade((q) => Math.min(20, q + 1))
              }
            >
              <Ionicons name="add" size={19} color="#FFF" />
            </Pressable>
          </View>
        </View>

        <View style={styles.configLinha}>
          <Text style={styles.configTitulo}>Modificador</Text>

          <View style={styles.controleNumero}>
            <Pressable
              style={styles.botaoNumero}
              onPress={() =>
                setModificador((m) => Math.max(-99, m - 1))
              }
            >
              <Ionicons name="remove" size={19} color="#FFF" />
            </Pressable>

            <Text style={styles.numeroConfig}>
              {modificador > 0 ? '+' : ''}
              {modificador}
            </Text>

            <Pressable
              style={styles.botaoNumero}
              onPress={() =>
                setModificador((m) => Math.min(99, m + 1))
              }
            >
              <Ionicons name="add" size={19} color="#FFF" />
            </Pressable>
          </View>
        </View>

        <Text style={styles.configTitulo}>Tipo de rolagem</Text>

        <View style={styles.listaModos}>
          {[
            { id: 'normal', nome: 'Normal' },
            { id: 'vantagem', nome: 'Vantagem' },
            { id: 'desvantagem', nome: 'Desvantagem' },
          ].map((item) => (
            <Pressable
              key={item.id}
              style={[
                styles.itemModo,
                modo === item.id && styles.itemModoAtivo,
                item.id !== 'normal' &&
                  dadoSelecionado !== 20 &&
                  styles.itemModoDesativado,
              ]}
              disabled={
                item.id !== 'normal' &&
                dadoSelecionado !== 20
              }
              onPress={() => setModo(item.id)}
            >
              <Text
                style={[
                  styles.textoModo,
                  modo === item.id && styles.textoModoAtivo,
                ]}
              >
                {item.nome}
              </Text>
            </Pressable>
          ))}
        </View>

        {dadoSelecionado !== 20 && modo !== 'normal' && (
          <Text style={styles.aviso}>
            Vantagem e desvantagem estão disponíveis apenas no D20.
          </Text>
        )}
      </View>

      {/* Cores */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>COR DO DADO</Text>

        <View style={styles.listaCores}>
          {CORES.map((cor) => (
            <Pressable
              key={cor.valor}
              style={[
                styles.circuloCor,
                { backgroundColor: cor.valor },
                corSelecionada === cor.valor &&
                  styles.corSelecionada,
              ]}
              onPress={() => setCorSelecionada(cor.valor)}
            >
              {corSelecionada === cor.valor && (
                <Ionicons name="checkmark" size={19} color="#FFF" />
              )}
            </Pressable>
          ))}
        </View>
      </View>

      {/* Histórico */}
      <View style={styles.secao}>
        <View style={styles.historicoCabecalho}>
          <Text style={styles.tituloSecao}>HISTÓRICO</Text>

          <Pressable onPress={() => setHistorico([])}>
            <Text style={styles.limparTexto}>Limpar</Text>
          </Pressable>
        </View>

        {historico.length === 0 ? (
          <Text style={styles.historicoVazio}>
            Suas rolagens aparecerão aqui.
          </Text>
        ) : (
          historico.map((item, index) => (
            <View key={index} style={styles.itemHistorico}>
              <View>
                <Text style={styles.historicoDado}>
                  {item.quantidade || item.dados.length}x D{item.lados}
                </Text>
                <Text style={styles.historicoDetalhe}>
                  {item.dados.map((d) => d.valor).join(' + ')}
                  {item.modificador !== 0
                    ? ` ${item.modificador > 0 ? '+' : ''}${item.modificador}`
                    : ''}
                </Text>
              </View>

              <Text style={styles.historicoTotal}>
                {item.total}
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111010',
  },

  conteudo: {
    padding: 20,
    paddingBottom: 45,
  },

  cabecalho: {
    marginBottom: 22,
  },

  titulo: {
    color: '#F4EEEE',
    fontSize: 25,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#999090',
    fontSize: 13,
    marginTop: 7,
    lineHeight: 20,
  },

  areaDado: {
    backgroundColor: '#211A1B',
    borderWidth: 1,
    borderColor: '#3A292B',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 25,
  },

  nomeDado: {
    color: '#D5A0A4',
    fontSize: 18,
    fontWeight: 'bold',
  },

  dadoToque: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dicaArrastar: {
    color: '#999090',
    fontSize: 12,
    marginBottom: 20,
  },

  botaoRolar: {
    backgroundColor: '#A52A38',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  botaoDesativado: {
    opacity: 0.6,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  resultadoBox: {
    backgroundColor: '#211A1B',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#563137',
    padding: 18,
    marginBottom: 25,
  },

  resultadoTitulo: {
    color: '#D5A0A4',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 15,
  },

  mensagemCritica: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    padding: 12,
    backgroundColor: '#49351D',
    borderRadius: 6,
    marginBottom: 14,
  },

  textoCritico: {
    color: '#F1C16B',
    fontWeight: 'bold',
  },

  mensagemFalha: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
    padding: 12,
    backgroundColor: '#481F24',
    borderRadius: 6,
    marginBottom: 14,
  },

  textoFalha: {
    color: '#E56B72',
    fontWeight: 'bold',
  },

  linhaResultado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 7,
  },

  textoResultado: {
    color: '#BDB3B3',
    fontSize: 14,
  },

  valorResultado: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'right',
  },

  alternativas: {
    color: '#999090',
    fontSize: 10,
    marginTop: 3,
  },

  divisor: {
    height: 1,
    backgroundColor: '#493236',
    marginVertical: 12,
  },

  totalBox: {
    backgroundColor: '#421D24',
    padding: 15,
    marginTop: 12,
    borderRadius: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  totalLabel: {
    color: '#E7C8CA',
    fontSize: 13,
    fontWeight: 'bold',
  },

  totalValor: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  secao: {
    marginBottom: 26,
  },

  tituloSecao: {
    color: '#D5A0A4',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: 14,
  },

  listaDados: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  itemDado: {
    width: '22%',
    backgroundColor: '#211A1B',
    borderWidth: 1,
    borderColor: '#3A292B',
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: 'center',
  },

  itemDadoAtivo: {
    backgroundColor: '#6D202B',
    borderColor: '#B52D3B',
  },

  textoItemDado: {
    color: '#C5BABA',
    fontWeight: 'bold',
  },

  textoItemAtivo: {
    color: '#FFFFFF',
  },

  configLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },

  configTitulo: {
    color: '#E3DADA',
    fontSize: 14,
    marginBottom: 12,
  },

  controleNumero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  botaoNumero: {
    width: 34,
    height: 34,
    backgroundColor: '#3A2529',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  numeroConfig: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 24,
    textAlign: 'center',
  },

  listaModos: {
    flexDirection: 'row',
    gap: 8,
  },

  itemModo: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#211A1B',
    borderWidth: 1,
    borderColor: '#3A292B',
    borderRadius: 6,
    alignItems: 'center',
  },

  itemModoAtivo: {
    backgroundColor: '#6D202B',
    borderColor: '#B52D3B',
  },

  itemModoDesativado: {
    opacity: 0.4,
  },

  textoModo: {
    color: '#BDB3B3',
    fontSize: 11,
  },

  textoModoAtivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  aviso: {
    color: '#C58B8F',
    fontSize: 11,
    marginTop: 10,
  },

  listaCores: {
    flexDirection: 'row',
    gap: 15,
  },

  circuloCor: {
    width: 35,
    height: 35,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  corSelecionada: {
    borderColor: '#FFFFFF',
  },

  historicoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  limparTexto: {
    color: '#D36A73',
    fontSize: 12,
  },

  historicoVazio: {
    color: '#817878',
    fontSize: 13,
    paddingVertical: 15,
  },

  itemHistorico: {
    backgroundColor: '#211A1B',
    borderBottomWidth: 1,
    borderBottomColor: '#38282A',
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  historicoDado: {
    color: '#E9DEDE',
    fontSize: 14,
    fontWeight: 'bold',
  },

  historicoDetalhe: {
    color: '#938888',
    fontSize: 11,
    marginTop: 4,
  },

  historicoTotal: {
    color: '#E06A75',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
