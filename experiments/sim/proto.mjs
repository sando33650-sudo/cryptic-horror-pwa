// PROTOTYPE DE MÉCANIQUE — contient des éléments de conception (SPOILERS LÉGERS).
// Simulation reproductible (graine fixe) du jeu de plis « la der coûte ».
export function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const suitOf=c=>c>>3, rankOf=c=>c&7;
export const MORT=4;
export function shuffle(arr,rnd){for(let i=arr.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
export function deal(rnd,handSize,dealer){
  const deck=shuffle([...Array(32).keys()],rnd);
  const hands=[[],[],[],[],[]];
  let k=0;
  for(let n=0;n<handSize;n++)for(let s=0;s<5;s++)hands[s].push(deck[k++]);
  const turn=deck[k++];
  return {handSize,trump:suitOf(turn),turn,hands,dealer,aine:(dealer+1)%4,leader:(dealer+1)%4,trick:[],taken:[0,0,0,0,0],history:[],talon:deck.slice(k)};
}
export function orderFor(st){
  const L=st.leader, o=[];
  if(L===MORT){o.push(MORT);for(let i=0;i<4;i++)o.push((st.aine+i)%4)}
  else{for(let i=0;i<4;i++)o.push((L+i)%4);o.push(MORT)}
  return o;
}
export function legal(hand,trick){
  if(!trick.length)return hand.slice();
  const led=suitOf(trick[0].card);
  const f=hand.filter(c=>suitOf(c)===led);
  return f.length?f:hand.slice();
}
export function beats(a,b,led,trump){ // does a beat b (b currently winning)
  const sa=suitOf(a),sb=suitOf(b);
  if(sa===sb)return rankOf(a)>rankOf(b);
  if(sa===trump)return true;
  return false; // different suit non trump never beats
}
export function winnerOf(trick,trump){
  let best=trick[0];
  for(let i=1;i<trick.length;i++){if(beats(trick[i].card,best.card,suitOf(trick[0].card),trump))best=trick[i]}
  return best.seat;
}
export function bestSoFar(trick,trump){let best=trick[0];for(let i=1;i<trick.length;i++){if(beats(trick[i].card,best.card,0,trump))best=trick[i]}return best}
// Politique du Mort. variant: 'miser' (lève au plus juste, sinon plus faible) | 'greedy' (toujours sa plus forte)
export function mortPlay(st,variant='miser',leadVariant='high'){
  const hand=st.hands[MORT],trump=st.trump;
  const val=c=>rankOf(c)+(suitOf(c)===trump?8:0);
  if(!st.trick.length){
    const s=hand.slice().sort((a,b)=>val(b)-val(a)||a-b);
    if(leadVariant==='high')return s[0];
    if(leadVariant==='low')return s[s.length-1];
    // 'highplain': highest non-trump first
    const plain=hand.filter(c=>suitOf(c)!==trump).sort((a,b)=>rankOf(b)-rankOf(a)||a-b);
    return plain.length?plain[0]:s[0];
  }
  const lg=legal(hand,st.trick);
  const best=bestSoFar(st.trick,trump);
  if(variant==='greedy'){
    const led=suitOf(st.trick[0].card);
    const f=lg.filter(c=>suitOf(c)===led);
    if(f.length)return f.sort((a,b)=>rankOf(b)-rankOf(a))[0];
    const t=lg.filter(c=>suitOf(c)===trump);
    if(t.length)return t.sort((a,b)=>rankOf(b)-rankOf(a))[0];
    return lg.sort((a,b)=>rankOf(a)-rankOf(b)||a-b)[0];
  }
  const winners=lg.filter(c=>beats(c,best.card,0,trump));
  if(winners.length)return winners.sort((a,b)=>val(a)-val(b)||a-b)[0];
  return lg.slice().sort((a,b)=>val(a)-val(b)||a-b)[0];
}
export function applyPlay(st,seat,card){
  const h=st.hands[seat];const i=h.indexOf(card);if(i<0)throw new Error('card not in hand');
  h.splice(i,1);st.trick.push({seat,card});
  if(st.trick.length===5){
    const w=winnerOf(st.trick,st.trump);st.taken[w]++;
    st.history.push({leader:st.leader,plays:st.trick,winner:w});st.trick=[];st.leader=w;
  }
}
export function done(st){return st.history.length===st.handSize}
export function derTaker(st){return st.history[st.history.length-1].winner}
export function clone(st){return {...st,hands:st.hands.map(h=>h.slice()),trick:st.trick.map(p=>({...p})),taken:st.taken.slice(),history:st.history.slice()}}
export function nextSeat(st){const o=orderFor(st);return o[st.trick.length]}

// ---------- Heuristique rapide (politique de déroulement) ----------
// goal: {seek:bool} simple pour les rollouts : 'avoid' ou 'seek'
export function quickPlay(st,seat,mode,rnd){
  const hand=st.hands[seat],trump=st.trump,lg=legal(hand,st.trick);
  if(lg.length===1)return lg[0];
  const val=c=>rankOf(c)+(suitOf(c)===trump?8:0);
  const sorted=lg.slice().sort((a,b)=>val(a)-val(b));
  const left=hand.length; // cards left including this one
  if(mode==='seek'){
    // garder les fortes pour la fin : jouer la plus faible, sauf à l'avant-dernière levée : prendre la main si possible
    if(left===2){
      // garder la plus forte pour la der ; idéalement gagner cette levée avec la plus faible gagnante
      if(st.trick.length){const best=bestSoFar(st.trick,trump);const w=sorted.filter(c=>beats(c,best.card,0,trump));if(w.length>1)return w[0];}
      return sorted[0];
    }
    return sorted[0];
  }
  // avoid : se débarrasser des fortes tant que ce n'est pas la der ; si possible jouer sous la carte gagnante la plus haute possible
  if(!st.trick.length){
    // entame : plus forte carte (s'en débarrasser tôt), mais pas à l'avant-dernière (gagner l'avant-dernière = entamer la der)
    if(left===2)return sorted[0];
    return sorted[sorted.length-1];
  }
  const best=bestSoFar(st.trick,trump);
  const under=sorted.filter(c=>!beats(c,best.card,0,trump));
  if(left===2){ // ne pas gagner l'avant-dernière si possible, et garder la plus faible
    if(under.length){return under[under.length-1]}
    return sorted[sorted.length-1];
  }
  if(left>2){ // tôt : jeter les fortes ; prendre est sans danger
    return sorted[sorted.length-1];
  }
  return sorted[0];
}
// ---------- PIMC ----------
// util: fonction(derTaker)->nombre ; view: connaissance du siège (ses cartes, Mort visible, cartes jouées)
export function sampleWorld(st,seat,rnd,voids){
  // cartes inconnues = toutes - (main du siège) - (Mort) - (jouées) - retourne
  const known=new Set([...st.hands[seat],...st.hands[MORT],st.turn]);
  for(const h of st.history)for(const p of h.plays)known.add(p.card);
  for(const p of st.trick)known.add(p.card);
  const unk=[];for(let c=0;c<32;c++)if(!known.has(c))unk.push(c);
  const w=clone(st);
  const others=[0,1,2,3].filter(s=>s!==seat);
  for(let attempt=0;attempt<30;attempt++){
    shuffle(unk,rnd);let k=0,ok=true;
    for(const s of others){
      const n=st.hands[s].length;const h=unk.slice(k,k+n);k+=n;
      if(voids&&voids[s]&&h.some(c=>voids[s].has(suitOf(c)))){ok=false;break}
      w.hands[s]=h;
    }
    if(ok)return w;
  }
  let k=0;for(const s of others){const n=st.hands[s].length;w.hands[s]=unk.slice(k,k+n);k+=n}
  return w;
}
export function knownVoids(st){
  const v=[new Set(),new Set(),new Set(),new Set(),new Set()];
  const scan=(plays)=>{if(!plays.length)return;const led=suitOf(plays[0].card);for(const p of plays)if(suitOf(p.card)!==led)v[p.seat].add(led)};
  for(const h of st.history)scan(h.plays);scan(st.trick);
  return v;
}
export function rollout(w,modes,rnd,mortVar,mortLead){
  while(!done(w)){
    const s=nextSeat(w);
    const c=(s===MORT)?mortPlay(w,mortVar,mortLead):quickPlay(w,s,modes[s],rnd);
    applyPlay(w,s,c);
  }
  return derTaker(w);
}
export function pimcMove(st,seat,util,rnd,opts={}){
  const K=opts.samples??60, modes=opts.modes??['avoid','avoid','avoid','avoid'];
  const lg=legal(st.hands[seat],st.trick);
  if(lg.length===1)return lg[0];
  const voids=knownVoids(st);
  const score=new Map(lg.map(c=>[c,0]));
  for(let k=0;k<K;k++){
    const w0=sampleWorld(st,seat,rnd,voids);
    for(const c of lg){
      const w=clone(w0);applyPlay(w,seat,c);
      const t=rollout(w,modes,rnd,opts.mortVar,opts.mortLead);
      score.set(c,score.get(c)+util(t));
    }
  }
  let best=lg[0],bs=-1e9;
  for(const c of lg){const s=score.get(c)+(opts.noise?(rnd()-0.5)*opts.noise*K:0);if(s>bs){bs=s;best=c}}
  return best;
}
