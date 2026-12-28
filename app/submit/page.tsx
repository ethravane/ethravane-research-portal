"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SubmitPage() {
  const [busy,setBusy]=useState(false), [message,setMessage]=useState("");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setMessage("");
    if(!supabase){setMessage("Portal setup is incomplete. Add the Supabase environment variables first.");return;}
    const form=e.currentTarget, data=new FormData(form);
    const file=data.get("document") as File;
    if(!file || !file.size){setMessage("Choose a document to submit.");return;}
    const allowed=["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if(!allowed.includes(file.type)){setMessage("Please upload a PDF, DOC or DOCX file.");return;}
    if(file.size>20*1024*1024){setMessage("File is larger than 20 MB. Please reduce its size.");return;}
    setBusy(true);
    const safeName=file.name.toLowerCase().replace(/[^a-z0-9.-]+/g,"-");
    const path=`${Date.now()}-${crypto.randomUUID()}-${safeName}`;
    const upload=await supabase.storage.from("research-documents").upload(path,file,{upsert:false});
    if(upload.error){setMessage(upload.error.message);setBusy(false);return;}
    const {error}=await supabase.from("submissions").insert({
      title:String(data.get("title")), author:String(data.get("author")),
      email:String(data.get("email")), category:String(data.get("category")),
      abstract:String(data.get("abstract")), file_path:path, original_filename:file.name,
      status:"pending"
    });
    if(error){setMessage("The file uploaded, but the submission record could not be saved. Contact the portal administrator.");setBusy(false);return;}
    form.reset();setMessage("Submission received. It is now awaiting review.");setBusy(false);
  }
  return <main className="page-wrap"><span className="page-kicker">CONTRIBUTE / 01</span><h1 className="page-title">Put your work<br/><em>forward.</em></h1><p className="page-lead">Submit research papers, technical reports or supporting documents for consideration in the ETHRAVANE research library. Submissions are reviewed before publication.</p>
    <form className="panel" onSubmit={submit}><div className="form-grid">
      <div className="field full"><label>DOCUMENT TITLE *</label><input name="title" required placeholder="A clear title for your research"/></div>
      <div className="field"><label>AUTHOR / CONTRIBUTORS *</label><input name="author" required placeholder="Name(s) of author(s)"/></div>
      <div className="field"><label>CONTACT EMAIL *</label><input name="email" type="email" required placeholder="you@example.com"/></div>
      <div className="field full"><label>RESEARCH AREA *</label><select name="category" required defaultValue=""><option value="" disabled>Select a category</option><option>AI Safety</option><option>AI Alignment</option><option>Interpretability</option><option>Responsible AI</option><option>AI Security</option><option>Other</option></select></div>
      <div className="field full"><label>ABSTRACT / SUMMARY *</label><textarea name="abstract" required placeholder="Briefly describe the research question, approach and key conclusions."/></div>
      <div className="field full"><label>UPLOAD DOCUMENT * (PDF, DOC, DOCX — MAX 20 MB)</label><input name="document" type="file" accept=".pdf,.doc,.docx,application/pdf" required/></div>
    </div><p className="notice">By submitting, you confirm that you have the right to share this document. Submission does not guarantee publication. The ETHRAVANE team may contact you about the review.</p><button className="submit-button" disabled={busy}>{busy?"Submitting…":"Submit for review ↗"}</button>{message&&<p className="status" role="status">{message}</p>}</form>
  </main>;
}
