import * as P from './proto.mjs';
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
const R=()=>(st,s,rnd)=>{const lg=P.legal(st.hands[s],st.trick);return lg[Math.floor(rnd()*lg.length)]};
const M=(util,modes,mv,ml,samples=40)=>(st,s,rnd)=>P.pimcMove(st,s,util,rnd,{samples,modes,mortVar:mv,mortLead:ml});
function exp(label,N,hs,mk,mv='miser',ml='high'){
  const rnd=P.mulberry32(777);const cnt=[0,0,0,0,0];
  for(let i=0;i<N;i++){const st=playDonne(rnd,hs,i%4,mk(mv,ml),mv,ml);cnt[P.derTaker(st)]++}
  console.log(label.padEnd(62),cnt.map(x=>(100*x/N).toFixed(1).padStart(5)).join(' '));
}
const A=['avoid','avoid','avoid','avoid'];
const u=(t)=>(x)=>x===t?1:0, nu=(t)=>(x)=>x===t?-1:0;
console.log('Steerability (S0 = sujet testé) :'.padEnd(62),'  S0    S1    S2    S3  MORT');
const N=600;
for(const hs of [5,6]){
  console.log('--- main de',hs);
  exp('tous aléatoires',3000,hs,()=>[R(),R(),R(),R()]);
  exp('S0 PIMC évite ; autres heur. AVOID',N,hs,(mv,ml)=>[M(nu(0),A,mv,ml),H('avoid'),H('avoid'),H('avoid')]);
  exp('S0 PIMC cherche ; autres heur. AVOID',N,hs,(mv,ml)=>[M(u(0),['seek','avoid','avoid','avoid'],mv,ml),H('avoid'),H('avoid'),H('avoid')]);
  exp('S0 PIMC donne au Mort ; autres heur. AVOID',N,hs,(mv,ml)=>[M(u(4),A,mv,ml),H('avoid'),H('avoid'),H('avoid')]);
  exp('S0 PIMC donne à S2 ; autres heur. AVOID',N,hs,(mv,ml)=>[M(u(2),A,mv,ml),H('avoid'),H('avoid'),H('avoid')]);
  exp('S0 PIMC affame le Mort ; autres heur. AVOID',N,hs,(mv,ml)=>[M(nu(4),A,mv,ml),H('avoid'),H('avoid'),H('avoid')]);
  exp('tous PIMC évitent',N,hs,(mv,ml)=>[0,1,2,3].map(s=>M(nu(s),A,mv,ml)));
  exp('S0 cherche vs 3 PIMC évitent',N,hs,(mv,ml)=>[M(u(0),['seek','avoid','avoid','avoid'],mv,ml),M(nu(1),A,mv,ml),M(nu(2),A,mv,ml),M(nu(3),A,mv,ml)]);
  exp('S0 et S2 cherchent tous deux (PIMC), S1,S3 évitent',N,hs,(mv,ml)=>[M(u(0),['seek','avoid','seek','avoid'],mv,ml),M(nu(1),A,mv,ml),M(u(2),['seek','avoid','seek','avoid'],mv,ml),M(nu(3),A,mv,ml)]);
  exp('S2 cherche ; S0 veut l en empêcher (PIMC) ; S1,S3 évitent',N,hs,(mv,ml)=>[M(nu(2),['avoid','avoid','seek','avoid'],mv,ml),H('avoid'),M(u(2),['avoid','avoid','seek','avoid'],mv,ml),H('avoid')]);
}
