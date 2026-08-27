const passwords=["Betodrilario","martes","puebes234567","Pedri2","snxakonxwsxnwo2","ferch0","mama00","aiqowius021345"]
for(let i=0; i<passwords.length; i++){
    if(passwords[i].length>=8){
        console.log(`Contraseña ${i+1} es válida`);
    }else{
        console.log(`Contraseña ${i+1} no es válida`);
    }
}
