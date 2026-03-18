// Exercicio para execução dos numero primos de 1 á 1000000

for (let pg = 2; pg <= 1000000; pg++){
    let NG = true;
  for (let fil = 2; fil < pg; fil++) {
    if ( fil % pg == 0) {
      NG = false;
    break;   
    }
  }   if (NG) {
    console.log(pg);
   }
}