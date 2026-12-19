// Unit tests for the pure GPS-judging logic in www/index.html (synthetic inputs, NOT app data).
const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../www/index.html','utf8');
const logic=src.split('/*GPS-LOGIC-START*/')[1].split('/*GPS-LOGIC-END*/')[0];
const {GPS,hav,judgeFix}=new Function(logic+';return{GPS,hav,judgeFix}')();
const now=1e12,P={la:51.5,lo:-0.1,t:now-5000},F=(o)=>Object.assign({la:51.5003,lo:-0.1,acc:5,t:now,speed:null},o);
// Haversine: 1 degree of latitude ~ 111.19 km; London-Paris ~ 343.5 km
assert(Math.abs(hav({la:0,lo:0},{la:1,lo:0})-111195)<100);
assert(Math.abs(hav({la:51.5074,lo:-0.1278},{la:48.8566,lo:2.3522})-343500)<1500);
const J=(p,f)=>judgeFix(p,f,GPS,now);
assert.equal(J(null,F({sim:true})).r,'simulated');
assert.equal(J(null,F({la:NaN})).r,'invalid');
assert.equal(J(null,F({la:0,lo:0})).r,'invalid');
assert.equal(J(null,F({acc:null})).r,'invalid');
assert.equal(J(null,F({t:now-60000})).r,'stale');
assert.equal(J(null,F({acc:80})).r,'lowacc');
assert.equal(J(null,F()).r,'first');
assert.equal(J(P,F({t:P.t})).r,'order');
assert.equal(J(P,F({la:P.la,lo:P.lo})).r,'duplicate');
assert.equal(J(P,F({la:51.60})).r,'jump');             // ~11 km in 5 s
assert.equal(J(P,F({la:51.50001})).r,'jitter');        // ~1 m
const ok=J(P,F());assert.equal(ok.r,'ok');assert(Math.abs(ok.d-33.4)<1);assert(Math.abs(ok.v-ok.d/5)<1e-9);
assert.equal(J(P,F({speed:3.1})).v,3.1);               // device speed preferred
console.log('gps tests passed');
