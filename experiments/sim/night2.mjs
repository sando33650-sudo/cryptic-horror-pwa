// Expérience 5 : variantes d'équilibrage de la nuit (coûts croissants, "rallumer").
// CONTIENT DES SPOILERS DE CONCEPTION.
import * as P from './proto.mjs';
const MV='miser',ML='high';
const tab=(o)=>(t)=>o[t]??0;
function playNight(seed,cfg){
  const rnd=P.mulberry32(seed);
  const notch=[0,0,0,0,0];const ders=[];
  for(let d=0;d<cfg.costs.length;d++){
    const act=cfg.actOf(d);
    const U=cfg.utils(act,notch);
    const modes=[0,1,2,3].map(s=>U[s](s)>0?'seek':'avoid');
    const st=P.deal(rnd,cfg.handSize,d%4);
    while(!P.done(st)){
      const s=P.nextSeat(st);
      const c=(s===P.MORT)?P.mortPlay(st,MV,ML):P.pimcMove(st,s,U[s],rnd,{samples:cfg.samples??24,modes,mortVar:MV,mortLead:ML});
      P.applyPlay(st,s,c);
    }
    const t=P.derTaker(st);ders.push(t);
    if(t===0&&act===3&&cfg.relight){const tg=cfg.relight(notch);if(tg>0)notch[tg]=Math.max(0,notch[tg]-cfg.costs[d])}
    else notch[t]+=cfg.costs[d];
  }
  let fin=-1;const mx=Math.max(notch[1],notch[2],notch[3]);
  if(mx>0){const tied=[1,2,3].filter(s=>notch[s]===mx);if(tied.length===1)fin=tied[0];else{for(let i=ders.length-1;i>=0;i--)if(tied.includes(ders[i])){fin=ders[i];break}if(fin<0)fin=tied[0]}}
  return {notch,ders,fin};
}
function familyUtils(playerUtil){
  return (act,notch)=>{
    const U=[];U[0]=playerUtil(act,notch);
    if(act<3){
      U[1]=tab({1:1,2:-0.6,3:-0.3});
      U[2]=tab({1:-1,3:-1,2:-0.25,0:0.4,4:0.4});
      U[3]=tab({3:-1,1:-0.4,2:-0.4,0:0.6,4:0.2});
    }else{
      U[1]=tab({1:1,2:-0.6,3:-0.5,0:-0.4,4:-0.2});
      U[2]=tab({2:1,1:-1,3:-1,0:0.1,4:0.1});
      U[3]=tab({3:1,1:-0.6,2:-0.6,0:-0.3,4:-0.3});
    }
    return U;
  };
}
const most=(excl)=>(n)=>{let b=-1,bv=0;for(const s of [1,2,3]){if(s===excl)continue;if(n[s]>bv){bv=n[s];b=s}}return b};
const target=(t)=>(n)=>n[t]>0?t:-1;
function report(label,N,cfg){
  const fin={'-1':0,1:0,2:0,3:0};const sum=[0,0,0,0,0];
  for(let i=0;i<N;i++){const r=playNight(5000+i,cfg);fin[r.fin]++;r.notch.forEach((x,k)=>sum[k]+=x)}
  console.log(label.padEnd(46),'crans:',sum.map(x=>(x/N).toFixed(1)).join(' '),'| fin. W:',(100*fin[1]/N).toFixed(0)+'%','N:',(100*fin[2]/N).toFixed(0)+'%','E:',(100*fin[3]/N).toFixed(0)+'%','aucun:',(100*fin[-1]/N).toFixed(0)+'%');
}
const N=100;
for(const [name,costs,acts] of [
  ['A: 3+3+2 donnes, coûts 1,1,1|1,1,1|2,2',[1,1,1,1,1,1,2,2],d=>d<3?1:d<6?2:3],
  ['B: 3+3+3 donnes, coûts 1..|1..|2,2,2',[1,1,1,1,1,1,2,2,2],d=>d<3?1:d<6?2:3],
  ['C: 2+3+3 donnes, coûts 1,1|1,1,1|2,2,3',[1,1,1,1,1,2,2,3],d=>d<2?1:d<5?2:3],
]){
  console.log('=====',name);
  const base={costs,actOf:acts,handSize:5};
  const pu=(third)=>(a)=>a<3?tab({0:-1}):third;
  report('évite toute la nuit, sans rallumer',N,{...base,utils:familyUtils(()=>tab({0:-1}))});
  report('III: prend les ders, rallume W',N,{...base,relight:target(1),utils:familyUtils(pu(tab({0:1,1:-1})))});
  report('III: prend les ders, rallume N',N,{...base,relight:target(2),utils:familyUtils(pu(tab({0:1,2:-1})))});
  report('III: prend les ders, rallume la plus courte',N,{...base,relight:most(-1),utils:familyUtils(pu(tab({0:1})))});
  report('III: veut E finaliste (aide E, rallume autres)',N,{...base,relight:most(3),utils:familyUtils(pu(tab({3:1,0:0.5,1:-0.5,2:-0.5})))});
  report('III: veut N finaliste (aide N, rallume autres)',N,{...base,relight:most(2),utils:familyUtils(pu(tab({2:1,0:0.5,1:-0.5,3:-0.5})))});
  report('III: veut W finaliste (aide W)',N,{...base,relight:most(1),utils:familyUtils(pu(tab({1:1,0:0.2})))});
}
