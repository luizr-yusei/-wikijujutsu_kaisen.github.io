

const personagens = [

{
    nome:"Yuji Itadori",
    descricao:"Protagonista e receptáculo de Sukuna.",
    tecnica:"Manipulação de Energia Amaldiçoada, Divergent Fist e Black Flash.",
    dominio:"Ainda não possui.",
    grau:"Grau 1 (nível aproximado).",
    idade:"15 anos",
    altura:"1,73 m",
    historia:"Após engolir um dedo de Sukuna, Yuji entra para a Escola Jujutsu e luta para salvar pessoas enquanto reúne os dedos do Rei das Maldições.",
    imagem:"yuji.jpg"
},

{
    nome:"Megumi Fushiguro",
    descricao:"Usuário da Técnica das Dez Sombras.",
    tecnica:"Dez Sombras.",
    dominio:"Jardim das Sombras Quimérico.",
    grau:"Grau 2",
    idade:"15 anos",
    altura:"1,75 m",
    historia:"Aluno de Gojo e descendente do Clã Zenin. Possui enorme potencial e é um dos principais aliados de Yuji.",
    imagem:"megumi.jpg"
},

{
    nome:"Nobara Kugisaki",
    descricao:"Feiticeira do primeiro ano.",
    tecnica:"Ressonância e Boneca de Palha.",
    dominio:"Não possui.",
    grau:"Grau 3",
    idade:"16 anos",
    altura:"1,60 m",
    historia:"Utiliza martelo e pregos amaldiçoados para derrotar maldições à distância.",
    imagem:"nobara.jpg"
},

{
    nome:"Satoru Gojo",
    descricao:"O feiticeiro mais forte da era moderna.",
    tecnica:"Ilimitado e Seis Olhos.",
    dominio:"Vazio Infinito.",
    grau:"Especial",
    idade:"28 anos",
    altura:"1,90 m",
    historia:"Professor da Escola Jujutsu e considerado o feiticeiro mais poderoso do mundo moderno.",
    imagem:"gojo.jpg"
},

{
    nome:"Ryomen Sukuna",
    descricao:"O Rei das Maldições.",
    tecnica:"Cortes amaldiçoados e técnicas devastadoras.",
    dominio:"Santuário Malevolente.",
    grau:"Especial",
    idade:"Mais de 1000 anos",
    altura:"1,73 m (corpo de Yuji)",
    historia:"Maior ameaça do mundo Jujutsu e antigo feiticeiro transformado em maldição.",
    imagem:"sukuna.jpg"
},

{
    nome:"Yuta Okkotsu",
    descricao:"Feiticeiro especial.",
    tecnica:"Cópia de técnicas através de Rika.",
    dominio:"Amor Verdadeiro Mútuo.",
    grau:"Especial",
    idade:"17 anos",
    altura:"1,75 m",
    historia:"Protagonista do filme Jujutsu Kaisen 0 e um dos feiticeiros mais fortes da atualidade.",
    imagem:"yuta.jpg"
},

{
    nome:"Maki Zenin",
    descricao:"Especialista em armas amaldiçoadas.",
    tecnica:"Restrição Celestial.",
    dominio:"Não possui.",
    grau:"Grau 4 (antes) / nível especial após evolução.",
    idade:"16 anos",
    altura:"1,70 m",
    historia:"Após perder a irmã Mai, desperta um poder semelhante ao de Toji Fushiguro.",
    imagem:"maki.jpg"
},

{
    nome:"Toge Inumaki",
    descricao:"Usuário da Fala Amaldiçoada.",
    tecnica:"Fala Amaldiçoada.",
    dominio:"Não possui.",
    grau:"Semi Grau 1",
    idade:"17 anos",
    altura:"1,64 m",
    historia:"Utiliza palavras para controlar seus inimigos.",
    imagem:"toge.jpg"
},

{
    nome:"Panda",
    descricao:"Cadáver Amaldiçoado independente.",
    tecnica:"Três núcleos de energia.",
    dominio:"Não possui.",
    grau:"Semi Grau 2",
    idade:"Desconhecida",
    altura:"2,00 m",
    historia:"Criado por Masamichi Yaga, possui inteligência própria.",
    imagem:"panda.jpg"
},

{
    nome:"Kento Nanami",
    descricao:"Feiticeiro Grau 1.",
    tecnica:"Proporção 7:3.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"28 anos",
    altura:"1,84 m",
    historia:"Ex-funcionário de escritório que retornou ao mundo Jujutsu para proteger pessoas.",
    imagem:"nanami.jpg"
},

{
    nome:"Aoi Todo",
    descricao:"Feiticeiro da Escola de Kyoto.",
    tecnica:"Boogie Woogie.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"18 anos",
    altura:"1,91 m",
    historia:"Extremamente forte e conhecido por sua personalidade excêntrica.",
    imagem:"todo.jpg"
},

{
    nome:"Choso",
    descricao:"Pintura da Morte.",
    tecnica:"Manipulação de Sangue.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"Mais de 150 anos",
    altura:"1,81 m",
    historia:"Meio humano e meio maldição que passa a proteger Yuji como irmão.",
    imagem:"choso.jpg"
},

{
    nome:"Toji Fushiguro",
    descricao:"Assassino de feiticeiros.",
    tecnica:"Restrição Celestial.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"1,84 m",
    historia:"Pai de Megumi e um dos personagens fisicamente mais fortes da série.",
    imagem:"toji.jpg"
},

{
    nome:"Mahito",
    descricao:"Maldição nascida do ódio humano.",
    tecnica:"Transfiguração Ociosa.",
    dominio:"Autoencarnação da Perfeição.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"1,79 m",
    historia:"Manipula almas humanas e foi um dos principais antagonistas da obra.",
    imagem:"mahito.jpg"
},

{
    nome:"Kenjaku",
    descricao:"Principal vilão por trás dos acontecimentos.",
    tecnica:"Troca de corpos.",
    dominio:"Ventre Profano.",
    grau:"Especial",
    idade:"Mais de 1000 anos",
    altura:"1,81 m",
    historia:"Feiticeiro ancestral que controla o corpo de Suguru Geto.",
    imagem:"kenjaku.jpg"
},

{
    nome:"Kinji Hakari",
    descricao:"Aluno suspenso da Escola Jujutsu.",
    tecnica:"Probabilidade baseada em Pachinko.",
    dominio:"Idle Death Gamble.",
    grau:"Especial (nível equivalente).",
    idade:"18 anos",
    altura:"1,81 m",
    historia:"Extremamente poderoso quando acerta o jackpot de seu domínio, tornando-se praticamente imortal por alguns minutos.",
    imagem:"hakari.jpg"
},

{
    nome:"Kirara Hoshi",
    descricao:"Aliada de Hakari.",
    tecnica:"Love Rendezvous.",
    dominio:"Não possui.",
    grau:"Semi Grau 1",
    idade:"18 anos",
    altura:"1,62 m",
    historia:"Usa uma técnica baseada em estrelas e constelações para impedir aproximações.",
    imagem:"kirara.jpg"
},

{
    nome:"Hiromi Higuruma",
    descricao:"Advogado participante do Jogo do Abate.",
    tecnica:"Julgamento.",
    dominio:"Sentença Fatal.",
    grau:"Grau 1",
    idade:"36 anos",
    altura:"1,84 m",
    historia:"Seu domínio cria um tribunal onde o inimigo é julgado antes do combate.",
    imagem:"higuruma.jpg"
},

{
    nome:"Hajime Kashimo",
    descricao:"Feiticeiro reencarnado do passado.",
    tecnica:"Energia elétrica.",
    dominio:"Não revelado.",
    grau:"Especial",
    idade:"Mais de 400 anos",
    altura:"1,86 m",
    historia:"Participa do Jogo do Abate buscando lutar contra Sukuna.",
    imagem:"kashimo.jpg"
},

{
    nome:"Fumihiko Takaba",
    descricao:"Comediante fracassado.",
    tecnica:"Comedian.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"35 anos",
    altura:"1,78 m",
    historia:"Tudo aquilo que considera engraçado pode se tornar realidade.",
    imagem:"takaba.jpg"
},

{
    nome:"Angel",
    descricao:"Feiticeira reencarnada.",
    tecnica:"Extinção de Técnicas.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"1,65 m",
    historia:"Divide o corpo com Hana Kurusu e possui poderes capazes de anular técnicas amaldiçoadas.",
    imagem:"angel.jpg"
},

{
    nome:"Hana Kurusu",
    descricao:"Hospedeira de Angel.",
    tecnica:"Extinção de Técnicas.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"16 anos",
    altura:"1,62 m",
    historia:"Aliada dos feiticeiros modernos e importante para libertar Gojo.",
    imagem:"hana.jpg"
},

{
    nome:"Jogo",
    descricao:"Maldição do fogo.",
    tecnica:"Manipulação de vulcões.",
    dominio:"Caixão da Montanha de Ferro.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"1,75 m",
    historia:"Uma das maldições especiais mais fortes já vistas.",
    imagem:"jogo.jpg"
},

{
    nome:"Hanami",
    descricao:"Maldição ligada à natureza.",
    tecnica:"Manipulação vegetal.",
    dominio:"Não revelado.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"2,20 m",
    historia:"Desejava eliminar os humanos para proteger a natureza.",
    imagem:"hanami.jpg"
},

{
    nome:"Dagon",
    descricao:"Maldição marinha.",
    tecnica:"Manipulação oceânica.",
    dominio:"Horizonte do Skandha Cativante.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"2,00 m",
    historia:"Evoluiu durante o Incidente de Shibuya e enfrentou vários feiticeiros ao mesmo tempo.",
    imagem:"dagon.jpg"
},

{
    nome:"Uraume",
    descricao:"Servo leal de Sukuna.",
    tecnica:"Manipulação de gelo.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Mais de 1000 anos",
    altura:"1,72 m",
    historia:"Companheiro de Sukuna desde a Era Heian.",
    imagem:"uraume.jpg"
},

{
    nome:"Naoya Zenin",
    descricao:"Membro do Clã Zenin.",
    tecnica:"Projeção.",
    dominio:"Palácio da Projeção Temporal.",
    grau:"Grau 1",
    idade:"27 anos",
    altura:"1,81 m",
    historia:"Após morrer, retorna como espírito amaldiçoado extremamente poderoso.",
    imagem:"naoya.jpg"
},

{
    nome:"Yarozu",
    descricao:"Feiticeira da Era Heian.",
    tecnica:"Construção.",
    dominio:"Esfera Perfeita.",
    grau:"Especial",
    idade:"Mais de 1000 anos",
    altura:"1,68 m",
    historia:"Reencarnou durante o Jogo do Abate e era obcecada por Sukuna.",
    imagem:"yarozu.jpg"
},

{
    nome:"Ryu Ishigori",
    descricao:"Feiticeiro reencarnado.",
    tecnica:"Granite Blast.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Mais de 400 anos",
    altura:"1,82 m",
    historia:"Possui a maior produção de energia amaldiçoada entre os participantes do Jogo do Abate.",
    imagem:"ryu.jpg"
},

{
    nome:"Takako Uro",
    descricao:"Antiga assassina.",
    tecnica:"Manipulação do Céu.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Mais de 400 anos",
    altura:"1,70 m",
    historia:"Consegue distorcer o espaço ao seu redor durante as batalhas.",
    imagem:"uro.jpg"
},

{
    nome:"Reggie Star",
    descricao:"Participante do Jogo do Abate.",
    tecnica:"Recibos Amaldiçoados.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"Desconhecida",
    altura:"1,83 m",
    historia:"Materializa objetos registrados em recibos através de sua técnica.",
    imagem:"reggie.jpg"
},

{
    nome:"Charles Bernard",
    descricao:"Mangaká participante do Jogo do Abate.",
    tecnica:"G Warstaff.",
    dominio:"Não possui.",
    grau:"Grau 2",
    idade:"20 anos",
    altura:"1,74 m",
    historia:"Consegue visualizar o futuro dos adversários ao atacá-los.",
    imagem:"charles.jpg"
},

{
    nome:"Mei Mei",
    descricao:"Feiticeira Grau 1.",
    tecnica:"Manipulação de Corvos.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"31 anos",
    altura:"1,73 m",
    historia:"Especialista em missões perigosas e extremamente habilidosa com sua técnica.",
    imagem:"meimei.jpg"
},

{
    nome:"Ui Ui",
    descricao:"Irmão mais novo de Mei Mei.",
    tecnica:"Teletransporte.",
    dominio:"Não possui.",
    grau:"Grau 2",
    idade:"11 anos",
    altura:"1,45 m",
    historia:"Auxilia Mei Mei em missões utilizando sua técnica de suporte.",
    imagem:"uiui.jpg"
},

{
    nome:"Shoko Ieiri",
    descricao:"Médica da Escola Jujutsu.",
    tecnica:"Técnica Reversa.",
    dominio:"Não possui.",
    grau:"Especialista médica",
    idade:"28 anos",
    altura:"1,68 m",
    historia:"Responsável por curar feiticeiros utilizando energia reversa.",
    imagem:"shoko.jpg"
},

{
    nome:"Utahime Iori",
    descricao:"Professora da Escola de Kyoto.",
    tecnica:"Amplificação de Energia.",
    dominio:"Não mostrado.",
    grau:"Semi Grau 1",
    idade:"31 anos",
    altura:"1,66 m",
    historia:"Professora experiente que auxilia diversos feiticeiros.",
    imagem:"utahime.jpg"
},

{
    nome:"Atsuya Kusakabe",
    descricao:"Feiticeiro Grau 1.",
    tecnica:"Esgrima Amaldiçoada.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"34 anos",
    altura:"1,76 m",
    historia:"Mesmo sem técnica inata é considerado um dos melhores espadachins da Escola Jujutsu.",
    imagem:"kusakabe.jpg"
},

{
    nome:"Masamichi Yaga",
    descricao:"Diretor da Escola Jujutsu.",
    tecnica:"Cadáveres Amaldiçoados.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"47 anos",
    altura:"1,91 m",
    historia:"Criador de Panda e antigo diretor da escola de Tóquio.",
    imagem:"yaga.jpg"
},

{
    nome:"Mai Zenin",
    descricao:"Irmã gêmea de Maki.",
    tecnica:"Construção.",
    dominio:"Não possui.",
    grau:"Grau 3",
    idade:"16 anos",
    altura:"1,70 m",
    historia:"Membro do Clã Zenin que utilizava armas de fogo junto à energia amaldiçoada.",
    imagem:"mai.jpg"
},

{
    nome:"Noritoshi Kamo",
    descricao:"Aluno da Escola de Kyoto.",
    tecnica:"Manipulação de Sangue.",
    dominio:"Não possui.",
    grau:"Semi Grau 1",
    idade:"18 anos",
    altura:"1,75 m",
    historia:"Herdeiro do Clã Kamo e grande estrategista.",
    imagem:"kamo.jpg"
},

{
    nome:"Kasumi Miwa",
    descricao:"Aluna da Escola de Kyoto.",
    tecnica:"Novo Estilo das Sombras.",
    dominio:"Não possui.",
    grau:"Grau 3",
    idade:"17 anos",
    altura:"1,69 m",
    historia:"Espadachim dedicada e extremamente gentil.",
    imagem:"miwa.jpg"
},

{
    nome:"Momo Nishimiya",
    descricao:"Feiticeira de Kyoto.",
    tecnica:"Manipulação de Vassoura.",
    dominio:"Não possui.",
    grau:"Grau 2",
    idade:"18 anos",
    altura:"1,50 m",
    historia:"Especialista em combate aéreo.",
    imagem:"momo.jpg"
},

{
    nome:"Kokichi Muta (Mechamaru)",
    descricao:"Usuário de marionetes mecânicas.",
    tecnica:"Manipulação de Marionetes.",
    dominio:"Não possui.",
    grau:"Semi Grau 1",
    idade:"17 anos",
    altura:"1,80 m",
    historia:"Possuía Restrição Celestial e controlava robôs à distância.",
    imagem:"mechamaru.jpg"
},

{
    nome:"Junpei Yoshino",
    descricao:"Colega de Yuji.",
    tecnica:"Água-Viva Amaldiçoada.",
    dominio:"Não possui.",
    grau:"Iniciante",
    idade:"15 anos",
    altura:"1,72 m",
    historia:"Foi manipulado por Mahito durante os acontecimentos iniciais.",
    imagem:"junpei.jpg"
},

{
    nome:"Suguru Geto",
    descricao:"Ex-feiticeiro especial.",
    tecnica:"Manipulação de Espíritos Amaldiçoados.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"27 anos",
    altura:"1,90 m",
    historia:"Antigo melhor amigo de Gojo que se tornou um grande antagonista.",
    imagem:"geto.jpg"
},

{
    nome:"Miguel",
    descricao:"Feiticeiro africano.",
    tecnica:"Chicote Amaldiçoado.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"30 anos",
    altura:"1,88 m",
    historia:"Lutou contra Gojo em Jujutsu Kaisen 0 e posteriormente treinou Yuta.",
    imagem:"miguel.jpg"
},

{
    nome:"Rika Orimoto",
    descricao:"Rainha das Maldições.",
    tecnica:"Energia Amaldiçoada Ilimitada.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"Falecida",
    altura:"2,00 m",
    historia:"Espírito ligado a Yuta que lhe concede enorme poder.",
    imagem:"rika.jpg"
},

{
    nome:"Eso",
    descricao:"Pintura da Morte.",
    tecnica:"Decomposição.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"Mais de 150 anos",
    altura:"1,78 m",
    historia:"Irmão de Choso e Kechizu.",
    imagem:"eso.jpg"
},

{
    nome:"Kechizu",
    descricao:"Pintura da Morte.",
    tecnica:"Decomposição.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"Mais de 150 anos",
    altura:"1,70 m",
    historia:"Lutou contra Yuji e Nobara.",
    imagem:"kechizu.jpg"
},

{
    nome:"Haruta Shigemo",
    descricao:"Usuário de espada amaldiçoada.",
    tecnica:"Milagres.",
    dominio:"Não possui.",
    grau:"Grau 2",
    idade:"22 anos",
    altura:"1,74 m",
    historia:"Vilão que participou do Incidente de Shibuya.",
    imagem:"haruta.jpg"
},

{
    nome:"Dhruv Lakdawalla",
    descricao:"Antigo feiticeiro.",
    tecnica:"Shikigamis Gigantes.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Mais de 1000 anos",
    altura:"1,85 m",
    historia:"Participante do Jogo do Abate derrotado por Yuta.",
    imagem:"dhruv.jpg"
},

{
    nome:"Kurourushi",
    descricao:"Maldição inseto.",
    tecnica:"Insetos Amaldiçoados.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"2,10 m",
    historia:"Enfrentou Yuta durante o Jogo do Abate.",
    imagem:"kurourushi.jpg"
},

{
    nome:"Takuma Ino",
    descricao:"Feiticeiro aliado de Nanami.",
    tecnica:"Invocação de Bestas Auspiciosas.",
    dominio:"Não possui.",
    grau:"Semi Grau 1",
    idade:"21 anos",
    altura:"1,77 m",
    historia:"Discípulo de Kento Nanami que utiliza uma máscara para invocar espíritos baseados em criaturas auspiciosas durante o combate.",
    imagem:"ino.jpg"
},

{
    nome:"Naobito Zenin",
    descricao:"Antigo líder do Clã Zenin.",
    tecnica:"Projeção.",
    dominio:"Não possui.",
    grau:"Grau 1",
    idade:"71 anos",
    altura:"1,79 m",
    historia:"Reconhecido como o feiticeiro mais rápido depois de Gojo, utilizando sua técnica para dividir movimentos em quadros por segundo.",
    imagem:"naobito.jpg"
},

{
    nome:"Jin Itadori",
    descricao:"Pai de Yuji Itadori.",
    tecnica:"Desconhecida.",
    dominio:"Não possui.",
    grau:"Não é feiticeiro conhecido.",
    idade:"Desconhecida",
    altura:"1,80 m",
    historia:"Filho de Wasuke Itadori e pai de Yuji, teve sua vida profundamente ligada aos planos de Kenjaku.",
    imagem:"jin.jpg"
},

{
    nome:"Wasuke Itadori",
    descricao:"Avô de Yuji Itadori.",
    tecnica:"Nenhuma.",
    dominio:"Não possui.",
    grau:"Civil",
    idade:"75 anos",
    altura:"1,68 m",
    historia:"Criou Yuji desde pequeno e deixou ao neto o conselho de ajudar as pessoas antes de morrer.",
    imagem:"wasuke.jpg"
},

{
    nome:"Misato Kuroi",
    descricao:"Empregada e protetora de Riko Amanai.",
    tecnica:"Nenhuma conhecida.",
    dominio:"Não possui.",
    grau:"Civil",
    idade:"31 anos",
    altura:"1,64 m",
    historia:"Foi responsável por cuidar de Riko Amanai e demonstrava grande carinho e lealdade por ela.",
    imagem:"kuroi.jpg"
},

{
    nome:"Nobuko Takada",
    descricao:"Ídolo famosa do Japão.",
    tecnica:"Nenhuma.",
    dominio:"Não possui.",
    grau:"Civil",
    idade:"20 anos",
    altura:"1,68 m",
    historia:"Celebridade idolatrada por Aoi Todo, que frequentemente a cita durante suas batalhas.",
    imagem:"takada.jpg"
},

{
    nome:"Kaori Itadori",
    descricao:"Mãe de Yuji Itadori.",
    tecnica:"Gravidade (corpo controlado por Kenjaku).",
    dominio:"Não mostrado.",
    grau:"Desconhecido.",
    idade:"Desconhecida",
    altura:"1,65 m",
    historia:"Seu corpo foi utilizado por Kenjaku para dar origem a Yuji Itadori como parte de seus planos.",
    imagem:"kaori.jpg"
},

{
    nome:"Kiyotaka Ijichi",
    descricao:"Assistente da Escola Jujutsu.",
    tecnica:"Cortinas.",
    dominio:"Não possui.",
    grau:"Auxiliar",
    idade:"27 anos",
    altura:"1,76 m",
    historia:"Responsável por coordenar missões e criar barreiras de isolamento para os feiticeiros.",
    imagem:"ijichi.jpg"
},

{
    nome:"Tengen",
    descricao:"Mestre das Barreiras.",
    tecnica:"Barreiras Imortais.",
    dominio:"Não possui.",
    grau:"Especial",
    idade:"Mais de 1200 anos",
    altura:"Desconhecida",
    historia:"Entidade imortal responsável por manter as barreiras que protegem o mundo Jujutsu, sendo uma das figuras mais importantes da série.",
    imagem:"tengen.jpg"
},

{
    nome:"Yuki Tsukumo",
    descricao:"Feiticeira Especial.",
    tecnica:"Star Rage.",
    dominio:"Não mostrado.",
    grau:"Especial",
    idade:"Desconhecida",
    altura:"1,81 m",
    historia:"Uma das quatro feiticeiras especiais, busca eliminar a origem da energia amaldiçoada e luta contra Kenjaku.",
    imagem:"yuki.jpg"
},


]

const areaPersonagens = document.getElementById("personagens");

const modal = document.getElementById("modal");
const fechar = document.getElementById("fechar");

const modalImagem = document.getElementById("modalImagem");
const modalNome = document.getElementById("modalNome");
const modalDescricao = document.getElementById("modalDescricao");
const modalExtra = document.getElementById("modalExtra");




function mostrarPersonagens(lista){

    areaPersonagens.innerHTML = "";

    lista.forEach(personagem=>{

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <img src="${personagem.imagem}" alt="${personagem.nome}">

            <h3>${personagem.nome}</h3>

            <p>${personagem.descricao}</p>

        `;

        // ABRIR MODAL

        card.addEventListener("click",()=>{

            modal.style.display="flex";

            modalImagem.src=personagem.imagem;

            modalNome.innerText=personagem.nome;

            modalDescricao.innerHTML=`

            <b>Descrição:</b><br>
            ${personagem.descricao}

            <br><br>

            <b>Técnica:</b><br>
            ${personagem.tecnica}

            <br><br>

            <b>Expansão de Domínio:</b><br>
            ${personagem.dominio}

            <br><br>

            <b>Grau:</b><br>
            ${personagem.grau}

            <br><br>

            <b>Idade:</b><br>
            ${personagem.idade}

            <br><br>

            <b>Altura:</b><br>
            ${personagem.altura}

            `;

            modalExtra.innerHTML=`

            <h3>História</h3>

            <br>

            ${personagem.historia}

            `;

        });

        areaPersonagens.appendChild(card);

    });

}

mostrarPersonagens(personagens);


// =========================
// PESQUISA
// =========================

const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("keyup",()=>{

    const valor = pesquisa.value.toLowerCase();

    const resultado = personagens.filter(personagem=>

        personagem.nome.toLowerCase().includes(valor)

    );

    mostrarPersonagens(resultado);

});


// =========================
// FECHAR MODAL
// =========================

fechar.addEventListener("click",()=>{

    modal.style.display="none";

});


// CLICAR FORA DO MODAL

window.addEventListener("click",(event)=>{

    if(event.target==modal){

        modal.style.display="none";

    }

});


// TECLA ESC

document.addEventListener("keydown",(event)=>{

    if(event.key==="Escape"){

        modal.style.display="none";

    }

});


