
import { useRef, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Animated,
  PanResponder,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const dados = [
  { nome: 'D4', lados: 4 },
  { nome: 'D6', lados: 6 },
  { nome: 'D8', lados: 8 },
  { nome: 'D10', lados: 10 },
  { nome: 'D12', lados: 12 },
  { nome: 'D20', lados: 20 },
  { nome: 'D100', lados: 100 },
];

const cores = [
  { nome: 'Critical20', cor: '#B52D3B' },
  { nome: 'Rubi', cor: '#8D2435' },
  { nome: 'Safira', cor: '#315A9B' },
  { nome: 'Esmeralda', cor: '#27805E' },
  { nome: 'Ametista', cor: '#7545A6' },
  { nome: 'Ouro', cor: '#A98232' },
  { nome: 'Obsidiana', cor: '#393939' },
  { nome: 'Marfim', cor: '#C6B99B' },
];

export default function Dados() {
  const [dadoSelecionado, setDadoSelecionado] = useState(20);
  const [corSelecionada, setCorSelecionada] = useState(cores[0]);
  const [quantidade, setQuantidade] = useState(1);
  const [modificador, setModificador] = useState(0);
  const [modo, setModo] = useState('normal');

  const [resultado, setResultado] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [efeito, setEfeito] = useState('');

  const [rolando, setRolando] = useState(false);

  const giro = useRef(new Animated.Value(0)).current;
  const movimento = useRef(new Animated.ValueXY()).current;

  // Mantém as configurações atualizadas para o gesto de arrastar
  const configuracoes = useRef({});

  const rolar = () => {
    if (rolando) return;

    const lados = configuracoes.current.lados || dadoSelecionado;
    const qtd = configuracoes.current.quantidade || 1;
    const mod = configuracoes.current.modificador ?? 0;
    const tipo = configuracoes.current.modo || 'normal';

    let resultados = [];

    for (let i = 0; i < qtd; i++) {
      if (lados === 20 && qtd === 1 && tipo !== 'normal') {
        const primeiro = Math.floor(Math.random() * 20) + 1;
        const segundo = Math.floor(Math.random() * 20) + 1;

        resultados = [primeiro, segundo];

        resultados = [
          tipo === 'vantagem'
            ? Math.max(primeiro, segundo)
            : Math.min(primeiro, segundo),
        ];
      } else {
        resultados.push(Math.floor(Math.random() * lados) + 1);
      }
    }

    const total = resultados.reduce((a, b) => a + b, 0) + mod;
    const natural = resultados[0];

    let tipoEfeito = '';

    if (lados === 20 && qtd === 1) {
      if (natural === 20) tipoEfeito = 'critico';
      if (natural === 1) tipoEfeito = 'falha';
    }

    setRolando(true);
    setEfeito('');

    giro.setValue(0);

    Animated.timing(giro, {
      toValue: 1,
      duration: 850,
      useNativeDriver: true,
    }).start(() => {
      setResultado({
        resultados,
        total,
        lados,
        modificador: mod,
        modo: tipo,
      });

      setEfeito(tipoEfeito);

      const registro = {
        id: Date.now().toString(),
        dados: resultados,
        total,
        lados,
        efeito: tipoEfeito,
        modificador: mod,
      };

      setHistorico((anterior) => [
        registro,
        ...anterior,
      ].slice(0, 12));

      setRolando(false);
    });
  };

  configuracoes.current = {
    lados: dadoSelecionado,
    quantidade,
    modificador,
    modo,
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,

      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 5 ||
        Math.abs(gesture.dy) > 5,

      onPanResponderMove: (_, gesture) => {
        movimento.setValue({
          x: gesture.dx,
          y: gesture.dy,
        });
      },

      onPanResponderRelease: () => {
        movimento.setValue({ x: 0, y: 0 });
        rolar();
      },

      onPanResponderTerminate: () => {
        movimento.setValue({ x: 0, y: 0 });
      },
    })
  ).current;

  const rotacao = giro.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg'],
  });

  const escala = giro.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.75, 1],
  });

  const corDoEfeito =
    efeito === 'critico'
      ? '#E5B64B'
      : efeito === 'falha'
        ? '#E04444'
        : corSelecionada.cor;

  const nomeEfeito =
    efeito === 'critico'
      ? 'ACERTO CRÍTICO!'
      : efeito === 'falha'
        ? 'FALHA CRÍTICA!'
        : '';

  const ajustarQuantidade = (valor) => {
    setQuantidade((atual) =>
      Math.max(1, Math.min(10, atual + valor))
    );
  };

  const ajustarModificador = (valor) => {
    setModificador((atual) => atual + valor);
  };

  const limparHistorico = () => {
    setHistorico([]);
  };

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >

      {/* CABEÇALHO */}

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>D&D</Text>
          <Text style={styles.subtitulo}>
            ROLADOR DE DADOS
          </Text>
        </View>

        <Ionicons
          name="dice-outline"
          size={30}
          color="#B52D3B"
        />
      </View>

      {/* MESA */}

      <View style={styles.mesa}>
        <Text style={styles.mesaTitulo}>
          MESA DE ROLAGEM
        </Text>

        <View
          style={styles.areaDado}
          {...panResponder.panHandlers}
        >
          <Animated.View
            style={[
              styles.dado,
              {
                backgroundColor: corDoEfeito,
                transform: [
                  { translateX: movimento.x },
                  { translateY: movimento.y },
                  { rotate: rotacao },
                  { scale: escala },
                ],
              },
            ]}
          >
            <View style={styles.dadoInterno}>
              {efeito === 'falha' ? (
                <Ionicons
                  name="skull-outline"
                  size={43}
                  color="#FFFFFF"
                />
              ) : (
                <Text style={styles.numeroDado}>
                  {resultado
                    ? resultado.total
                    : dadoSelecionado}
                </Text>
              )}

              <Text style={styles.tipoDado}>
                D{dadoSelecionado}
              </Text>
            </View>
          </Animated.View>
        </View>

        {efeito !== '' ? (
          <Text
            style={[
              styles.mensagemEfeito,
              {
                color: corDoEfeito,
              },
            ]}
          >
            {nomeEfeito}
          </Text>
        ) : (
          <Text style={styles.instrucao}>
            Arraste o dado ou pressione ROLAR
          </Text>
        )}

        {resultado && (
          <Text style={styles.resultadoTexto}>
            Resultado: {resultado.total}
            {resultado.modificador !== 0
              ? ` (${resultado.modificador > 0 ? '+' : ''}${resultado.modificador})`
              : ''}
          </Text>
        )}
      </View>

      {/* ESCOLHER DADO */}

      <Text style={styles.tituloSecao}>
        Dados
      </Text>

      <View style={styles.listaDados}>
        {dados.map((item) => (
          <Pressable
            key={item.nome}
            style={[
              styles.itemDado,
              dadoSelecionado === item.lados &&
                styles.itemDadoAtivo,
            ]}
            onPress={() => {
              setDadoSelecionado(item.lados);
              setResultado(null);
              setEfeito('');
            }}
          >
            <Ionicons
              name="diamond-outline"
              size={29}
              color={
                dadoSelecionado === item.lados
                  ? '#FFFFFF'
                  : '#C65A64'
              }
            />

            <Text
              style={[
                styles.nomeDado,
                dadoSelecionado === item.lados &&
                  styles.nomeDadoAtivo,
              ]}
            >
              {item.nome}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* QUANTIDADE E MODIFICADOR */}

      <View style={styles.controles}>
        <View style={styles.controle}>
          <Text style={styles.label}>
            QUANTIDADE
          </Text>

          <View style={styles.controleLinha}>
            <Pressable
              style={styles.botaoPequeno}
              onPress={() => ajustarQuantidade(-1)}
            >
              <Ionicons name="remove" color="#FFFFFF" size={18}/>
            </Pressable>

            <Text style={styles.numeroControle}>
              {quantidade}
            </Text>

            <Pressable
              style={styles.botaoPequeno}
              onPress={() => ajustarQuantidade(1)}
            >
              <Ionicons name="add" color="#FFFFFF" size={18}/>
            </Pressable>
          </View>
        </View>

        <View style={styles.controle}>
          <Text style={styles.label}>
            MODIFICADOR
          </Text>

          <View style={styles.controleLinha}>
            <Pressable
              style={styles.botaoPequeno}
              onPress={() => ajustarModificador(-1)}
            >
              <Ionicons name="remove" color="#FFFFFF" size={18}/>
            </Pressable>

            <Text style={styles.numeroControle}>
              {modificador > 0 ? `+${modificador}` : modificador}
            </Text>

            <Pressable
              style={styles.botaoPequeno}
              onPress={() => ajustarModificador(1)}
            >
              <Ionicons name="add" color="#FFFFFF" size={18}/>
            </Pressable>
          </View>
        </View>
      </View>

      {/* MODO DE ROLAGEM */}

      <Text style={styles.labelCentral}>
        TIPO DE ROLAGEM
      </Text>

      <View style={styles.modos}>
        {[
          { id: 'desvantagem', nome: 'Desvantagem' },
          { id: 'normal', nome: 'Normal' },
          { id: 'vantagem', nome: 'Vantagem' },
        ].map((item) => (
          <Pressable
            key={item.id}
            style={[
              styles.botaoModo,
              modo === item.id && styles.modoAtivo,
            ]}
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

      {/* BOTÃO ROLAR */}

      <Pressable
        style={[
          styles.botaoRolar,
          rolando && styles.botaoDesativado,
        ]}
        onPress={rolar}
        disabled={rolando}
      >
        <Ionicons
          name="dice-outline"
          size={21}
          color="#FFFFFF"
        />

        <Text style={styles.textoRolar}>
          {rolando ? 'ROLANDO...' : `ROLAR D${dadoSelecionado}`}
        </Text>
      </Pressable>

      {/* PERSONALIZAR */}

      <Text style={styles.tituloSecao}>
        Personalizar dado
      </Text>

      <View style={styles.listaCores}>
        {cores.map((item) => (
          <Pressable
            key={item.nome}
            style={[
              styles.itemCor,
              corSelecionada.nome === item.nome &&
                styles.corAtiva,
            ]}
            onPress={() => setCorSelecionada(item)}
          >
            <View
              style={[
                styles.amostraCor,
                { backgroundColor: item.cor },
              ]}
            >
              <Text style={styles.amostraNumero}>
                20
              </Text>
            </View>

            <Text style={styles.nomeCor}>
              {item.nome}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* HISTÓRICO */}

      <View style={styles.historicoCabecalho}>
        <Text style={styles.tituloSecao}>
          Histórico
        </Text>

        {historico.length > 0 && (
          <Pressable onPress={limparHistorico}>
            <Text style={styles.limpar}>
              Limpar
            </Text>
          </Pressable>
        )}
      </View>

      {historico.length === 0 ? (
        <Text style={styles.historicoVazio}>
          Nenhuma rolagem ainda. Jogue um dado para começar.
        </Text>
      ) : (
        historico.map((item) => (
          <View
            key={item.id}
            style={styles.itemHistorico}
          >
            <View>
              <Text style={styles.historicoNome}>
                D{item.lados} · {item.dados.join(', ')}
              </Text>

              <Text style={styles.historicoDescricao}>
                {item.efeito === 'critico'
                  ? 'Acerto crítico'
                  : item.efeito === 'falha'
                    ? 'Falha crítica'
                    : 'Rolagem normal'}
              </Text>
            </View>

            <Text
              style={[
                styles.historicoResultado,
                item.efeito === 'critico' && { color: '#E5B64B' },
                item.efeito === 'falha' && { color: '#E04444' },
              ]}
            >
              {item.total}
            </Text>
          </View>
        ))
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#111010',
  },

  conteudo: {
    padding: 18,
    paddingBottom: 45,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#302629',
  },

  logo: {
    color: '#C44450',
    fontSize: 23,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#A99B9B',
    fontSize: 10,
    marginTop: 3,
  },

  mesa: {
    backgroundColor: '#191617',
    borderWidth: 1,
    borderColor: '#393033',
    borderRadius: 13,
    padding: 17,
    marginTop: 22,
    alignItems: 'center',
  },

  mesaTitulo: {
    color: '#A99B9B',
    fontSize: 10,
    letterSpacing: 1.5,
  },

  areaDado: {
    height: 175,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  dado: {
    width: 105,
    height: 105,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#E6A0A4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 12,
  },

  dadoInterno: {
    alignItems: 'center',
  },

  numeroDado: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },

  tipoDado: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 2,
  },

  instrucao: {
    color: '#A99B9B',
    fontSize: 12,
  },

  mensagemEfeito: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 7,
  },

  resultadoTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 10,
  },

  tituloSecao: {
    color: '#F0E8E8',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 27,
    marginBottom: 14,
  },

  listaDados: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },

  itemDado: {
    width: '23%',
    minHeight: 75,
    backgroundColor: '#20191B',
    borderWidth: 1,
    borderColor: '#423034',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  itemDadoAtivo: {
    backgroundColor: '#792631',
    borderColor: '#C44A55',
  },

  nomeDado: {
    color: '#C6B9B9',
    fontSize: 12,
  },

  nomeDadoAtivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  controles: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 27,
  },

  controle: {
    alignItems: 'center',
    gap: 10,
  },

  label: {
    color: '#A99B9B',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  controleLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  botaoPequeno: {
    width: 34,
    height: 34,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#514347',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#211B1D',
  },

  numeroControle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    minWidth: 22,
    textAlign: 'center',
  },

  labelCentral: {
    color: '#A99B9B',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 10,
  },

  modos: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 7,
  },

  botaoModo: {
    backgroundColor: '#211B1D',
    borderWidth: 1,
    borderColor: '#49383C',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 7,
  },

  modoAtivo: {
    backgroundColor: '#792631',
    borderColor: '#B9434E',
  },

  textoModo: {
    color: '#C9BDBD',
    fontSize: 11,
  },

  textoModoAtivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  botaoRolar: {
    backgroundColor: '#B52D3B',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 20,
  },

  botaoDesativado: {
    opacity: 0.5,
  },

  textoRolar: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  listaCores: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  itemCor: {
    width: '23%',
    flexGrow: 1,
    backgroundColor: '#1D191A',
    borderWidth: 1,
    borderColor: '#393033',
    borderRadius: 8,
    padding: 9,
    alignItems: 'center',
  },

  corAtiva: {
    borderColor: '#C44A55',
    backgroundColor: '#351B20',
  },

  amostraCor: {
    width: 37,
    height: 37,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  amostraNumero: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  nomeCor: {
    color: '#D0C4C4',
    fontSize: 10,
    marginTop: 7,
  },

  historicoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  limpar: {
    color: '#C44A55',
    fontSize: 12,
    fontWeight: 'bold',
  },

  historicoVazio: {
    color: '#8F8383',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 20,
  },

  itemHistorico: {
    backgroundColor: '#20191B',
    borderWidth: 1,
    borderColor: '#393033',
    borderRadius: 8,
    padding: 13,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  historicoNome: {
    color: '#F0E8E8',
    fontSize: 13,
    fontWeight: 'bold',
  },

  historicoDescricao: {
    color: '#A99B9B',
    fontSize: 11,
    marginTop: 5,
  },

  historicoResultado: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});
