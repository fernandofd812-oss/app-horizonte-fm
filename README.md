# Aplicativo da rádio

Aplicação estática com player ao vivo, layout responsivo e suporte a instalação como PWA.

## Configuração

Edite `config.js` para personalizar o app:

- `nomeRadio`, `slogan`, `topoDireita`, `subtituloTopo` e `rodape`: textos principais.
- `streamUrl`: URL HTTPS do stream Shoutcast/Icecast.
- `metadataUrl` e `metadataField`: endpoint JSON e campo que contém o título da música. O endpoint precisa permitir CORS para a origem publicada do app.
- `whatsapp`: telefone internacional com código do país, somente números.
- `aparencia`: cores, fonte Google Fonts e tamanho do título. Os demais rótulos e mensagens da interface podem ser editados em `textos`.

`logo.png` é usado no player e como favicon; os ícones PWA `logo-192.png` e `logo-512.png` são versões redimensionadas da mesma arte. O plano de fundo da tela vem de `fundo.jpg`, centralizado e ajustado para cobrir a tela.

Edite `programacao` em `config.js` para ajustar os blocos por dia (`0` domingo, `1` a `5` dias úteis e `6` sábado). O player seleciona o programa usando a hora local do dispositivo; o botão **Ver Programação** mostra a grade semanal.

O player tenta iniciar a transmissão automaticamente. Se o navegador bloquear o autoplay, um aviso pulsante aparece acima do botão Play; o primeiro toque ou clique em qualquer área inicia o áudio e remove o aviso quando a reprodução começa. Cada início e reconexão usa uma URL de stream com parâmetro único para evitar buffer antigo; ao pausar, o player limpa a origem e o buffer de áudio. A programação usa o horário local do dispositivo. O service worker busca `index.html`, `config.js`, `styles.css` e `app.js` pela rede a cada abertura, incluindo `config.js` com um parâmetro de versão, e mantém cache como fallback offline. Ele não intercepta requisições externas, de áudio ou com `Range`, e remove caches antigos do app ao ativar uma nova versão.

## Executar

Sirva esta pasta por HTTPS ou em `localhost` (por exemplo, usando a extensão Live Server do VS Code). O service worker e a instalação PWA não funcionam ao abrir `index.html` diretamente por `file://`. O botão de instalação aparece quando o navegador emitir `beforeinstallprompt`. Ao abrir o app online, o service worker busca a versão mais recente da página, configuração, estilos e scripts; se estiver offline, usa a última cópia em cache.
