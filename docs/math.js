(function(root){
'use strict';
function isNum(x){return typeof x==='number'&&isFinite(x);}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
// payout = profit per $1 staked. EV per $1, house edge = -EV.
function evPerDollar(winP,payout){return isNum(winP)&&isNum(payout)?winP*payout-(1-winP):null;}
function breakEvenP(payout){return isNum(payout)&&payout>0?1/(1+payout):null;}
// Roulette: pockets 37 (single zero) or 38 (double zero). Bet covers k numbers, pays (36/k -1):1
function rouletteBet(k,pockets){var p=k/pockets,pay=36/k-1;return{winP:p,payout:pay,ev:evPerDollar(p,pay),edge:-evPerDollar(p,pay)};}
var GAMES=[
 {game:'Roulette single-zero (Stake/European) — red/black, even-money',edge:1/37,note:'Every bet same 2.70% except none. No bet selection changes it.'},
 {game:'Roulette double-zero (American)',edge:2/38,note:'5.26%. Avoid if single-zero exists.'},
 {game:'Baccarat — Banker',edge:0.0106,note:'Lowest table edge after commission. Player 1.24%, Tie 14.4% never.'},
 {game:'Craps — Pass line',edge:0.0141,note:'Add max odds behind: odds bet has 0% edge, blended edge drops.'},
 {game:'Blackjack — basic strategy',edge:0.005,note:'~0.5% with perfect basic strategy, good rules. Insurance/side bets ruin it.'},
 {game:'Video poker Jacks or Better 9/6',edge:0.0046,note:'Only full-pay 9/6. 8/5 is 2.7%, 7/5 is 3.9% — check paytable.'},
 {game:'Slots / Stake Originals (Dice, Mines, Plinko, Crash)',edge:0.01,note:'Typically ~1%+ built in (Dice 99% RTP = 1%). Settings change variance, not edge.'},
 {game:'Keno / lottery-style',edge:0.25,note:'20-40%. Entertainment only.'},
 {game:'Sportsbook straight bet -110 both sides',edge:0.045,note:'4.5% vig. Only place research can beat the price — see Parlay Lab.'}
];
function rankGames(){return GAMES.slice().sort(function(a,b){return a.edge-b.edge;});}
// Expected loss = edge x total wagered (handle). The only lever: less handle, lower edge.
function expectedLoss(edge,handle){return isNum(edge)&&isNum(handle)?edge*handle:null;}
function handleForLoss(edge,loss){return isNum(edge)&&edge>0&&isNum(loss)?loss/edge:null;}
// Martingale: doubling after losses. Win prob per bet p, base bet, max steps (table/bankroll limit).
function martingale(p,base,steps){
 var ruinP=Math.pow(1-p,steps),maxBet=base*Math.pow(2,steps-1),totalRisk=base*(Math.pow(2,steps)-1);
 var ev=(1-ruinP)*base-ruinP*totalRisk;
 return{ruinP:ruinP,maxBet:maxBet,totalRisk:totalRisk,evPerCycle:ev};
}
// Chi-square for wheel bias: counts per pocket vs uniform. df=pockets-1.
function chiSquare(counts){
 var n=counts.reduce(function(a,b){return a+b;},0);if(!n)return null;
 var exp=n/counts.length,chi=0;
 counts.forEach(function(c){chi+=(c-exp)*(c-exp)/exp;});
 return{chi:chi,df:counts.length-1,n:n,expected:exp};
}
// Rough spins needed to detect a pocket hitting at rate r vs fair 1/37 (two-sided, ~80% power)
function spinsToDetect(r){
 var p0=1/37;if(!isNum(r)||r<=p0)return null;
 var z=2.8;return Math.ceil(z*z*p0*(1-p0)/Math.pow(r-p0,2));
}
// Kelly only when edge positive (player advantage). Casino games: 0.
function kelly(winP,payout){var be=breakEvenP(payout);if(be===null||winP<=be)return 0;
 var b=payout,q=1-winP;return clamp((b*winP-q)/b,0,1);}
var api={evPerDollar:evPerDollar,breakEvenP:breakEvenP,rouletteBet:rouletteBet,GAMES:GAMES,
 rankGames:rankGames,expectedLoss:expectedLoss,handleForLoss:handleForLoss,
 martingale:martingale,chiSquare:chiSquare,spinsToDetect:spinsToDetect,kelly:kelly,clamp:clamp};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.CasinoMath=api;
})(typeof window!=='undefined'?window:globalThis);
