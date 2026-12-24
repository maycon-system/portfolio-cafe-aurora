(function(g){
  // Conta em centavos. Com juros: parcela fixa, primeira parcela depois de 1 mês.
  function parcelar(valor,n,taxa){
    if(!(valor>0))throw new Error('Digite um valor maior que zero.');
    if(!Number.isInteger(n)||n<1)throw new Error('O número de parcelas deve ser inteiro, a partir de 1.');
    if(!(taxa>=0))throw new Error('Os juros não podem ser negativos.');
    const c=Math.round(valor*100);let p;
    if(taxa===0){const b=Math.floor(c/n),s=c-b*n;p=Array.from({length:n},(_,i)=>b+(i<s?1:0))}
    else{const i=taxa/100;p=Array(n).fill(Math.round(c*i/(1-Math.pow(1+i,-n))))}
    const t=p.reduce((x,y)=>x+y,0);
    return{parcelas:p.map(x=>x/100),total:t/100,juros:(t-c)/100};
  }
  if(typeof module!=='undefined')module.exports={parcelar};else g.parcelar=parcelar;
})(this);
