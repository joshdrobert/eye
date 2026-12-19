'use strict';
const refs=[[36943975, "Understanding spherical equivalent"], [22913870, "Repeatability of Snellen and ETDRS measurements"], [35858196, "Predicting versus measuring tissue alteration"], [30690129, "Validation of percent tissue altered as a risk factor"], [19278459, "Spectacle and contact lens optics"]],tips=["Use both signed powers from one eye. Enter zero cylinder explicitly for a spherical lens. Axis is outside the scope of this summary.", "Use the chart distance as the numerator. A fraction of 6/12 represents the same ratio as 20/40. Keep the chart type in the record when comparing visits.", "Enter all three thicknesses in micrometres for one eye. Identify whether the flap thickness was measured or planned. Carry the same values to the tissue percentage.", "Use preoperative central corneal thickness for the denominator. Keep planned and measured thicknesses separate. Review the remaining bed with the paired calculation.", "Enter signed power for one meridian. Use the measured distance between the back of the spectacle lens and the corneal vertex. Changing the sign changes the direction of the correction."],groups=["Refraction", "Visual acuity", "LASIK \u00b7 thickness", "LASIK \u00b7 proportion", "Refraction \u00b7 vertex"]
const $=id=>document.getElementById(id)
const picker=[...document.querySelectorAll('.picker a')]
let current, last, demo=false, transfer,active,version=0
const rounds=(n,d=3)=>n===0?'0':Math.abs(n)<.001?Number(n.toPrecision(3)).toString():Number(n.toFixed(d)).toString()
const choices=()=>null
function field([label,min,max,example],i){
 const k='v'+i,opt=choices(current.name,i)
 const unit=label.match(/ \(([^()]+)\)$/)?.[1]||''
 const title=label.replace(/ \([^()]+\)$/,'')
 if(unit==='yes/no')return '<div class="field" role="group" aria-labelledby="label'+i+'"><span id="label'+i+'">'+title+'</span><div class="switch">'+['No','Yes'].map((x,j)=>'<label><input type="radio" name="'+k+'" value="'+j+'">'+x+'</label>').join('')+'</div></div>'
 if(opt)return '<label class="field">'+title+'<span class="control"><select id="'+k+'"><option value="">Choose</option>'+opt.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></span></label>'
 const integer=unit==='integer'
 return '<label class="field">'+title+'<span class="control"><input id="'+k+'" type="text" autocomplete="off" inputmode="'+(integer?'numeric':min<0?'text':'decimal')+'" placeholder="'+(integer||unit==='fraction'?min+'–'+max:'Enter value')+'" maxlength="18"><span class="unit">'+(integer?'':unit)+'</span></span></label>'
}
function raw(i){return $('v'+i)?.value??document.querySelector('[name=v'+i+']:checked')?.value??''}
function set(i,v){if($('v'+i))$('v'+i).value=v;else document.querySelectorAll('[name=v'+i+']').forEach(e=>e.checked=String(v)===e.value)}
function cross(name,[a,b,c,d,e,f]){
 if(active===11&&(a<=b))return "Systolic pressure must exceed diastolic pressure."

 if(name.startsWith('LASIK')&&b+c>=a)return 'Flap and ablation together must be thinner than the cornea.'
 return ''
}
functions[5]=(a,b)=>b%90===45?0:-a*Math.cos(b*Math.PI/90)/2
function calculate(){
 version++;$('fields').inert=demo;if($('quick'))$('quick').inert=demo;$('breakdown').replaceChildren();$('mode').hidden=!demo;$('clear').textContent=demo?'Start blank':'Clear';last=null;transfer=null;$('copy').disabled=true;$('copy').textContent='Copy result';$('pair').hidden=true;$('value').textContent='';$('summary').textContent=''
 const nums=[];let error='',missing=0
 current.fields.forEach(([label,min,max],i)=>{
  const rawValue=raw(i).trim().replace('−','-'),x=Number(rawValue)
  const invalid=rawValue!==''&&(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(rawValue)||!Number.isFinite(x)||x<min||x>max||(label.endsWith('(integer)')&&!Number.isInteger(x)))
  $('v'+i)?.setAttribute('aria-invalid',String(invalid))
  if(invalid&&!error)error=label.replace(' (integer)','')+' requires '+(label.endsWith('(integer)')?'a whole number':'a value')+' from '+min+' to '+max+'.'
  if(rawValue==='')missing++
  nums.push(x)
 })
 if(!missing&&!error)error=cross(current.name,nums)
 $('status').textContent=error?'Check measurements':demo?'Example result':missing?'Measurements':'Result'
 if(error||missing){$('summary').textContent=error||('Complete '+missing+' more '+(missing===1?'field':'fields')+' to calculate.');return}
 const result=functions[active](...nums)
 if(!Number.isFinite(result)){$('summary').textContent='Check the values and units.';return}
 explain(nums,result);last=rounds(result)+' '+current.unit
 $('value').textContent=rounds(result);$('summary').textContent=' '+current.unit
 $('copy').disabled=false
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('value').animate([{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180})
 const pair=(id,values,text)=>{transfer={id,values,demo};$('pair').hidden=false;$('pair').textContent=text+' →'}
 if(current.name.startsWith('LASIK'))pair(5-active,nums,active===2?'Calculate percent tissue altered':'Calculate residual bed')
}
function show(idx,carry){
 active=idx;current=models[idx];
 if(current.second){$('second').href=current.second;$('second').textContent=current.secondName+' ↗';$('steps').textContent=current.method;$('focusLabel').textContent=current.group}
 else {$('second').href='https://pubmed.ncbi.nlm.nih.gov/'+refs[idx][0]+'/';$('second').textContent=refs[idx][1]+' ↗';$('steps').textContent=tips[idx];$('focusLabel').textContent=groups[idx]}demo=carry?.demo??false;const m=current
 picker.forEach((e,i)=>i===idx?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'))
 document.title=m.name+' · '+specialty
 $('title').textContent=m.name;$('purpose').textContent=m.purpose;$('hint').textContent=m.limit
 $('fields').innerHTML=m.fields.map(field).join('')
 $('equation').textContent=m.formula
 $('paper').href=m.url;$('paper').textContent=(m.title.length>145?(m.title.slice(0,140).split(' ').slice(0,-1).join(' ')+'…'):m.title)+' ↗';$('paper').title=m.title;$('ref').textContent=m.cite;$('loc').textContent=m.locator
 if(carry?.demo)m.fields.forEach((f,i)=>set(i,f[3]));if(carry)carry.values.forEach((v,i)=>{if(v!==null)set(i,v)})
 calculate()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('work').animate([{opacity:.98,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:240})
}
function route(){
 const id=models.findIndex(m=>location.hash?'#'+m.slug===location.hash:location.pathname.split('/').includes(m.slug));if(id<0)return show(Number(document.body.dataset.tool))
 const carry=transfer?.id===id&&transfer?.selected?transfer:null;show(id,carry)
}
$('pair').onclick=()=>{if(transfer){transfer.selected=true;try{history.pushState(null,'',picker[transfer.id].href);route();$('title').focus()}catch{history.pushState(null,'','#'+models[transfer.id].slug);route()}}}
$('example').onclick=()=>{current.fields.forEach((f,i)=>set(i,f[3]));demo=true;calculate()}
$('clear').onclick=()=>{show(active);$('fields').querySelector('input,select')?.focus({preventScroll:true})}
$('fields').oninput=()=>{calculate()}
$('copy').onclick=async()=>{
 if(last===null)return
 const v=version,text=(demo?'Example · ':'')+current.name+' — '+last+(current.slug==='power-vectors'?' · '+rounds(oblique(Number(raw(0).replace('−','-')),Number(raw(1))))+' D · J45':'')+'\n'+current.fields.map(([l],i)=>l+' '+(l.includes('yes/no')?(raw(i)==='1'?'Yes':'No'):$('v'+i)?.selectedOptions?.[0]?.textContent??raw(i))).join(' · ')+'\n'+current.url
 try{await navigator.clipboard.writeText(text);if(v===version)$('copy').textContent='Copied'}catch{if(v===version){const range=document.createRange();range.selectNodeContents($('readout'));getSelection().removeAllRanges();getSelection().addRange(range);$('copy').textContent='Select and copy'}}
}
addEventListener('popstate',()=>{if(!location.hash)route()});addEventListener('hashchange',()=>{route();$('title').focus({preventScroll:true});if(innerWidth<761)$('work').scrollIntoView({block:'start'})})
addEventListener('pageshow',e=>{if(e.persisted)show(active)})
route()

function oblique(cylinder,axis){
 return axis%90===0?0:-cylinder*Math.sin(axis*Math.PI/90)/2
}
function explain([a,b,c,d,e,f,g,h],r){
 const box=$('breakdown'),fmt=x=>rounds(x,3)
 const facts=(...pairs)=>pairs.map(([l,v])=>'<div class="fact"><span>'+l+'</span><b>'+v+'</b></div>').join('')
 const segments=(arr,lab)=>'<div class="meter" aria-label="'+lab+'">'+arr.map(x=>'<i style="flex:'+x+'"></i>').join('')+'</div>'
 const split=(values,labels)=>segments(values,'Relative contributions')+facts(...values.map((v,i)=>[labels[i],fmt(v)]))
 const rule=(x,y,xlab,ylab,unit='mm')=>{
  const w=240/Math.max(x,y,1)
  return '<div class="rule">'+[[x,xlab],[y,ylab]].map(([z,l])=>'<div><div>'+l+' <b>'+fmt(z)+' '+unit+'</b></div><svg viewBox="0 0 252 15" aria-hidden="true"><path d="M4 8H248" stroke="currentColor" opacity=".15"/><path d="M4 2V14M4 8H'+(4+z*w)+'m0 -6v12" stroke="currentColor" stroke-width="2.5"/></svg></div>').join('')+'</div>'
 }
 const ring=(n,label)=>{
   const size=226.195
   return '<div class="dial"><svg viewBox="0 0 86 86" aria-hidden="true"><circle cx="43" cy="43" r="36" fill="none" stroke="currentColor" opacity=".12" stroke-width="8"/><circle cx="43" cy="43" r="36" fill="none" stroke="currentColor" transform="rotate(-90 43 43)" stroke-dasharray="'+size+'" stroke-dashoffset="'+(size*(1-n/100))+'" stroke-width="8" class="dialline"/></svg><div><b>'+fmt(n)+'%</b><br>'+label+'</div></div>'
 }
 const marks=n=>'<div class="marks">'+Array.from({length:n},(_,i)=>'<span class="'+(i<r?'on':'')+'">'+(i+1)+'</span>').join('')+'</div>'
 let body=''
 switch(current.name){
 case 'Vertex distance conversion':body=facts(['Spectacle plane',fmt(a)+' D'],['Power change',fmt(r-a)+' D'],['Vertex distance',fmt(b)+' mm']);break
 case 'Spherical equivalent':body=facts(['Sphere',fmt(a)+' D'],['Half cylinder',fmt(b/2)+' D']);break
 case 'Snellen to logMAR':body=facts(['Snellen',fmt(a)+' / '+fmt(b)],['Decimal acuity',fmt(a/b)]);break
 case 'LASIK residual stromal bed':case 'LASIK percent tissue altered':body=segments([b,c,a-b-c],'Flap, ablation and remaining bed')+facts(['Flap',fmt(b)+' µm'],['Ablation',fmt(c)+' µm'],['Bed',fmt(a-b-c)+' µm']);break
 }
 if(active>=5){
 const v=[a,b,c,d,e,f]
 const details=current.fields.map(([lab],i)=>[lab,fmt(v[i])])
 if(current.slug==='power-vectors')details.unshift(['J45',fmt(oblique(a,b))+' D'])
 if(current.slug==='tip-apex')details.unshift(['Corrected AP',fmt(a*e/c)+' mm'],['Corrected lateral',fmt(b*e/d)+' mm'])
 if(current.slug==='iol-error')details.unshift(['Absolute error',fmt(Math.abs(r))+' D'])
 if(current.slug==='mopp')details.unshift(['Mean arterial pressure',fmt((a+2*b)/3)+' mmHg'])
 if(current.slug==='finger-tam')details.unshift(['Active flexion',fmt(a+b+c)+'°'],['Total deficit',fmt(d+e+f)+'°'])
 if(current.slug==='cup-disc')details.unshift(['Larger ratio',a===b?'Equal':a>b?'Right':'Left'])
 if(current.slug==='lip-height')details.unshift(['Repaired − unaffected',fmt(a-b)+' mm'])
 if(current.slug==='octa-scale')details.unshift(['Linear factor',fmt(r/b)+' ×'])
 body=facts(...details)
 }
 if(current.slug==='power-vectors'){
  const j=oblique(a,b),scale=43/Math.max(0.5,Math.abs(a)/2),x=94+r*scale,y=65-j*scale
  body='<svg role="img" aria-label="Power vector plot. J0 horizontal, J45 vertical. Ring at '+fmt(43/scale)+' diopters." viewBox="0 0 188 134" style="display:block;width:min(100%,240px);margin:auto;color:inherit"><circle cx="94" cy="65" r="43" fill="none" stroke="currentColor" opacity=".32"/><path d="M37 65H151M94 15V115" stroke="currentColor" opacity=".35"/><g fill="currentColor" font-size="10" text-anchor="middle"><text x="94" y="11">+J45</text><text x="94" y="126">−J45</text><text x="166" y="68">+J0</text><text x="22" y="68">−J0</text></g><path d="M94 65L'+x+' '+y+'" stroke="currentColor" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="currentColor"/></svg>'+facts(['Ring radius',fmt(43/scale)+' D'])+body
 }
 box.innerHTML=body
}

$('motion').onclick=()=>{const stopped=document.body.classList.toggle('paused');$('motion').textContent=stopped?'Resume motion':'Pause motion';$('motion').setAttribute('aria-pressed',String(stopped))}
function reflectInputs(){
 const invalid=Array.from(document.querySelectorAll('#fields [aria-invalid="true"]'))
 document.querySelectorAll('.inlineIssue').forEach(e=>e.remove())
 for(const node of invalid){
  const issue=document.createElement('span')
  issue.className='inlineIssue'
  issue.textContent=$('summary').textContent
  const row=node.closest('.field')
  if(row&&node===invalid[0])row.append(issue)
 }
}
new MutationObserver(reflectInputs).observe($('summary'),{childList:true})
