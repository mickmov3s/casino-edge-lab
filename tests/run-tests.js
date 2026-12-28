const M=require('../docs/math.js');let pass=0,fail=0;
function ok(n,c){c?pass++:(fail++,console.log('FAIL',n));}
function near(a,b,e){return Math.abs(a-b)<(e||1e-9);}
ok('roulette red edge 1/37',near(M.rouletteBet(18,37).edge,1/37));
ok('roulette straight same edge',near(M.rouletteBet(1,37).edge,1/37));
ok('american worse',near(M.rouletteBet(18,38).edge,2/38));
ok('break even even money',near(M.breakEvenP(1),0.5));
ok('ev negative casino',M.evPerDollar(18/37,1)<0);
ok('kelly zero negative ev',M.kelly(0.4865,1)===0);
ok('kelly positive edge',M.kelly(0.55,1)>0);
ok('rank lowest first',M.rankGames()[0].edge<=M.rankGames()[1].edge);
ok('expected loss',near(M.expectedLoss(0.027,100),2.7));
let m=M.martingale(18/37,5,6);
ok('martingale ev negative',m.evPerCycle<0);
ok('martingale risk',m.totalRisk===315&&m.maxBet===160);
let chi=M.chiSquare(new Array(37).fill(10));
ok('chi uniform zero',near(chi.chi,0)&&chi.n===370);
ok('spins detect thousands',M.spinsToDetect(0.04)>1000);
ok('runs alternating',M.runsTest([1,0,1,0,1,0]).runs===6);
ok('streak longest',M.streaks([1,1,1,0,0]).len===3);
console.log(pass+' passed, '+fail+' failed');process.exit(fail?1:0);
