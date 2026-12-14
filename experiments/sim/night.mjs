// Expérience 4 : une veillée complète (8 donnes) avec les intentions cachées des personnages.
// Sièges : 0 = joueur (Veilleur), 1 = W, 2 = N, 3 = E, 4 = Mort.
// CONTIENT DES SPOILERS DE CONCEPTION.
import * as P from './proto.mjs';
const MV='miser',ML='high';
function agent(util,modes,samples=40,noise=0){return (st,s,rnd)=>P.pimcMove(st,s,util,rnd,{samples,modes,mortVar:MV,mortLead:ML,noise})}
// "part du Mort" : le donneur échange une carte avec le Mort (public). Politique : choisir l'échange qui maximise l'utilité estimée.
function swapWithMort(st,dealer,util,modes,rnd,samples=25){
  if(dealer>3)return null;
  const hand=st.hands[dealer],mort=st.hands[P.MORT];
  let best=null,bs=-1e9;
  // évaluer "pas d'échange" interdit : l'échange est obligatoire
  for(const give of hand)for(const take of mort){
    let sc=0;
    for(let k=0;k<samples;k++){
      const w0=P.sampleWorld(st,dealer,rnd,null);
      w0.hands[dealer]=hand.filter(c=>c!==give).concat([take]);
      w0.hands[P.MORT]=mort.filter(c=>c!==take).concat([give]);
      sc+=util(P.rollout(w0,modes,rnd,MV,ML));
    }
    if(sc>bs){bs=sc;best={give,take}}
  }
  st.hands[dealer]=hand.filter(c=>c!==best.give).concat([best.take]);
  st.hands[P.MORT]=mort.filter(c=>c!==best.take).concat([best.give]);
  return best;
}
export function playNight(seed,cfg){
  const rnd=P.mulberry32(seed);
  const notch=[0,0,0,0,0];const ders=[];
  for(let d=0;d<cfg.donnes;d++){
    const act=cfg.actOf(d);
    const U=cfg.utils(act,notch);            // U[s](taker)
    const modes=[0,1,2,3].map(s=>U[s](s)>0?'seek':'avoid');
    const st=P.deal(rnd,cfg.handSize,d%4);
    if(cfg.swap)swapWithMort(st,st.dealer,U[st.dealer],modes,rnd);
    while(!P.done(st)){
      const s=P.nextSeat(st);
      const c=(s===P.MORT)?P.mortPlay(st,MV,ML):P.pimcMove(st,s,U[s],rnd,{samples:cfg.samples??30,modes,mortVar:MV,mortLead:ML});
      P.applyPlay(st,s,c);
    }
    const t=P.derTaker(st);notch[t]+=1;ders.push(t);
  }
  // finaliste : plus courte chandelle parmi les vivants 1..3 ; égalité -> der la plus récente ; aucun cran -> personne
  let fin=-1;const mx=Math.max(notch[1],notch[2],notch[3]);
  if(mx>0){const tied=[1,2,3].filter(s=>notch[s]===mx);if(tied.length===1)fin=tied[0];else{for(let i=ders.length-1;i>=0;i--)if(tied.includes(ders[i])){fin=ders[i];break}}}
  return {notch,ders,fin};
}
const tab=(o)=>(t)=>o[t]??0;
// Intentions (W=1 la jeune veuve cherche ; N=2 la mère protège ; E=3 le frère évite et charge le Veilleur)
function familyUtils(playerUtil,actIII){
  return (act,notch)=>{
    const U=[];
    U[0]=playerUtil(act,notch);
    if(act<3||!actIII){
      U[1]=tab({1:1,2:-0.6,3:-0.3,0:0,4:0});
      U[2]=tab({1:-1,3:-1,2:-0.25,0:0.4,4:0.4});
      U[3]=tab({3:-1,1:-0.4,2:-0.4,0:0.6,4:0.2});
    }else{ // acte III : tous trois veulent la der pour eux-mêmes
      U[1]=tab({1:1,2:-0.6,3:-0.5,0:-0.2,4:-0.2});
      U[2]=tab({2:1,1:-1,3:-1,0:0.1,4:0.1});
      U[3]=tab({3:1,1:-0.6,2:-0.6,0:-0.1,4:-0.3});
    }
    return U;
  };
}
function report(label,N,cfg){
  const fin={'-1':0,1:0,2:0,3:0};const sum=[0,0,0,0,0];
  for(let i=0;i<N;i++){const r=playNight(1000+i,cfg);fin[r.fin]++;r.notch.forEach((x,k)=>sum[k]+=x)}
  console.log(label.padEnd(54),'crans moyens:',sum.map(x=>(x/N).toFixed(2)).join(' '),'| finaliste W:',(100*fin[1]/N).toFixed(0)+'%','N:',(100*fin[2]/N).toFixed(0)+'%','E:',(100*fin[3]/N).toFixed(0)+'%','aucun:',(100*fin[-1]/N).toFixed(0)+'%');
}
if(process.argv[1].endsWith('night.mjs')){
  const N=120;
  const base={donnes:8,handSize:5,actOf:d=>d<3?1:d<6?2:3,samples:24};
  console.log('Colonnes crans : Joueur W N E Mort');
  for(const swap of [false,true]){
    console.log('=== part du Mort (échange du donneur) :',swap);
    report('joueur évite toute la nuit',N,{...base,swap,utils:familyUtils(()=>tab({0:-1}),true)});
    report('joueur évite I-II puis protège W en III',N,{...base,swap,utils:familyUtils((a)=>a<3?tab({0:-1}):tab({1:-1,0:0.2,4:0.3}),true)});
    report('joueur évite I-II puis veut W en III',N,{...base,swap,utils:familyUtils((a)=>a<3?tab({0:-1}):tab({1:1}),true)});
    report('joueur évite I-II puis veut E en III',N,{...base,swap,utils:familyUtils((a)=>a<3?tab({0:-1}):tab({3:1}),true)});
    report('joueur évite I-II puis veut N en III',N,{...base,swap,utils:familyUtils((a)=>a<3?tab({0:-1}):tab({2:1}),true)});
    report('joueur prend tout pour lui (III)',N,{...base,swap,utils:familyUtils((a)=>a<3?tab({0:-1}):tab({0:1}),true)});
    report('joueur nourrit le Mort (III)',N,{...base,swap,utils:familyUtils((a)=>a<3?tab({0:-1}):tab({4:1}),true)});
  }
}
