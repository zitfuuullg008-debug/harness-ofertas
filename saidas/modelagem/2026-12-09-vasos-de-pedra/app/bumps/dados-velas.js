/* +15 VELAS NO VASO DE PEDRA · order bump do Vasos de Pedra Lucrativos (09/12/2026)
   Técnica conferida pelas falas (legenda automática) dos vídeos:
   - Vívian Lordeiro, "Kit decorativo de concreto + velas veganas com cera de soja" (tYo3ZxMAc5M): o pote de cimento que vira
     contêiner leva impermeabilizante (resina acrílica) POR DENTRO, 3 demãos, esperando secar entre elas; depois a cera de soja
     derretida com a essência, despejada no pote; pavio de madeira colocado com a cera ainda mole.
   - Cinara Pavesi, "Como escolher o pavio certo" (Hoji1yQhGYA): o pavio depende do diâmetro da vela, da cera, da essência e
     do corante; pavio errado não perfuma ou esquenta demais o pote e estraga o móvel; faça testes. Serve para pote de concreto.
   - Peter Paiva, "Aprenda a fazer porta-velas de concreto" (C0hi0qhUj18, o mesmo do app principal).
   - Maria Amélia Mendes, "Velas aromáticas com base de cimento colorido" (qk347wBteT8): 50 lembranças de casamento em
     cano PVC, acetato por dentro, duas cores de mistura.
   - Luiza Paiva / ideias no varal, "Vaso de cimento com vela" (3_hPD9j3yYk): forma de pote plástico + contramolde, areia
     para pesar, vaselina, secagem de 24 a 48 h.
   Preços (menor achado, os mesmos das Pastilhas, 30/11/2026): cera de soja R$ 42,80 o kg; essência R$ 0,23 o ml;
   pavio de algodão com base de metal R$ 0,40 (estimativa); pavio de madeira R$ 1,20 (estimativa).
   Vaso: a conta do app principal (copo de mistura R$ 0,72 + R$ 1,40 de tinta, resina e lixa) + R$ 0,60 da resina de dentro. */
const CERA_G = 42.80 / 1000, ESS_ML = 0.23, PCT_ESS = 0.08, PAVIO = 0.40, PAVIO_MAD = 1.20, EMB_V = 1.80;
const vasoCusto = (copos) => copos * 0.72 + 1.4 + 0.6;
const BUMP = {
  slug: "velas",
  titulo: "+15 Velas no Vaso de Pedra",
  emoji: "🕯️",
  palavra: "velas",
  palavraUm: "vela",
  linkApp: "https://vasos.revitamulher.online/app",
  intro: "O seu vaso de pedra vira o pote da vela. Você impermeabiliza o vaso por dentro, enche com cera de soja perfumada e coloca o pavio. Quando a vela acaba, o vaso continua: a cliente usa de enfeite ou volta para você encher de novo.",
  chamadaHome: "",
  listaTexto: "Cada uma com o vaso, a quantidade de cera e de essência, o pavio certo, custo e preço de venda.",
  expert: "Comecei a fazer vela nos meus próprios vasos porque a cliente que compra vaso também compra vela. Junta os dois num presente só e o preço sobe. Aqui está o que eu faço, do jeito que eu faço.",
  notaVideo: "O vídeo mostra a técnica. O vaso, as quantidades e o pavio desta vela estão no passo a passo escrito, logo abaixo.",
  alerta: "⚠️ <b>Vela só em vaso SEM furo no fundo e impermeabilizado por dentro.</b> Vaso trincado não vira vela. Avise a cliente: vela acesa sempre em cima de um pratinho, longe de cortina e de criança, e nunca acesa sozinha em casa.",
  antes: {
    titulo: "Antes da primeira vela",
    chamada: "Como preparar o vaso, derreter a cera, perfumar e escolher o pavio. É igual para as 15 velas.",
    aviso: "Faça a vela num vaso que já passou pelos 5 dias de cura e secou mais 2 dias. Vaso úmido solta a resina e a cera.",
    video: { id: "tYo3ZxMAc5M", start: 75, titulo: "Pote de cimento impermeabilizado por dentro e vela de cera de soja", canal: "Vívian Lordeiro" },
    materiais: [
      "Vasos de pedra prontos, SEM o furinho de drenagem (faça o vaso sem o tubinho no meio)",
      "Resina acrílica à base de água (a mesma do acabamento) e um pincel",
      "Cera de soja para vela de pote (a cera mais molinha, \"container\")",
      "Essência própria para vela",
      "Pavio de algodão com base de metal (o mais comum) ou pavio de madeira",
      "Cola quente ou adesivo de pavio, palito de churrasco ou prendedor de pavio",
      "Panela velha só para cera (ou uma lata dentro de outra panela com água)",
      "Termômetro de cozinha (opcional, ajuda muito)"
    ],
    passos: [
      { t: "Impermeabilize o vaso por dentro", x: "Passe a resina acrílica por dentro do vaso, na parede e no fundo: 3 demãos, esperando secar entre uma e outra (uns 40 minutos com tempo seco). É isso que segura a cera e o perfume dentro do vaso, sem manchar a pedra por fora." },
      { t: "Cole o pavio no centro", x: "Pingue uma gotinha de cola quente na base de metal do pavio e aperte bem no centro do fundo do vaso. Prenda a ponta de cima num palito de churrasco atravessado na boca do vaso, para ele ficar reto." },
      { t: "Pese a cera", x: "Encha o vaso de água até 1 cm da borda e despeje num copo medidor: cada 100 ml de água pede uns 90 g de cera. Seque bem o vaso antes de seguir." },
      { t: "Derreta em fogo baixo, sem sair de perto", x: "Em banho-maria ou no fogo bem baixo, mexendo de vez em quando. Cera pega fogo: nunca deixe a panela sozinha." },
      { t: "Espere baixar um pouco e coloque a essência", x: "Desligue e espere a cera baixar para uns 70 °C (sem termômetro: quando para de sair fumacinha). Coloque 8 ml de essência para cada 100 g de cera e mexa devagar por 2 minutos." },
      { t: "Despeje devagar", x: "Espere a cera baixar mais um pouco (uns 55 °C, quando a borda da panela começa a ficar opaca) e despeje devagar, encostando o bico na parede do vaso. Pare a 1 cm da borda." },
      { t: "Deixe firmar sem mexer", x: "Deixe num lugar sem vento por 24 horas. Se afundar um buraquinho em volta do pavio, complete com um pouco de cera derretida." },
      { t: "Corte o pavio e espere a cura do perfume", x: "Corte o pavio com 0,5 cm. Espere 2 dias antes de acender ou vender: o perfume fica mais forte." },
      { t: "Faça o teste de queima", x: "A primeira de cada vaso novo, acenda em casa por 2 horas. A cera derretida tem que chegar até a parede do vaso e a chama não pode passar de 2 cm. Se a chama ficar alta, use um pavio mais fino; se a cera não chegar na parede, um pavio mais grosso ou 2 pavios." }
    ]
  },
  extras: [
    { titulo: "Qual pavio usar", video: { id: "Hoji1yQhGYA", start: 120, titulo: "Como escolher o pavio certo da vela de pote", canal: "Jornada dos Aromas por Cinara Pavesi" },
      texto: "<b>Boca do vaso até 7 cm:</b> 1 pavio. <b>De 8 a 10 cm:</b> 2 pavios. <b>Mais de 10 cm:</b> 3 pavios, em triângulo. Corante e flor seca por cima deixam a chama mais fraca: na dúvida, use o pavio um número acima e faça o teste de queima." },
    { titulo: "O cartãozinho que vai junto", texto: "Primeira vez: deixe acesa até a cera derreter até a borda (umas 2 horas). Corte o pavio com 0,5 cm antes de acender de novo. Acenda sempre em cima de um pratinho, longe de cortina, de criança e de bicho. Nunca deixe acesa sozinha. Quando a vela acabar, o vaso continua: use de enfeite ou traga para encher de novo." }
  ],
  itens: [
    { id: "bolha-lavanda", nome: "Bolha de mármore com lavanda", base: "bolha", d: "bolha", acab: "marmore", cor: "offwhite", veio: "preto", copos: 3, g: 180, pavios: 1, mad: 0, deco: 0.3, uso: "Sala e quarto", perfume: "Lavanda", tempo: "40 min + 2 dias", preco: 59, video: 0, cera: "#EFE9F5",
      vasoTxt: "A Bolha de mármore (vaso 2), feita SEM o tubinho de drenagem. Use a forma pequena: 3 copos de mistura.",
      usar: ["1 Bolha de mármore pronta, sem furo", "180 g de cera de soja", "15 ml de essência de lavanda", "1 pavio de algodão com base de metal (médio)", "1 raminho de lavanda seca para enfeitar"],
      passos: ["Impermeabilize o vaso por dentro com 3 demãos de resina.", "Cole o pavio no centro do fundo e prenda no palito.", "Derreta os 180 g de cera, espere baixar a uns 70 °C e coloque os 15 ml de lavanda. Mexa 2 minutos.", "Despeje devagar, parando a 1 cm da borda.", "Quando a cera começar a ficar opaca por cima, deite o raminho de lavanda encostado na parede, longe do pavio.", "Espere 24 horas, corte o pavio com 0,5 cm e espere mais 2 dias antes de vender."],
      embalagem: "Papel de seda, ráfia e o cartãozinho de cuidados", dica: "É a vela de vitrine: o branco com veio preto e o lilás da lavanda aparecem bem na foto. Poste ela primeiro." },
    { id: "cilindro-alecrim", nome: "Cilindro granilite com alecrim", base: "cilindro", d: "cilindro", acab: "granilite", cor: "offwhite", copos: 2.5, g: 150, pavios: 1, mad: 0, deco: 0, uso: "Cozinha e lavabo", perfume: "Alecrim", tempo: "40 min + 2 dias", preco: 55, video: 0,
      vasoTxt: "O Cilindro granilite (vaso 4), numa garrafa PET de 600 ml, SEM o furo do fundo.",
      usar: ["1 Cilindro granilite pronto, sem furo", "150 g de cera de soja", "12 ml de essência de alecrim", "1 pavio de algodão com base de metal (fino)"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta os 150 g de cera, espere baixar a uns 70 °C e coloque os 12 ml de alecrim.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Caixinha kraft com papel de seda", dica: "As pedrinhas coloridas do granilite combinam com cozinha. Ofereça em par com o Cilindro sem vela, para pôr uma plantinha." },
    { id: "mini-baunilha", nome: "Mini vela de lembrancinha", base: "mini", d: "mini", acab: "pedrasabao", cor: "rosa", copos: 0.5, g: 40, pavios: 1, mad: 0, deco: 0, uso: "Lembrancinha", perfume: "Baunilha", tempo: "20 min + 2 dias", preco: 15, video: 3, cera: "#FBF1E1",
      vasoTxt: "O Mini vaso (vaso 10), no copinho de 80 ml. Faça 10 de uma vez, com a mistura de 3 copos.",
      usar: ["1 Mini vaso pronto, sem furo", "40 g de cera de soja", "3 ml de essência de baunilha", "1 pavio fininho com base de metal"],
      passos: ["Impermeabilize os minis por dentro (dá para fazer 10 em fila).", "Cole os pavios no centro de cada um.", "Derreta a cera de todos de uma vez (40 g por mini) e coloque a essência na mesma conta: 3 ml para cada 40 g.", "Despeje em fila, parando a 0,5 cm da borda.", "Espere 24 horas, corte os pavios e espere 2 dias."],
      embalagem: "Saquinho de organza com tag do nome do evento (bônus 5)", dica: "Para casamento e chá de bebê, junte com o Kit de lembrancinha do bônus 3: a vela no vasinho sobe o preço de R$ 15 para R$ 18 cada." },
    { id: "largo-tres-pavios", nome: "Tigela larga de três pavios", base: "largo", d: "largo", acab: "granilite", cor: "cinza", copos: 6, g: 450, pavios: 3, mad: 0, deco: 0, uso: "Centro de mesa", perfume: "Capim-limão", tempo: "1 h + 2 dias", preco: 95, video: 1, cera: "#F3F1E6",
      vasoTxt: "O Vaso largo baixo (vaso 17), na bacia pequena, SEM furo.",
      usar: ["1 Vaso largo baixo pronto, sem furo", "450 g de cera de soja", "36 ml de essência de capim-limão", "3 pavios de algodão com base de metal (médios)", "3 palitos de churrasco"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole os 3 pavios em triângulo, a uns 3 cm da parede e com a mesma distância entre eles.", "Prenda cada um num palito.", "Derreta os 450 g de cera (em duas vezes, se a panela for pequena), espere baixar a uns 70 °C e coloque os 36 ml de essência.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas, corte os 3 pavios com 0,5 cm e espere 2 dias."],
      embalagem: "Caixa com papel de seda e fita de ráfia", dica: "É a vela mais cara da lista. Mostre ela acesa, à noite, no centro da mesa: é o vídeo que mais chama encomenda." },
    { id: "cubo-algodao", nome: "Cubo granilite com algodão", base: "cubo", d: "cubo", acab: "granilite", cor: "offwhite", copos: 2, g: 130, pavios: 1, mad: 0, deco: 0, uso: "Quarto", perfume: "Algodão", tempo: "40 min + 2 dias", preco: 49, video: 0,
      vasoTxt: "O Cubo granilite (vaso 11), na caixa longa vida cortada, SEM furo.",
      usar: ["1 Cubo granilite pronto, sem furo", "130 g de cera de soja", "10 ml de essência de algodão", "1 pavio de algodão com base de metal (médio)"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque os 10 ml de algodão.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Caixinha kraft", dica: "Cheiro de roupa limpa agrada todo mundo: é a vela de amigo secreto." },
    { id: "ovo-talco", nome: "Vaso ovo com talco de bebê", base: "ovo", d: "ovo", acab: "pedrasabao", cor: "rosa", copos: 2, g: 120, pavios: 1, mad: 0, deco: 0, uso: "Chá de bebê", perfume: "Talco de bebê", tempo: "40 min + 2 dias", preco: 49, video: 0, cera: "#FBEFF2",
      vasoTxt: "O Vaso ovo (vaso 16), no balão, na cor rosa argila ou off-white.",
      usar: ["1 Vaso ovo pronto", "120 g de cera de soja", "10 ml de essência de talco de bebê", "1 pavio de algodão com base de metal (médio)"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque os 10 ml de talco.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Papel de seda rosa ou azul e tag com o nome do bebê", dica: "Presente para a mamãe, não para o quarto do bebê. Escreva isso no cartão." },
    { id: "esfera-canela", nome: "Esfera terracota com canela", base: "esfera", d: "esfera", acab: "travertino", cor: "terracota", copos: 3, g: 170, pavios: 1, mad: 0, deco: 0.9, uso: "Natal", perfume: "Canela com laranja", tempo: "40 min + 2 dias", preco: 59, video: 0, cera: "#F3E3D3",
      vasoTxt: "A Esfera travertino (vaso 8), na bola plástica, pintada de terracota.",
      usar: ["1 Esfera travertino terracota, sem furo", "170 g de cera de soja", "14 ml de essência de canela com laranja", "1 pavio de algodão com base de metal (médio)", "1 pau de canela de 3 cm e 1 anis-estrelado para enfeitar"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque os 14 ml de essência.", "Despeje devagar até 1 cm da borda.", "Quando a superfície ficar opaca, assente o pau de canela e o anis encostados na parede, longe do pavio.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Papel de seda vermelho e fita xadrez", dica: "Comece a postar no fim de novembro. Terracota com canela é o presente de Natal mais pedido." },
    { id: "canelado-rosas", nome: "Vaso canelado com rosas", base: "canelado", d: "canelado", acab: "pedrasabao", cor: "rosa", copos: 2.5, g: 150, pavios: 1, mad: 0, deco: 0.3, uso: "Dia das Mães", perfume: "Rosas", tempo: "40 min + 2 dias", preco: 59, video: 0, cera: "#FBEAEE",
      vasoTxt: "O Vaso canelado (vaso 14), com o papelão ondulado, em rosa argila.",
      usar: ["1 Vaso canelado pronto, sem furo", "150 g de cera de soja", "12 ml de essência de rosas", "1 pavio de algodão com base de metal (médio)", "1 colher (chá) de pétalas de rosa secas"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque os 12 ml de rosas.", "Despeje devagar até 1 cm da borda.", "Quando ficar opaca, salpique as pétalas só na beirada, longe do pavio.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Caixinha com visor e laço de cetim", dica: "Abra a encomenda de Dia das Mães 3 semanas antes, com a foto da vela acesa." },
    { id: "duplo-bambu", nome: "Duas velas no vaso duplo", base: "duplo", d: "duplo", acab: "travertino", cor: "areia", copos: 4, g: 200, pavios: 2, mad: 0, deco: 0, uso: "Mesa posta", perfume: "Bambu", tempo: "50 min + 2 dias", preco: 79, video: 0,
      vasoTxt: "O Vaso duplo (vaso 5), nas duas tigelas, com as duas bocas SEM furo.",
      usar: ["1 Vaso duplo pronto, sem furo", "200 g de cera de soja (100 g em cada boca)", "16 ml de essência de bambu", "2 pavios de algodão com base de metal (médios)"],
      passos: ["Impermeabilize as duas bocas por dentro com 3 demãos de resina.", "Cole um pavio no centro de cada boca e prenda nos palitos.", "Derreta os 200 g de cera, espere baixar a uns 70 °C e coloque os 16 ml de bambu.", "Despeje nas duas bocas, até 1 cm da borda.", "Espere 24 horas, corte os pavios e espere 2 dias."],
      embalagem: "Caixa comprida com papel de seda", dica: "Bambu agrada homem e mulher: bom para presente de empresa e de consultório." },
    { id: "travertino-flores", nome: "Travertino com flores secas", base: "cilindro", d: "cilindro", acab: "travertino", cor: "areia", copos: 2.5, g: 150, pavios: 1, mad: 0, deco: 0.6, uso: "Presente", perfume: "Flor de algodão", tempo: "40 min + 2 dias", preco: 62, video: 0,
      vasoTxt: "Um Cilindro (vaso 4) no acabamento travertino areia, SEM furo.",
      usar: ["1 Cilindro travertino areia, sem furo", "150 g de cera de soja", "12 ml de essência de flor de algodão", "1 pavio de algodão com base de metal (médio, um número acima por causa das flores)", "Florzinhas secas: lavanda, calêndula, mosquitinho"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque a essência.", "Despeje devagar até 1 cm da borda.", "Quando ficar opaca por cima, assente as florzinhas só na beirada, a 2 cm do pavio. Flor perto do pavio pega fogo.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Papel de seda e ráfia", dica: "Avise no cartão: tire as flores maiores antes de a cera derreter até elas." },
    { id: "grafite-madeira", nome: "Vela preta grafite masculina", base: "cilindro", d: "cilindro", acab: "pedrasabao", cor: "preto", copos: 2.5, g: 150, pavios: 1, mad: 0, deco: 0, uso: "Presente de homem", perfume: "Madeira e couro", tempo: "40 min + 2 dias", preco: 59, video: 0,
      vasoTxt: "Um Cilindro (vaso 4) em preto grafite, lixado e com cera (pedra-sabão), SEM furo.",
      usar: ["1 Cilindro preto grafite, sem furo", "150 g de cera de soja", "12 ml de essência amadeirada", "1 pavio de algodão com base de metal (médio)"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque a essência.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Caixa preta ou kraft com fita de juta", dica: "Dia dos Pais e aniversário de homem: é o presente que ninguém sabe onde comprar." },
    { id: "madeira-estalinho", nome: "Vela de pavio de madeira", base: "bolha", d: "bolha", acab: "travertino", cor: "caramelo", copos: 3, g: 180, pavios: 1, mad: 1, deco: 0, uso: "Sala", perfume: "Sândalo", tempo: "40 min + 2 dias", preco: 65, video: 0, cera: "#F1E4CF",
      vasoTxt: "A Bolha (vaso 2) no acabamento travertino caramelo, SEM furo.",
      usar: ["1 Bolha travertino caramelo, sem furo", "180 g de cera de soja", "15 ml de essência de sândalo", "1 pavio de madeira com base de metal"],
      passos: ["Impermeabilize por dentro com 3 demãos de resina.", "Encaixe o pavio de madeira na base de metal e cole a base no centro do fundo.", "Derreta a cera, espere baixar a uns 70 °C e coloque os 15 ml de sândalo.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas e corte o pavio de madeira com 0,3 cm (mais baixo que o de algodão).", "Espere 2 dias antes de vender."],
      embalagem: "Papel de seda e ráfia", dica: "O pavio de madeira faz um barulhinho de lareira quando queima. Grave um vídeo com som: é o que vende." },
    { id: "nome-carimbado", nome: "Vela com nome carimbado", base: "bolha", d: "bolha", acab: "marmore", cor: "offwhite", veio: "areia", copos: 3, g: 180, pavios: 1, mad: 0, deco: 0, uso: "Aniversário", perfume: "Baunilha", tempo: "40 min + 2 dias", preco: 69, video: 0,
      vasoTxt: "A Bolha de mármore (vaso 2) com o nome carimbado (bônus 4), SEM furo.",
      usar: ["1 Bolha de mármore com o nome carimbado, sem furo", "180 g de cera de soja", "15 ml de essência de baunilha", "1 pavio de algodão com base de metal (médio)"],
      passos: ["Faça o vaso com o nome carimbado do bônus 4.", "Impermeabilize por dentro com 3 demãos de resina.", "Cole o pavio no centro e prenda no palito.", "Derreta a cera, espere baixar a uns 70 °C e coloque os 15 ml de baunilha.", "Despeje devagar até 1 cm da borda.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "Caixinha com visor e tag de presente", dica: "Peça o nome por mensagem, escrito certinho, e mande a foto antes de entregar." },
    { id: "trio-velas", nome: "Trio de velas", base: "trio", d: "trio", acab: "marmore", cor: "offwhite", copos: 6, g: 300, pavios: 3, mad: 0, deco: 0, uso: "Presente especial", perfume: "3 perfumes", tempo: "1 h + 2 dias", preco: 129, video: 0,
      vasoTxt: "O Trio de vasos (vaso 20), nas 3 garrafas PET, SEM furo.",
      usar: ["O Trio de vasos pronto, sem furo", "300 g de cera de soja (150 g no alto, 100 g no médio, 50 g no baixo)", "8 ml de essência para cada 100 g de cera: lavanda, algodão e rosas", "3 pavios de algodão com base de metal (fino)"],
      passos: ["Impermeabilize os 3 por dentro com 3 demãos de resina.", "Cole um pavio no centro de cada um e prenda nos palitos.", "Derreta a cera de um perfume de cada vez e coloque a essência dele (8 ml para cada 100 g).", "Despeje cada perfume no seu vaso, até 1 cm da borda.", "Espere 24 horas, corte os pavios e espere 2 dias.", "Escreva no cartão qual perfume está em qual vaso."],
      embalagem: "Caixa com divisória e papel de seda", dica: "Os três tamanhos juntos parecem de loja de decoração. É o presente de casa nova." },
    { id: "refil", nome: "Refil: a cliente traz o vaso", base: "cilindro", d: "cilindro", acab: "granilite", cor: "areia", copos: 0, g: 150, pavios: 1, mad: 0, deco: 0, uso: "Cliente que já comprou", perfume: "O que ela escolher", tempo: "30 min + 2 dias", preco: 32, video: 0,
      vasoTxt: "O vaso é da cliente: a vela acabou e ela traz para encher de novo. Aqui não entra custo de vaso.",
      usar: ["O vaso da cliente, limpo", "150 g de cera de soja (ou a quantidade que o vaso pede)", "12 ml da essência que ela escolher", "1 pavio de algodão com base de metal"],
      passos: ["Coloque o vaso no congelador por 1 hora: a cera que sobrou solta inteira. Tire com uma colher e jogue fora a base de metal velha.", "Lave com água morna e detergente e seque bem por 1 dia.", "Se a resina de dentro estiver gasta, passe mais 1 demão.", "Cole o pavio novo e prenda no palito.", "Derreta a cera, coloque a essência e despeje até 1 cm da borda.", "Espere 24 horas, corte o pavio e espere 2 dias."],
      embalagem: "O próprio vaso, com um cartãozinho novo", dica: "É a venda que se repete todo mês. Escreva no cartão de toda vela: \"Acabou? Traga o vaso que eu encho de novo por R$ 32\"." }
  ],
  videos: [
    { id: "tYo3ZxMAc5M", start: 75, titulo: "Pote de cimento impermeabilizado por dentro e vela de cera de soja", canal: "Vívian Lordeiro" },
    { id: "C0hi0qhUj18", titulo: "Porta-velas de concreto do começo ao fim", canal: "Peter Paiva" },
    { id: "3_hPD9j3yYk", titulo: "Vaso de cimento com vela, no pote plástico", canal: "ideias no varal" },
    { id: "qk347wBteT8", titulo: "50 velas com base de cimento para lembrancinha", canal: "Maria Amélia Mendes" }
  ],
  chips: (it) => [`🌸 ${it.perfume}`, `🕯️ ${it.g} g de cera`, `🧵 ${it.pavios} ${it.mad ? "pavio de madeira" : it.pavios > 1 ? "pavios" : "pavio"}`],
  custoItem: (it) => vasoCusto(it.copos) * (it.copos ? 1 : 0) + it.g * CERA_G + it.g * PCT_ESS * ESS_ML + it.pavios * (it.mad ? PAVIO_MAD : PAVIO) + it.deco + EMB_V,
  conta: "Cera de soja a R$ 42,80 o kg, essência a R$ 0,23 o ml (8 ml para cada 100 g de cera), pavio de algodão com base de metal a uns R$ 0,40 (o de madeira, uns R$ 1,20), o enfeite seco e R$ 1,80 de embalagem. O vaso entra com a conta do app principal mais R$ 0,60 da resina de dentro. No refil, o vaso é da cliente."
};
