// 문항 구성, 16개 유형, 동점 처리 및 오입력 검증 (Node.js).
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const ctx={window:{}};vm.createContext(ctx);
for(const f of ["questions.js","characters.js","scoring.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"../js",f),"utf8"),ctx);
const {QUESTIONS:Q,CHARACTERS:C,Score:S}=ctx.window;
assert.equal(ctx.window.QUESTION_VERSION,"1.1");assert.equal(C.ISFP[0],"차은주 선생님");assert.equal(C.ISTP[0],"흑곰");assert.equal(Q.length,24);assert.equal(Object.keys(C).length,16);assert.equal(new Set(Object.values(C).map(x=>x[0])).size,16);
for(const axis of ["EI","SN","TF","JP"]){const rows=Q.filter(q=>q.axis===axis);assert.equal(rows.length,6);assert.equal(rows.filter(q=>q.key[0]===axis[0]).length,3);assert.equal(rows.filter(q=>q.key[0]===axis[1]).length,3);}
for(const type of Object.keys(C)){const answers=Q.map(q=>q.key.indexOf(type.split("").find(k=>q.axis.includes(k))));const result=S.score(Q,answers);assert.equal(result.pattern,type);assert.equal(result.ties.length,0);assert.equal(S.resolve(result),type);}
const tied=S.score(Q,Array(24).fill(0));assert.equal(tied.pattern,"????");assert.equal(tied.ties.length,4);assert.equal(S.resolve(tied,{EI:"I",SN:"N",TF:"F",JP:"P"}),"INFP");assert.equal(S.resolve(tied,{}),"????");
assert.throws(()=>S.score(Q,Array(23).fill(0)));assert.throws(()=>S.score(Q,Array(24).fill(2)));
console.log("PASS: 24 questions, all 16 types, all tied axes, invalid inputs.");
