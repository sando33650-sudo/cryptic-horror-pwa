// Expérience 3 : la manche finale à trois (Veilleur P=0, Finaliste F=1, Mort M=2), cartes sur table.
// Recherche exhaustive : le joueur peut-il FORCER chacune des trois issues contre toute défense de F ?
import {mulberry32,shuffle,suitOf,rankOf} from './proto.mjs';
const P=0,F=1,M=2;
function beats(a,b,trump){const sa=suitOf(a),sb=suitOf(b);if(sa===sb)return rankOf(a)>rankOf(b);return sa===trump}
function legal(hand,trick){if(!trick.length)return hand;const led=suitOf(trick[0][1]);const f=hand.filter(c=>suitOf(c)===led);return f.length?f:hand}
function mortCard(hand,trick,trump){
  const val=c=>rankOf(c)+(suitOf(c)===trump?8:0);
  if(!trick.length){return hand.slice().sort((a,b)=>val(b)-val(a)||a-b)[0]}
  const lg=legal(hand,trick);let best=trick[0][1];for(const [s,c] of trick)if(beats(c,best,trump))best=c;
  const w=lg.filter(c=>beats(c,best,trump));
  if(w.length)return w.slice().sort((a,b)=>val(a)-val(b)||a-b)[0];
  return lg.slice().sort((a,b)=>val(a)-val(b)||a-b)[0];
}
function order(leader,first){ // Mort joue dernier sauf s'il entame ; 'first' = vivant qui suit le Mort
  if(leader===M)return [M,first,first===P?F:P];
  return [leader,leader===P?F:P,M];
}
// retourne l'ensemble des issues atteignables selon quantificateurs : canForce(target)
function canForce(hands,trump,leader,first,trick,target){
  if(hands[0].length===0&&hands[1].length===0&&hands[2].length===0&&!trick.length) throw 0;
  const ord=order(leader,first);
  const seat=ord[trick.length];
  const step=(card)=>{
    const nh=hands.map((h,i)=>i===seat?h.filter(c=>c!==card):h);
    const nt=[...trick,[seat,card]];
    if(nt.length===3){
      let b=nt[0];for(const p of nt)if(beats(p[1],b[1],trump))b=p;
      const w=b[0];
      if(nh[0].length===0)return w===target;
      return canForce(nh,trump,w,first,[],target);
    }
    return canForce(nh,trump,leader,first,nt,target);
  };
  if(seat===M)return step(mortCard(hands[M],trick,trump));
  const lg=legal(hands[seat],trick);
  if(seat===P){for(const c of lg)if(step(c))return true;return false}
  for(const c of lg)if(!step(c))return false;return true; // F adversaire universel
}
// F coopère-t-elle ? issue quand F poursuit son but au mieux et P veut 'target' (les deux coopèrent) : existe-t-il une ligne
function reachable(hands,trump,leader,first,trick,target){
  const ord=order(leader,first);const seat=ord[trick.length];
  const step=(card)=>{
    const nh=hands.map((h,i)=>i===seat?h.filter(c=>c!==card):h);
    const nt=[...trick,[seat,card]];
    if(nt.length===3){let b=nt[0];for(const p of nt)if(beats(p[1],b[1],trump))b=p;const w=b[0];
      if(nh[0].length===0)return w===target;return reachable(nh,trump,w,first,[],target)}
    return reachable(nh,trump,leader,first,nt,target)};
  if(seat===M)return step(mortCard(hands[M],trick,trump));
  for(const c of legal(hands[seat],trick))if(step(c))return true;return false;
}
export {canForce,reachable,P,F,M};
if(process.argv[1].endsWith('final.mjs')){
  for(const n of [3,4,5]){
    for(const leader of [P,F]){
      const rnd=mulberry32(4242+n);let N=n===5?1500:4000,all=0,fP=0,fF=0,fM=0,two=0,rAll=0;
      for(let i=0;i<N;i++){
        const d=shuffle([...Array(32).keys()],rnd);
        const hands=[d.slice(0,n),d.slice(n,2*n),d.slice(2*n,3*n)];const trump=suitOf(d[3*n]);
        const a=canForce(hands,trump,leader,P,[],P),b=canForce(hands,trump,leader,P,[],F),c=canForce(hands,trump,leader,P,[],M);
        fP+=a;fF+=b;fM+=c;if(a&&b&&c)all++;if(a+b+c>=2)two++;
        if(reachable(hands,trump,leader,P,[],P)&&reachable(hands,trump,leader,P,[],F)&&reachable(hands,trump,leader,P,[],M))rAll++;
      }
      console.log(`n=${n} entame=${leader===P?'Veilleur':'Finaliste'} | P force P:${(100*fP/N).toFixed(1)}% F:${(100*fF/N).toFixed(1)}% M:${(100*fM/N).toFixed(1)}% | les 3 forçables:${(100*all/N).toFixed(1)}% | ≥2:${(100*two/N).toFixed(1)}% | 3 atteignables (coop.):${(100*rAll/N).toFixed(1)}%`);
    }
  }
}
