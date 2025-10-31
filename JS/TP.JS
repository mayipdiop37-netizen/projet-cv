//alert("bonjour la LI2");
//var x = 10;
//let y = 3.5;
//alert(typeof y);

/*let age = prompt(" veuillez donner votre age");
   if(age <= 17){
    alert("acces denied");
   }
   else{
       alert("Bienvenue");
   } */
  /*let nombre = prompt("donner un nombre");
  let i=1;
  while(i<=10){
    alert(nombre +"*"+ i+"=" + nombre*i);
    i++;
  }
let today = new Date();
alert(today); */

function valider(){
    let mdp1 = document.getElementById("mdp").value;
    alert(mdp1);
    var mdp2 = document.getElementById("mdpp").value;
    alert(mdp2)
    if(mdp === mdpp){
        alert("les deux mots de passe sont identique");
    }
    else{
      alert("veuillez taper un bon mot de passe")
    }
}
   
 

