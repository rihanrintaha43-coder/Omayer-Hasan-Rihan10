(() => {
  "use strict";
  const OWNER = "rihanrintaha43-coder";
  const REPO = "Omayer-Hasan-Rihan10";
  const BRANCH = "main";
  const API = "https://api.github.com";
  const SESSION_TOKEN_KEY = "ohr-content-studio-session-token";
  const PAGE_FILES = ["index.html","about.html","organizations.html","projects.html","achievements.html","blog.html","gallery.html","contact.html","cv.html","card.html","blue-enigma.html","challenge.html","insights.html"];
  const SOURCE_FILES = ["site.js","home.js","pages.js","blue-enigma.js","advanced.js"];
  const ALL_FILES = ["data.js"].concat(PAGE_FILES,SOURCE_FILES);
  const $ = id => document.getElementById(id);
  let token = "";
  let connectedUser = "";
  let loadedHead = "";
  let originals = {};
  let dataModel = null;
  let originalDataString = "";
  let pageEdits = {};
  let sourceEdits = {};
  let noticeTimer = null;

  function notify(message,error) {
    const box=$("admin-notice");box.textContent=message;
    box.classList.toggle("error",!!error);box.classList.add("show");
    clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>box.classList.remove("show"),6500);
  }
  function setStatus(message,dirty) {
    $("save-status").textContent=message;$("save-dot").classList.toggle("dirty",!!dirty);updatePublishState();
  }
  function hasChanges() {
    if(!dataModel||!originalDataString)return false;
    if(JSON.stringify(dataModel)!==originalDataString)return true;
    if(Object.values(pageEdits).some(map=>Object.keys(map).length))return true;
    return Object.values(sourceEdits).some(Boolean);
  }
  function updatePublishState() {
    $("publish-button").disabled=!token||!hasChanges()||$("publish-button").dataset.busy==="1";
  }
  async function api(path,options) {
    const opts=options||{},headers={
      "Accept":"application/vnd.github+json",
      "Authorization":"Bearer "+token,
      "X-GitHub-Api-Version":"2022-11-28"
    };
    if(opts.body!==undefined)headers["Content-Type"]="application/json";
    const response=await fetch(API+path,{method:opts.method||"GET",headers,body:opts.body===undefined?undefined:JSON.stringify(opts.body),cache:"no-store"});
    const raw=await response.text();let result={};
    try{result=raw?JSON.parse(raw):{};}catch(_){result={message:raw};}
    if(!response.ok)throw new Error(result.message||("GitHub API request failed ("+response.status+")"));
    return result;
  }
  function decodeBase64(value) {
    const binary=atob(String(value||"").replace(/\s/g,"")),bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    return new TextDecoder("utf-8").decode(bytes);
  }
  function parseData(source) {
    const marker="window.PORTFOLIO_DATA",start=source.indexOf(marker);
    if(start<0)throw new Error("data.js format was not recognized.");
    const equals=source.indexOf("=",start);let json=source.slice(equals+1).trim();
    if(json.endsWith(";"))json=json.slice(0,-1).trim();
    const value=JSON.parse(json);
    if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Portfolio data must be a JSON object.");
    return value;
  }
  async function loadRepository() {
    setStatus("Loading your website files…",false);
    const ref=await api("/repos/"+OWNER+"/"+REPO+"/git/ref/heads/"+BRANCH);
    loadedHead=ref.object.sha;
    const responses=await Promise.all(ALL_FILES.map(path=>api("/repos/"+OWNER+"/"+REPO+"/contents/"+encodeURIComponent(path)+"?ref="+loadedHead)));
    originals={};
    responses.forEach((item,index)=>{originals[ALL_FILES[index]]=decodeBase64(item.content);});
    dataModel=parseData(originals["data.js"]);originalDataString=JSON.stringify(dataModel);
    pageEdits={};sourceEdits={};
    $("connected-as").textContent="Connected as @"+connectedUser+" · "+REPO+" / "+BRANCH;
    $("connect-card").hidden=true;$("workspace").hidden=false;
    renderStructuredEditor();renderPageEditor($("page-select").value);renderSourceEditor($("source-select").value);
    $("loaded-commit").textContent="Loaded from main · "+loadedHead.slice(0,7);
    setStatus("All content loaded · no unpublished changes",false);
    notify("Connected. Your website content is ready to edit.");
  }
  async function verifyConnection(value, storeSession) {
    token=value;
    const user=await api("/user"),repository=await api("/repos/"+OWNER+"/"+REPO);
    if(!repository.permissions||!repository.permissions.push)throw new Error("This GitHub token does not have write access to the OHR repository. Check Contents: Read and write.");
    connectedUser=user.login||"GitHub user";
    if(storeSession) {
      try { sessionStorage.setItem(SESSION_TOKEN_KEY,value); }
      catch (_) { throw new Error("This browser tab cannot keep the connection. Allow session storage for this site and try again."); }
    }
    await loadRepository();
  }
  async function connect(event) {
    event.preventDefault();
    const input=$("github-token"),value=input.value.trim();
    if(!value)return notify("Paste your fine-grained GitHub token first.",true);
    $("connect-button").disabled=true;$("connect-button").textContent="Checking access…";
    try {
      await verifyConnection(value,true);
      input.value="";
      notify("Connected. This tab will remember the connection until you close it or disconnect.");
    } catch(error) {
      token="";connectedUser="";
      try { sessionStorage.removeItem(SESSION_TOKEN_KEY); } catch (_) {}
      notify("Could not connect: "+error.message,true);
    } finally {
      $("connect-button").disabled=false;$("connect-button").textContent="Connect GitHub";
    }
  }
  async function reconnectCurrentTab() {
    let saved="";
    try { saved=sessionStorage.getItem(SESSION_TOKEN_KEY)||""; } catch (_) {}
    if(!saved)return;
    $("connect-button").disabled=true;$("connect-button").textContent="Restoring connection…";
    try {
      await verifyConnection(saved,false);
      notify("GitHub connection restored. You can edit and press Save Changes.");
    } catch(error) {
      token="";connectedUser="";
      try { sessionStorage.removeItem(SESSION_TOKEN_KEY); } catch (_) {}
      notify("Your saved tab connection expired or was revoked. Connect GitHub again: "+error.message,true);
    } finally {
      $("connect-button").disabled=false;$("connect-button").textContent="Connect GitHub";
    }
  }
  function keyLabel(key) {
    return String(key).replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[_-]/g," ").replace(/\b\w/g,c=>c.toUpperCase());
  }
  function getPath(root,path){return path.reduce((value,key)=>value==null?undefined:value[key],root);}
  function setPath(root,path,value) {
    if(!path.length)return;
    let current=root;for(let i=0;i<path.length-1;i++)current=current[path[i]];
    current[path[path.length-1]]=value;
  }
  function blankLike(value) {
    if(Array.isArray(value))return [];
    if(value&&typeof value==="object"){const out={};Object.keys(value).forEach(key=>out[key]=blankLike(value[key]));return out;}
    if(typeof value==="number")return 0;if(typeof value==="boolean")return false;return "";
  }
  function field(parent,key,value,path) {
    const wrap=document.createElement("div");wrap.className="editor-field";
    wrap.dataset.searchText=keyLabel(key).toLowerCase()+" "+String(value??"").toLowerCase();
    const label=document.createElement("label");label.textContent=keyLabel(key);
    const multiline=typeof value==="string"&&(value.length>95||value.includes("\n"));
    const control=multiline?document.createElement("textarea"):document.createElement("input");
    if(typeof value==="boolean")control.type="checkbox";else if(typeof value==="number")control.type="number";else if(!multiline)control.type="text";
    const fieldId="field-"+path.map(x=>String(x).replace(/[^a-z0-9]/gi,"_")).join("-");
    control.id=fieldId;label.htmlFor=fieldId;
    if(control.type==="checkbox")control.checked=value;else control.value=value==null?"":String(value);
    control.addEventListener("input",()=>{
      const next=control.type==="checkbox"?control.checked:control.type==="number"?Number(control.value):control.value;
      setPath(dataModel,path,next);updateDirty();
    });
    control.addEventListener("change",()=>{if(control.type==="checkbox"){setPath(dataModel,path,control.checked);updateDirty();}});
    wrap.append(label,control);parent.append(wrap);
  }
  function renderNode(parent,key,value,path) {
    if(Array.isArray(value)) {
      const box=document.createElement("div");box.className="data-array";
      value.forEach((item,index)=>{
        const itemBox=document.createElement("div");itemBox.className="array-item";
        const head=document.createElement("div");head.className="array-item-head";
        const title=document.createElement("span");title.textContent=keyLabel(key)+" · Item "+(index+1);
        const actions=document.createElement("div");actions.className="array-item-actions";
        [["↑","Move up"],["↓","Move down"],["Remove","Remove item"]].forEach((entry,actionIndex)=>{
          const button=document.createElement("button");button.type="button";button.textContent=entry[0];button.title=entry[1];
          button.disabled=(actionIndex===0&&index===0)||(actionIndex===1&&index===value.length-1);
          button.addEventListener("click",()=>{
            const list=getPath(dataModel,path);
            if(actionIndex===2){if(!confirm("Remove this item from "+keyLabel(key)+"?"))return;list.splice(index,1);}
            else{const target=index+(actionIndex===0?-1:1),temp=list[index];list[index]=list[target];list[target]=temp;}
            renderStructuredEditor();updateDirty();
          });actions.append(button);
        });
        head.append(title,actions);itemBox.append(head);renderNode(itemBox,String(index+1),item,path.concat(index));box.append(itemBox);
      });
      const add=document.createElement("button");add.type="button";add.className="add-item";add.textContent="+ Add "+keyLabel(key).replace(/s$/,"");
      add.addEventListener("click",()=>{const list=getPath(dataModel,path);list.push(list.length?blankLike(list[0]):"");renderStructuredEditor();updateDirty();});
      box.append(add);parent.append(box);return;
    }
    if(value&&typeof value==="object") {
      const group=document.createElement("div");group.className="data-object";
      Object.entries(value).forEach(([childKey,childValue])=>renderNode(group,childKey,childValue,path.concat(childKey)));
      parent.append(group);return;
    }
    field(parent,key,value,path);
  }
  function renderStructuredEditor() {
    const root=$("structured-editor");root.replaceChildren();if(!dataModel)return;
    Object.entries(dataModel).forEach(([key,value],index)=>{
      const details=document.createElement("details");details.className="content-group";details.open=index===0;
      const summary=document.createElement("summary");summary.textContent=keyLabel(key);
      const inner=document.createElement("div");inner.className="content-group-inner";renderNode(inner,key,value,[key]);
      details.append(summary,inner);root.append(details);
    });
    $("content-search").value="";
  }
  function applySearch() {
    const query=$("content-search").value.trim().toLowerCase();
    document.querySelectorAll(".editor-field").forEach(row=>row.classList.toggle("hidden-by-search",!!query&&!row.dataset.searchText.includes(query)));
    document.querySelectorAll(".content-group").forEach(group=>{
      const visible=[...group.querySelectorAll(".editor-field")].some(row=>!row.classList.contains("hidden-by-search"));
      group.classList.toggle("hidden-by-search",!!query&&!visible);if(query&&visible)group.open=true;
    });
  }
  function nodePath(node,root) {
    const path=[];while(node&&node!==root){const parent=node.parentNode;if(!parent)return null;path.unshift(Array.prototype.indexOf.call(parent.childNodes,node));node=parent;}
    return node===root?path:null;
  }
  function resolvePath(root,path) {
    let node=root;for(const index of path){node=node&&node.childNodes[index];if(!node)return null;}return node;
  }
  function isIgnoredText(node) {
    const parent=node.parentElement;if(!parent||!String(node.nodeValue||"").trim())return true;
    return !!parent.closest("script,style,noscript,template");
  }
  function getPageEntries(source) {
    const doc=new DOMParser().parseFromString(source,"text/html"),root=doc.documentElement,textEntries=[],walker=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;while((node=walker.nextNode())){if(isIgnoredText(node))continue;const path=nodePath(node,root);if(path)textEntries.push({type:"text",path,value:node.nodeValue});}
    const attrEntries=[],elements=[...doc.querySelectorAll("html *")],wanted=["alt","title","placeholder","aria-label"];
    elements.forEach(element=>{
      const path=nodePath(element,root);if(!path)return;
      wanted.forEach(name=>{if(element.hasAttribute(name))attrEntries.push({type:"attr",path,name,value:element.getAttribute(name)||""});});
      if(element.tagName==="META"&&(element.name==="description"||/^og:(title|description|image:alt)$/.test(element.getAttribute("property")||"")||/^twitter:(title|description)$/.test(element.name||""))&&element.hasAttribute("content"))
        attrEntries.push({type:"attr",path,name:"content",value:element.getAttribute("content")||""});
    });
    return {doc,textEntries,attrEntries};
  }
  function pageEditKey(entry){return entry.type==="text"?"text:"+entry.path.join("."):"attr:"+entry.path.join(".")+":"+entry.name;}
  function renderPageEditor(page) {
    const root=$("page-text-editor");root.replaceChildren();const source=originals[page];
    if(!source){root.textContent="This page has not been loaded.";return;}
    const entries=getPageEntries(source),edits=pageEdits[page]||{};
    entries.textEntries.concat(entries.attrEntries).forEach((entry,index)=>{
      const key=pageEditKey(entry),current=Object.prototype.hasOwnProperty.call(edits,key)?edits[key]:entry.value;
      const row=document.createElement("div");row.className="page-text-row";
      row.dataset.searchText=(entry.type==="attr"?entry.name:"text")+" "+entry.value.toLowerCase();
      const meta=document.createElement("div");meta.className="page-text-meta";
      meta.textContent=entry.type==="attr"?entry.name.toUpperCase()+" · "+(index+1):"Text "+(index+1);
      const control=entry.value.length>90||entry.value.includes("\n")?document.createElement("textarea"):document.createElement("input");
      control.value=current;control.setAttribute("aria-label","Edit "+meta.textContent);
      control.addEventListener("input",()=>{
        if(!pageEdits[page])pageEdits[page]={};pageEdits[page][key]=control.value;
        row.dataset.searchText=(meta.textContent+" "+control.value).toLowerCase();updateDirty();
      });
      row.append(meta,control);root.append(row);
    });
    $("page-search").value="";root.dataset.entryCount=String(entries.textEntries.length+entries.attrEntries.length);
  }
  function renderSourceEditor(file){$("source-editor").value=sourceEdits[file]!==undefined?sourceEdits[file]:(originals[file]||"");}
  function updateDirty(){const changed=hasChanges();setStatus(changed?"Unpublished edits are ready":"No unpublished changes",changed);}
  function collectChangedFiles() {
    const changed={};
    if(JSON.stringify(dataModel)!==originalDataString)changed["data.js"]="window.PORTFOLIO_DATA = "+JSON.stringify(dataModel,null,2)+";\n";
    Object.entries(pageEdits).forEach(([page,edits])=>{
      if(!Object.keys(edits).length)return;
      const doc=new DOMParser().parseFromString(originals[page],"text/html"),root=doc.documentElement;
      Object.entries(edits).forEach(([key,value])=>{
        if(key.startsWith("text:")){
          const path=key.slice(5).split(".").filter(Boolean).map(Number),node=resolvePath(root,path);
          if(!node||node.nodeType!==Node.TEXT_NODE)throw new Error("A text field moved in "+page+". Reload the page editor and try again.");
          node.nodeValue=value;
        }else{
          const rest=key.slice(5),split=rest.lastIndexOf(":"),path=rest.slice(0,split).split(".").filter(Boolean).map(Number),name=rest.slice(split+1),element=resolvePath(root,path);
          if(!element||element.nodeType!==Node.ELEMENT_NODE)throw new Error("A page attribute moved in "+page+". Reload and try again.");
          element.setAttribute(name,value);
        }
      });
      if(!doc.documentElement||!doc.head||!doc.body)throw new Error("Invalid HTML structure in "+page);
      changed[page]="<!doctype html>\n"+doc.documentElement.outerHTML+"\n";
    });
    Object.entries(sourceEdits).forEach(([file,value])=>{if(value!==originals[file])changed[file]=value;});
    return changed;
  }
  function validateChangedFiles(changed) {
    Object.entries(changed).forEach(([file,content])=>{
      if(file.endsWith(".js"))new Function(content);
      else if(file.endsWith(".html")){
        const doc=new DOMParser().parseFromString(content,"text/html");
        if(!doc.documentElement||!doc.head||!doc.body)throw new Error("HTML validation failed for "+file);
      }else if(file==="data.js")parseData(content);
    });
  }
  async function publish() {
    if(!token)return notify("Connect GitHub once in this tab before saving.",true);
    let changed;
    try{
      changed=collectChangedFiles();const files=Object.keys(changed);
      if(!files.length)return notify("There are no changes to publish.");
      validateChangedFiles(changed);
      $("publish-button").dataset.busy="1";$("publish-button").disabled=true;$("publish-button").textContent="Saving…";
      setStatus("Checking the latest GitHub version…",true);
      const ref=await api("/repos/"+OWNER+"/"+REPO+"/git/ref/heads/"+BRANCH);
      if(ref.object.sha!==loadedHead)throw new Error("The GitHub branch changed after you loaded this editor. Reload from GitHub to avoid overwriting someone else's changes.");
      const parent=await api("/repos/"+OWNER+"/"+REPO+"/git/commits/"+loadedHead);
      const blobPairs=await Promise.all(files.map(async file=>{
        const blob=await api("/repos/"+OWNER+"/"+REPO+"/git/blobs",{method:"POST",body:{content:changed[file],encoding:"utf-8"}});
        return {path:file,mode:"100644",type:"blob",sha:blob.sha};
      }));
      const tree=await api("/repos/"+OWNER+"/"+REPO+"/git/trees",{method:"POST",body:{base_tree:parent.tree.sha,tree:blobPairs}});
      const commit=await api("/repos/"+OWNER+"/"+REPO+"/git/commits",{method:"POST",body:{message:"Update OHR website content from Content Studio",tree:tree.sha,parents:[loadedHead]}});
      const latest=await api("/repos/"+OWNER+"/"+REPO+"/git/ref/heads/"+BRANCH);
      if(latest.object.sha!==loadedHead)throw new Error("The main branch changed during publishing. Nothing was pushed. Reload and try again.");
      await api("/repos/"+OWNER+"/"+REPO+"/git/refs/heads/"+BRANCH,{method:"PATCH",body:{sha:commit.sha,force:false}});
      files.forEach(file=>{originals[file]=changed[file];});loadedHead=commit.sha;
      originalDataString=JSON.stringify(dataModel);pageEdits={};sourceEdits={};
      renderStructuredEditor();renderPageEditor($("page-select").value);renderSourceEditor($("source-select").value);
      $("loaded-commit").textContent="Saved commit · "+commit.sha.slice(0,7);setStatus("Saved to GitHub · live website is updating automatically",false);
      notify("Saved successfully. Your live website is now updating automatically through GitHub Pages.");
      const link=document.createElement("a");link.href=commit.html_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="View GitHub commit ↗";link.className="admin-help-link";$("save-status").append(" ",link);
    }catch(error){notify("Publish failed: "+error.message,true);setStatus("Publish failed · your edits are still here",true);}
    finally{$("publish-button").dataset.busy="0";$("publish-button").textContent="Save Changes";updatePublishState();}
  }
  function disconnect() {
    if(hasChanges()&&!confirm("You have unpublished edits. Disconnect and discard them?"))return;
    token="";connectedUser="";try{sessionStorage.removeItem(SESSION_TOKEN_KEY);}catch(_){}originals={};dataModel=null;originalDataString="";pageEdits={};sourceEdits={};
    $("workspace").hidden=true;$("connect-card").hidden=false;$("github-token").value="";setStatus("Disconnected",false);
    notify("GitHub token cleared from this browser tab.");
  }
  function switchTab(name) {
    document.querySelectorAll(".admin-tab").forEach(button=>{
      const active=button.dataset.tab===name;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active));
    });
    $("content-panel").hidden=name!=="content";$("pages-panel").hidden=name!=="pages";$("code-panel").hidden=name!=="code";
  }
  $("connect-form").addEventListener("submit",connect);
  $("publish-button").addEventListener("click",publish);
  $("disconnect-button").addEventListener("click",disconnect);
  $("reload-button").addEventListener("click",async()=>{
    if(hasChanges()&&!confirm("Reload from GitHub and discard your unpublished edits?"))return;
    try{await loadRepository();}catch(error){notify("Reload failed: "+error.message,true);}
  });
  $("content-search").addEventListener("input",applySearch);
  $("page-select").addEventListener("change",event=>renderPageEditor(event.target.value));
  $("page-search").addEventListener("input",()=>{
    const query=$("page-search").value.trim().toLowerCase();
    document.querySelectorAll(".page-text-row").forEach(row=>row.hidden=!!query&&!row.dataset.searchText.includes(query));
  });
  $("source-select").addEventListener("change",event=>renderSourceEditor(event.target.value));
  $("source-editor").addEventListener("input",()=>{
    const file=$("source-select").value;sourceEdits[file]=$("source-editor").value;
    if(sourceEdits[file]===originals[file])delete sourceEdits[file];updateDirty();
  });
  document.querySelectorAll(".admin-tab").forEach(button=>button.addEventListener("click",()=>switchTab(button.dataset.tab)));
  window.addEventListener("beforeunload",event=>{if(hasChanges()){event.preventDefault();event.returnValue="";}});
  reconnectCurrentTab();
})();