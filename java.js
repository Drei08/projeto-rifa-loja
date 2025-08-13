const resultNameTag = document.getElementById("result_name");
const resultEmailTag = document.getElementById("result_email");
const usuariosListTag = document.getElementById("usuarios_list");

const usuarios = [
    {nome: "Andrei", email: "andrei@gmail.com"},
    {nome: "Mara", email: "mara@gmail.com"},
    {nome: "Heloisa", email: "heloisa@gmail.com"},
    {nome: "Simone", email: "simone@gmail.com"},
    {nome: "Tatiana", email: "tati@gmail.com"}
]

function sortear(){

    resultNameTag.textContent = "Sorteando...";
    resultEmailTag.textContent = "BOA SORTE"
   
    setTimeout(() => {
    const resultado = Math.floor(Math.random()* usuarios.length);
    const sorteado = usuarios[resultado]

    resultNameTag.textContent = sorteado.nome;
    resultEmailTag.textContent = sorteado.email;

    console.log(sorteado.nome, sorteado.email)
    }, 2000);
}

usuarios.forEach(usuario => {
    const li = document.createElement("li");
    /*li.textContent = usuario.nome + " - " + usuario.email;*/
    li.textContent = usuario.nome + " - " + usuario.email;
    usuariosListTag.appendChild(li);
});

