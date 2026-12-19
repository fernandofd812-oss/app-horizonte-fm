const programacaoSegundaASexta = [
  { inicio: "00:00", fim: "05:00", programa: "Madrugada Horizonte", descricao: "Seleção Musical" },
  { inicio: "05:00", fim: "07:00", programa: "Amanhecer na Querência", descricao: "Música Gaúcha e Nativista" },
  { inicio: "07:00", fim: "09:00", programa: "Jornal da Horizonte", descricao: "Notícias de Uruguaiana e Região" },
  { inicio: "09:00", fim: "12:00", programa: "Manhã Total 101.9", descricao: "Ao Vivo" },
  { inicio: "12:00", fim: "13:00", programa: "Horizonte Notícias", descricao: "Informativo do Meio-Dia" },
  { inicio: "13:00", fim: "17:00", programa: "Tarde Sucesso", descricao: "Os Maiores Sucessos" },
  { inicio: "17:00", fim: "19:00", programa: "Hora do Chimarrão", descricao: "Especial Regional" },
  { inicio: "19:00", fim: "20:00", programa: "Voz do Brasil / Informativo", descricao: "Rede Nacional" },
  { inicio: "20:00", fim: "00:00", programa: "Noite Especial Horizonte", descricao: "Românticas e Clássicos" }
];

window.RADIO_CONFIG = {
  topoDireita: "TRANSMISSÃO DIGITAL",
  subtituloTopo: "SUA ESTAÇÃO, EM QUALQUER LUGAR",
  nomeRadio: "Horizonte FM 101.9",
  slogan: "Música e companhia, ao vivo.",
  rodape: "Feito para ouvir. Onde você estiver.",
  streamUrl: "https://server12.srvsh.com.br:8612/;",
  metadataUrl: "https://server12.srvsh.com.br:8612/stats?json=1",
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
    volume: "VOLUME",
    botaoProgramacao: "Ver Programação",
    tituloProgramacao: "Programação semanal",
    fecharProgramacao: "Fechar programação",
    diasProgramacao: "Dias da programação",
    horarioLocal: "Os horários seguem a hora local do dispositivo.",
    botaoInstalar: "Instalar App no Celular",
    ariaPlayer: "Player da rádio",
    ariaLogo: "Logo da rádio",
    ariaVolume: "Volume",
    botaoWhatsapp: "Pedir Música no WhatsApp",
    ariaWhatsapp: "Pedir Música no WhatsApp",
    statusConectado: "Conectado • transmissão ao vivo",
    statusPausada: "Rádio pausada.",
    statusToque: "Toque em qualquer lugar para começar a ouvir.",
    statusConfigurarStream: "Configure o endereço HTTPS do streaming em config.js.",
    statusPreparando: "Preparando a transmissão...",
    statusCarregando: "Carregando transmissão...",
    statusReconectando: "Conexão instável • reconectando...",
    statusErroStream: "Não foi possível iniciar a transmissão. Tentando novamente...",
    programaIndisponivel: "Programação indisponível",
    descricaoIndisponivel: "Confira a grade semanal.",
    diaIndisponivel: "Programação indisponível para este dia.",
    nomeProgramaFallback: "Programa",
    programaAoVivo: "Programa ao vivo",
    aoVivo: "Ao vivo",
    albumMediaSession: "Rádio online",
    horarioFallback: "--:--",
    diasSemana: {
      0: { nome: "Domingo", curto: "DOM" },
      1: { nome: "Segunda-feira", curto: "SEG" },
      2: { nome: "Terça-feira", curto: "TER" },
      3: { nome: "Quarta-feira", curto: "QUA" },
      4: { nome: "Quinta-feira", curto: "QUI" },
      5: { nome: "Sexta-feira", curto: "SEX" },
      6: { nome: "Sábado", curto: "SÁB" }
    }
  },
  programacao: {
    0: [
      { inicio: "00:00", fim: "08:00", programa: "Madrugada Horizonte", descricao: "Seleção Musical" },
      { inicio: "08:00", fim: "12:00", programa: "Domingo na Querência", descricao: "Especial Nativista" },
      { inicio: "12:00", fim: "18:00", programa: "Tarde de Domingo", descricao: "As Mais Pedidas" },
      { inicio: "18:00", fim: "00:00", programa: "Clássicos da Horizonte", descricao: "Flashback e Sucessos" }
    ],
    1: programacaoSegundaASexta,
    2: programacaoSegundaASexta,
    3: programacaoSegundaASexta,
    4: programacaoSegundaASexta,
    5: programacaoSegundaASexta,
    6: [
      { inicio: "00:00", fim: "07:00", programa: "Madrugada Horizonte", descricao: "Seleção Musical" },
      { inicio: "07:00", fim: "12:00", programa: "Sábado Campeiro", descricao: "Tradição e Cultura Gaúcha" },
      { inicio: "12:00", fim: "18:00", programa: "Fim de Semana 101.9", descricao: "Ao Vivo" },
      { inicio: "18:00", fim: "00:00", programa: "Balada Horizonte", descricao: "Sucessos para Curtir" }
    ]
  }
};
