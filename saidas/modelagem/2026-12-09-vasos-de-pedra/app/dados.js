/* ==================== DADOS · VASOS DE PEDRA LUCRATIVOS ==================== */
/* Técnica conferida em 09/12/2026 pela transcrição de tutoriais reais do YouTube:
   - Valdemir, "Mini Vaso Granilite de Cimento Branco com pó de Mármore" (DfkyEWmnDiw): 1 medida de cimento branco para 2 de pó
     de mármore; pigmento a gosto; misturar bem o seco antes da água; mistura "um pouco mais firme, não muito mole"; bater para
     sair as bolhas; furo de drenagem com um tubinho de cola quente na forma; desenforma no dia seguinte.
   - Maria Amélia Mendes (4fih1FIh_jM): óculos, luvas e máscara; pigmento em pó vai no seco, líquido depois da água
     (10 gotas de cada cor); forma untada por dentro e contramolde por fora; contramolde com areia para fazer peso;
     batidinhas para tirar bolhas; 24 h e tira o contramolde; cura de 5 a 8 dias com água; seca 2 a 3 dias;
     resina acrílica à base de água, 2 a 3 demãos, 4 a 5 h entre uma e outra.
   - Paulo Biacchi (d_uO8FnQutk): marmorizado = uma parte da mistura tingida de preto, juntada à branca e mexida pouco,
     com a colher e o cabo de um pincel; potes de casa como molde e contramolde com peso; 3 dias para desmontar.
   - Pati de Castro (QA8_acxDJQM, rQwcEA0qcWQ, Lw0l1o0hhlE, C_MiZW1Bp1Y): vaselina líquida passada e o excesso tirado com
     pano; pedrisco no contramolde; fita crepe segurando; furar bolhas da borda com palito; água gelada / secador para soltar
     o contramolde; granilite = muitas pedrinhas/cacos na mistura, lixar até aparecerem.
   - Meu Colorido Terrazzo (NIG9_3AeiMM, JtDwOTBmrPo): granilite com cimento branco estrutural e pedras; lixar 50 → 100;
     impermeabilizar sempre.
   - FlôRosa Ateliê (U0RE-PaG6tY): forma de garrafa com folha de acetato e fita crepe; marmorizado com gotas de xadrez
     e palito; 2 a 3 dias; lixa 220; resina acrílica com esponja, 2 a 3 demãos com 4 h de intervalo.
   - Império Ornamentais / Ideias Para Renda Extra (1VFUTOBUzS0, LtkmX1pwt3A): vaso feito por fora de um balão nº 11
     preso numa base, camadas aplicadas com a mão, balão bem centralizado.
   - dani artes (OhwyyBZ6ncU): peça de cimento branco fica mais resistente mergulhada em água de um dia para o outro;
     depois seca, lixa fina com água e verniz/resina.                                                          */

const EXPERT_IMG = "{{EXPERT_IMG}}";
const YT_THUMB = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const FOTOS_CODEX = {}; // preenchido pelo build com as imagens do Codex (demo-1..20, bonus-1..6, mockup); sem imagem, o app desenha o vaso

/* ---------- PREÇOS (menor preço achado em 09/12/2026; o resto é estimativa de mercado) ---------- */
const PRECO_PAG = 50;          // a conta da página: vaso a R$ 50
const CUSTO_PAG = 6;           // a conta da página: cerca de R$ 6 por vaso (cimento, pó de pedra e tinta)
const DIAS_MES = 30;
const COPO = 200;              // 1 copo = copo descartável de 200 ml (o "copo" de todas as medidas do app)
/* custo de 1 copo de mistura SECA (1 parte de cimento para 2 de pó):
   cimento branco estrutural ≈ R$ 5 o quilo (saco de 5 kg) e 1 copo ≈ 220 g → R$ 1,10
   pó de pedra ≈ R$ 2 o quilo na loja (ou de graça na marmoraria) e 1 copo ≈ 260 g → R$ 0,52
   → 1 copo de mistura seca = 1/3 de cimento + 2/3 de pó ≈ R$ 0,72                                         */
const CUSTO_COPO = 0.72;
const custoVaso = (copos, extra) => copos * CUSTO_COPO + 0.5 /* tinta */ + 0.9 /* resina, lixa e vaselina */ + (extra || 0);
const EMB = 1.2; // etiqueta impressa, papel de seda e ráfia

/* ---------- OS VÍDEOS (conferidos pela transcrição ou pela descrição) ---------- */
const V = {
  valdemir: { id: "DfkyEWmnDiw", titulo: "Mini vaso de cimento branco com pó de mármore (1 para 2)", canal: "Valdemir" },
  amelia: { id: "4fih1FIh_jM", titulo: "Vaso de cimento com pó de mármore: acabamento fino, cura e resina", canal: "Maria Amélia Mendes" },
  biacchi: { id: "d_uO8FnQutk", titulo: "Como fazer o efeito mármore com duas cores", canal: "Paulo Biacchi" },
  cilindro: { id: "QA8_acxDJQM", titulo: "Vaso cilindro marmorizado: forma, contramolde e desenforma", canal: "Pati de Castro Ateliê" },
  mesclado: { id: "rQwcEA0qcWQ", titulo: "Vaso mesclado em duas cores, com gotas contadas", canal: "Pati de Castro Ateliê" },
  granilite: { id: "Lw0l1o0hhlE", titulo: "A mistura do granilite, com pedrinhas coloridas", canal: "Pati de Castro Ateliê" },
  cacos: { id: "C_MiZW1Bp1Y", titulo: "Granilite com cacos de vidro: misturar e lixar até aparecer", canal: "Pati de Castro Ateliê" },
  terrazzo: { id: "NIG9_3AeiMM", titulo: "Vaso de granilite com cimento branco estrutural", canal: "Meu Colorido Terrazzo" },
  garrafa: { id: "U0RE-PaG6tY", titulo: "Vaso feito na garrafa, com acetato e marmorizado", canal: "FlôRosa Ateliê" },
  balao: { id: "1VFUTOBUzS0", titulo: "Vaso feito por fora de um balão de festa", canal: "Império Ornamentais" },
  balao2: { id: "LtkmX1pwt3A", titulo: "Vaso de balão: rápido e fácil", canal: "Ideias Para Renda Extra" },
  bola: { id: "lyeB3A-2HQA", titulo: "Vasos redondos feitos com bola e balão", canal: "Império Ornamentais" },
  ondulado: { id: "LwADq84EAhU", titulo: "Vaso com efeito ondulado, passo a passo", canal: "Arte no Porão Artesanato" },
  taca: { id: "qBKdE1Q6GcQ", titulo: "Vaso taça (de pé alto), passo a passo", canal: "Mundo dos Vasos e Plantas" },
  alca: { id: "l6hKqjpV1k0", titulo: "Vaso jarra com alça", canal: "Parada Wilson Artes" },
  pote: { id: "MlHXT3e3aVs", titulo: "Vaso feito num pote plástico de casa", canal: "Ana & Ezequias" },
  caixa: { id: "Tq4jcOMzyj0", titulo: "Vasinhos feitos em caixa longa vida", canal: "Ana & Ezequias" },
  bolha: { id: "yX2q7ly1qWU", titulo: "Vaso com textura de plástico bolha", canal: "Ana & Ezequias" },
  cone: { id: "exvNV2cmYPA", titulo: "Vaso cone em forma de plástico (até o acabamento)", canal: "Mundo dos Vasos e Plantas" },
  canelado: { id: "b3eYIHYS3vU", titulo: "Vaso canelado feito com papelão ondulado (sem fala, só imagem)", canal: "DIY cement crafting" },
  torcido: { id: "B32Lt8-lesQ", titulo: "Vaso torcido feito com tecido e cimento (sem fala em português)", canal: "carols homemade stuff" },
  impermeabilizar: { id: "JtDwOTBmrPo", titulo: "Como impermeabilizar vasos de cimento", canal: "Meu Colorido Terrazzo" },
  vela: { id: "C0hi0qhUj18", titulo: "Peças de concreto para vela, com potes de casa", canal: "Peter Paiva" },
  incenso: { id: "bP9_vLghyXg", titulo: "Como fazer incensário de cimento", canal: "Tudoplanta Artesanato com Cimento" },
  bandeja: { id: "sQhhATY4cqo", titulo: "Bandeja com pó de mármore", canal: "dani artes com você" },
  live: { id: "OhwyyBZ6ncU", titulo: "Tira-dúvidas: cimento branco, pó de mármore e gesso", canal: "dani artes com você" }
};

/* ---------- AS 10 CORES (pigmento líquido tipo "xadrez", gotas para 1 mistura de 3 copos) ---------- */
const CORES = [
  { id: "offwhite", n: "Off-white", hex: "#ECE6DA", gotas: "sem tinta nenhuma: é a cor do cimento branco com o pó de pedra", pra: "A que mais vende. Combina com qualquer sala." },
  { id: "areia", n: "Areia", hex: "#D8C3A0", gotas: "3 gotas de amarelo + 2 de marrom", pra: "A cor do travertino. Bege clarinho, de loja de decoração." },
  { id: "cinza", n: "Cinza pedra", hex: "#A8A49C", gotas: "4 gotas de preto", pra: "Cara de pedra natural. Vende muito para presente de homem e de empresa." },
  { id: "terracota", n: "Terracota", hex: "#B86A45", gotas: "12 gotas de laranja + 6 de marrom", pra: "A cor da moda: combina com capim-dos-pampas e flor seca." },
  { id: "salvia", n: "Verde-sálvia", hex: "#9DAE93", gotas: "6 gotas de verde + 2 de preto + 2 de amarelo", pra: "Verde acinzentado, calminho. Muito pedido para quarto e lavabo." },
  { id: "preto", n: "Preto grafite", hex: "#45423E", gotas: "35 gotas de preto (para um preto mais fechado, 1 colher de chá de pó xadrez preto no seco)", pra: "Elegante. Fica lindo com veio branco (mármore Nero)." },
  { id: "caramelo", n: "Caramelo", hex: "#B78C5E", gotas: "12 gotas de marrom + 4 de amarelo", pra: "Tom quente de madeira. Vende bem para casa de campo." },
  { id: "rosa", n: "Rosa argila", hex: "#D4A699", gotas: "5 gotas de vermelho + 3 de marrom", pra: "Rosinha queimado. O mais pedido para chá de bebê e Dia das Mães." },
  { id: "mostarda", n: "Mostarda", hex: "#C9A24E", gotas: "15 gotas de amarelo + 3 de marrom", pra: "Ponto de cor numa sala neutra. Bom para foto de status." },
  { id: "petroleo", n: "Azul petróleo", hex: "#3F5E66", gotas: "10 gotas de azul + 6 de preto + 3 de verde", pra: "Azul escuro esverdeado, sofisticado. Combina com folhagem." }
];
const cor = (id) => CORES.find((c) => c.id === id);

/* ---------- OS 4 ACABAMENTOS ---------- */
const ACABAMENTOS = [
  { id: "travertino", n: "Travertino", e: "🟫", s: "A pedra bege cheia de furinhos", cor: "areia",
    como: [
      "Na água da mistura, coloque <b>meia colher de chá de detergente</b> e mexa com força por 1 minuto. Fazem bolhinhas de ar.",
      "Encha a forma e dê <b>só 3 batidinhas</b> (as bolhinhas que ficam viram os furinhos da pedra).",
      "Duas horas depois, com a mistura ainda mole por fora, passe uma <b>escova de dente seca</b> em volta, deitada, fazendo riscos de leve (as listras do travertino).",
      "Depois da cura, lixe com lixa 120: os furinhos se abrem e aparecem."
    ],
    dica: "Travertino fica mais bonito em areia, off-white ou caramelo. Não pinte por cima: a graça é a cor da própria pedra.", video: "ondulado" },
  { id: "marmore", n: "Mármore", e: "⬜", s: "Branco com veios, como mármore de loja", cor: "offwhite",
    como: [
      "Faça a mistura branca. Separe <b>um quinto</b> dela num potinho e pingue a cor do veio (preto, cinza ou terracota).",
      "Jogue a parte colorida em 4 ou 5 colheradas por cima da branca, na bacia.",
      "Dê <b>só 2 ou 3 voltas</b> com um palito de churrasco. Não misture: o veio aparece justamente porque as cores não se juntaram.",
      "Pegue a mistura pela beirada da bacia, com cuidado, e vá pondo na forma sem mexer de novo."
    ],
    dica: "Menos é mais: veio fininho parece pedra, veio grosso parece borrão. Se errar, o próximo sai melhor.", video: "biacchi" },
  { id: "granilite", n: "Granilite", e: "🔴", s: "Com pedrinhas coloridas que aparecem na lixa", cor: "offwhite",
    como: [
      "Para cada 3 copos de mistura, junte <b>1 copo de pedrinhas</b>: caco de azulejo quebrado, pedrisco colorido de jardim ou pedacinhos de uma mistura colorida que já secou e você quebrou com o martelo.",
      "Misture bem: as pedrinhas têm que ficar espalhadas pela mistura toda.",
      "Encha e bata bem a forma para a mistura assentar.",
      "Depois da cura, <b>lixe com lixa d'água molhada</b> (80, depois 220, depois 400) até as pedrinhas aparecerem cortadas na superfície."
    ],
    dica: "Ponha mais pedrinha do que parece: na hora de lixar, só aparece o que está bem na beirada.", video: "granilite" },
  { id: "pedrasabao", n: "Pedra-sabão", e: "🩶", s: "Lisinha e fosca, macia de pegar", cor: "cinza",
    como: [
      "Pingue a cor na mistura (cinza pedra, verde-sálvia ou off-white) e mexa até ficar igual, sem riscos.",
      "Encha aos poucos e <b>bata bastante</b> a forma (umas 30 batidinhas) para não ficar nenhum furinho.",
      "Depois da cura, lixe <b>molhado</b>: lixa d'água 220, depois 400, depois 600. Fica liso como pedra.",
      "No lugar da resina brilhante, passe <b>cera incolor em pasta</b> com um pano macio e esfregue. Fica fosco e macio ao toque."
    ],
    dica: "É o acabamento que mais impressiona quem pega na mão. Deixe a cliente pegar o vaso: o toque vende.", video: "amelia" }
];
const acab = (id) => ACABAMENTOS.find((a) => a.id === id);

/* ---------- A MISTURA BASE ---------- */
const MISTURA = {
  lote: [
    "<b>4 copos</b> de cimento branco estrutural",
    "<b>8 copos</b> de pó de pedra (pó de mármore)",
    "<b>uns 3 copos</b> de água, colocada aos poucos",
    "a cor que você escolheu (veja As 10 cores)",
    "rende <b>10 vasos pequenos</b> (de uns 10 cm) ou 4 médios"
  ],
  passos: [
    { t: "Se proteja", x: "Luva, máscara e, se tiver, óculos. O pó do cimento irrita a pele e o nariz. Trabalhe no quintal ou na área de serviço, com o chão forrado de jornal." },
    { t: "Passe na peneira", x: "Peneire o cimento e o pó de pedra numa bacia. O que ficar na peneira (pedrinha, torrão), jogue fora. É isso que deixa o vaso lisinho." },
    { t: "Misture o seco", x: "Sempre 1 copo de cimento para 2 de pó de pedra. Misture bem os dois secos, até ficar de uma cor só. Se a sua cor for de pó (pó xadrez), ela entra agora, no seco." },
    { t: "Água aos poucos", x: "Vá pondo a água um pouco de cada vez e mexendo. Pare quando a mistura ficar como pasta de dente: escorre devagar da colher, mas não fica rala. Água demais deixa o vaso fraco e ele racha." },
    { t: "A cor", x: "Se a sua tinta for líquida, ela entra agora, com a mistura pronta. Conte as gotas (veja As 10 cores) e mexa até sumir todo risco de cor." },
    { t: "Descanse 10 minutos", x: "Deixe a mistura parada 10 minutos e mexa de novo. Ela fica mais lisa e solta menos bolha." },
    { t: "Prepare a forma", x: "Passe vaselina líquida com um pincel: por dentro da forma e por fora do contramolde (o que vai no meio). Tire o excesso com um pano. Vaselina demais mancha o vaso." },
    { t: "Encha e bata", x: "Ponha a mistura aos poucos e dê batidinhas na lateral da forma com o cabo de uma chave de fenda. As bolhas sobem e estouram." },
    { t: "Contramolde com peso", x: "Afunde o contramolde bem no centro, com areia ou pedrinha dentro para ele não subir, e prenda com fita crepe cruzada por cima." },
    { t: "Espere 24 horas", x: "Deixe na sombra, sem mexer. No dia seguinte, tire o contramolde e desenforme. Em dia frio, espere 2 dias." }
  ],
  ponto: [{ b: "1 : 2", s: "cimento e pó de pedra" }, { b: "pasta de dente", s: "o ponto da mistura" }, { b: "24 h", s: "para desenformar" }, { b: "5 dias", s: "de cura antes de vender" }]
};

const CURA = [
  "<b>Dia 1:</b> desenforme. Se o contramolde agarrar, jogue água gelada dentro dele, ou use o secador de cabelo quente por fora da forma: ele solta.",
  "<b>Dias 2 a 5:</b> a cura. Coloque o vaso dentro de um saco plástico fechado e borrife água nele de manhã e à tarde (ou deixe mergulhado numa bacia com água). Cimento que seca rápido demais racha; com água, ele fica forte.",
  "<b>Dias 6 e 7:</b> tire do saco e deixe secar na sombra, em lugar ventilado.",
  "<b>Lixe:</b> passe a lixa na borda (com o estilete antes, se tiver rebarba) e no fundo, para não riscar o móvel da cliente.",
  "<b>Sele:</b> resina acrílica à base de água (incolor), passada com um pedaço de esponja: 2 ou 3 demãos, esperando 4 horas entre uma e outra. Por dentro, na borda, por fora e no fundo. Na pedra-sabão, cera incolor no lugar da resina, só por fora.",
  "<b>Pronto para vender:</b> cole a etiqueta (bônus 5), fotografe perto da janela e poste."
];

const PROBLEMAS = [
  { p: "O vaso rachou depois de pronto", s: "Quase sempre é água demais na mistura ou secagem rápida (no sol ou no vento). Na próxima: mistura no ponto de pasta de dente e os 5 dias de cura dentro do saco plástico, borrifando água." },
  { p: "Quebrou ao desenformar", s: "Desenformou cedo. Em dia frio ou úmido, espere 2 ou até 3 dias. Peça grande e parede fina também pedem mais tempo. Para soltar, água gelada no contramolde ou secador por fora da forma." },
  { p: "Ficou cheio de buraquinhos (e não era travertino)", s: "Faltou bater a forma. Dê batidinhas a cada camada de mistura e, no fim, passe um palito na borda para estourar as bolhas que subiram. Os furinhos que ficaram você tapa com um pouco de mistura bem mole e lixa." },
  { p: "A cor ficou manchada", s: "A tinta não foi bem misturada, ou a vaselina passou do ponto. Mexa até sumir todo risco de cor e tire o excesso de vaselina com o pano." },
  { p: "A cor secou mais clara do que eu queria", s: "Normal: o cimento seca uns 2 tons mais claro. Faça sempre um vasinho de teste com a cor nova e anote quantas gotas usou." },
  { p: "A borda ficou torta", s: "O contramolde saiu do centro. Prenda com 2 tiras de fita crepe em cruz e confira olhando por cima antes de deixar secando. Borda torta tem conserto: lixa 80 na borda, com o vaso de boca para baixo numa lixa apoiada na mesa." },
  { p: "O vaso está vazando água", s: "Cimento não segura água sozinho. Passe 3 demãos de resina por dentro. Para planta de verdade, use também um vasinho de plástico dentro do vaso de pedra. Para flor seca e capim-dos-pampas, não precisa." },
  { p: "Ficou pesado demais", s: "A parede está grossa. Use um contramolde maior (que deixe 1 cm de parede). Vaso de parede fina é mais leve, gasta menos mistura e tem mais cara de loja." }
];

const CUIDADOS = "Vaso de pedra feito à mão com pó de mármore e cimento branco. Limpe só com pano seco ou um pouquinho úmido. Para flor seca, está pronto. Para planta de verdade, use um vasinho de plástico por dentro. Evite deixar no sol e na chuva por muito tempo. Cada peça é única: os veios e furinhos nunca saem iguais.";

/* ---------- OS 20 VASOS ---------- */
/* d = desenho (silhueta), alt = altura em cm, copos = mistura SECA (cimento + pó) */
const VASOS = [
  { id: "ondulado", n: "Ondulado travertino", oc: "Sala", preco: 50, acab: "travertino", cor: "areia", d: "ondulado", alt: 13, copos: 4, video: "balao", extra: 0.3,
    forma: "Um balão de festa nº 11, cheio de ar até uns 20 cm", contra: "Não tem: o vaso é feito por fora do balão, apoiado num copo",
    usar: ["4 copos de mistura (1 de cimento + 2 de pó, mais um pouco menos de água: tem que ficar mais firme)", "1 balão nº 11", "1 copo descartável grosso e fita crepe", "3 gotas de amarelo + 2 de marrom (areia)", "Meia colher de chá de detergente"],
    passos: [
      "Encha o balão até uns 20 cm e dê um nó. Prenda o nó para baixo dentro do copo, com fita crepe: o balão fica em pé, como uma bola em cima do copo.",
      "Passe um pouquinho de vaselina no balão inteiro, com a mão.",
      "Faça a mistura um pouco mais firme que o normal (como massinha de modelar mole) e já com o detergente do travertino.",
      "Com a luva, vá colocando a mistura no balão de baixo para cima, numa camada de 1 cm, apertando com a mão. Comece pelo fundo (a parte de cima do balão, que vai virar o fundo do vaso).",
      "Faça o fundo mais grosso (uns 2 cm) e achate com a palma da mão: é onde o vaso vai apoiar.",
      "Suba pelas laterais até mais ou menos a metade do balão. Deixe a beirada sem acertar: o sobe e desce da beirada é o ondulado.",
      "Passe a escova de dente seca em volta, deitada, para as listrinhas do travertino.",
      "Espere 24 horas. Fure o balão com uma agulha: ele murcha e sai sozinho.",
      "Vire o vaso, faça a cura de 5 dias e lixe a beirada de leve só para não cortar a mão (sem tirar o ondulado)."
    ],
    dica: "Na foto, coloque um galho seco ou capim-dos-pampas: o ondulado com flor seca é a foto que mais chama encomenda.",
    erro: "Rachar no fundo: a mistura estava mole e escorreu do balão, deixando o fundo fino. Faça a mistura mais firme e o fundo com 2 cm." },
  { id: "bolha", n: "Bolha de mármore", oc: "Aparador", preco: 50, acab: "marmore", cor: "offwhite", veio: "preto", d: "bolha", alt: 11, copos: 4, video: "biacchi",
    forma: "Uma tigela plástica funda e redonda, de uns 15 cm de boca", contra: "Um copo plástico de 300 ml com areia dentro",
    usar: ["4 copos de mistura", "Tigela plástica redonda (a forma)", "Copo plástico de 300 ml + areia (o contramolde)", "10 gotas de preto para o veio", "Palito de churrasco, vaselina, fita crepe"],
    passos: [
      "Passe vaselina por dentro da tigela e por fora do copo. Tire o excesso com o pano.",
      "Faça a mistura branca e separe um quinto num potinho. Pingue 10 gotas de preto nesse potinho e mexa.",
      "Jogue o preto em colheradas por cima da branca e dê só 2 ou 3 voltas com o palito.",
      "Pegue a mistura pela beirada da bacia e vá pondo na tigela, sem mexer de novo. Encha até 2 dedos da borda.",
      "Dê batidinhas de leve na lateral da tigela.",
      "Afunde o copo com areia bem no centro, deixando 1,5 cm de mistura no fundo. Prenda com fita crepe em cruz.",
      "Espere 24 horas (dia frio: 2 dias). Tire o copo, vire a tigela e dê batidinhas no fundo: o vaso sai redondinho.",
      "Cura de 5 dias, lixa na borda e resina."
    ],
    dica: "A bolha fica linda em dupla, uma branca e uma preta com veio branco. Venda as duas juntas por R$ 90.",
    erro: "O vaso grudar na tigela: tigela muito reta por dentro prende. Escolha tigela que abre para cima (boca maior que o fundo)." },
  { id: "grego", n: "Vaso grego pedra-sabão", oc: "Presente", preco: 60, acab: "pedrasabao", cor: "cinza", d: "grego", alt: 22, copos: 7, video: "garrafa",
    forma: "Uma garrafa PET de 2 litros, cortada logo abaixo do gargalo (fica uma boca de uns 7 cm)", contra: "Uma garrafa PET de 500 ml com areia dentro",
    usar: ["7 copos de mistura", "Garrafa PET de 2 L (a forma)", "Garrafa PET de 500 ml + areia (o contramolde)", "4 gotas de preto (cinza pedra)", "Estilete, vaselina, fita crepe", "Cera incolor em pasta"],
    passos: [
      "Corte a garrafa de 2 L logo abaixo do gargalo, onde ela começa a abrir. A parte de cima vai para o lixo; a garrafa, com o ombro arredondado, é a forma.",
      "Passe vaselina por dentro (com um pincel de cabo comprido) e por fora da garrafa de 500 ml.",
      "Faça a mistura cinza pedra e encha a garrafa grande até a metade, batendo bastante na lateral.",
      "Encha a garrafa de 500 ml com areia, tampe e afunde pela boca, até sobrar uns 2 cm de mistura no fundo.",
      "Complete a mistura em volta até o ombro da garrafa, batendo de novo. Prenda a garrafa pequena no centro com fita crepe.",
      "Espere 2 dias (vaso alto demora mais). Puxe a garrafa pequena girando.",
      "Corte a garrafa grande com o estilete, de cima para baixo, e tire. Ela é a forma descartável: cada vaso, uma garrafa.",
      "O fundo da garrafa deixa uns pezinhos no vaso. Lixe até ficarem lisos, ou deixe: vira um detalhe.",
      "Cura de 5 dias, lixa d'água molhada 220, 400 e 600, e cera incolor esfregada com um pano."
    ],
    dica: "Vaso grego com um galho de oliveira seca ou eucalipto é presente de casamento e de casa nova. Venda com o cartão de cuidados (bônus 5).",
    erro: "A garrafa pequena subir e o fundo ficar fino: encha bem de areia e prenda com fita crepe em cruz." },
  { id: "cilindro", n: "Cilindro granilite", oc: "Escritório", preco: 50, acab: "granilite", cor: "offwhite", d: "cilindro", alt: 16, copos: 5, video: "cilindro", extra: 0.4,
    forma: "Garrafa PET de 2 L cortada com 16 cm, forrada por dentro com uma folha de acetato (papelaria)", contra: "Garrafa PET de 600 ml com areia",
    usar: ["5 copos de mistura", "Quase 2 copos de pedrinhas: cacos de azulejo colorido quebrados com o martelo (dentro de um saco de pano)", "Garrafa PET de 2 L + folha de acetato", "Garrafa PET de 600 ml + areia", "Lixas d'água 80, 220 e 400"],
    passos: [
      "Corte a garrafa de 2 L com 16 cm de altura. Enrole a folha de acetato por dentro, bem justinha, e prenda com fita crepe: é ela que deixa o cilindro lisinho.",
      "Quebre os cacos de azulejo dentro de um saco de pano, com o martelo, até ficarem do tamanho de um grão de feijão para baixo. Use óculos.",
      "Faça a mistura off-white e junte as pedrinhas. Misture até ficarem espalhadas por igual.",
      "Passe vaselina no acetato e por fora da garrafa de 600 ml.",
      "Encha até 2 cm, bata, afunde a garrafa pequena com areia e complete em volta, batendo.",
      "Espere 24 horas. Tire a garrafa pequena, rasgue a PET grande e solte o acetato: ele sai fácil.",
      "Cura de 5 dias com o vaso dentro d'água.",
      "Lixe molhado: lixa 80 até as pedrinhas aparecerem, depois 220 e 400 para ficar liso.",
      "Seque 2 dias e passe a resina."
    ],
    dica: "Cilindro com granilite vende para escritório e consultório como porta-caneta grande ou vaso de suculenta. Ofereça para quem trabalha em casa.",
    erro: "Lixou e não apareceu pedrinha: faltou pedra na mistura. Ponha mais, sem medo." },
  { id: "duplo", n: "Vaso duplo", oc: "Mesa posta", preco: 70, acab: "travertino", cor: "areia", d: "duplo", alt: 9, copos: 6, video: "bolha",
    forma: "Duas tigelas plásticas iguais, de uns 12 cm, encostadas uma na outra", contra: "Dois copos descartáveis de 200 ml com areia",
    usar: ["6 copos de mistura", "2 tigelas plásticas iguais de uns 12 cm (pote de margarina redondo serve)", "2 copos de 200 ml + areia", "Cor areia: 3 gotas de amarelo + 2 de marrom para cada 3 copos", "Detergente para o travertino", "Vaselina, fita crepe, estilete"],
    passos: [
      "Com o estilete, corte na lateral de cada tigela uma janela de uns 4 cm de largura e 4 cm de altura, a partir da borda. É por ali que as duas metades viram uma peça só.",
      "Encoste as tigelas pelas janelas e prenda bem com fita crepe por fora, dando 3 voltas. Tampe as frestas por baixo com fita.",
      "Passe vaselina por dentro das tigelas e por fora dos copos.",
      "Faça a mistura cor areia com o detergente do travertino e encha as duas tigelas até 2 cm, batendo de leve.",
      "Afunde um copo com areia no centro de cada tigela e complete em volta até a borda, batendo para a mistura passar pela janela.",
      "Prenda os copos com fita crepe atravessada. Espere 24 horas.",
      "Tire os copos girando, solte a fita e corte as tigelas com o estilete.",
      "Cura de 5 dias. Lixe a emenda do meio até ficar lisinha, abra os furinhos do travertino com a lixa e passe a resina."
    ],
    dica: "Na mesa posta vai com 2 suculentas, 2 velas ou 2 raminhos de flor seca. Mostre arrumado na mesa: quem organiza festa e almoço de domingo compra.",
    erro: "Quebrar na emenda do meio: a janela ficou pequena e a mistura não passou. Faça a janela de pelo menos 4 cm e bata bem quando encher." },
  { id: "moringa", n: "Moringa de mármore", oc: "Lavabo", preco: 60, acab: "marmore", cor: "salvia", veio: "offwhite", d: "moringa", alt: 15, copos: 6, video: "bola",
    forma: "Uma bola de plástico de brinquedo, de uns 15 cm, com um furo de 6 cm cortado em cima", contra: "Um balão nº 7 cheio de água, que entra pelo furo",
    usar: ["6 copos de mistura", "Bola de plástico de 15 cm (dessas de loja de R$ 10)", "Balão nº 7", "Cor verde-sálvia: 6 gotas de verde + 2 de preto + 2 de amarelo. O veio é um pouco de mistura branca, sem tinta, separada antes", "Estilete, vaselina, fita crepe"],
    passos: [
      "Corte um círculo de 6 cm em cima da bola: é a boca da moringa. Ela vai ser cortada para sair, então use bola barata.",
      "Passe vaselina por dentro da bola, com o pincel, pelo furo.",
      "Coloque a bola numa tigela para ficar em pé, com o furo para cima.",
      "Faça a mistura verde-sálvia com o veio branco e encha a bola até um terço, batendo de leve.",
      "Enfie o balão vazio pelo furo e encha de água com a mangueira ou uma garrafa, até sobrar uns 1,5 cm entre o balão e a bola. Dê um nó.",
      "Complete a mistura em volta do balão até a boca, batendo. Segure o nó do balão no centro com fita crepe.",
      "Espere 2 dias. Fure o balão: a água sai e ele murcha. Puxe pela boca.",
      "Corte a bola com o estilete e tire. Cura de 5 dias, lixa e resina por dentro e por fora."
    ],
    dica: "No lavabo, com um raminho de lavanda seca ou eucalipto. Venda junto com um sabonete ou uma vela: vira kit de lavabo.",
    erro: "Parede fina de um lado: o balão saiu do centro. Segure o nó com fita crepe em cruz e confira por cima." },
  { id: "garrafa", n: "Garrafa pedra-sabão", oc: "Capim-dos-pampas", preco: 50, acab: "pedrasabao", cor: "salvia", d: "garrafa", alt: 24, copos: 7, video: "garrafa",
    forma: "Garrafa PET de 2 L cortada com 24 cm", contra: "Garrafa PET de 500 ml com areia (fica uma boca estreita, ótima para capim-dos-pampas)",
    usar: ["7 copos de mistura", "Garrafa PET de 2 L + folha de acetato", "Garrafa PET de 500 ml + areia", "6 gotas de verde + 2 de preto + 2 de amarelo (verde-sálvia)", "Lixas d'água 220, 400 e 600; cera incolor em pasta"],
    passos: [
      "Corte a PET de 2 L com 24 cm e forre por dentro com o acetato, preso com fita crepe.",
      "Passe vaselina no acetato e na garrafa de 500 ml.",
      "Faça a mistura verde-sálvia e mexa até não ter nenhum risco de cor.",
      "Encha até 3 cm, bata bastante (umas 30 batidinhas) e afunde a garrafa pequena com areia.",
      "Complete em volta aos poucos, batendo a cada camada. É vaso alto: bata bem para não ficar bolha no meio.",
      "Espere 2 dias. Tire a garrafa pequena girando, rasgue a grande e solte o acetato.",
      "Cura de 5 dias, lixa d'água molhada 220, 400 e 600 e cera incolor."
    ],
    dica: "Vaso alto e fino com capim-dos-pampas é a foto mais salva do Instagram de decoração. Faça a foto com o capim e diga que pode ir junto.",
    erro: "Vaso alto tomba com o capim: deixe o fundo com 3 cm e ponha um punhado de areia dentro antes do capim." },
  { id: "esfera", n: "Esfera travertino", oc: "Flor seca", preco: 45, acab: "travertino", cor: "areia", d: "esfera", alt: 12, copos: 4, video: "bola",
    forma: "Uma bola de plástico de 12 cm com um furo de 5 cm em cima", contra: "Um copinho de 80 ml com areia (a boca fica pequena, para poucos galhinhos)",
    usar: ["4 copos de mistura", "Bola de plástico de 12 cm", "Copinho de 80 ml + areia", "3 gotas de amarelo + 2 de marrom", "Meia colher de chá de detergente; escova de dente seca"],
    passos: [
      "Corte o furo de 5 cm na bola e passe vaselina por dentro.",
      "Apoie a bola numa tigela, furo para cima, para ela não rolar.",
      "Faça a mistura areia com o detergente batido na água.",
      "Encha a bola até quase a boca, dando só 3 batidinhas (para ficar os furinhos).",
      "Afunde o copinho com areia no centro, até ficar 2 cm de mistura em volta dele.",
      "Espere 24 horas, tire o copinho e corte a bola com o estilete.",
      "Achate o fundo: lixe a parte de baixo numa lixa 80 apoiada na mesa, em círculos, até a esfera parar em pé sem rolar.",
      "Cura de 5 dias e lixa 120 por fora para abrir os furinhos."
    ],
    dica: "Três esferas de tamanhos diferentes com flores secas viram centro de mesa. Ofereça o trio por R$ 120.",
    erro: "A esfera rolar: faltou lixar o fundo. Lixe até ficar uma base reta do tamanho de uma moeda grande." },
  { id: "alcas", n: "Vaso com alças", oc: "Casamento", preco: 60, acab: "travertino", cor: "offwhite", d: "alcas", alt: 16, copos: 6, video: "alca", extra: 1,
    forma: "Um pote plástico redondo de 1 litro (de tinta ou de mantimento, que você pode furar)", contra: "Um copo plástico de 300 ml com areia",
    usar: ["6 copos de mistura", "Pote plástico de 1 L + copo de 300 ml com areia", "50 cm de corda de sisal grossa (8 mm)", "Furador ou prego quente", "Meia colher de chá de detergente"],
    passos: [
      "Faça 4 furinhos no pote, 2 de cada lado, perto da boca (a 3 cm um do outro). É por eles que a corda vai passar.",
      "Corte 2 pedaços de corda de 20 cm. Passe cada um de fora para dentro do pote, fazendo uma alça do lado de fora, e deixe as pontas para dentro (uns 5 cm cada).",
      "Passe vaselina por dentro do pote (sem passar na corda) e por fora do copo.",
      "Faça a mistura off-white com o detergente e encha até 2 cm. Afunde o copo com areia.",
      "Complete em volta, cobrindo bem as pontas da corda que estão para dentro. São elas que seguram a alça.",
      "Espere 2 dias. Tire o copo, corte o pote com o estilete e solte as alças dos furinhos.",
      "Cura de 5 dias (cuidado com a corda: borrife água só no vaso). Lixe e passe a resina sem passar na corda."
    ],
    dica: "Para casamento: vaso com alças de sisal e a data do casamento carimbada (bônus 4). Venda como lembrança dos padrinhos.",
    erro: "A alça soltar: a ponta da corda ficou curta dentro da mistura. Deixe 5 cm de cada ponta para dentro." },
  { id: "mini", n: "Mini vaso", oc: "Lembrancinha", preco: 15, acab: "pedrasabao", cor: "rosa", d: "mini", alt: 6, copos: 0.8, video: "valdemir",
    forma: "Copinho descartável de 80 ml", contra: "Copinho descartável de 50 ml com areia",
    usar: ["Para 10 minis: 1 mistura de 3 copos (1 de cimento + 2 de pó) dá para uns 10", "10 copinhos de 80 ml e 10 de 50 ml", "Areia ou pedrinha para o peso", "A cor que o cliente escolher (ex.: rosa argila, 5 gotas de vermelho + 3 de marrom)", "1 suculenta pequena por vaso (opcional)"],
    passos: [
      "Coloque os 10 copinhos de 80 ml lado a lado numa bandeja: você faz os 10 de uma vez, em fila.",
      "Passe vaselina por dentro dos copinhos grandes e por fora dos pequenos.",
      "Faça uma mistura de 3 copos na cor do pedido.",
      "Encha cada copinho até a metade e bata a bandeja na mesa 10 vezes.",
      "Afunde os copinhos pequenos com areia, um em cada, e complete se precisar.",
      "Se o mini vai ter planta, enfie um pedacinho de canudo no fundo antes de afundar o copinho: é o furo de drenagem.",
      "Espere 24 horas, tire os copinhos pequenos e aperte os grandes: os minis saem.",
      "Cura de 5 dias, lixa d'água 400 e cera incolor. Plante a suculenta e passe a fita."
    ],
    dica: "É a porta de entrada das encomendas grandes: 50 minis de R$ 15 são R$ 750. Mostre a foto de uma bandeja cheia de minis (veja o bônus 3).",
    erro: "Mini quebrar na borda: borda muito fina. Use copinho de dentro que deixe pelo menos 0,8 cm de parede." },
  { id: "cubo", n: "Cubo granilite", oc: "Suculenta", preco: 40, acab: "granilite", cor: "offwhite", d: "cubo", alt: 9, copos: 4, video: "caixa", extra: 0.3,
    forma: "Uma caixa longa vida de 1 L cortada com 9 cm (fica um quadrado de 7 cm)", contra: "Uma caixinha longa vida de 200 ml com areia, cortada com 7 cm",
    usar: ["4 copos de mistura + 1 copo e meio de pedrinhas (caco de azulejo colorido)", "Caixa longa vida de 1 L e caixinha de 200 ml", "Canudo grosso (furo de drenagem)", "Lixas d'água 80, 220, 400"],
    passos: [
      "Corte a caixa de 1 L com 9 cm de altura e a caixinha com 7 cm.",
      "Passe vaselina por dentro da caixa e por fora da caixinha.",
      "Enfie um pedaço de canudo grosso de pé no fundo da caixa, com um pouquinho de mistura para segurar: vai ser o furo da suculenta.",
      "Faça a mistura e junte as pedrinhas. Encha até 2 cm e bata.",
      "Afunde a caixinha com areia no centro e complete em volta.",
      "Espere 24 horas e rasgue as duas caixas (molhe um pouco que elas soltam).",
      "Cura de 5 dias, lixe molhado até as pedrinhas aparecerem e arredonde as quinas.",
      "Seque e passe a resina. Tire o canudo com um alicate."
    ],
    dica: "O cubo com suculenta é o presente de amigo secreto e de professora. Faça 5 de cores diferentes de pedrinha e poste a fileira.",
    erro: "Quina quebrada: a caixa foi rasgada cedo. Em dia frio, espere 2 dias antes de tirar." },
  { id: "torcido", n: "Vaso torcido", oc: "Quarto", preco: 55, acab: "travertino", cor: "offwhite", d: "torcido", alt: 20, copos: 5, video: "torcido", extra: 0.5,
    forma: "Uma garrafa PET de 2 L inteira, embrulhada em saco plástico, de cabeça para baixo (é o apoio)", contra: "Um pano de algodão velho (fronha ou camiseta) de uns 50 × 50 cm",
    usar: ["5 copos de mistura bem mais mole (mais meio copo de água)", "Garrafa PET de 2 L + saco plástico", "Pano de algodão de 50 × 50 cm (fronha ou camiseta velha)", "Balde para apoiar a garrafa", "Luva de borracha comprida"],
    passos: [
      "Embrulhe a garrafa no saco plástico (para o pano não grudar nela) e apoie de cabeça para baixo dentro de um balde.",
      "Faça a mistura off-white bem mais mole: como tinta grossa, que cobre o pano sem escorrer.",
      "Mergulhe o pano na mistura e aperte com a mão de luva até ele ficar encharcado por inteiro.",
      "Torça o pano encharcado em volta da garrafa, sempre para o mesmo lado, de cima para baixo: as torções viram as listras do vaso.",
      "Deixe as pontas do pano caírem em volta, formando a boca do vaso embaixo.",
      "Passe o resto da mistura por cima com a mão, tapando os furinhos do pano.",
      "Espere 2 dias. Puxe a garrafa: o vaso fica de pé com as torções em volta.",
      "Cura de 5 dias. Por dentro, passe 3 demãos de resina."
    ],
    dica: "O torcido parece escultura de loja. No quarto, com um ramo de eucalipto seco ou pampas. Fotografe de lado, com a luz batendo nas torções.",
    erro: "Desmanchar ao tirar: pano fino ou mistura rala demais. Use pano de algodão grosso e mistura que cubra o pano sem escorrer." },
  { id: "pealto", n: "Vaso de pé alto", oc: "Entrada da casa", preco: 90, acab: "pedrasabao", cor: "areia", d: "pealto", alt: 28, copos: 10, video: "taca", extra: 1,
    forma: "Taça: uma tigela plástica de 2 L. Pé: uma garrafa PET de 600 ml cortada com 15 cm. Base: um pote raso de 15 cm", contra: "Uma tigela plástica de 1 L com areia (para a taça)",
    usar: ["10 copos de mistura, feitos em 2 dias", "Tigela de 2 L + tigela de 1 L com areia", "Garrafa PET de 600 ml e um pote raso de 15 cm", "3 pedaços de arame grosso de 15 cm", "Cor areia: 3 gotas de amarelo + 2 de marrom para cada 3 copos"],
    passos: [
      "Dia 1, o pé: encha o pote raso com mistura (é a base). No centro, afunde a garrafa PET de 600 ml cortada, sem fundo, e encha também. Pronto: base + coluna, como uma peça só.",
      "Ainda no dia 1, enfie os 3 arames na mistura do topo da coluna, deixando 8 cm de cada um para fora.",
      "Dia 2, a taça: passe vaselina na tigela grande e na pequena. Faça a mistura cor areia e encha a tigela grande até 3 cm.",
      "Afunde a tigela pequena com areia e complete em volta.",
      "Desenforme o pé (rasgue a PET, vire o pote). Vire o pé de cabeça para baixo e enfie os arames no centro do fundo da taça, com a mistura ainda mole, até a coluna encostar.",
      "Calce para ficar reto e espere 2 dias sem mexer.",
      "Tire a tigela pequena, desenforme a taça e vire o vaso em pé.",
      "Cura de 5 dias. Lixe a emenda com lixa 120 até sumir e passe a resina."
    ],
    dica: "É o vaso mais caro da grade: na entrada da casa, com uma planta pendente ou capim. Mostre em vídeo para dar noção do tamanho.",
    erro: "A taça soltar do pé: a coluna estava seca e os arames curtos. Encaixe com a taça ainda mole e passe uma camada de mistura com cola branca na emenda." },
  { id: "canelado", n: "Vaso canelado", oc: "Dia das Mães", preco: 50, acab: "pedrasabao", cor: "areia", d: "canelado", alt: 15, copos: 5, video: "canelado",
    forma: "Uma tira de papelão ondulado (de caixa) de 15 cm de altura, com uma das capas descolada, enrolada em tubo de 11 cm com as ondinhas para dentro", contra: "Garrafa PET de 600 ml com areia",
    usar: ["5 copos de mistura", "Papelão ondulado de caixa (15 cm × 40 cm)", "Saco plástico (para o fundo) e fita crepe larga", "Garrafa PET de 600 ml + areia", "Cor areia: 3 gotas de amarelo + 2 de marrom para cada 3 copos. Para o Dia das Mães, faça também em rosa argila: 5 gotas de vermelho + 3 de marrom"],
    passos: [
      "Molhe um lado do papelão e puxe a capa lisa: aparecem as ondinhas. Deixe secar.",
      "Enrole o papelão em tubo, com as ondinhas viradas para dentro, e prenda por fora com fita crepe em 3 voltas.",
      "Feche o fundo: apoie o tubo numa tábua forrada com saco plástico e vede a junta com fita crepe.",
      "Passe bastante vaselina nas ondinhas, com o pincel (o papelão bebe a vaselina: passe 2 vezes).",
      "Faça a mistura cor areia e encha até 2 cm, batendo. Afunde a garrafa com areia e complete em volta.",
      "Espere 24 horas, tire a garrafa e molhe o papelão por fora: ele amolece e sai em tiras. Com uma escova macia, tire o que grudou.",
      "Cura de 5 dias, lixa d'água 400 de leve (sem apagar os canelados) e cera incolor."
    ],
    dica: "Para o Dia das Mães, em areia ou rosa argila, com um raminho de lavanda seca e o cartão 'Feito à mão para você' (bônus 5). Comece a postar 3 semanas antes.",
    erro: "Papelão grudado no vaso: faltou vaselina. O que grudar sai com escova molhada depois de 1 dia na água da cura." },
  { id: "gota", n: "Vaso gota", oc: "Banheiro", preco: 45, acab: "pedrasabao", cor: "areia", d: "gota", alt: 18, copos: 5, video: "cone",
    forma: "A parte de cima de uma garrafa PET de 2 L, cortada com 18 cm, de cabeça para baixo (o gargalo tampado vira a ponta da gota)", contra: "Um copo plástico de 300 ml com areia",
    usar: ["5 copos de mistura", "Garrafa PET de 2 L (a parte do gargalo, com a tampa)", "Copo plástico de 300 ml + areia", "Um balde para apoiar de cabeça para baixo", "Cor areia: 3 gotas de amarelo + 2 de marrom para cada 3 copos"],
    passos: [
      "Corte a PET com 18 cm a partir da tampa. Tampe bem e coloque de cabeça para baixo dentro de um balde: a tampa fica embaixo.",
      "Passe vaselina por dentro, com o pincel de cabo comprido, e por fora do copo.",
      "Faça a mistura cor areia e encha a ponta da gota primeiro, batendo bem (é a parte mais fina).",
      "Encha até a metade, afunde o copo com areia e complete em volta.",
      "Espere 2 dias. Tire o copo e corte a PET com o estilete.",
      "O vaso agora fica de pé pela ponta? Não: lixe a ponta numa lixa 80 apoiada na mesa até fazer uma base reta de uns 5 cm.",
      "Cura de 5 dias, lixa e resina."
    ],
    dica: "No banheiro, com um ramo de eucalipto seco: perfuma e decora. Venda o par para lavabo e banheiro.",
    erro: "Bolha na ponta da gota: é o ponto mais difícil. Encha a ponta com pouca mistura e bata bastante antes de pôr o resto." },
  { id: "ovo", n: "Vaso ovo", oc: "Chá de bebê", preco: 45, acab: "pedrasabao", cor: "areia", d: "ovo", alt: 12, copos: 3, video: "balao2",
    forma: "Um balão nº 7 cheio de ar até uns 15 cm (fica com formato de ovo)", contra: "Não tem: o vaso é feito por fora do balão",
    usar: ["3 copos de mistura mais firme", "Balão nº 7", "Copo descartável e fita crepe", "Fita crepe fina para marcar a borda", "Lixa d'água 400 e cera incolor"],
    passos: [
      "Encha o balão até ficar com cara de ovo (uns 15 cm) e prenda o nó para baixo num copo, com fita crepe.",
      "Marque a borda: passe uma volta de fita crepe fina em volta do balão, reta, na metade da altura. A mistura vai até ela.",
      "Passe um pouco de vaselina no balão, acima da fita.",
      "Faça a mistura off-white mais firme e cubra o balão com a mão, de cima até a fita, numa camada de 1 cm. O topo (que vira o fundo) com 2 cm, achatado.",
      "Alise com a mão molhada na luva.",
      "Espere 24 horas, fure o balão e puxe a fita crepe: a borda sai reta.",
      "Cura de 5 dias, lixa d'água 400 e cera incolor."
    ],
    dica: "Para chá de bebê, em areia, off-white ou rosa argila, com uma suculenta e o nome do bebê carimbado (bônus 4).",
    erro: "Ovo torto: o balão escorregou no copo. Prenda bem o nó com fita crepe e confira se está reto antes de cobrir." },
  { id: "largo", n: "Vaso largo baixo", oc: "Centro de mesa", preco: 70, acab: "granilite", cor: "areia", d: "largo", alt: 9, copos: 9, video: "terrazzo", extra: 0.6,
    forma: "Uma bacia plástica rasa de uns 25 cm de boca", contra: "Uma bacia plástica menor (de uns 20 cm) com areia",
    usar: ["9 copos de mistura + 3 copos de pedrinhas", "Bacia rasa de 25 cm e bacia de 20 cm com areia", "Cor areia: 3 gotas de amarelo + 2 de marrom para cada 3 copos", "Lixas d'água 80, 220 e 400"],
    passos: [
      "Passe vaselina por dentro da bacia grande e por fora da pequena.",
      "Faça a mistura cor areia e junte as pedrinhas.",
      "Encha a bacia grande até 2 cm e bata bem.",
      "Afunde a bacia pequena com areia, centralizada, e complete em volta até a borda.",
      "Espere 2 dias. Tire a bacia pequena e vire a grande.",
      "Cura de 5 dias com o vaso dentro d'água.",
      "Lixe molhado até as pedrinhas aparecerem por fora e na borda.",
      "Seque e passe a resina."
    ],
    dica: "Centro de mesa com velas, flores secas ou pedras de rio. Mostre numa mesa posta: vende para quem recebe visita.",
    erro: "Rachar no meio do fundo: fundo largo e fino. Deixe 2 cm no fundo e faça a cura dentro d'água." },
  { id: "escultura", n: "Vaso escultura", oc: "Estante", preco: 90, acab: "travertino", cor: "areia", d: "escultura", alt: 18, copos: 8, video: "biacchi", extra: 0.6,
    forma: "Duas tigelas plásticas iguais, de uns 18 cm de boca (cada uma faz uma metade)", contra: "Duas tigelas menores (de uns 15 cm) com areia",
    usar: ["8 copos de mistura (4 para cada metade) + 1 copo para colar", "2 tigelas de 18 cm e 2 de 15 cm", "1 copo plástico de 200 ml", "2 colheres de chá de cola branca (para a emenda)", "Meia colher de chá de detergente"],
    passos: [
      "Faça as 2 metades iguais: vaselina nas tigelas, mistura areia com detergente, encha até 1,5 cm e afunde as tigelas menores com areia. Espere 24 horas e desenforme.",
      "Você tem duas 'cumbucas' de pedra. Numa delas, faça um furo de 5 cm no centro do fundo com uma furadeira e broca de copo, ou deixe o lugar marcado com um copo afundado no dia anterior.",
      "Faça um copo de mistura com a cola branca dentro.",
      "Passe essa mistura na borda das duas metades e junte uma na outra, boca com boca. Fica um disco: o vaso lua.",
      "Aperte, tire o excesso que escorreu e prenda com fita crepe em volta. Deixe em pé, com o furo para cima, apoiado num pano enrolado.",
      "Espere 2 dias. Lixe a emenda até sumir (lixa 80 e depois 120).",
      "Cura de 5 dias com borrifo (não mergulhe: a emenda ainda está nova). Resina por fora."
    ],
    dica: "Vaso lua é peça de designer: na estante, sozinho, com um galho seco. Fotografe em fundo liso. É o vaso que vende por R$ 90 sem a cliente pechinchar.",
    erro: "As metades descolarem: faltou cola na mistura da emenda ou as bordas estavam secas. Molhe as bordas antes de colar." },
  { id: "jarro", n: "Jarro de pedra", oc: "Cozinha", preco: 60, acab: "pedrasabao", cor: "areia", d: "jarro", alt: 18, copos: 6, video: "alca",
    forma: "Uma jarra plástica de 1 litro, velha, que você pode cortar (o bico e o formato passam para o vaso)", contra: "Um copo plástico de 300 ml com areia",
    usar: ["6 copos de mistura", "Jarra plástica de 1 L (sem a alça, que você corta fora)", "Copo de 300 ml + areia", "Cor areia: 3 gotas de amarelo + 2 de marrom para cada 3 copos", "Estilete"],
    passos: [
      "Corte a alça da jarra fora com o estilete e tape o buraco com fita crepe por fora.",
      "Passe vaselina por dentro da jarra (no bico também) e por fora do copo.",
      "Faça a mistura cor areia.",
      "Encha até 2 cm, bata, afunde o copo com areia e complete em volta, enchendo bem o bico.",
      "Espere 2 dias, tire o copo e corte a jarra com o estilete para tirar o vaso.",
      "Cura de 5 dias, lixa no bico e na borda, e resina por dentro e por fora."
    ],
    dica: "Na bancada, com flores secas ou um maço de capim. O jarro vende bem como presente de casa nova.",
    erro: "O bico quebrar: é a parte mais fina. Encha o bico com a mistura primeiro, batendo, e lixe com cuidado." },
  { id: "trio", n: "Trio de vasos", oc: "Presente especial", preco: 140, acab: "pedrasabao", cor: "areia", d: "trio", alt: 20, copos: 14, video: "cilindro", extra: 1.5,
    forma: "Três garrafas PET de 2 L cortadas com 20, 15 e 10 cm, forradas com acetato", contra: "Três garrafas PET de 600 ml com areia",
    usar: ["14 copos de mistura (5 + 5 + 4)", "3 garrafas PET de 2 L + 3 folhas de acetato", "3 garrafas de 600 ml + areia", "3 tons de areia: claro (1 gota de amarelo + 1 de marrom), areia (3 + 2) e escuro (3 + 4), para cada 3 copos", "Uma caixa de presente com papel de seda"],
    passos: [
      "Corte as 3 garrafas com 20, 15 e 10 cm e forre cada uma com acetato.",
      "Faça os 3 vasos no mesmo dia, um de cada tom: o alto no areia, o médio no claro e o baixo no escuro.",
      "Siga o mesmo passo do Cilindro: vaselina, encher até 2 cm, afundar a garrafa pequena com areia, completar batendo.",
      "Espere 24 horas (o alto, 2 dias) e desenforme os três.",
      "Cura de 5 dias juntos, lixa e resina.",
      "Monte o presente: os três numa caixa forrada com papel de seda, do mais alto para o mais baixo, com o cartão de cuidados."
    ],
    dica: "O trio é o presente de casamento, casa nova e amigo secreto de empresa. Um trio vendido vale quase três vasos soltos, e a cliente sente que ganhou desconto.",
    erro: "Tons que não combinam: faça um vasinho de teste de cada tom antes, porque a cor seca mais clara." }
];
const vaso = (id) => VASOS.find((v) => v.id === id);

/* ---------- LISTA DE COMPRAS (kit para começar) ---------- */
const COMPRAS = [
  { g: "Para a mistura", it: [
    { n: "Cimento branco estrutural 5 kg", p: 25, onde: "Loja de material de construção (peça o 'estrutural', não o de rejunte). O saco de 25 kg sai por R$ 76,99 na Telhanorte, no Pix", fonte: "5 kg: estimativa de mercado · 25 kg: Telhanorte, 09/12/2026", q: "Faz uns 22 copos: dá para uns 50 vasos pequenos" },
    { n: "Pó de pedra (pó de mármore) 10 kg", p: 0, onde: "Marmoraria do seu bairro: é o pó que sobra do corte, e muitas dão de graça. Leve um balde com tampa", fonte: "marmoraria (ou uns R$ 2 o quilo em loja de construção)", q: "Peça o pó branco e fininho" },
    { n: "Tinta líquida para cimento (tipo xadrez), 3 cores", p: 15, onde: "Loja de construção ou de tintas: comece com preto, amarelo e marrom (fazem cinza, areia, caramelo e o veio do mármore)", fonte: "estimativa de mercado", q: "Um frasco dá para dezenas de vasos" }
  ] },
  { g: "Para a forma", it: [
    { n: "Vaselina líquida 100 ml", p: 8, onde: "Farmácia", fonte: "estimativa de mercado", q: "É o desmoldante: o vaso não gruda na forma" },
    { casa: true, n: "Balões nº 7 e nº 11, garrafas PET, copos e caixas longa vida", p: 5, onde: "Já tem em casa. Balão: pacote na loja de festa", fonte: "estimativa", q: "Veja em cada vaso qual forma usar" },
    { n: "Fita crepe larga e folha de acetato", p: 8, onde: "Papelaria", fonte: "estimativa de mercado", q: "O acetato deixa o vaso de garrafa lisinho" }
  ] },
  { g: "Para o acabamento", it: [
    { n: "Lixas d'água 80, 220 e 400 (uma de cada)", p: 6, onde: "Loja de construção", fonte: "estimativa de mercado", q: "A 600 é só para a pedra-sabão" },
    { n: "Resina acrílica à base de água (incolor) 500 ml", p: 18, onde: "Loja de construção ou de artesanato", fonte: "estimativa de mercado", q: "Sela o vaso: dá para uns 30 vasos pequenos" },
    { casa: true, n: "Luva de borracha e máscara", p: 6, onde: "A luva de lavar louça serve. Máscara: farmácia ou loja de construção", fonte: "estimativa de mercado", q: "Sempre que mexer com o pó" }
  ] }
];

/* ---------- PLANO DE 30 DIAS (bônus 1) ---------- */
const PLANO = [
  { s: "Semana 1 · o primeiro lote", meta: "10 vasos prontos e os primeiros pedidos anotados", dias: [
    ["Dia 1", "Compre o kit da lista de compras e passe na marmoraria pedindo o pó de pedra.", "kit"],
    ["Dia 2", "Faça a primeira mistura de 3 copos e 3 vasos de teste: Bolha de mármore, Mini vaso e Cubo. Anote quantas gotas usou."],
    ["Dia 3", "Desenforme os testes. Faça o primeiro lote de 10: 4 minis, 2 Bolhas, 2 Cilindros e 2 Ondulados.", "lote"],
    ["Dia 4", "Poste o status com a foto do processo: a mistura na forma. Use a mensagem 1 do bônus 6."],
    ["Dia 5", "Desenforme o lote 1 e coloque na cura. Mande a mensagem do grupo do bairro (bônus 6)."],
    ["Dia 6", "Segundo lote de 10, nas cores que as pessoas mais curtiram no status.", "lote"],
    ["Dia 7", "Anote todo mundo que perguntou o preço na planilha de pedidos. Responda com a mensagem pronta."]
  ] },
  { s: "Semana 2 · as primeiras vendas", meta: "20 vasos vendidos (R$ 1.000)", dias: [
    ["Dia 8", "Lixe e sele o lote 1. Fotografe cada vaso perto da janela, com flor seca."],
    ["Dia 9", "Poste 3 fotos no status, uma por vez, ao longo do dia. Entregue os primeiros pedidos com a etiqueta e o cartão de cuidados (bônus 5)."],
    ["Dia 10", "Terceiro lote de 10, com os modelos que mais venderam.", "lote"],
    ["Dia 11", "Ofereça o kit de lembrancinha (bônus 3) para 3 conhecidas que têm festa marcada."],
    ["Dia 12", "Peça para cada cliente mandar a foto do vaso na casa dela. Poste com autorização."],
    ["Dia 13", "Ofereça o vaso + vela ou sabonete como kit presente para quem já é sua cliente."],
    ["Dia 14", "Conta da semana: quanto vendeu, quanto gastou. Reponha cimento e resina."]
  ] },
  { s: "Semana 3 · as encomendas", meta: "3 vasos por dia e a primeira encomenda grande", dias: [
    ["Dia 15", "Quarto lote, agora com 2 modelos de R$ 70 a R$ 90 (Vaso duplo, Largo baixo, Pé alto ou Escultura).", "lote"],
    ["Dia 16", "Mande o orçamento de lembrancinha (bônus 3) para buffets e decoradoras de festa da sua cidade."],
    ["Dia 17", "Faça 2 vasos personalizados de mostruário (bônus 4): um com inicial e um com data."],
    ["Dia 18", "Poste os personalizados no status: 'faço com o nome que você quiser'."],
    ["Dia 19", "Quinto lote de 10.", "lote"],
    ["Dia 20", "Mensagem para a cliente que comprou e sumiu (bônus 6): ofereça o par do vaso dela."],
    ["Dia 21", "Fechamento: se passou de 60 vasos vendidos, você está no ritmo dos R$ 4.500."]
  ] },
  { s: "Semana 4 · a rotina que fecha o mês", meta: "90 vasos no mês (R$ 4.500)", dias: [
    ["Dia 22", "Monte a rotina: 2 lotes por semana (terça e sexta), lixar e selar na segunda e na quinta.", "rotina"],
    ["Dia 23", "Sexto lote. Separe sempre 5 vasos de cada modelo campeão na prateleira.", "lote"],
    ["Dia 24", "Ofereça o Trio de vasos para presente especial (R$ 140)."],
    ["Dia 25", "Deixe 3 vasos de mostruário numa floricultura ou salão do bairro, com a sua etiqueta e o seu WhatsApp."],
    ["Dia 26", "Sétimo lote.", "lote"],
    ["Dia 27", "Cartão fidelidade (bônus 5) para as clientes que já compraram 2 vezes."],
    ["Dia 28", "Poste o 'antes e depois': a garrafa PET e o vaso de pedra que saiu dela."],
    ["Dia 29", "Oitavo lote: estoque para a próxima semana.", "lote"],
    ["Dia 30", "Some o mês na planilha. Escolha os 5 modelos que mais venderam e foque neles no mês que vem."]
  ] }
];

/* ---------- +12 PEÇAS (bônus 2) ---------- */
const PECAS = [
  { n: "Bandeja redonda", e: "⚪", forma: "Tampa plástica de balde ou pote raso de 20 cm (sem contramolde)", copos: 3, preco: 45, como: "Encha 1,5 cm de altura, bata bem e alise com a mão molhada. Faça no acabamento mármore ou granilite.", video: "bandeja" },
  { n: "Porta-vela", e: "🕯️", forma: "Copinho de 80 ml + vela de réchaud (aquela pequena de alumínio) com vaselina, como contramolde", copos: 0.8, preco: 20, como: "Afunde a própria velinha no centro da mistura: o buraco sai no tamanho certo. Faça 6 de uma vez.", video: "vela" },
  { n: "Incensário", e: "🪔", forma: "Tampa de pote retangular, rasa (uns 25 × 6 cm)", copos: 1.5, preco: 25, como: "Encha 1 cm. Depois de 1 hora, quando a mistura firmar, espete um palito de dente na ponta, inclinado: é o furo do incenso.", video: "incenso" },
  { n: "Porta-joias", e: "💍", forma: "Pratinho plástico de 12 cm (sem contramolde)", copos: 1, preco: 25, como: "Encha 1 cm e alise. Mármore rosa ou off-white vende para dar de presente com um anel ou brinco.", video: "bandeja" },
  { n: "Castiçal", e: "🕯", forma: "Copo descartável de 200 ml + uma vela palito (com vaselina) como contramolde", copos: 1.5, preco: 30, como: "Encha o copo inteiro e afunde 3 cm da vela palito no centro. No dia seguinte, gire a vela para tirar.", video: "vela" },
  { n: "Saboneteira", e: "🧼", forma: "Tampa de pote retangular de 12 × 9 cm + 4 tampinhas de garrafa coladas no fundo (fazem os pezinhos)", copos: 1, preco: 25, como: "Faça 3 riscos no fundo com o cabo de uma colher antes de firmar: escorrem a água. Resina em 3 demãos.", video: "bandeja" },
  { n: "Porta-copos (jogo de 4)", e: "🟤", forma: "4 tampas plásticas de 10 cm (de pote ou de lata)", copos: 1.5, preco: 40, como: "Encha 0,8 cm cada. Depois de pronto, cole um feltro embaixo para não riscar a mesa. Vende em jogo de 4.", video: "bandeja" },
  { n: "Aparador de livros (par)", e: "📚", forma: "2 caixas longa vida de 1 L cortadas com 15 cm, deitadas", copos: 6, preco: 70, como: "Encha cheias (sem contramolde): a peça precisa de peso. Granilite fica lindo na estante.", video: "caixa" },
  { n: "Bandeja de entrada (porta-chaves)", e: "🔑", forma: "Tampa plástica oval ou retangular de 20 cm", copos: 2, preco: 40, como: "Encha 1,5 cm. Faça a borda mais alta apertando a mistura com o dedo molhado na beirada da tampa.", video: "bandeja" },
  { n: "Copo porta-pincel ou porta-escova", e: "🪥", forma: "Copo plástico de 300 ml + copo de 200 ml com areia", copos: 2, preco: 30, como: "Igual a um vaso pequeno, sem furo. Para banheiro, 3 demãos de resina por dentro.", video: "valdemir" },
  { n: "Vaso de pendurar (com corda)", e: "🪢", forma: "Tigela plástica de 12 cm + copo de 200 ml com areia; 3 furinhos na borda feitos com canudo", copos: 3, preco: 45, como: "Enfie 3 pedaços de canudo de pé perto da borda antes de firmar. Depois de pronto, passe a corda de sisal pelos furos.", video: "pote" },
  { n: "Porta-aliança (casamento)", e: "💒", forma: "Pratinho de 10 cm + uma tampinha de garrafa com vaselina no centro (vira a cavidade das alianças)", copos: 0.8, preco: 35, como: "Afunde a tampinha no centro. Carimbe a data do casamento na borda com as letrinhas (bônus 4).", video: "bandeja" }
];

/* ---------- 5 KITS DE LEMBRANCINHA (bônus 3) ---------- */
const MINI_CUSTO = 2.8; // mini vaso + suculenta pequena (R$ 1,20 a R$ 1,50 no atacado de plantas) — estimativa
const KITS = [
  { n: "Chá de bebê", e: "👶", q: 50, un: 15, vaso: "Mini vaso rosa argila ou off-white, com o nome do bebê carimbado", planta: "Suculenta pequena", emb: "Saquinho de organza branco + tag 'Obrigada por vir'", prazo: "10 dias" },
  { n: "Casamento", e: "💍", q: 100, un: 15, vaso: "Mini vaso off-white de mármore, com as iniciais do casal", planta: "Suculenta pequena", emb: "Papel de seda + ráfia + tag com a data", prazo: "15 dias" },
  { n: "Aniversário", e: "🎉", q: 30, un: 15, vaso: "Mini vaso na cor da festa (terracota, mostarda ou verde-sálvia)", planta: "Cacto ou suculenta", emb: "Caixinha kraft + tag com o nome do aniversariante", prazo: "10 dias" },
  { n: "Empresa (fim de ano)", e: "🏢", q: 40, un: 18, vaso: "Cubo granilite pequeno, com a inicial da empresa", planta: "Suculenta", emb: "Caixinha kraft + cartão com a marca da empresa", prazo: "15 dias" },
  { n: "Professores", e: "📚", q: 20, un: 15, vaso: "Mini vaso de cor alegre, com 'Obrigada, prof.' carimbado", planta: "Suculenta pequena", emb: "Saquinho de celofane + ráfia + tag", prazo: "10 dias" }
];
const ORCAMENTO = (k) => `Oi, [nome]! Segue o orçamento das lembrancinhas de ${k.n.toLowerCase()} 🪴\n\n🪨 ${k.q} vasinhos de pedra feitos à mão: ${k.vaso}\n🌱 Com: ${k.planta}\n🎁 Embalagem: ${k.emb}\n💰 R$ ${k.un.toFixed(2).replace(".", ",")} cada · total R$ ${(k.q * k.un).toFixed(2).replace(".", ",")}\n📅 Fica pronto em ${k.prazo}\n\nPara reservar a data: 50% no pedido e 50% na entrega. Posso te mandar a foto de como fica?`;

/* ---------- 10 PERSONALIZADOS (bônus 4) ---------- */
const PERSONALIZADOS = [
  { n: "Inicial do nome", e: "🅰️", vaso: "Bolha de mármore ou Cubo", txt: "Uma letra grande no centro (ex.: 'M')", preco: 60, pra: "O mais pedido: presente de aniversário" },
  { n: "Nome do bebê", e: "👶", vaso: "Vaso ovo off-white ou rosa argila", txt: "Nome inteiro, letras pequenas, embaixo da borda", preco: 60, pra: "Chá de bebê e maternidade (decoração do quarto)" },
  { n: "Iniciais do casal", e: "💑", vaso: "Vaso com alças ou Bolha", txt: "'A & J' no centro", preco: 70, pra: "Noivado e casamento" },
  { n: "Data do casamento", e: "💍", vaso: "Vaso grego ou Cilindro", txt: "'12.10.2027' na base", preco: 70, pra: "Lembrança para os padrinhos" },
  { n: "Bodas", e: "🥂", vaso: "Trio de vasos (no maior)", txt: "'25 anos' ou 'Bodas de prata'", preco: 150, pra: "Presente dos filhos para os pais" },
  { n: "Casa nova", e: "🏡", vaso: "Jarro de pedra", txt: "O sobrenome da família: 'Casa Souza'", preco: 70, pra: "Chá de casa nova" },
  { n: "Formatura", e: "🎓", vaso: "Cilindro granilite", txt: "Nome + ano: 'Ana · 2027'", preco: 60, pra: "Presente de formatura e de mesa de escritório" },
  { n: "Professora", e: "📚", vaso: "Mini vaso ou Cubo", txt: "'Prof. Carla'", preco: 25, pra: "Fim de ano escolar (em quantidade)" },
  { n: "Empresa", e: "🏢", vaso: "Cubo granilite", txt: "A inicial ou o nome curto da empresa", preco: 45, pra: "Brinde de cliente e de funcionário" },
  { n: "Pet", e: "🐾", vaso: "Bolha ou Mini vaso", txt: "O nome do bichinho + uma patinha", preco: 50, pra: "Quem tem cachorro ou gato compra para si mesmo" }
];
const CARIMBO = [
  "Compre um <b>jogo de carimbos de letrinhas</b> (letras e números de borracha, na papelaria ou na internet). Para a patinha, um carimbo de patinha.",
  "Faça o vaso normalmente e espere a mistura <b>firmar</b>: de 1 a 2 horas depois de encher, quando o dedo marca mas não afunda.",
  "Vaso feito na garrafa ou na caixa: carimbe na <b>borda de cima</b> ou no fundo, que estão de fora. Vaso de balão: carimbe por fora antes de furar o balão.",
  "Para carimbar na lateral, desenforme antes, com <b>12 horas</b> (a mistura ainda está macia), carimbe e volte para a cura. Faça isso só nos vasos de parede mais grossa.",
  "Passe vaselina no carimbo, encoste reto e aperte uns 2 mm. Tire puxando reto, sem arrastar.",
  "Para destacar: depois de pronto, passe tinta acrílica dourada ou preta nas letras com um pincel fininho e limpe o excesso com um pano úmido. A letra fica pintada só no fundinho."
];

/* ---------- MENSAGENS (bônus 6) ---------- */
const MENSAGENS = [
  { g: "Status", t: "O primeiro status", m: "Olha o que eu aprendi a fazer 🪴\nVaso de pedra feito à mão, com pó de mármore.\nParece de loja de decoração e cada um sai único.\nEstou aceitando encomendas!" },
  { g: "Status", t: "O processo", m: "Aqui era uma garrafa PET.\nAgora é um vaso com cara de mármore 🤍\nQuer um? Me chama aqui." },
  { g: "Status", t: "Pronta entrega", m: "Vasos prontos para entregar hoje 🪴\nTenho [X] vasos na prateleira.\nQuem chamar primeiro escolhe." },
  { g: "Status", t: "Datas", m: "O presente do Dia das Mães já está aqui 💐\nVaso de pedra feito à mão + flor seca.\nReserve o seu até [data]." },
  { g: "Status", t: "Personalizado", m: "Faço com o nome que você quiser ✨\nInicial, nome do bebê, data do casamento.\nVaso com nome não tem em loja nenhuma." },
  { g: "Grupo do bairro", t: "Apresentação no grupo", m: "Oi, vizinhas! Sou a [nome], aqui do [bairro] 🪴\nFaço vasos de pedra à mão, com pó de mármore: ficam com cara de loja de decoração.\nA partir de R$ 50, com entrega aqui no bairro.\nPosso mandar as fotos?" },
  { g: "Grupo do bairro", t: "Lembrancinha", m: "Alguém com festa marcada? 🎉\nFaço lembrancinha de mini vaso de pedra com suculenta, a partir de R$ 15.\nChá de bebê, casamento, aniversário. Me chama no privado." },
  { g: "Grupo do bairro", t: "Mostruário", m: "Fiz uma leva nova de vasos de pedra 🤍\n[foto]\nTravertino, mármore e granilite. Quem quiser ver de perto, posso levar até você." },
  { g: "Cliente que perguntou o preço", t: "Respondendo o preço", m: "Oi, [nome]! Esse sai por R$ [preço] 🪴\nÉ feito à mão, com pó de mármore e cimento branco, selado e pronto para usar.\nTenho pronto em [cor]. Quer que eu separe para você?" },
  { g: "Cliente que perguntou o preço", t: "Quando acha caro", m: "Entendo! Na loja, um vaso de pedra assim sai de R$ 70 a R$ 90 🙂\nO meu é feito à mão e cada um sai único.\nSe levar dois, faço os dois por R$ [preço]." },
  { g: "Cliente que perguntou o preço", t: "Ela sumiu depois do preço", m: "Oi, [nome]! Passando para avisar que ainda tenho aquele vaso [cor] separado 🤍\nPosso segurar até amanhã. Quer?" },
  { g: "Cliente que perguntou o preço", t: "Fechando a venda", m: "Combinado! 🎉\nO Pix é [chave].\nEntrego [dia] por aí. Vai embrulhado para presente?" },
  { g: "Encomenda de lembrancinha", t: "Primeiro contato", m: "Oi, [nome]! Que alegria você pensar em mim para a festa 🥰\nMe conta: qual a data, quantos convidados e qual a cor da festa?\nAí te mando o orçamento certinho." },
  { g: "Encomenda de lembrancinha", t: "Depois do orçamento", m: "Oi, [nome]! Conseguiu ver o orçamento das lembrancinhas? 🪴\nPara garantir a data, reservo com 50% agora e 50% na entrega." },
  { g: "Encomenda de lembrancinha", t: "Entregando", m: "Suas lembrancinhas estão prontas! 🎁\n[foto]\nPosso entregar [dia]. Me manda a foto da mesa da festa depois? Vou amar ver." },
  { g: "Cliente que comprou e sumiu", t: "Pós-venda", m: "Oi, [nome]! Como ficou o vaso aí na sua casa? 🪴\nSe puder, me manda uma foto: eu adoro ver onde eles foram morar." },
  { g: "Cliente que comprou e sumiu", t: "O par", m: "Oi, [nome]! Fiz um vaso que é a cara do seu, só que menor 🤍\nOs dois juntos ficam lindos. Quer ver a foto?" },
  { g: "Cliente que comprou e sumiu", t: "Data chegando", m: "Oi, [nome]! O [Dia das Mães / Natal] está chegando 🎁\nVocê já foi minha cliente, então separei 3 vasos para você escolher antes de eu postar. Quer ver?" },
  { g: "Cliente que comprou e sumiu", t: "Fidelidade", m: "Oi, [nome]! Lembra do cartão fidelidade? 🤍\nVocê já tem [X] carimbos. No 5º vaso você ganha um mini vaso de presente." },
  { g: "Cliente que comprou e sumiu", t: "Indicação", m: "Oi, [nome]! Se alguma amiga sua gostar do vaso, me indica? 🙏\nQuem vier por você ganha frete grátis, e você ganha um carimbo no cartão fidelidade." }
];

/* ---------- ETIQUETAS E CARTÕES (bônus 5) ---------- */
const TAGS = [
  { t: "Feito à mão para você", c: "#A0522D" }, { t: "Com carinho", c: "#7A3B1D" }, { t: "Para a sua casa nova", c: "#5E6B4E" },
  { t: "Feliz aniversário!", c: "#94512F" }, { t: "Obrigada por vir", c: "#8A6E57" }, { t: "Feliz Dia das Mães", c: "#8A4A57" }
];
const FIDELIDADE = [
  { c: "#A0522D", c2: "#F7EDE3" }, { c: "#5E6B4E", c2: "#EEF1E8" }, { c: "#3F5E66", c2: "#E8EFF0" }, { c: "#8A4A57", c2: "#F8ECEE" }, { c: "#45423E", c2: "#F1EFEC" }
];
