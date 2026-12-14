import * as P from './proto.mjs';
// Expérience 1 : fréquence de prise de la der selon les variantes du Mort et les intentions.
function playDonne(rnd,handSize,dealer,agents,mortVar,mortLead){
  const st=P.deal(rnd,handSize,dealer);
  while(!P.done(st)){
    const s=P.nextSeat(st);
    const c=(s===P.MORT)?P.mortPlay(st,mortVar,mortLead):agents[s](st,s,rnd);
    P.applyPlay(st,s,c);
  }
  return st;
}
const H=(mode)=>(st,s,rnd)=>P.quickPlay(st,s,mode,rnd);
const M=(util,modes,mortVar,mortLead,samples=40)=>(st,s,rnd)=>P.pimcMove(st,s,util,rnd,{samples,modes,mortVar,mortLead});
function exp(label,N,handSize,mk,mortVar,mortLead){
  const rnd=P.mulberry32(20261214);const cnt=[0,0,0,0,0];
  for(let i=0;i<N;i++){const st=playDonne(rnd,handSize,i%4,mk(mortVar,mortLead),mortVar,mortLead);cnt[P.derTaker(st)]++}
  console.log(label.padEnd(58),cnt.map(x=>(100*x/N).toFixed(1).padStart(5)).join(' '));
}
console.log('% de prise de la der par siège :'.padEnd(58),'  S0    S1    S2    S3  MORT');
for(const hs of [5,6]){
 for(const mv of ['miser','greedy']){for(const ml of ['high','low','highplain']){
  exp(`h${hs} ${mv}/${ml} tous heuristique AVOID`,4000,hs,()=>[H('avoid'),H('avoid'),H('avoid'),H('avoid')],mv,ml);
 }}
}
