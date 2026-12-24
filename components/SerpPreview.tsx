"use client";

import * as React from "react";

const sampleUrl = "https://growthwithai.pages.dev/guides/on-page-seo/";
const before = ["SEO Tips | Home", "Welcome to our website. Learn more about our latest tips and useful guides.",sampleUrl];
const after = ["On-Page SEO Checklist for Beginners | GrowthWithAI", "Review titles, headings, internal links and image descriptions with a practical checklist you can use before publishing your next page.",sampleUrl];

export default function SerpPreview(){
  const [values,setValues]=React.useState(after);
  const [mobile,setMobile]=React.useState(false);
  const [message,setMessage]=React.useState("");
  const [title,desc,url]=values;
  const [host,path]=React.useMemo(()=>{
    try {
      const u=new URL(/^https?:[/][/]/i.test(url.trim())?url.trim():"https://"+url.trim());
      if(u.hostname.includes("%") || !u.hostname.includes(".") || u.username || u.password || /^[a-z]+:/i.test(url.trim().replace(/^https?:[/][/]/i,""))) return ["",""];
      return [u.hostname,[u.origin,...u.pathname.split("/").filter(Boolean)].join(" › ")];
    } catch {return ["",""];}
  },[url]);
  function load(data:string[]){setValues(data);setMessage("");}
  async function copy(){
    try{
      await navigator.clipboard.writeText([url,title,desc].join("\n"));
      setMessage("Copied URL, title and description.");
    }catch{setMessage("Clipboard unavailable. Select and copy the text in each field.");}
  }
  return <section className="gserp" aria-label="Search preview editor">
    <style>{`.gserp{font:16px/1.55 system-ui,sans-serif;color:#eceef5;background:#101115;padding:clamp(15px,3vw,30px);border:1px solid #30323b;border-radius:25px;overflow-wrap:anywhere}
.gserp *{box-sizing:border-box}
.gserp h2{font-size:clamp(24px,4vw,34px);letter-spacing:-.04em;line-height:1.15;margin:10px 0 14px;font-weight:700}
.gserp small{color:#bbf769;letter-spacing:.13em;font:bold 11px monospace}
.gserp p{color:#bdc1cd;margin:8px 0 18px}
.gserp .tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:14px 0}
.gserp button{border:1px solid #434652;background:#1a1c23;color:white;border-radius:24px;padding:10px 15px;font:600 14px system-ui;cursor:pointer}
.gserp button[aria-pressed=true],.gserp button:hover{background:#c2fc73;color:#172300;border-color:#c2fc73}
.gserp label{display:block;font-weight:600;font-size:14px;margin-top:14px}
.gserp input,.gserp textarea{color:white;background:#08090c;border:1px solid #393c47;border-radius:10px;padding:12px;width:100%;font:16px/1.5 system-ui;display:block;margin-top:5px;resize:vertical}
.gserp :focus-visible{outline:2px solid #99caff;outline-offset:3px}
.gserp output{float:right;font-size:13px;font-weight:400;color:#bbbfcb}
.gserp .stage{border-top:1px solid #30323b;margin-top:22px;padding-top:6px}
.gserp .result{background:white;padding:21px;border-radius:15px;margin:0 auto;color:#202124;font:14px/1.45 Arial,sans-serif;max-width:650px}
.gserp .phone{max-width:370px;padding:16px}
.gserp .domain{display:flex;gap:10px;align-items:center}
.gserp .dot{flex:none;display:grid;place-items:center;background:#edf1fa;color:#235aba;border-radius:50%;width:32px;height:32px;font-weight:bold}
.gserp .path{font-size:12px;color:#51565e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gserp .blue,.gserp .snippet{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.gserp .blue{color:#1a0dab;font-size:20px;line-height:1.3;margin:10px 0 4px}
.gserp .snippet{color:#474b52}
.gserp .phone .snippet{-webkit-line-clamp:3}
.gserp .note{font-size:13px;color:#b8c2d4}
.gserp .lesson{border-top:1px solid #30323b;padding-top:22px;margin-top:24px}
.gserp a{color:#a6ceff;text-decoration:underline}
.gserp strong{color:#fff}
`}</style>
    <small>GROWTHWITHAI  /  SEO LAB</small>
    <h2>Search result preview</h2>
    <p>Try both drafts, then write your own. The preview updates as you type. The URL is for display only.</p>
    <div className="tools">
      <button type="button" aria-pressed={values===before} onClick={()=>load(before)}>Before</button>
      <button type="button" aria-pressed={values===after} onClick={()=>load(after)}>After</button>
      <button type="button" onClick={()=>load(["","",""])}>Clear</button>
    </div>
    {["Page title","Meta description","Page URL"].map((label,i)=>{
      const props={value:values[i],placeholder:["Enter a page title","Summarize what the visitor will learn","https://example.com/page/"][i],
        onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>load(values.map((v,j)=>i===j?e.target.value:v))};
      return <div key={label}>
        {i<2 && <output aria-live="off">{Array.from(values[i]).length} characters</output>}
        <label>{label}{i===1?<textarea rows={3} {...props}/>:<input type={i===2?"url":"text"} {...props}/>}</label>
      </div>;
    })}
    {url && !host && <p role="alert">Check the address. Try https://example.com/page/</p>}
    <div className="stage">
      <div className="tools">
        <button type="button" aria-pressed={!mobile} onClick={()=>setMobile(false)}>Desktop</button>
        <button type="button" aria-pressed={mobile} onClick={()=>setMobile(true)}>Mobile</button>
      </div>
      <div className={mobile?"result phone":"result"}>
        <div className="domain"><span className="dot" aria-hidden="true">{(host||"E")[0].toUpperCase()}</span>
          <div style={{minWidth:0}}>{host||"example.com"}<div className="path">{path||"https://example.com"}</div></div>
        </div>
        <div className="blue">{title.trim()||"Your page title"}</div>
        <div className="snippet">{desc.trim()||"Your description will appear here."}</div>
      </div>
      <p className="note">Approximate layout. Google may choose other wording or shorten a result based on the query and screen width. Character counts are for editing only.</p>
      <div className="tools"><button type="button" onClick={copy}>Copy draft</button><span role="status">{message}</span></div>
    </div>
    <div className="lesson">
      <small>WORKED EXAMPLE</small>
      <h2>What makes a useful search result?</h2>
      <p>A search engine results page (SERP) helps people decide which page to open. Imagine searching for an on-page SEO checklist before publishing your first article.</p>
      <p><strong>Before</strong> · “SEO Tips | Home” leaves you guessing whether the page offers a checklist, news or a service.</p>
      <p><strong>After</strong> · “On-Page SEO Checklist for Beginners” names the task and the audience. The description lists the checks you can actually perform.</p>
      <p><strong>Try it yourself.</strong> Switch to Mobile and put the most useful words first. Read the preview without looking at the page. Can you tell what you will be able to do after opening it?</p>
      <a href="/guides/on-page-seo/">Compare the draft with the on-page SEO guide →</a>
    </div>
    <div className="lesson">
      <h2>How do I verify my changes?</h2>
      <p>Editing the preview only changes this demo. Save your chosen title and description in your website editor. After publishing, check the live page’s title and meta description in Ahrefs Page Explorer after a fresh crawl.</p>
      <p>In Search Console, filter Performance by that page and compare clicks and impressions across similar periods. Check queries and average position before attributing any change to the new wording.</p>
      <a href="https://developers.google.com/search/docs/appearance/title-link">Google’s title guidance</a> · <a href="https://developers.google.com/search/docs/appearance/snippet">How snippets work</a>
    </div>
  </section>;
}
