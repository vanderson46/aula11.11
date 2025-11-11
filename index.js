let email  =  document.querySelector("exampleInputEmail1")
let senha = document.querySelector("exampleInputPassword1")
let login = document.querySelector("#login")
 
// banco de dados fake
let emailbanco = "fulanodetal@gmail.com"
let senhabanco = "vn1234"
login.addEventListener("click",(e)={
    e.preventdefault();
    if(email.value === emailbanco && senha.value)
     {else}
        console.log(email.value,senha.value)
        alert("acesso negados")
}
)
