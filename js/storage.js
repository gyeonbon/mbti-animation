/* 브라우저별 저장소. 닉네임/소속/검사일만 저장하며 공개 PC에서는 사용 후 삭제를 권장합니다. */
window.Store=(()=>{
 const key="career-explorer.records.v1", draftKey="career-explorer.draft.v1";
 function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f;}catch(e){return f;}}
 function write(k,value){try{localStorage.setItem(k,JSON.stringify(value));}catch(e){throw Error("브라우저 저장소를 사용할 수 없습니다. 저장 허용 설정을 확인하세요.");}}
 function list(){const data=read(key,[]);return Array.isArray(data)?data.filter(r=>r&&typeof r.id==="string"&&r.profile&&r.counts):[];}
 function save(r){write(key,[...list().filter(x=>x.id!==r.id),r]);}
 return {list,save,remove:id=>write(key,list().filter(r=>r.id!==id)),clear:()=>write(key,[]),draft:()=>read(draftKey,null),setDraft:d=>write(draftKey,d),clearDraft:()=>localStorage.removeItem(draftKey),identity:r=>JSON.stringify([r.profile.name.trim(),r.profile.org.trim()])};
})();
