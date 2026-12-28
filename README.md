# Casino Edge Lab

House-edge scanner for roulette/Stake-style casino games. Paper/research only, never auto-bets, no casino login.

Plain truth: roulette, slots and RNG originals have fixed negative EV on every bet. Bet selection, patterns and sizing change variance, not edge. This lab ranks games by edge, checks any bet's EV/break-even, simulates martingale ruin, and tracks wheel-bias sample sizes honestly.

Live: https://mickmov3s.github.io/casino-edge-lab/
Tests: `node tests/run-tests.js`
