/* FOR

A estrutura de repetição for é utilzada quando sabemos exatamente quantas vezes será necessaria a repetição do bloco.

*/

for(i = 0; i<=10;i++){
    if (i === 0){
        alert("Iniciando repetição...")
    } else if( i === 1){
        alert("Executou a " + i + "° vez")
    } else{
        alert("Repetiu a " + i + "° vez")
    }
}