
function checkAge(){
    let num=Number(document.getElementById("age").value);

if (num>=18){
    document.getElementById("output").innerHTML = "Please continue with the form"
}else{
    document.getElementById("output").innerHTML = "Please go get your parent to fill out the form"
}}
