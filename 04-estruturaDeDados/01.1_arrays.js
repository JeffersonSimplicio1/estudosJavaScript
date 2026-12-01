/* Arrays

Arrays são estruturas de dados usadas para armazenar vários valores em uma única variável. Pense neles como uma lista organizada de elementos, onde cada item possui uma posição (índice).

*/

// Criando um array

let personagens = [];

// adicionando elementos no array
personagens[0] = "Kratos"; // Adiciona o elemento no indice indicado. CUIDADO ao indicar o indice caso exista outro elemento, este será substituido pelo novo elemento.

personagens.push("Eren"); // O push adiciona um novo elemento no final do array.
personagens.push("Gon");
personagens.push("Luffy");
personagens.push("Goku");
personagens.push("Nami");
personagens.push("Atreus");
personagens.push("Loki");
personagens.push("Vegeta");
personagens.push("Kilua");
personagens.push("Yusuki")
console.log(personagens);

personagens.unshift("Alucard"); //unshift Adiciona o elemento no inicio do array.
console.log(personagens);

// Removendo elementos

personagens.pop()//Remove o ultimo elemento
console.log(personagens);

personagens.shift()//Remove o primeiro elemento do array
console.log(personagens);

// Pesquisar Elementos
const verifique = personagens.includes("Loki"); // Pesquisa se o elemento existe dentro do array
console.log(verifique);

const verifiqueIndice = personagens.indexOf("Nami"); //Devolve o valor do indice onde o elemento se encontra.
console.log(verifiqueIndice); 

// verificado tamanho do array
const tamanho = personagens.length;
console.log(tamanho);

// Cortar e concatenar arrys
const grupoUm = personagens.slice(0,5); // Slice corta o array de acordo com os indices indicados
console.log(grupoUm);
const grupoDois = personagens.slice(5,10);
console.log(grupoDois);

const numeros =[0,1,2,3,4,5,6,7,8,9];

const varios = personagens.concat(numeros); // O Concat unira um array com o outro
console.log(varios);


