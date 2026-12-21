const programacaoSegunda = [
  { inicio: "00:00", fim: "06:00", programa: "Madrugada 101", descricao: "Seleção Musical • Nando Santos" },
  { inicio: "06:00", fim: "09:00", programa: "Morada Campeira", descricao: "Tradição e Cultura Gaúcha" },
  { inicio: "09:00", fim: "12:00", programa: "Giro da Manhã", descricao: "Com Nando Santos" },
  { inicio: "12:00", fim: "14:00", programa: "Retrô", descricao: "Com Nando Santos" },
  { inicio: "14:00", fim: "16:00", programa: "Agito 101", descricao: "Com Nando Santos" },
  { inicio: "16:00", fim: "18:00", programa: "Super Show da Tarde", descricao: "Com Roberto Gomes" },
  { inicio: "18:00", fim: "21:00", programa: "Fogo de Chão", descricao: "Com Júlio Brum" },
  { inicio: "21:00", fim: "22:00", programa: "Viva a Noite", descricao: "Com Nando Santos" },
  { inicio: "22:00", fim: "00:00", programa: "Detonando os Corações", descricao: "Com Luciana Soares" }
];

const programacaoTercaASexta = [
  { inicio: "00:00", fim: "02:00", programa: "Detonando os Corações", descricao: "Com Luciana Soares" },
  { inicio: "02:00", fim: "06:00", programa: "Madrugada 101", descricao: "Seleção Musical • Nando Santos" },
  { inicio: "06:00", fim: "09:00", programa: "Morada Campeira", descricao: "Tradição e Cultura Gaúcha" },
  { inicio: "09:00", fim: "12:00", programa: "Giro da Manhã", descricao: "Com Nando Santos" },
  { inicio: "12:00", fim: "14:00", programa: "Retrô", descricao: "Com Nando Santos" },
  { inicio: "14:00", fim: "16:00", programa: "Agito 101", descricao: "Com Nando Santos" },
  { inicio: "16:00", fim: "18:00", programa: "Super Show da Tarde", descricao: "Com Roberto Gomes" },
  { inicio: "18:00", fim: "21:00", programa: "Fogo de Chão", descricao: "Com Júlio Brum" },
  { inicio: "21:00", fim: "22:00", programa: "Viva a Noite", descricao: "Com Nando Santos" },
  { inicio: "22:00", fim: "00:00", programa: "Detonando os Corações", descricao: "Com Luciana Soares" }
];

window.RADIO_CONFIG = {
  topoDireita: "TRANSMISSÃO DIGITAL",
  subtituloTopo: "SUA ESTAÇÃO, EM QUALQUER LUGAR",
  nomeRadio: "Horizonte FM 101.9",
  slogan: "Música e companhia, ao vivo.",
  rodape: "Feito para ouvir. Onde você estiver.",
  streamUrl: "https://" + "https://srvsh.com.br" + ":8612/;",
  metadataUrl: "https://" + "https://srvsh.com.br" + ":8612/stats?json=1",

  metadataField: "songtitle",
  whatsapp: "5555984260055",
  whatsappMessage: "Olá! Estou ouvindo a rádio pelo aplicativo.",
  aparencia: {
    corPrincipal: "#00f0ff",
    corSecundaria: "#a855f7",
    corTexto: "#ffffff",
    corFundoCartao: "rgba(18, 22, 30, 0.82)",
    fontePrincipal: "Poppins",
    tamanhoTitulo: "1.8rem"
  },
  textos: {
    tituloAbaSufixo: " | Ao vivo",
    noAr: "NO AR",
    programaNoAr: "PROGRAMA NO AR",
    tocandoAgora: "TOCANDO AGORA",
    faixaPlaceholder: "Acompanhe nossa programação",
    botaoPlay: "OUVIR AGORA",
    botaoPause: "PAUSAR",
    botaoTocarAria: "Tocar rádio",
    botaoPausarAria: "Pausar rádio",
    avisoReproducaoAutomatica: "Toque em qualquer lugar da tela para iniciar o áudio ao vivo",
    volume: "VOLUME",
    botaoProgramacao: "Ver Programação",
    tituloProgramacao: "Programação semanal",
    fecharProgramacao: "Fechar programação",
    diasProgramacao: "Dias da programação",
    horarioLocal: "Os horários seguem a hora local do dispositivo.",
    botaoInstalar: "Instalar aplicativo no celular",
    ariaPlayer: "Reprodutor de rádio",
    ariaLogo: "Logotipo da rádio",
    ariaVolume: "Volume",
    botaoWhatsapp: "Pedir Música no WhatsApp",
    ariaWhatsapp: "Pedir Música no WhatsApp",
    statusConectado: "Conectado • transmissão ao vivo",
    statusPausada: "Rádio pausada.",
    toqueDeStatus: "Toque na tela ou em Ouvir Agora para sintonizar.",
    statusConfigurStream: "Configure o endereço HTTPS do streaming em config.js.",
    statusPreparando: "Preparando a transmissão...",
    statusCarregando: "Carregando transmissão...",
    statusReconectando: "Conexão instável • reconectando...",
    statusErroStream: "Não foi possível iniciar a transmissão. Tentando novamente...",
    programaIndisponivel: "Programação indisponível",
    descricaoIndisponivel: "Confira uma nota semanal.",
    diaIndisponivel: "Programação indisponível para este dia.",
    nomeProgramaFallback: "Programa",
    programaAoVivo: "Programa ao vivo",
    aoVivo: "Ao vivo",
    albumMediaSession: "Rádio online",
    horarioFallback: "--:--",
    diasSemana: [
      { nome: "Domingo", curto: "DOM" },
      { nome: "Segunda-feira", curto: "SEG" },
      { nome: "Terça-feira", curto: "TER" },
      { nome: "Quarta-feira", curto: "QUA" },
      { nome: "Quinta-feira", curto: "QUI" },
      { nome: "Sexta-feira", curto: "SEX" },
      { nome: "Sábado", curto: "SÁB" }
    ]
  },
  programacao: {
    0: [
      { inicio: "00:00", fim: "06:00", programa: "Madrugada 101", descricao: "Seleção Musical • Nando Santos" },
      { inicio: "06:00", fim: "08:00", programa: "Morada Campeira", descricao: "Tradição e Cultura Gaúcha" },
      { inicio: "08:00", fim: "14:00", programa: "Pampa e Sertão", descricao: "Com Júlio Brum" },
      { inicio: "14:00", fim: "18:00", programa: "Caldeirão Musical", descricao: "Com Nando Santos" },
      { inicio: "18:00", fim: "00:00", programa: "Toca Tudo", descricao: "Com Roberto Gomes" }
    ],
    1: programacaoSegunda,
    2: programacaoTercaASexta,
    3: programacaoTercaASexta,
    4: programacaoTercaASexta,
    5: programacaoTercaASexta,
    6: [
      { inicio: "00:00", fim: "02:00", programa: "Detonando os Corações", descricao: "Com Luciana Soares" },
      { inicio: "02:00", fim: "06:00", programa: "Madrugada 101", descricao: "Seleção Musical • Nando Santos" },
      { inicio: "06:00", fim: "09:00", programa: "Morada Campeira", descricao: "Tradição e Cultura Gaúcha" },
      { inicio: "09:00", fim: "12:00", programa: "Giro da Manhã", descricao: "Com Nando Santos" },
      { inicio: "12:00", fim: "14:00", programa: "Retrô", descricao: "Com Nando Santos" },
      { inicio: "14:00", fim: "16:00", programa: "Tempo Saudade", descricao: "Com Carlos Correa" },
      { inicio: "16:00", fim: "20:00", programa: "Detonando os Corações", descricao: "Com Luciana Soares" },
      { inicio: "20:00", fim: "00:00", programa: "Noites com JB", descricao: "Com Júlio Brum" }
    ]
  }
};
