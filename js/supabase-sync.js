/* Supabase JS SDK를 연결할 때만 로드합니다. 인증 및 RLS는 sql/schema.sql과 함께 사용합니다. */
window.Cloud=(()=>{
 let clientPromise;
 async function client(){
  const c=window.SUPABASE_CONFIG;
  if(!c.ENABLED||!c.URL||!c.PUBLISHABLE_KEY) throw Error("Supabase 설정이 아직 되어 있지 않습니다.");
  if(!clientPromise) clientPromise=new Promise((resolve,reject)=>{
   const script=document.createElement("script");script.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
   script.onload=()=>resolve(window.supabase.createClient(c.URL,c.PUBLISHABLE_KEY));
   script.onerror=()=>reject(Error("SDK를 로드하지 못했습니다."));document.head.append(script);
  }).catch(e=>{clientPromise=null;throw e;});
  return clientPromise;
 }
 async function upload(r){
  const sb=await client();let {data:{session},error}=await sb.auth.getSession();if(error)throw error;
  if(!session){const a=await sb.auth.signInAnonymously();if(a.error)throw a.error;session=a.data.session;}
  const row={id:r.id,owner_id:session.user.id,participant_name:r.profile.name,organization:r.profile.org,test_date:r.profile.date,completed_at:r.completedAt,type:r.type,counts:r.counts,answers:r.answers,tie_choices:r.tieChoices,question_version:r.version};
  const response=await sb.from("explorer_attempts").upsert(row,{onConflict:"id"});if(response.error)throw response.error;
 }
 return {upload};
})();
