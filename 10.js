const sombras = [

{
nome:"Cães Divinos",
descricao:"Os primeiros shikigamis da técnica.",
habilidade:"Perseguem maldições e atacam em alta velocidade.",
imagem:"caes.jpg"
},

{
nome:"Nue",
descricao:"Ave gigante elétrica.",
habilidade:"Voa e dispara eletricidade.",
imagem:"nue.jpg"
},

{
nome:"Grande Serpente",
descricao:"Shikigami serpente.",
habilidade:"Imobiliza inimigos rapidamente.",
imagem:"serpente.jpg"
},

{
nome:"Sapo",
descricao:"Invocação anfíbia.",
habilidade:"Captura inimigos com sua língua.",
imagem:"sapo.jpg"
},

{
nome:"Max Elephant",
descricao:"Elefante gigante.",
habilidade:"Dispara enormes quantidades de água.",
imagem:"elefante.jpg"
},

{
nome:"Rabbit Escape",
descricao:"Milhares de coelhos.",
habilidade:"Confunde o inimigo e cria distrações.",
imagem:"coelhos.jpg"
},

{
nome:"Piercing Ox",
descricao:"Touro gigante.",
habilidade:"Quanto mais corre maior fica sua força.",
imagem:"touro.jpg"
},

{
nome:"Round Deer",
descricao:"Cervo sagrado.",
habilidade:"Utiliza energia reversa para curar.",
imagem:"cervo.jpg"
},

{
nome:"Tiger Funeral",
descricao:"Tigre misterioso.",
habilidade:"Pouco revelada no mangá.",
imagem:"tigre.jpg"
},

{
nome:"Mahoraga",
descricao:"O mais forte dos Dez Sombras.",
habilidade:"Adapta-se a qualquer fenômeno após receber ataques.",
imagem:"mahoraga.jpg"
}

];

const area=document.getElementById("sombras");

const modal=document.getElementById("modal");

const fechar=document.getElementById("fechar");

const imagem=document.getElementById("imagem");

const nome=document.getElementById("nome");

const descricao=document.getElementById("descricao");

const habilidade=document.getElementById("habilidade");

sombras.forEach(s=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${s.imagem}">

<h3>${s.nome}</h3>

`;

card.onclick=()=>{

modal.style.display="flex";

imagem.src=s.imagem;

nome.innerText=s.nome;

descricao.innerText=s.descricao;

habilidade.innerHTML="<b>Habilidade:</b><br>"+s.habilidade;

}

area.appendChild(card);

});

fechar.onclick=()=>{

modal.style.display="none";

}

window.onclick=(e)=>{

if(e.target==modal){

modal.style.display="none";

}

}
