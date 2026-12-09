/* +10 ARRANJOS DE FLOR SECA E CAPIM-DOS-PAMPAS · order bump do Vasos de Pedra Lucrativos (09/12/2026)
   Técnica conferida pelas falas (legenda automática) dos vídeos:
   - Cris Bernardes / Mania de Flor, "Aprenda a fazer arranjo com flores secas" (jdrIf7pR074): plantas desidratadas duram muito;
     hortênsia e eucalipto secos de ponta-cabeça em lugar sem luz; escolher texturas diferentes (capins, folhagens, sementes,
     flores); a técnica de montagem é a mesma para qualquer vaso; nada de umidade.
   - Mania de Flor, "Como fazer arranjos com flores secas" (tNUU243nxrI) e "Arranjo de mesa com flores secas" (hsjfApQkUX4).
   - Jane Santos, "O arranjo de flor seca que eu mais vendo" (jv4lqzS-_bE): arranjo pequeno, simples de montar; escolha do vaso
     e do formato (180°) antes de começar.
   - Art Fleur, "Arranjo de capim-dos-pampas em vaso" (_sEWp_wst0c): uns 10 maços para um vaso grande de entrada; espuma
     (meia barra) na boca do vaso para firmar; laquê de cabelo no capim pronto para ele não soltar pelinho.
   - Eleny Inoue, "Arranjo de plumas (capim-dos-pampas)" (PmjCAdAN0GE).
   Preços das flores secas: estimativa de mercado (lojas de flores desidratadas e Shopee, 12/2026); conferir na compra. */
const ESPUMA = 1.5, EMB_A = 2.5;
const vasoCustoA = (copos) => copos * 0.72 + 1.4;
const BUMP = {
  slug: "arranjos",
  titulo: "+10 Arranjos de Flor Seca e Capim-dos-Pampas",
  emoji: "🌾",
  palavra: "arranjos",
  palavraUm: "arranjo",
  linkApp: "https://vasos.revitamulher.online/app",
  intro: "Você entrega o vaso já montado, com capim-dos-pampas, lavanda ou flores secas. A cliente não precisa pensar em mais nada: tira da caixa e põe na sala. Flor seca não leva água, não murcha e combina com vaso de pedra, que não segura água sozinho.",
  listaTexto: "Cada um com o vaso, as flores secas, quantas hastes, custo e preço de venda.",
  expert: "A pergunta que mais me fazem é \"o que eu ponho dentro?\". Então passei a vender o vaso já montado, e o preço quase dobra. Aqui estão os arranjos que mais saem.",
  notaVideo: "O vídeo mostra a técnica. O vaso, as flores e as quantidades deste arranjo estão no passo a passo escrito, logo abaixo.",
  alerta: "🌾 <b>Flor seca nunca leva água.</b> O vaso pode ter o furinho de drenagem, não faz diferença. Avise a cliente: longe do sol forte (desbota) e longe de umidade (mofa).",
  antes: {
    titulo: "Antes do primeiro arranjo",
    chamada: "Onde comprar ou como secar as flores, como firmar no vaso e a ordem de montar. É igual para os 10 arranjos.",
    aviso: "A técnica é a mesma para qualquer vaso: primeiro as hastes altas, depois as do meio, por último o que enche.",
    video: { id: "jdrIf7pR074", start: 60, titulo: "Arranjo de flores secas do começo ao fim", canal: "Mania de Flor (Cris Bernardes)" },
    materiais: [
      "Vasos de pedra prontos (com ou sem furinho)",
      "Flores e capins secos: capim-dos-pampas, lagurus (rabo-de-coelho), lavanda, eucalipto, mosquitinho, sempre-viva, capim-dourado, hortênsia",
      "Espuma floral SECA (a cinza ou marrom, própria para flor seca; a verde é para flor com água)",
      "Cola quente",
      "Musgo seco ou cascalho para cobrir a espuma",
      "Tesoura de poda ou alicate de corte",
      "Laquê de cabelo (para o capim-dos-pampas não soltar pelinho)"
    ],
    passos: [
      { t: "Compre ou seque as flores", x: "Pode comprar já seca (loja de flores desidratadas, internet). Para secar em casa: amarre o maço e pendure de ponta-cabeça num lugar escuro e arejado por 2 a 3 semanas. Lavanda, eucalipto, hortênsia e mosquitinho secam bem assim." },
      { t: "Firme a espuma no vaso", x: "Corte a espuma seca do tamanho da boca do vaso, uns 2 cm abaixo da borda, e cole no fundo com cola quente. Vaso alto: coloque areia ou pedrinha no fundo antes, para dar peso e não tombar." },
      { t: "Cubra a espuma", x: "Cole um pouco de musgo seco por cima, ou ponha cascalho. A espuma não pode aparecer na foto." },
      { t: "Decida a altura", x: "O arranjo fica bonito com 1,5 a 2 vezes a altura do vaso. Corte a primeira haste nessa altura e use ela de régua." },
      { t: "Primeiro as hastes altas", x: "Espete as maiores (capim-dos-pampas, eucalipto) no meio, um pouco inclinadas para os lados. Elas fazem o desenho do arranjo." },
      { t: "Depois as do meio", x: "Encaixe as flores médias (lagurus, lavanda, sempre-viva) entre as altas, em alturas diferentes. Grupinhos de 3 ficam mais bonitos que uma de cada." },
      { t: "Por último, encha", x: "Feche os buracos com o que é miúdo (mosquitinho, capim-dourado). Gire o vaso e olhe de todos os lados." },
      { t: "Laquê e foto", x: "Borrife laquê de longe no capim-dos-pampas e nas flores que soltam pelinho. Fotografe perto da janela, com o fundo liso." }
    ]
  },
  extras: [
    { titulo: "Capim-dos-pampas no vaso grande", video: { id: "_sEWp_wst0c", titulo: "Arranjo de capim-dos-pampas em vaso grande, com laquê", canal: "Art Fleur" },
      texto: "Capim-dos-pampas novo solta pelinho e abre aos poucos. Sacuda bem as hastes do lado de fora antes de montar, deixe 1 dia abrindo e depois passe o laquê. Para vaso de entrada, uns 5 a 7 hastes grandes já fecham." },
    { titulo: "O cartãozinho que vai junto", texto: "Arranjo de flores naturais desidratadas. Não coloque água. Deixe longe do sol forte e da umidade (banheiro sem janela não). Para tirar o pó, use um secador de cabelo no ar frio, de longe. Cada arranjo é único." }
  ],
  itens: [
    { id: "pealto-pampas", nome: "Capim-dos-pampas no Vaso de pé alto", base: "pealto", d: "pealto", acab: "marmore", cor: "offwhite", veio: "preto", copos: 10, flores: ["#EFE3CC", "#E5D4B5"], tipo: "pluma", hastes: 6, alto: 40, abre: 1.2, mat: 28, uso: "Entrada da casa", tempo: "30 min", preco: 159, video: 1,
      vasoTxt: "O Vaso de pé alto (vaso 13), em mármore off-white com veio preto.",
      usar: ["1 Vaso de pé alto pronto", "6 hastes de capim-dos-pampas grandes (uns R$ 28)", "1 pedaço de espuma seca", "Musgo seco para cobrir", "Laquê"],
      passos: ["Cole a espuma na boca da taça, 2 cm abaixo da borda, e cubra com musgo.", "Sacuda as hastes do lado de fora e deixe 1 dia abrindo.", "Corte a primeira haste com 2 vezes a altura do vaso e espete no meio, bem reta.", "Espete as outras em volta, inclinando cada vez mais para os lados, como um leque.", "Gire o vaso e acerte os buracos.", "Borrife laquê de longe."],
      embalagem: "Caixa alta ou entrega em mãos, com o cartãozinho", dica: "É o arranjo mais caro da lista. Ofereça para loja, consultório e salão: vende de 2 em 2, um de cada lado da porta." },
    { id: "garrafa-plumas", nome: "Garrafa pedra-sabão com 3 plumas", base: "garrafa", d: "garrafa", acab: "pedrasabao", cor: "salvia", copos: 3, flores: ["#EFE3CC"], tipo: "pluma", hastes: 3, alto: 40, abre: 0.6, mat: 14, uso: "Sala", tempo: "15 min", preco: 85, video: 2,
      vasoTxt: "A Garrafa pedra-sabão (vaso 7), em verde-sálvia.",
      usar: ["1 Garrafa pedra-sabão pronta", "3 hastes de capim-dos-pampas médias (uns R$ 14)", "1 colher de areia no fundo para pesar", "Laquê"],
      passos: ["Coloque a areia no fundo da garrafa: boca fina não precisa de espuma.", "Corte as 3 hastes em alturas diferentes: uma com 2 vezes a altura do vaso, as outras um palmo e meio palmo mais baixas.", "Encaixe a mais alta primeiro, depois as outras para os lados.", "Borrife laquê de longe."],
      embalagem: "Papel de seda e ráfia, plumas protegidas com um saquinho plástico", dica: "O mais rápido de montar. Faça 5 de uma vez e deixe na vitrine do status." },
    { id: "bolha-lavanda", nome: "Bolha de mármore com lavanda", base: "bolha", d: "bolha", acab: "marmore", cor: "offwhite", veio: "preto", copos: 3, flores: ["#9C82C4", "#8A6FB5"], tipo: "espiga", hastes: 14, alto: 30, abre: 0.9, mat: 18, uso: "Quarto", tempo: "20 min", preco: 79, video: 0,
      vasoTxt: "A Bolha de mármore (vaso 2), branca com veio preto.",
      usar: ["1 Bolha de mármore pronta", "1 maço de lavanda seca, umas 40 hastes (uns R$ 18)", "1 pedaço de espuma seca", "Musgo seco"],
      passos: ["Cole a espuma e cubra com musgo.", "Separe a lavanda em grupinhos de 5 hastes.", "Corte os grupinhos com 1,5 vez a altura do vaso.", "Espete os grupinhos começando pelo meio e indo para a borda, cada vez mais inclinados, até virar uma bola.", "Gire e encha os buracos com grupinhos menores."],
      embalagem: "Caixinha com visor", dica: "Lavanda seca ainda tem cheiro: conte isso na mensagem. Vende muito para quarto e para presente de mãe." },
    { id: "mini-sempreviva", nome: "Mini vaso com sempre-viva", base: "mini", d: "mini", acab: "pedrasabao", cor: "areia", copos: 0.5, flores: ["#F2E6B8", "#FFFFFF", "#E7B7C4"], tipo: "flor", hastes: 5, alto: 18, abre: 0.8, mat: 3, uso: "Lembrancinha", tempo: "8 min", preco: 25, video: 3,
      vasoTxt: "O Mini vaso (vaso 10), no copinho. Faça 10 de uma vez.",
      usar: ["1 Mini vaso pronto", "5 hastes de sempre-viva e um pouco de mosquitinho (uns R$ 3)", "1 cubinho de espuma seca", "Musgo seco"],
      passos: ["Cole um cubinho de espuma no fundo do mini.", "Cubra com uma pitada de musgo.", "Corte as sempre-vivas com 1,5 vez a altura do mini.", "Espete as 5 e complete com 2 raminhos de mosquitinho.", "Amarre a tag do evento no vaso (bônus 5)."],
      embalagem: "Saquinho de organza com a tag do evento", dica: "Sempre-viva é flor brasileira e não perde a cor. Para lembrancinha de casamento, vende mais que suculenta: não precisa de cuidado." },
    { id: "esfera-lagurus", nome: "Esfera travertino com lagurus", base: "esfera", d: "esfera", acab: "travertino", cor: "areia", copos: 3, flores: ["#F4EEDF", "#EADFC8"], tipo: "pluma", hastes: 12, alto: 24, abre: 1.1, mat: 14, uso: "Aparador", tempo: "20 min", preco: 75, video: 0,
      vasoTxt: "A Esfera travertino (vaso 8), em areia.",
      usar: ["1 Esfera travertino pronta", "20 hastes de lagurus (rabo-de-coelho) (uns R$ 14)", "1 pedaço de espuma seca", "Musgo seco"],
      passos: ["Cole a espuma e cubra com musgo.", "Corte os lagurus com 1,5 vez a altura do vaso, uns mais curtos que outros.", "Espete do meio para a borda, abrindo como uma bola fofinha.", "Gire e encha os buracos."],
      embalagem: "Caixinha com visor", dica: "Pompom macio no vaso de pedra: o contraste chama atenção no vídeo. Peça para a cliente passar a mão." },
    { id: "centro-mesa", nome: "Centro de mesa baixo", base: "largo", d: "largo", acab: "granilite", cor: "cinza", copos: 6, flores: ["#7F9C8C", "#C9B8D9", "#F4EEDF", "#B9A27A"], tipo: "folha", hastes: 12, alto: 18, abre: 1.5, mat: 35, uso: "Mesa de jantar", tempo: "40 min", preco: 129, video: 4,
      vasoTxt: "O Vaso largo baixo (vaso 17), em granilite cinza.",
      usar: ["1 Vaso largo baixo pronto", "1 maço de eucalipto seco, 1 hortênsia seca, 10 lagurus e 1 maço de mosquitinho (uns R$ 35)", "1 barra de espuma seca", "Musgo seco"],
      passos: ["Cole a espuma cobrindo o fundo todo e cubra com musgo.", "Arranjo de mesa é baixo e comprido: não pode tapar o rosto de quem senta.", "Espete os galhos de eucalipto deitados, saindo pelas duas pontas do vaso.", "Coloque a hortênsia no meio, bem baixa.", "Encaixe os lagurus em grupinhos de 3 dos dois lados.", "Feche os buracos com mosquitinho e gire para ver todos os lados."],
      embalagem: "Caixa larga com papel de seda", dica: "Ofereça para quem vai receber visita no fim de ano. Mesa posta com vaso de pedra é foto de revista." },
    { id: "grego-eucalipto", nome: "Vaso grego com eucalipto e algodão", base: "grego", d: "grego", acab: "pedrasabao", cor: "cinza", copos: 5, flores: ["#7F9C8C", "#FFFFFF", "#8FA899"], tipo: "folha", hastes: 9, alto: 34, abre: 1.1, mat: 22, uso: "Sala no fim de ano", tempo: "25 min", preco: 99, video: 0,
      vasoTxt: "O Vaso grego pedra-sabão (vaso 3), em cinza pedra.",
      usar: ["1 Vaso grego pronto", "1 maço de eucalipto seco e 5 galhinhos de algodão (uns R$ 22)", "1 pedaço de espuma seca", "Musgo seco"],
      passos: ["Cole a espuma no pescoço do vaso e cubra com musgo.", "Corte o eucalipto em alturas diferentes, o maior com 2 vezes a altura do vaso.", "Espete o eucalipto abrindo para os lados.", "Encaixe os galhinhos de algodão no meio, em alturas diferentes.", "Gire e acerte."],
      embalagem: "Papel de seda branco e fita de juta", dica: "Algodão com eucalipto lembra Natal sem ser vermelho: vende de novembro a janeiro." },
    { id: "cilindro-dourado", nome: "Cilindro com capim-dourado", base: "cilindro", d: "cilindro", acab: "granilite", cor: "offwhite", copos: 2.5, flores: ["#D9B25A", "#FFFFFF"], tipo: "espiga", hastes: 16, alto: 34, abre: 0.7, mat: 16, uso: "Escritório", tempo: "15 min", preco: 79, video: 0,
      vasoTxt: "O Cilindro granilite (vaso 4), off-white com pedrinhas.",
      usar: ["1 Cilindro granilite pronto", "1 maço de capim-dourado e 1 de mosquitinho (uns R$ 16)", "1 colher de areia no fundo", "1 pedaço de espuma seca"],
      passos: ["Areia no fundo e espuma por cima, coberta com musgo.", "Corte o capim-dourado com 2 vezes a altura do vaso.", "Espete o capim bem reto no meio, abrindo um pouquinho no alto.", "Complete com mosquitinho na boca do vaso."],
      embalagem: "Caixa comprida e papel de seda", dica: "Dourado com granilite fica moderno. Ofereça para escritório e consultório: não precisa de ninguém para cuidar." },
    { id: "ovo-mosquitinho", nome: "Vaso ovo com mosquitinho", base: "ovo", d: "ovo", acab: "pedrasabao", cor: "rosa", copos: 2, flores: ["#FFFFFF", "#F7EDEF"], tipo: "flor", hastes: 14, alto: 22, abre: 1.2, mat: 12, uso: "Chá de bebê", tempo: "15 min", preco: 65, video: 0,
      vasoTxt: "O Vaso ovo (vaso 16), em rosa argila.",
      usar: ["1 Vaso ovo pronto", "1 maço de mosquitinho seco (uns R$ 12)", "1 pedaço de espuma seca", "Musgo seco"],
      passos: ["Cole a espuma e cubra com musgo.", "Separe o mosquitinho em raminhos pequenos.", "Espete do meio para a borda até virar uma nuvem branca.", "Amarre a tag com o nome do bebê (bônus 5)."],
      embalagem: "Papel de seda rosa ou azul", dica: "Centro de mesa do chá de bebê: venda 5 ou 6 de uma vez, e depois a mãe leva para casa." },
    { id: "trio-boho", nome: "Trio boho", base: "trio", d: "trio", acab: "marmore", cor: "offwhite", copos: 6, flores: ["#EFE3CC", "#9C82C4", "#F4EEDF"], tipo: "pluma", hastes: 3, alto: 34, abre: 0.7, mat: 32, uso: "Presente especial", tempo: "40 min", preco: 199, video: 1,
      vasoTxt: "O Trio de vasos (vaso 20): off-white, areia e terracota.",
      usar: ["O Trio de vasos pronto", "3 hastes de capim-dos-pampas, 1 maço de lavanda e 10 lagurus (uns R$ 32)", "Areia para os 3 fundos", "Espuma seca e musgo"],
      passos: ["Areia no fundo dos 3 vasos, espuma por cima e musgo.", "No vaso alto: as 3 plumas de capim, em alturas diferentes.", "No médio: a lavanda em grupinhos, formando uma bola.", "No baixo: os lagurus, bem fofinhos.", "Arrume os 3 juntos para a foto: alto atrás, baixo na frente.", "Laquê no capim."],
      embalagem: "Caixa com divisória e papel de seda", dica: "É o presente de casa nova que sai mais caro. Mostre os 3 juntos e diga que vende separado também." }
  ],
  videos: [
    { id: "jdrIf7pR074", start: 60, titulo: "Arranjo de flores secas do começo ao fim", canal: "Mania de Flor (Cris Bernardes)" },
    { id: "_sEWp_wst0c", titulo: "Arranjo de capim-dos-pampas em vaso grande, com laquê", canal: "Art Fleur" },
    { id: "PmjCAdAN0GE", titulo: "Arranjo de plumas de capim-dos-pampas", canal: "Eleny Inoue" },
    { id: "jv4lqzS-_bE", titulo: "O arranjo pequeno de flor seca que mais vende", canal: "Jane Santos" },
    { id: "hsjfApQkUX4", titulo: "Arranjo de mesa com flores secas", canal: "Mania de Flor" }
  ],
  chips: (it) => [`🌾 ${it.hastes} ${it.tipo === "pluma" ? "plumas ou hastes" : "grupos de hastes"}`, `🪴 vaso ${it.copos ? it.copos.toString().replace(".", ",") + (it.copos === 1 ? " copo" : " copos") + " de mistura" : ""}`],
  custoItem: (it) => vasoCustoA(it.copos) + it.mat + ESPUMA + EMB_A,
  conta: "O vaso entra com a conta do app principal (copo de mistura a R$ 0,72 mais tinta, resina e lixa). As flores secas são estimativa de mercado (loja de flores desidratadas e internet, dezembro de 2026): confira na hora de comprar. Mais R$ 1,50 de espuma e musgo e R$ 2,50 de embalagem."
};
