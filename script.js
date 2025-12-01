let nb1 =document.querySelector('.nb1');
let nb2 =document.querySelector('.nb2');
let signe =document.querySelector('.signe');
let Message =document.querySelector('.Message');
let score =document.querySelector('.score');
let lien =document.querySelector('.lien');
let section =document.querySelector('.section');
let cpt = 0;

valAleatoir1 = Math.random()*11 << 0;
valAleatoir2 = Math.random()*11 << 0;

nb1.innerHTML = valAleatoir1;
nb2.innerHTML = valAleatoir2;

function verifsomme(){
    let resultat = document.querySelector('.resultat').value;
    if((valAleatoir1 + valAleatoir2 )== resultat){
        Message.style.background = "green";
        Message.innerHTML = "Correcte";
        cpt++;
        valAleatoir1 = Math.random()*11 << 0;
        valAleatoir2 = Math.random()*11 << 0;

        nb1.innerHTML = valAleatoir1;
        nb2.innerHTML = valAleatoir2;
    }else{
        Message.style.background = "red";
        Message.innerHTML = "Vous avez perdu";
        section.innerHTML = " ";
        score.innerHTML= `<span>${cpt}</span><br> score`;
        lien.style.display = "block"
    }
}


