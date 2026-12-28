/* 순수 채점 함수: 각 축 6점, 동점은 미확정 처리 후 응답자 선택으로 최종 유형 결정. */
(function(g){
function score(questions,answers){
 const counts={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};
 if(questions.length!==24 || answers.length!==24 || answers.some(a=>a!==0&&a!==1)) throw Error("24개 응답이 필요합니다.");
 questions.forEach((q,i)=>counts[q.key[answers[i]]]++);
 const axes=["EI","SN","TF","JP"];
 return {counts,ties:axes.filter(k=>counts[k[0]]===counts[k[1]]),pattern:axes.map(k=>counts[k[0]]===counts[k[1]]?"?":counts[k[0]]>counts[k[1]]?k[0]:k[1]).join("")};
}
function resolve(result,selected={}){
 return result.pattern.split("").map((v,i)=>v==="?"? (["EI","SN","TF","JP"][i].includes(selected[["EI","SN","TF","JP"][i]])?selected[["EI","SN","TF","JP"][i]]:"?"):v).join("");
}
g.Score={score,resolve};
})(typeof window!=="undefined"?window:globalThis);
