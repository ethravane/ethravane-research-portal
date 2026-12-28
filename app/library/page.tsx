import { supabase } from "@/lib/supabase";

export const revalidate = 0;
export default async function LibraryPage() {
  let docs:any[]=[];
  if(supabase){
    const {data}=await supabase.from("submissions").select("id,title,author,category,abstract,file_path,original_filename,created_at").eq("status","published").order("created_at",{ascending:false});
    docs=data||[];
  }
  return <main className="page-wrap"><span className="page-kicker">PUBLICATIONS / ARCHIVE</span><h1 className="page-title">The research<br/><em>library.</em></h1><p className="page-lead">Published papers, technical reports and research documents from ETHRAVANE.</p>
    <div className="doc-list">{docs.length?docs.map(d=><article className="doc-row" key={d.id}><div><span className="tag">{d.category||"RESEARCH"} / {new Date(d.created_at).getFullYear()}</span><h3>{d.title}</h3><p>By {d.author}</p><p>{d.abstract}</p></div><a className="doc-link" href={supabase!.storage.from("research-documents").getPublicUrl(d.file_path).data.publicUrl} target="_blank" rel="noreferrer">Read document ↗</a></article>):<div className="empty">The library is being prepared. Published research will appear here.</div>}</div>
  </main>;
}
