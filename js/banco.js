"use strict";
/* ═══════════ BANCO DE IDEIAS DE PROJETOS ═══════════
   O aluno escolhe um projeto, se inscreve e recebe um PDF com o "esqueleto" do projeto (passo a passo, datas, checklists).
   PARA ADICIONAR UM PROJETO: copie um bloco { ... } da lista BANCO abaixo e troque os textos.
   publico: "criancas" | "adolescentes" | "adultos"  (pode ter mais de um)
   etapas:  cada etapa tem a semana (sem) em que deve ser feita e os passos.                                   */
(() => {
const BANCO = [
{ id:"jogo-scratch", ico:"🎮", tipo:"Jogo", titulo:"Meu primeiro jogo no Scratch", cursos:["Informática"], publico:["criancas","adolescentes"], nivel:"Fácil", semanas:3,
  resumo:"Crie um jogo de pegar objetos (ex.: o personagem pega o lixo e ganha pontos) usando blocos coloridos de programação, sem digitar código.",
  objetivo:"Aprender lógica de programação brincando: movimento, pontos, tempo e fim de jogo.",
  entrega:"Um jogo publicado no Scratch com tela inicial, pontuação, cronômetro e tela de fim + link para jogar.",
  ferramentas:["Scratch (scratch.mit.edu) – grátis, no navegador","Conta no Scratch (pedir ajuda ao professor ou responsável)","Caderno para desenhar a ideia"],
  aprende:["Lógica de programação (se/senão, repetição)","Variáveis: pontos e tempo","Eventos de teclado","Testar e corrigir erros"],
  etapas:[
    { sem:1, titulo:"Planejar o jogo", passos:["Escolha o tema (lixo na cidade, frutas, moedas, estrelas…)","Desenhe no caderno: quem é o jogador, o que ele pega e o que ele deve evitar","Decida a regra: quantos pontos cada objeto vale e quanto tempo dura a partida","Crie sua conta no Scratch e abra um projeto novo"] },
    { sem:1, titulo:"Personagem e cenário", passos:["Escolha ou desenhe o ator do jogador e o cenário","Programe as setas: quando tecla seta direita for pressionada, mude x por 10 (faça o mesmo para a esquerda)","Teste: o personagem anda e não sai da tela?"] },
    { sem:2, titulo:"Objetos caindo e pontos", passos:["Crie o ator do objeto que cai do alto em posição aleatória","Use 'sempre' + 'mude y por -5' para ele cair","Crie a variável PONTOS: se tocar no jogador, some 1 ponto e volte para cima","Crie um objeto 'ruim' que tira pontos ou vidas"] },
    { sem:2, titulo:"Tempo e fim de jogo", passos:["Crie a variável TEMPO começando em 60 e diminuindo 1 por segundo","Quando o tempo chegar a 0, mostre a tela 'Fim de jogo' com os pontos","Adicione sons de acerto e de erro"] },
    { sem:3, titulo:"Testar, melhorar e publicar", passos:["Peça para 3 colegas jogarem e anote o que eles acharam difícil","Ajuste a velocidade e corrija os erros","Escreva as instruções do jogo na página do projeto","Clique em Compartilhar e copie o link"] }
  ],
  dicas:["Teste depois de cada bloco novo: fica fácil achar o erro","Use nomes claros nas variáveis (PONTOS, TEMPO)","Comece simples; enfeite só no final"],
  checklist:["Tela inicial com o nome do jogo","Jogador anda com as setas","Pontos e tempo aparecem na tela","Tem fim de jogo","Projeto compartilhado com o link"],
  avaliacao:["O jogo funciona do começo ao fim","Criatividade do tema","Organização dos blocos","Apresentação para a turma"] },

{ id:"ia-reciclagem", ico:"🤖", tipo:"Inteligência Artificial", titulo:"IA que reconhece o lixo reciclável", cursos:["Informática"], publico:["criancas","adolescentes","adultos"], nivel:"Médio", semanas:3,
  resumo:"Ensine um computador a reconhecer garrafa, lata e papel pela câmera usando o Teachable Machine do Google, sem programar.",
  objetivo:"Entender na prática como uma Inteligência Artificial aprende com exemplos (dados de treino) e onde ela erra.",
  entrega:"Um modelo de IA funcionando + uma apresentação curta mostrando o teste e o que você descobriu.",
  ferramentas:["Teachable Machine (teachablemachine.withgoogle.com) – grátis","Computador com webcam (ou fotos do celular)","Objetos: garrafa PET, lata, papel"],
  aprende:["O que é IA e aprendizado de máquina","Por que bons dados importam","Testar acertos e erros de um modelo","Explicar tecnologia para outras pessoas"],
  etapas:[
    { sem:1, titulo:"Entender a ideia", passos:["Pesquise em 10 minutos: o que é Inteligência Artificial? Anote 3 exemplos do dia a dia","Abra o Teachable Machine e escolha 'Projeto de imagem'","Defina 3 classes: Plástico, Metal e Papel (e uma 'Nada' para o fundo vazio)"] },
    { sem:1, titulo:"Coletar os exemplos", passos:["Grave pelo menos 100 imagens de cada classe, girando o objeto e mudando a distância","Use fundos e luz diferentes para a IA não 'decorar' o cenário","Anote quantas imagens você coletou de cada uma"] },
    { sem:2, titulo:"Treinar e testar", passos:["Clique em Treinar modelo e espere terminar","Teste com objetos NOVOS que a IA nunca viu","Monte uma tabela: objeto testado, o que a IA disse, acertou ou errou","Se errou muito, colete mais exemplos e treine de novo"] },
    { sem:3, titulo:"Mostrar para a turma", passos:["Exporte/compartilhe o modelo (botão Exportar → link)","Faça 4 slides: o problema, como treinou, resultados, o que aprendeu","Apresente ao vivo testando com a câmera"] }
  ],
  dicas:["Mais exemplos e mais variados = IA mais esperta","A IA só sabe o que você ensinou: fale disso na apresentação","Grave um vídeo curto do teste caso a internet falhe"],
  checklist:["3 classes + fundo treinados","Tabela de testes preenchida","Link do modelo salvo","Slides prontos","Apresentação feita"],
  avaliacao:["Modelo funciona com objetos novos","Tabela de testes organizada","Explicação clara do que é IA","Reflexão sobre erros da IA"] },

{ id:"quiz-powerpoint", ico:"🎲", tipo:"Jogo", titulo:"Jogo de perguntas no PowerPoint", cursos:["Informática","Inglês"], publico:["criancas","adolescentes"], nivel:"Fácil", semanas:2,
  resumo:"Monte um quiz estilo 'Show do Milhão' no PowerPoint com botões que levam para 'Acertou!' ou 'Tente de novo'.",
  objetivo:"Dominar hiperlinks, animações e organização de slides criando um jogo para a turma.",
  entrega:"Arquivo .pptx com capa, 10 perguntas, telas de acerto/erro e placar final.",
  ferramentas:["PowerPoint (ou Google Apresentações)","Imagens grátis (Pixabay, Canva)","Lista de perguntas (pode ser em inglês!)"],
  aprende:["Hiperlinks entre slides","Animações e transições","Design de slides","Pesquisa e escrita de perguntas"],
  etapas:[
    { sem:1, titulo:"Perguntas", passos:["Escolha o tema (informática, inglês, curiosidades, sua cidade)","Escreva 10 perguntas com 3 alternativas cada e marque a certa","Peça para o professor conferir as respostas"] },
    { sem:1, titulo:"Montar os slides", passos:["Slide 1: capa com botão JOGAR","Crie 1 slide por pergunta com 3 botões (formas)","Crie 1 slide 'Acertou!' e 1 slide 'Ops, tente de novo' para cada pergunta"] },
    { sem:2, titulo:"Ligar os botões", passos:["Selecione cada botão → Inserir → Link → Colocar neste documento → escolha o slide certo","No slide 'Acertou', coloque botão PRÓXIMA; no 'Ops', botão VOLTAR","Em Apresentação de slides → Configurar, marque 'Navegado em quiosque' para só andar pelos botões"] },
    { sem:2, titulo:"Testar e apresentar", passos:["Jogue do começo ao fim e confira todos os links","Adicione sons e animações leves","Apresente para a turma jogar"] }
  ],
  dicas:["Use as mesmas cores e fontes em todos os slides","Faça os botões grandes","Salve uma cópia antes de testar"],
  checklist:["10 perguntas revisadas","Todos os links funcionando","Modo quiosque ligado","Tela final com mensagem"],
  avaliacao:["Jogo funciona sem travar","Perguntas corretas","Visual caprichado","Participação da turma"] },

{ id:"historia-ingles", ico:"🌎", tipo:"Animação", titulo:"Historinha animada em inglês", cursos:["Inglês","Informática"], publico:["criancas"], nivel:"Fácil", semanas:2,
  resumo:"Crie uma pequena história animada no Scratch em que os personagens conversam em inglês (com sua voz gravada!).",
  objetivo:"Praticar vocabulário e pronúncia em inglês contando uma história curta.",
  entrega:"Animação de 1 a 2 minutos no Scratch com falas em inglês e legendas em português.",
  ferramentas:["Scratch (grátis)","Microfone do computador ou celular","Dicionário (Google Tradutor para conferir a pronúncia)"],
  aprende:["Vocabulário e frases em inglês","Pronúncia","Sequência de cenas","Gravar e editar áudio"],
  etapas:[
    { sem:1, titulo:"Roteiro", passos:["Escolha o tema: apresentar-se, comida favorita, animais, escola","Escreva 6 a 10 falas curtas em inglês (ex.: Hi! My name is…)","Peça para o professor de inglês corrigir"] },
    { sem:1, titulo:"Cenas e personagens", passos:["Escolha 2 personagens e 2 cenários","Use 'diga … por 2 segundos' para as legendas","Use 'espere' para as falas não se atropelarem"] },
    { sem:2, titulo:"Gravar as vozes", passos:["Na aba Sons, clique em Gravar e leia cada fala","Use 'toque o som até o fim' antes da próxima fala","Teste e regrave o que ficou baixo"] },
    { sem:2, titulo:"Publicar", passos:["Adicione um cenário de 'The End'","Compartilhe no Scratch","Mostre para a família e a turma"] }
  ],
  dicas:["Frases curtas são mais fáceis de falar","Grave em lugar silencioso","Treine a fala antes de gravar"],
  checklist:["Roteiro corrigido","2 personagens falando","Vozes gravadas","Legendas","Projeto compartilhado"],
  avaliacao:["Inglês correto","Pronúncia","Criatividade","Animação funcionando"] },

{ id:"site-portfolio", ico:"💻", tipo:"Site", titulo:"Meu primeiro site: portfólio pessoal", cursos:["Informática","Design Gráfico"], publico:["adolescentes","adultos"], nivel:"Médio", semanas:4,
  resumo:"Construa um site seu, com foto, sobre você, cursos e trabalhos — o seu 'currículo na internet'.",
  objetivo:"Aprender a estrutura de uma página web (HTML e CSS) e ter um link profissional para mostrar.",
  entrega:"Site publicado com página inicial, Sobre mim, Meus trabalhos e Contato + link para compartilhar.",
  ferramentas:["Google Sites (mais fácil) OU HTML/CSS no VS Code e publicação grátis (GitHub Pages)","Canva para foto/banner","Textos e fotos dos seus trabalhos"],
  aprende:["Estrutura de um site","HTML e CSS básicos (no caminho com código)","Organização de conteúdo","Publicar e compartilhar um link"],
  etapas:[
    { sem:1, titulo:"Conteúdo primeiro", passos:["Escreva um 'Sobre mim' de 5 linhas","Liste cursos e habilidades","Separe 3 trabalhos para mostrar (fotos, prints, PDFs)","Escolha 2 cores e 1 fonte"] },
    { sem:2, titulo:"Montar a estrutura", passos:["Crie as seções: Início, Sobre, Trabalhos, Contato","Com código: crie index.html com header, main, section e footer","Coloque os textos nos lugares"] },
    { sem:3, titulo:"Deixar bonito", passos:["Aplique as cores e a fonte (CSS ou tema do Google Sites)","Teste no celular: tudo cabe na tela?","Comprima as imagens para o site ficar rápido"] },
    { sem:4, titulo:"Publicar", passos:["Publique (Google Sites → Publicar; ou GitHub Pages)","Peça para 2 pessoas abrirem e darem opinião","Coloque o link no seu currículo e Instagram"] }
  ],
  dicas:["Não coloque endereço nem documentos pessoais no site","Menos é mais: textos curtos","Verifique os links de contato"],
  checklist:["4 seções prontas","Funciona no celular","Imagens leves","Site publicado","Link no currículo"],
  avaliacao:["Site no ar e funcionando","Organização das informações","Visual e cores","Funciona no celular"] },

{ id:"dashboard-excel", ico:"📊", tipo:"Planilha", titulo:"Painel de gastos no Excel (dashboard)", cursos:["Informática"], publico:["adolescentes","adultos"], nivel:"Médio", semanas:3,
  resumo:"Crie uma planilha que organiza gastos de uma família ou de um pequeno negócio e mostra tudo em gráficos num painel.",
  objetivo:"Usar o Excel como no mercado de trabalho: tabelas, fórmulas, tabela dinâmica e gráficos.",
  entrega:"Arquivo .xlsx com abas Dados, Resumo e Painel (dashboard) com 3 gráficos e filtros.",
  ferramentas:["Excel (ou Google Planilhas)","Dados de exemplo (pode inventar 3 meses de gastos)"],
  aprende:["Formatar como Tabela","SOMA, SOMASE, MÉDIA, PROCV/PROCX","Tabela dinâmica e segmentação","Gráficos e painel"],
  etapas:[
    { sem:1, titulo:"Base de dados", passos:["Crie a aba DADOS com colunas: Data, Categoria, Descrição, Forma de pagamento, Valor","Lance pelo menos 60 linhas (3 meses)","Selecione tudo e use Formatar como Tabela","Crie listas suspensas para Categoria (Validação de dados)"] },
    { sem:2, titulo:"Cálculos", passos:["Na aba RESUMO, use SOMASE para o total por categoria","Calcule total do mês, média por dia e maior gasto","Crie uma tabela dinâmica por mês e categoria"] },
    { sem:2, titulo:"Gráficos", passos:["Gráfico de pizza: gastos por categoria","Gráfico de colunas: gastos por mês","Gráfico de linha: evolução diária"] },
    { sem:3, titulo:"Painel final", passos:["Na aba PAINEL, organize os gráficos e cartões (Total, Média, Maior gasto)","Insira Segmentação de dados para filtrar por mês","Esconda as linhas de grade e alinhe tudo","Escreva 3 conclusões: onde se gasta mais?"] }
  ],
  dicas:["Uma informação por coluna","Use cores iguais nos gráficos","Proteja as células de fórmula"],
  checklist:["60+ linhas lançadas","Fórmulas sem erro","Tabela dinâmica","3 gráficos","Painel com filtro","3 conclusões escritas"],
  avaliacao:["Fórmulas corretas","Painel organizado","Uso de tabela dinâmica","Conclusões"] },

{ id:"golpes-60", ico:"🛡️", tipo:"Apresentação + Evento", titulo:"Celular sem golpe: oficina para a terceira idade", cursos:["Informática"], publico:["adolescentes","adultos"], nivel:"Fácil", semanas:3,
  resumo:"Prepare uma apresentação de slides e uma oficina para ensinar pessoas 60+ a se proteger de golpes no WhatsApp, Pix e ligações.",
  objetivo:"Usar o que você sabe de tecnologia para ajudar a comunidade (e treinar falar em público).",
  entrega:"Slides (10 a 12), uma cartilha de 1 página para imprimir e uma oficina realizada com fotos (com autorização).",
  ferramentas:["PowerPoint ou Canva","Impressora para a cartilha","Celular para demonstrar"],
  aprende:["Segurança digital","Montar apresentação clara","Falar em público","Organizar um evento"],
  etapas:[
    { sem:1, titulo:"Pesquisa", passos:["Liste os 5 golpes mais comuns (falso parente no WhatsApp, Pix falso, link de entrega, falso banco, clonagem de WhatsApp)","Para cada golpe: como funciona e como se proteger","Entreviste 2 pessoas 60+: o que elas têm medo ou dúvida?"] },
    { sem:2, titulo:"Slides e cartilha", passos:["1 slide por golpe com imagem grande e letra grande (28+)","Slide final: 'Desconfie, pare, ligue para alguém de confiança'","Cartilha de 1 página com as 5 regras de ouro","Ensine a ativar a verificação em duas etapas do WhatsApp"] },
    { sem:3, titulo:"Oficina", passos:["Combine data e horário com a escola","Ensaie a apresentação 2 vezes (máximo 30 minutos)","No dia: apresente, tire dúvidas e entregue a cartilha","Peça autorização antes de fotografar"] }
  ],
  dicas:["Fale devagar e sem termos técnicos","Use exemplos reais (sem expor ninguém)","Deixe tempo para perguntas"],
  checklist:["5 golpes explicados","Slides com letra grande","Cartilha impressa","Oficina realizada","Fotos autorizadas"],
  avaliacao:["Conteúdo correto","Clareza para o público 60+","Material visual","Realização da oficina"] },

{ id:"montagem-pc", ico:"🔧", tipo:"Vídeo + Guia", titulo:"Guia ilustrado: montando um PC passo a passo", cursos:["Hardware"], publico:["adolescentes","adultos"], nivel:"Médio", semanas:3,
  resumo:"Monte (ou desmonte e remonte) um computador do laboratório registrando tudo em fotos e vídeo para criar um guia para os próximos alunos.",
  objetivo:"Fixar a função de cada peça e a ordem correta de montagem, com segurança.",
  entrega:"Guia em PDF/slides com fotos de cada passo + vídeo de 2 a 4 minutos.",
  ferramentas:["Computador do laboratório (com o professor)","Chave Philips, pulseira antiestática, pasta térmica","Celular para fotos/vídeo","CapCut para editar"],
  aprende:["Placa-mãe, processador, memória, fonte, armazenamento","Ordem de montagem e cuidados","Teste de POST e BIOS","Comunicação técnica"],
  etapas:[
    { sem:1, titulo:"Planejar e segurança", passos:["Liste as peças e a função de cada uma","Anote as regras de segurança (desligar da tomada, descarregar estática)","Escreva o roteiro: quais passos vão virar foto/vídeo"] },
    { sem:2, titulo:"Montagem registrada", passos:["Processador e cooler (com pasta térmica) na placa-mãe","Memória RAM nos slots certos","Placa-mãe no gabinete, fonte e cabos (24 pinos e 4/8 pinos)","SSD/HD e cabos do painel frontal","Foto de cada passo com boa luz"] },
    { sem:2, titulo:"Teste", passos:["Ligue e entre na BIOS: confira processador, memória e disco","Registre o que fazer se não ligar (checklist de defeitos)"] },
    { sem:3, titulo:"Guia e vídeo", passos:["Monte o guia: 1 página por passo, foto + explicação curta","Edite o vídeo com legendas e música baixa","Apresente para a turma"] }
  ],
  dicas:["Nunca force uma peça: ela tem posição certa","Organize os parafusos em potinhos","Fotografe de cima e com fundo limpo"],
  checklist:["Lista de peças","Fotos de todos os passos","PC ligou e entrou na BIOS","Guia pronto","Vídeo editado"],
  avaliacao:["Montagem correta e segura","Qualidade do guia","Vídeo explicativo","Domínio do conteúdo"] },

{ id:"clinica-pc", ico:"🧰", tipo:"Evento", titulo:"Clínica do PC: manutenção preventiva para a comunidade", cursos:["Hardware","Informática"], publico:["adolescentes","adultos"], nivel:"Desafio", semanas:4,
  resumo:"Organize com a turma um dia de limpeza, diagnóstico e dicas para computadores e notebooks de alunos e familiares.",
  objetivo:"Aplicar manutenção preventiva de verdade, atender pessoas e trabalhar em equipe.",
  entrega:"Evento realizado + ficha de atendimento de cada máquina + relatório final com fotos.",
  ferramentas:["Kit: chaves, pincel, ar comprimido, álcool isopropílico, pulseira antiestática","Ficha de atendimento impressa","Pendrive com antivírus/ferramentas de diagnóstico"],
  aprende:["Limpeza e diagnóstico","Atendimento ao cliente","Organização de evento","Relatório técnico"],
  etapas:[
    { sem:1, titulo:"Organizar", passos:["Defina data, local e quantas máquinas a turma consegue atender","Divida funções: recepção, limpeza, software, registro","Crie a ficha: dono, problema relatado, o que foi feito, termo de responsabilidade"] },
    { sem:2, titulo:"Divulgar e preparar", passos:["Faça um post para o Instagram da escola (peça ajuda ao Design)","Abra as inscrições com horário marcado","Teste todas as ferramentas e monte o kit"] },
    { sem:3, titulo:"Dia da clínica", passos:["Recepção: preencher a ficha com o dono","Limpeza física e verificação de temperatura","Verificação de disco, atualizações e programas suspeitos","Entregar com dicas de cuidados"] },
    { sem:4, titulo:"Relatório", passos:["Conte quantas máquinas foram atendidas e os problemas mais comuns","Monte o relatório com fotos (autorizadas)","Apresente os resultados para a escola"] }
  ],
  dicas:["Faça backup antes de mexer em programas (com autorização)","Nunca abra notebook sem o professor","Anote tudo na ficha"],
  checklist:["Ficha de atendimento pronta","Kit testado","Divulgação feita","Evento realizado","Relatório entregue"],
  avaliacao:["Organização","Qualidade técnica","Atendimento","Relatório"] },

{ id:"campanha-instagram", ico:"🎨", tipo:"Banner", titulo:"Campanha de posts para o Instagram da escola", cursos:["Design Gráfico"], publico:["adolescentes","adultos"], nivel:"Médio", semanas:3,
  resumo:"Crie uma campanha com 3 posts e 1 story para divulgar um curso ou evento da MicroWay, seguindo a identidade visual da escola.",
  objetivo:"Trabalhar como designer de verdade: briefing, rascunhos, criação, ajustes e entrega.",
  entrega:"3 posts (1080x1350) + 1 story (1080x1920) em PNG + uma página explicando suas escolhas.",
  ferramentas:["Canva, Photoshop, Illustrator ou CorelDRAW","Logo e cores da escola (pedir à secretaria)","Fotos próprias ou de bancos grátis"],
  aprende:["Briefing e público-alvo","Tipografia, cores e hierarquia","Formatos de redes sociais","Apresentar e defender um trabalho"],
  etapas:[
    { sem:1, titulo:"Briefing", passos:["Escolha o que divulgar (um curso, o campeonato, o banco de projetos)","Defina: público, mensagem principal e chamada (ex.: 'Matricule-se')","Faça 3 rascunhos rápidos no papel"] },
    { sem:2, titulo:"Criação", passos:["Monte os 3 posts mantendo as mesmas cores e fontes","Título grande, pouco texto, logo pequeno no canto","Crie o story com botão de ação","Confira ortografia"] },
    { sem:3, titulo:"Ajustes e entrega", passos:["Mostre ao professor e faça os ajustes","Exporte em PNG na resolução certa","Escreva 1 página: por que escolheu essas cores, fontes e imagens"] }
  ],
  dicas:["Teste a arte no celular: dá para ler?","Contraste forte entre texto e fundo","Não use imagens com marca d'água"],
  checklist:["Briefing escrito","3 posts + 1 story","Tamanhos corretos","Revisão de texto","Página de explicação"],
  avaliacao:["Comunicação da mensagem","Consistência visual","Técnica","Apresentação"] },

{ id:"mascote", ico:"🐲", tipo:"Ilustração", titulo:"Crie o mascote da turma + figurinhas", cursos:["Design Gráfico"], publico:["criancas","adolescentes"], nivel:"Fácil", semanas:2,
  resumo:"Invente um personagem original para representar a turma e transforme em figurinhas para o WhatsApp.",
  objetivo:"Aprender criação de personagem, formas e cores, e exportar imagens com fundo transparente.",
  entrega:"Mascote em 3 expressões (feliz, surpreso, comemorando) em PNG transparente + pacote de figurinhas.",
  ferramentas:["Papel e lápis","Canva, Illustrator, CorelDRAW ou Inkscape (grátis)","App de figurinhas do celular"],
  aprende:["Criação de personagem","Vetor e formas simples","Paleta de cores","PNG com fundo transparente"],
  etapas:[
    { sem:1, titulo:"Ideia e rascunho", passos:["Escolha um animal ou objeto que combine com a turma","Desenhe 5 versões rápidas e escolha a melhor","Defina 3 cores principais"] },
    { sem:1, titulo:"Vetorizar", passos:["Recrie o desenho com formas (círculos, retângulos) no programa","Contorno grosso e cores chapadas","Dê um nome ao mascote"] },
    { sem:2, titulo:"Expressões e figurinhas", passos:["Crie 3 expressões mudando olhos e boca","Exporte em PNG transparente 512x512","Monte o pacote de figurinhas e teste no WhatsApp"] }
  ],
  dicas:["Personagem simples é mais fácil de reconhecer","Não copie personagens famosos: crie o seu","Use as cores da escola"],
  checklist:["Rascunhos","Mascote vetorizado","3 expressões","PNGs transparentes","Figurinhas testadas"],
  avaliacao:["Originalidade","Traço e cores","Expressões","Arquivos corretos"] },

{ id:"quarto-3d", ico:"🏠", tipo:"Modelo 3D", titulo:"Quarto dos sonhos em 3D no SketchUp", cursos:["SketchUp"], publico:["criancas","adolescentes","adultos"], nivel:"Fácil", semanas:3,
  resumo:"Modele em 3D um quarto (ou um ambiente da escola) com medidas reais, móveis, cores e um painel ripado, e apresente imagens do projeto.",
  objetivo:"Aprender modelagem 3D com medidas, componentes e materiais.",
  entrega:"Arquivo .skp + 4 imagens exportadas (2 perspectivas, 1 vista de cima, 1 detalhe).",
  ferramentas:["SketchUp for Web (grátis) ou SketchUp da escola","Trena para medir o ambiente","3D Warehouse para móveis prontos"],
  aprende:["Linha, Retângulo, Empurrar/Puxar","Medidas e escala real","Componentes e materiais","Cenas e exportação de imagens"],
  etapas:[
    { sem:1, titulo:"Medir e desenhar a base", passos:["Meça o ambiente (comprimento, largura, altura, porta e janela)","Desenhe o piso com as medidas exatas e levante as paredes (2,80 m)","Abra a porta e a janela com Empurrar/Puxar"] },
    { sem:2, titulo:"Móveis e materiais", passos:["Modele a cama e a mesa com formas simples (ou baixe do 3D Warehouse)","Crie um painel ripado: 1 ripa, transforme em componente e copie com distância igual","Aplique cores e materiais no piso, paredes e móveis"] },
    { sem:3, titulo:"Apresentar", passos:["Crie 4 cenas (vistas) diferentes","Exporte as imagens em boa resolução","Monte uma prancha com as imagens e o nome do projeto"] }
  ],
  dicas:["Sempre digite a medida depois de cada comando","Agrupe cada objeto para não 'grudar'","Salve várias versões"],
  checklist:["Medidas reais","Porta e janela","Painel ripado","Materiais aplicados","4 imagens exportadas"],
  avaliacao:["Medidas corretas","Organização (grupos/componentes)","Acabamento visual","Apresentação"] },

{ id:"planta-autocad", ico:"📐", tipo:"Desenho técnico", titulo:"Planta baixa da minha casa no AutoCAD", cursos:["AutoCAD"], publico:["adolescentes","adultos"], nivel:"Médio", semanas:4,
  resumo:"Meça a sua casa (ou a sala de aula), desenhe a planta baixa com paredes, portas, janelas e cotas e imprima em PDF na escala 1:50.",
  objetivo:"Fazer um desenho técnico completo, do levantamento à folha pronta para impressão.",
  entrega:"Arquivo .dwg + PDF da folha A3 com carimbo, cotas, nomes dos ambientes e áreas.",
  ferramentas:["AutoCAD (licença da escola ou estudantil)","Trena e prancheta para o croqui","Modelo de carimbo (pedir ao professor)"],
  aprende:["LINE, OFFSET, TRIM, layers","Blocos de portas e janelas","Cotas e textos","Layout, escala e plotagem em PDF"],
  etapas:[
    { sem:1, titulo:"Levantamento", passos:["Desenhe um croqui à mão de cada ambiente","Meça paredes, portas, janelas e espessura das paredes","Anote tudo no croqui"] },
    { sem:2, titulo:"Paredes e aberturas", passos:["Crie layers: PAREDES, PORTAS, JANELAS, COTAS, TEXTOS","Desenhe as paredes com LINE e OFFSET (15 cm)","Abra vãos com TRIM e insira blocos de porta e janela"] },
    { sem:3, titulo:"Cotas e textos", passos:["Coloque cotas externas e internas","Escreva o nome e a área (m²) de cada ambiente","Confira medidas com o croqui"] },
    { sem:4, titulo:"Folha e PDF", passos:["Monte o layout A3 com carimbo (nome, curso, data, escala)","Configure a viewport na escala 1:50","Plote em PDF e confira a impressão"] }
  ],
  dicas:["Desenhe sempre em metros ou centímetros, sem misturar","Use OSNAP para ligar as linhas","Salve com frequência (Ctrl+S)"],
  checklist:["Croqui com medidas","Layers organizados","Portas e janelas","Cotas e áreas","PDF em escala 1:50"],
  avaliacao:["Precisão das medidas","Organização em layers","Apresentação da folha","Normas de desenho"] },

{ id:"reels-microway", ico:"🎬", tipo:"Vídeo", titulo:"Reels 'Um dia na MicroWay'", cursos:["Edição de Vídeo"], publico:["adolescentes","adultos"], nivel:"Fácil", semanas:2,
  resumo:"Grave e edite um vídeo vertical de 30 a 60 segundos mostrando a rotina da escola, com cortes no ritmo da música e legendas.",
  objetivo:"Praticar roteiro, gravação com celular e edição para redes sociais.",
  entrega:"Vídeo vertical 1080x1920 (MP4) de até 60 s + roteiro de cenas.",
  ferramentas:["Celular","CapCut (grátis) ou Premiere","Música sem direitos autorais (biblioteca do CapCut/YouTube)"],
  aprende:["Roteiro e storyboard","Enquadramento e luz","Cortes, transições e legendas","Exportar para redes sociais"],
  etapas:[
    { sem:1, titulo:"Roteiro", passos:["Liste 8 a 10 cenas curtas (chegada, aula, laboratório, sorrisos, logo no final)","Desenhe um storyboard simples","Peça autorização de quem vai aparecer"] },
    { sem:1, titulo:"Gravação", passos:["Grave na vertical, com luz de frente","Cada cena com 3 a 5 segundos, sem tremer (apoie o celular)","Grave cada cena 2 vezes"] },
    { sem:2, titulo:"Edição", passos:["Importe no CapCut e corte no ritmo da música","Adicione legendas automáticas e revise","Coloque o logo e a chamada no final"] },
    { sem:2, titulo:"Exportar", passos:["Exporte em 1080x1920, 30 fps","Mostre para 2 pessoas e ajuste","Entregue para a escola publicar"] }
  ],
  dicas:["Os 3 primeiros segundos precisam prender a atenção","Áudio baixo atrapalha: use legenda","Menos transições, mais ritmo"],
  checklist:["Roteiro","Autorizações","Cenas gravadas","Legendas revisadas","MP4 1080x1920"],
  avaliacao:["Ritmo e cortes","Qualidade de imagem","Mensagem","Acabamento"] },

{ id:"podcast-ingles", ico:"🎙️", tipo:"Podcast / Vídeo", titulo:"Podcast em inglês: 'My city, Guararapes'", cursos:["Inglês","Edição de Vídeo"], publico:["adolescentes","adultos"], nivel:"Médio", semanas:3,
  resumo:"Grave um episódio curto de podcast (ou vlog) em inglês apresentando a cidade: lugares, comidas e curiosidades.",
  objetivo:"Falar inglês com confiança sobre um tema real e aprender produção de áudio.",
  entrega:"Episódio de 3 a 5 minutos (MP3 ou MP4) + roteiro em inglês corrigido.",
  ferramentas:["Celular ou microfone","Audacity (grátis) ou CapCut","Fones de ouvido"],
  aprende:["Vocabulário de cidade e descrição","Fluência e pronúncia","Roteiro de podcast","Edição de áudio"],
  etapas:[
    { sem:1, titulo:"Roteiro", passos:["Divida em: abertura, 3 lugares, 1 comida típica, encerramento","Escreva o texto em inglês com frases curtas","Revise com o professor e treine em voz alta"] },
    { sem:2, titulo:"Gravação", passos:["Grave em lugar silencioso (um armário com roupas abafa o eco!)","Grave por partes, sem medo de repetir","Se for vlog, grave imagens dos lugares"] },
    { sem:3, titulo:"Edição e publicação", passos:["Corte erros e pausas longas","Coloque vinheta de abertura e música baixa","Exporte e apresente para a turma"] }
  ],
  dicas:["Fale sorrindo: a voz fica mais simpática","Use frases que você domina","Faça perguntas ao ouvinte (Have you ever…?)"],
  checklist:["Roteiro corrigido","Áudio limpo","Vinheta","3 a 5 minutos","Arquivo exportado"],
  avaliacao:["Inglês e pronúncia","Conteúdo","Qualidade do áudio","Criatividade"] },

{ id:"portfolio-barbeiro", ico:"💈", tipo:"Fotos + Post", titulo:"Portfólio de cortes: antes e depois", cursos:["Barbeiro","Design Gráfico"], publico:["adolescentes","adultos"], nivel:"Fácil", semanas:3,
  resumo:"Registre 5 cortes feitos por você com fotos padronizadas de antes e depois e monte um portfólio e posts para o Instagram.",
  objetivo:"Mostrar seu trabalho de forma profissional para conquistar clientes.",
  entrega:"5 comparativos antes/depois + 3 posts + 1 PDF de portfólio com seu nome e contato.",
  ferramentas:["Celular com câmera","Fundo neutro e boa luz (janela ou ring light)","Canva para montar os posts","Termo de autorização de imagem do cliente"],
  aprende:["Fotografia de produto/serviço","Padronização visual","Marketing pessoal","Atendimento e autorização de imagem"],
  etapas:[
    { sem:1, titulo:"Preparar o 'estúdio'", passos:["Escolha um canto com fundo liso e luz de frente","Marque no chão onde o cliente senta e onde você fica","Prepare o termo de autorização de uso de imagem"] },
    { sem:2, titulo:"Fotografar os cortes", passos:["Antes: frente, lado e costas, sempre do mesmo lugar","Depois: as mesmas 3 fotos, com o cabelo finalizado","Anote o nome do corte e as técnicas usadas"] },
    { sem:3, titulo:"Montar portfólio e posts", passos:["No Canva, monte comparativos lado a lado","Crie 3 posts com legenda explicando o corte","Monte o PDF de portfólio com capa, 5 cortes e contato"] }
  ],
  dicas:["Mesma luz e mesmo ângulo em todas as fotos","Não exagere em filtros","Peça para o cliente marcar você"],
  checklist:["Termos de autorização assinados","5 antes/depois","3 posts","PDF de portfólio","Legendas revisadas"],
  avaliacao:["Qualidade dos cortes","Padronização das fotos","Apresentação","Profissionalismo"] }
];

const CURSOS = ["Informática","Inglês","Hardware","Design Gráfico","SketchUp","AutoCAD","Edição de Vídeo","Barbeiro"];
const PUBLICO = { criancas:"👧 Crianças", adolescentes:"🧑 Adolescentes", adultos:"🧔 Adultos" };
const $ = id => document.getElementById(id);
const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
const limpaN = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, n);
let filtroPub = "todos", filtroCurso = "todos";

/* ── lista de cards ── */
function montar(){
  const grid = $("bancoGrid"); if (!grid) return;
  grid.replaceChildren();
  const lista = BANCO.filter(p => (filtroPub === "todos" || p.publico.includes(filtroPub)) && (filtroCurso === "todos" || p.cursos.includes(filtroCurso)));
  if (!lista.length) { const v = el("p", "Ainda não temos projeto com esse filtro. Que tal enviar a sua ideia logo abaixo? 💡", "banco-vazio"); grid.append(v); }
  lista.forEach(p => {
    const c = el("article", null, "banco-card");
    const topo = el("div", null, "banco-topo"); topo.append(el("span", p.ico, "banco-ico"), el("span", p.tipo, "proj-tag"));
    const chips = el("div", null, "banco-chips");
    p.cursos.forEach(x => chips.append(el("span", x, "bc-curso")));
    chips.append(el("span", "⏱ " + p.semanas + " semanas"), el("span", "📶 " + p.nivel));
    const pub = el("div", p.publico.map(x => PUBLICO[x]).join(" · "), "banco-pub");
    const b = el("button", "Ver projeto e participar →", "banco-btn"); b.type = "button";
    b.addEventListener("click", () => abrir(p));
    c.append(topo, el("h4", p.titulo), el("p", p.resumo), chips, pub, b);
    grid.append(c);
  });
}
function filtros(){
  const fp = $("bancoPub"), fc = $("bancoCurso"); if (!fp || !fc) return;
  [["todos", "✨ Todos"], ...Object.entries(PUBLICO)].forEach(([k, v]) => {
    const b = el("button", v); b.type = "button"; b.dataset.p = k; if (k === "todos") b.className = "ativo";
    b.addEventListener("click", () => { filtroPub = k; fp.querySelectorAll("button").forEach(x => x.classList.toggle("ativo", x === b)); montar(); });
    fp.append(b);
  });
  fc.append(new Option("Todos os cursos", "todos")); CURSOS.forEach(c => fc.append(new Option(c, c)));
  fc.addEventListener("change", () => { filtroCurso = fc.value; montar(); });
}

/* ── janela do projeto + inscrição ── */
let atual = null, ultimoDados = null, voltarFoco = null;
function lista(titulo, itens, numerada){
  const s = el("section", null, "bm-sec"); s.append(el("h5", titulo));
  const ul = el(numerada ? "ol" : "ul"); itens.forEach(i => ul.append(el("li", i))); s.append(ul); return s;
}
function abrir(p){
  atual = p; voltarFoco = document.activeElement;
  const m = $("bancoModal"), corpo = $("bmCorpo");
  $("bmIco").textContent = p.ico; $("bmTipo").textContent = p.tipo + " · " + p.nivel + " · " + p.semanas + " semanas";
  $("bmTitulo").textContent = p.titulo;
  corpo.replaceChildren();
  corpo.append(el("p", p.resumo, "bm-resumo"));
  const info = el("div", null, "bm-info");
  [["🎯 Objetivo", p.objetivo], ["📦 O que você vai entregar", p.entrega], ["👥 Para quem", p.publico.map(x => PUBLICO[x]).join(", ") + " · Cursos: " + p.cursos.join(", ")]]
    .forEach(([t, v]) => { const d = el("div"); d.append(el("strong", t), el("span", v)); info.append(d); });
  corpo.append(info);
  corpo.append(lista("🧰 Ferramentas e materiais", p.ferramentas), lista("🧠 O que você vai aprender", p.aprende));
  corpo.append(lista("🗺️ As etapas (o passo a passo completo vem no PDF)", p.etapas.map(e => "Semana " + e.sem + " – " + e.titulo), true));
  $("bmForm").reset(); $("bmErr").textContent = ""; $("bmOk").hidden = true; $("bmForm").hidden = false;
  $("bm_inicio").value = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $("bmColegasBox").hidden = true;
  const sel = $("bm_curso"); if (p.cursos.length && [...sel.options].some(o => o.value === p.cursos[0])) sel.value = p.cursos[0];
  m.hidden = false; document.body.classList.add("bm-aberto");
  m.querySelector(".bm-caixa").scrollTop = 0;
  $("bmFechar").focus();
  try { history.replaceState(null, "", "#projeto-" + p.id); } catch {}
}
function fechar(){
  const m = $("bancoModal"); if (!m || m.hidden) return;
  m.hidden = true; document.body.classList.remove("bm-aberto");
  try { history.replaceState(null, "", location.pathname + location.search + "#banco-ideias"); } catch {}
  if (voltarFoco && voltarFoco.focus) voltarFoco.focus();
}

function semServidor(){ return location.protocol === "file:" || window.MW_SEM_SERVIDOR === true; }
async function inscrever(ev){
  ev.preventDefault();
  const err = $("bmErr"), nome = $("bm_nome"), curso = $("bm_curso"), tel = $("bm_tel"), li = $("bm_li");
  err.textContent = "";
  [nome, curso, tel].forEach(x => x.classList.remove("invalid"));
  if (limpaN(nome.value, 60).length < 3) { nome.classList.add("invalid"); err.textContent = "⚠️ Escreva o seu nome completo."; nome.focus(); return; }
  if (!curso.value) { curso.classList.add("invalid"); err.textContent = "⚠️ Escolha o curso que você faz."; curso.focus(); return; }
  const modo = (document.querySelector('input[name="bm_modo"]:checked') || {}).value || "sozinho";
  const colegas = limpaN($("bm_colegas").value, 200);
  if (modo !== "sozinho" && !colegas) { $("bm_colegas").classList.add("invalid"); err.textContent = "⚠️ Escreva o nome dos colegas da sua equipe."; $("bm_colegas").focus(); return; }
  const fone = tel.value.replace(/\D/g, "");
  if (fone && (fone.length < 10 || fone.length > 13)) { tel.classList.add("invalid"); err.textContent = "⚠️ Confira o WhatsApp: DDD + número (ou deixe em branco)."; tel.focus(); return; }
  if (!li.checked) { err.textContent = "⚠️ Marque que você leu o projeto e quer participar."; li.focus(); return; }
  const d = { projeto: atual.id, titulo: atual.titulo, nome: limpaN(nome.value, 60), curso: limpaN(curso.value, 60), turma: limpaN($("bm_turma").value, 60),
              modo, colegas: modo === "sozinho" ? "" : colegas, contato: fone, inicio: /^\d{4}-\d{2}-\d{2}$/.test($("bm_inicio").value) ? $("bm_inicio").value : new Date().toISOString().slice(0, 10) };
  ultimoDados = d;
  const btn = $("bmBtn"); btn.disabled = true; btn.textContent = "Inscrevendo…";
  let registrado = false;
  if (!semServidor()) {
    try {
      const r = await fetch("/api/candidatura", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "X-MW": "1" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => null);
      if (j && j.ok === true) registrado = true;
      else if (j && j.erro && r.status !== 404) { err.textContent = "⚠️ " + j.erro; btn.disabled = false; btn.textContent = "✅ Quero participar e receber o PDF"; return; }
    } catch {}
  }
  btn.disabled = false; btn.textContent = "✅ Quero participar e receber o PDF";
  $("bmForm").hidden = true;
  const ok = $("bmOk"); ok.hidden = false;
  $("bmOkTxt").textContent = registrado ? "Sua inscrição chegou para a escola. Agora baixe o PDF com o passo a passo e comece!" : "Agora baixe o PDF com o passo a passo e avise a escola pelo WhatsApp para confirmar sua participação.";
  const wa = $("bmWa");
  wa.hidden = registrado;
  if (!registrado && typeof waLink === "function") wa.href = waLink("🚀 *Quero participar de um projeto!*\n\n📌 *Projeto:* " + d.titulo + "\n👤 *Nome:* " + d.nome + "\n📚 *Curso:* " + d.curso + (d.turma ? "\n🏫 *Turma:* " + d.turma : "") +
     "\n👥 *Participação:* " + d.modo + (d.colegas ? " (" + d.colegas + ")" : "") + "\n📅 *Início:* " + d.inicio.split("-").reverse().join("/") + "\n\n_Enviado pelo Banco de Ideias do site._");
  ok.scrollIntoView({ block: "nearest" });
  baixarPdf();
}

/* ── PDF: o esqueleto do projeto, todo mastigado ── */
const pdfTxt = s => String(s || "").replace(/[→⇒]/g, "->").replace(/[^\x20-\x7E\xA0-\xFF–—‘’“”•…]/g, "").trim();
const dataBR = d => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
async function logoDataURL(){
  try {
    const img = document.querySelector("header img, .logo img, img[alt*='MicroWay']"); if (!img) return null;
    if (img.src.startsWith("data:image/png")) return img.src;
    const r = await fetch(img.src); const b = await r.blob();
    return await new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => ok(null); f.readAsDataURL(b); });
  } catch { return null; }
}
async function baixarPdf(){
  const p = atual, d = ultimoDados; if (!p || !d) return;
  let lib;
  try { lib = await carregarJsPDF(); } catch { if (typeof toast === "function") toast("Não deu para gerar o PDF neste navegador. Tente pelo Chrome.", 5000); return; }
  const doc = new lib.jsPDF({ unit: "mm", format: "a4" });
  const M = 16, W = 210 - M * 2, AZUL = [10, 26, 110], VERM = [208, 0, 0], CINZA = [90, 90, 90];
  let y = 0;
  const inicio = new Date(d.inicio + "T12:00:00"), fim = new Date(inicio.getTime() + (p.semanas * 7 - 1) * 864e5);
  const semIni = s => new Date(inicio.getTime() + (s - 1) * 7 * 864e5), semFim = s => new Date(inicio.getTime() + ((s - 1) * 7 + 6) * 864e5);
  const quebra = h => { if (y + h > 280) { doc.addPage(); y = 18; } };
  const texto = (t, tam = 10.5, cor = [30, 30, 30], estilo = "normal", x = M, larg = W, ent = 5) => {
    doc.setFont("helvetica", estilo); doc.setFontSize(tam); doc.setTextColor(...cor);
    doc.splitTextToSize(pdfTxt(t), larg).forEach(l => { quebra(ent); doc.text(l, x, y); y += ent; });
  };
  let nSec = 0;
  const secao = t => { quebra(16); y += 3; nSec++; doc.setFillColor(...VERM); doc.rect(M, y - 4.2, 1.6, 5.6, "F");
    doc.setFont("helvetica", "bold"); doc.setFontSize(12.5); doc.setTextColor(...AZUL); doc.text(nSec + ". " + pdfTxt(t).toUpperCase(), M + 4, y); y += 2.5;
    doc.setDrawColor(225, 225, 225); doc.setLineWidth(.3); doc.line(M, y, M + W, y); y += 5.5; };
  const caixa = (x, yy) => { doc.setDrawColor(...AZUL); doc.setLineWidth(.35); doc.rect(x, yy - 3.3, 3.6, 3.6); };
  const marcadores = (itens, check) => itens.forEach(i => {
    const linhas = doc.splitTextToSize(pdfTxt(i), W - 8); quebra(linhas.length * 5 + 1.5);
    if (check) caixa(M + 1, y); else { doc.setFillColor(...VERM); doc.circle(M + 2, y - 1.2, .8, "F"); }
    doc.setFont("helvetica", "normal"); doc.setFontSize(10.5); doc.setTextColor(30, 30, 30);
    linhas.forEach(l => { doc.text(l, M + 7, y); y += 5; }); y += 1.2;
  });

  // ── capa ──
  doc.setFillColor(...AZUL); doc.rect(0, 0, 210, 44, "F");
  doc.setFillColor(...VERM); doc.rect(0, 44, 210, 2.2, "F");
  const logo = await logoDataURL();
  if (logo) { try { doc.setFillColor(255, 255, 255); doc.roundedRect(M, 9, 46, 13, 2, 2, "F"); doc.addImage(logo, "PNG", M + 2, 10.5, 42, 10); } catch {} }
  doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(170, 200, 255); doc.text("PROJETO DOS ALUNOS · MICROWAY GUARARAPES", M, 30);
  doc.setFontSize(19); doc.setTextColor(255, 255, 255);
  doc.splitTextToSize(pdfTxt(p.titulo), W).slice(0, 2).forEach((l, k) => doc.text(l, M, 38 + k * 7 - (doc.splitTextToSize(pdfTxt(p.titulo), W).length > 1 ? 4 : 0)));
  y = 56;
  // ficha do participante
  const ficha = [["Participante", d.nome], ["Curso", d.curso], ["Turma / horário", d.turma || "_______________________"], ["Equipe", d.modo === "sozinho" ? "Individual" : (d.modo === "dupla" ? "Dupla" : "Grupo") + ": " + d.colegas],
                 ["Tipo de projeto", p.tipo], ["Nível", p.nivel], ["Início", dataBR(inicio)], ["Entrega prevista", dataBR(fim) + " (" + p.semanas + " semanas)"]];
  doc.setFillColor(245, 247, 255); doc.setDrawColor(210, 216, 240); doc.roundedRect(M, y - 6, W, ficha.length * 6.4 + 6, 2, 2, "FD");
  ficha.forEach(([k, v]) => { doc.setFont("helvetica", "bold"); doc.setFontSize(9.5); doc.setTextColor(...CINZA); doc.text(pdfTxt(k).toUpperCase(), M + 5, y);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10.5); doc.setTextColor(20, 20, 20); doc.text(doc.splitTextToSize(pdfTxt(v), W - 55)[0], M + 50, y); y += 6.4; });
  y += 6;
  texto("Este é o esqueleto do seu projeto: tudo o que você precisa fazer, na ordem certa e com datas. Vá marcando os quadradinhos conforme for terminando cada passo. Qualquer dúvida, fale com o professor.", 10, CINZA, "italic");
  y += 2;

  secao("Sobre o projeto"); texto(p.resumo); y += 1.5; texto("Objetivo: " + p.objetivo, 10.5, [30, 30, 30]);
  secao("O que você vai entregar"); texto(p.entrega);
  secao("Ferramentas e materiais"); marcadores(p.ferramentas, true);
  secao("O que você vai aprender"); marcadores(p.aprende);

  // cronograma
  secao("Cronograma");
  const col = [M, M + 24, M + 72];
  quebra(10); doc.setFillColor(...AZUL); doc.rect(M, y - 4.5, W, 7, "F");
  doc.setFont("helvetica", "bold"); doc.setFontSize(9.5); doc.setTextColor(255, 255, 255);
  doc.text("SEMANA", col[0] + 2, y); doc.text("DATAS", col[1] + 2, y); doc.text("O QUE FAZER", col[2] + 2, y); y += 7;
  for (let s = 1; s <= p.semanas; s++) {
    const et = p.etapas.filter(e => e.sem === s).map(e => e.titulo).join(" + ") || "Revisão e ajustes";
    const linhas = doc.splitTextToSize(pdfTxt(et), W - 76); quebra(linhas.length * 5 + 3);
    if (s % 2) { doc.setFillColor(246, 246, 250); doc.rect(M, y - 4.3, W, linhas.length * 5 + 2, "F"); }
    doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(...AZUL); doc.text("Semana " + s, col[0] + 2, y);
    doc.setFont("helvetica", "normal"); doc.setTextColor(30, 30, 30); doc.text(dataBR(semIni(s)).slice(0, 5) + " a " + dataBR(semFim(s)).slice(0, 5), col[1] + 2, y);
    linhas.forEach((l, k) => doc.text(l, col[2] + 2, y + k * 5)); y += linhas.length * 5 + 2.5;
  }

  // passo a passo
  secao("Passo a passo");
  p.etapas.forEach((e, i) => {
    quebra(18);
    doc.setFillColor(...VERM); doc.roundedRect(M, y - 4.6, 8, 6.4, 1.2, 1.2, "F");
    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(255, 255, 255); doc.text(String(i + 1), M + 4, y, { align: "center" });
    doc.setTextColor(...AZUL); doc.setFontSize(11.5); doc.text(pdfTxt(e.titulo), M + 11, y);
    doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(...CINZA);
    doc.text("Semana " + e.sem + " · até " + dataBR(semFim(e.sem)), M + W, y, { align: "right" }); y += 6.5;
    marcadores(e.passos, true); y += 2;
  });

  secao("Dicas de ouro"); marcadores(p.dicas);
  secao("Checklist final (antes de entregar)"); marcadores(p.checklist, true);
  secao("Como o projeto será avaliado"); marcadores(p.avaliacao);
  secao("Como entregar");
  marcadores(["Salve o arquivo com o nome: Projeto - " + d.nome + " - " + p.titulo,
              "Envie o arquivo (ou o link) para o professor ou para o WhatsApp da escola: (18) 98820-9627",
              "Apresente para a turma no dia combinado com o professor",
              "Projetos aprovados podem aparecer na área Projetos do site da MicroWay, com o seu nome e curso"]);

  // anotações e assinaturas
  secao("Minhas anotações");
  for (let i = 0; i < 6; i++) { quebra(9); doc.setDrawColor(200, 200, 200); doc.line(M, y + 2, M + W, y + 2); y += 8.5; }
  quebra(26); y += 12; doc.setDrawColor(120, 120, 120);
  doc.line(M, y, M + 75, y); doc.line(M + W - 75, y, M + W, y);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(...CINZA);
  doc.text("Assinatura do aluno", M, y + 4.5); doc.text("Assinatura do professor", M + W - 75, y + 4.5);

  // rodapé
  const n = doc.getNumberOfPages();
  for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(150, 150, 150);
    doc.text(pdfTxt("MicroWay Guararapes · " + p.titulo), M, 290); doc.text("Página " + i + " de " + n, 210 - M, 290, { align: "right" }); }

  const arq = ("Projeto-" + p.id + "-" + d.nome).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) + ".pdf";
  doc.save(arq);
  if (typeof toast === "function") toast("📄 PDF do projeto baixado! Abra e comece pela Semana 1.", 5000);
  return true;
}

/* ── ligações ── */
function iniciar(){
  if (!$("bancoGrid")) return;
  filtros(); montar();
  const sels = [$("bm_curso")]; sels.forEach(s => CURSOS.concat(["Outro"]).forEach(c => s.append(new Option(c, c))));
  $("bmForm").addEventListener("submit", inscrever);
  $("bmFechar").addEventListener("click", fechar);
  $("bmPdf").addEventListener("click", () => baixarPdf());
  $("bancoModal").addEventListener("click", e => { if (e.target.id === "bancoModal") fechar(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fechar(); });
  document.querySelectorAll('input[name="bm_modo"]').forEach(r => r.addEventListener("change", () => { $("bmColegasBox").hidden = r.value === "sozinho" && r.checked; }));
  // link direto: site.com/#projeto-quarto-3d abre o projeto
  const m = location.hash.match(/^#projeto-([a-z0-9-]+)$/); if (m) { const p = BANCO.find(x => x.id === m[1]); if (p) setTimeout(() => abrir(p), 300); }
}
window.MW_BANCO = BANCO;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
