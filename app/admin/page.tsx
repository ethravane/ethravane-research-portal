 "use client";
import { useEffect,useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminPage(){
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[user,setUser]=useState<any>(null),[rows,setRows]=useState<any[]>([]),[msg,setMsg]=useState("");
 async function load(){if(!supabase)return;const {data}=await supabase.from("submissions").select("*").order("created_at",{ascending:false});setRows(data||[])}
 useEffect(()=>{if(!supabase)return;supabase.auth.getUser().then(({data})=>{setUser(data.user);if(data.user)load()})},[]);
 async function login(e:React.FormEvent){e.preventDefault();if(!supabase)return;const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error){setMsg(error.message);return}setUser(data.user);load()}
 async function update(id:string,status:string){if(!supabase)return;const {error}=await supabase.from("submissions").update({status}).eq("id",id);setMsg(error?error.message:`Submission marked ${status}.`);load()}
 async function logout(){if(!supabase)return;await supabase.auth.signOut();setUser(null)}
 if(!supabase)return <main className="page-wrap"><h1 className="page-title">Admin access</h1><p className="page-lead">Configure Supabase environment variables to activate the dashboard.</p></main>;
 return <main className="page-wrap"><span className="page-kicker">PRIVATE AREA / ADMIN</span><h1 className="page-title">Review<br/><em>submissions.</em></h1>
 {!user?<form className="panel admin-box" onSubmit={login}><div className="field"><label>ADMIN EMAIL</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div><div className="field" style={{marginTop:16}}><label>PASSWORD</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div><button className="submit-button" style={{marginTop:20}}>Sign in</button>{msg&&<p className="status">{msg}</p>}</form>:<><p className="page-lead">Signed in as {user.email}. Review each submission before publishing.</p><button className="submit-button" onClick={logout}>Sign out</button><div className="doc-list">{rows.map(r=><article className="doc-row" key={r.id}><div><span className="tag">{r.status.toUpperCase()} / {r.category}</span><h3>{r.title}</h3><p>{r.author} · {r.email}</p><p>{r.abstract}</p><p><a className="text-link" href={supabase.storage.from("research-documents").getPublicUrl(r.file_path).data.publicUrl} target="_blank">Open submitted file ↗</a></p></div><div style={{display:"flex",gap:8,flexWrap:"wrap",alignContent:"center"}}><button className="submit-button" onClick={()=>update(r.id,"published")}>Publish</button><button className="submit-button" onClick={()=>update(r.id,"rejected")}>Reject</button></div></article>)}</div></>}
 </main>
}
