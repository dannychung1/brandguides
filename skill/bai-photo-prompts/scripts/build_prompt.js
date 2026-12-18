#!/usr/bin/env node
// Runs the Image prompt builder's own engine (ad-data.js + ad-moments.js + ad-v3.js, copied from the live guide)
// so the skill writes exactly what the builder would.
// Usage:
//   node build_prompt.js options                 list every field and its choices
//   node build_prompt.js build '<selection json>' write the scene prompt
//   node build_prompt.js place '<selection json>' write the placement prompt for floating slides (pro hero only)
//   node build_prompt.js route '<selection json>' write the scene prompt as JSON with the model to use: {prompt, model, alt, why}
//   A selection can carry "moment": a new moment written for this brief (see references/moment-writing.md):
//     {"fr":"the frame, one frozen instant","b":"before|during|after","g":"where the eyes go","at":"where it happens, e.g. in a small glass-walled meeting room","pl":"or a place key for transit, lobby, café, street","pair":true|false}
//   The engine still makes every other choice (casting, wardrobe, light, lens, must-holds).
const fs=require('fs'),vm=require('vm'),path=require('path');
const ctx={window:{},console,Math,Object,Array,JSON,String,Number,RegExp,Date,parseInt,parseFloat,isNaN};ctx.self=ctx;vm.createContext(ctx);
for(const f of ['ad-data.js','ad-moments.js','ad-v3.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx);
const AD=ctx.window.AD||ctx.AD;
const [cmd,arg]=process.argv.slice(2);
const FIELDS={
  facet:['Professional','Product','Presentation'],
  role:Object.keys(AD.ROLES),gender:['Male','Female','Other'],age:AD.AGES,race:AD.RACES,build:Object.keys(AD.BUILDS),
  setting:Object.keys(AD.SETTINGS),layout:Object.keys(AD.LAYOUTS),ground:Object.keys(AD.GROUNDS),
  style:['Candid','Portrait','Detail'],shot:Object.keys(AD.SHOTS),pshot:Object.keys(AD.PSHOTS),
  light:['Mixed','Sun','Soft','Backlit','Low-key'],
  wear:['Brand color','Neutral'],float:['No','Slides'],panels:'1 to 6',copy:['None','Yes']
};
const DEF={facet:'Professional',role:FIELDS.role[0],gender:'Female',age:FIELDS.age[0],race:FIELDS.race[0],build:FIELDS.build[0],setting:FIELDS.setting[0],layout:FIELDS.layout[0],ground:'Light',style:'Candid',shot:FIELDS.shot[0],pshot:FIELDS.pshot[0],light:'Mixed',wear:'Brand color',float:'No',panels:3,copy:'None'};
if(cmd==='options'){console.log(JSON.stringify(FIELDS,null,1));process.exit(0)}
if(!['build','place','route'].includes(cmd)){console.error('use: options | build <json> | route <json> | place <json>');process.exit(1)}
const sel=Object.assign({},DEF,JSON.parse(arg||'{}'));
const bad=Object.entries(sel).filter(([k,v])=>Array.isArray(FIELDS[k])&&!FIELDS[k].includes(v));
if(bad.length){console.error('Unknown choice: '+bad.map(([k,v])=>k+'='+v).join(', ')+'. Run "options" to see the menus.');process.exit(1)}
if(sel.ground==='Sampled'&&!/^#[0-9A-F]{6}$/i.test(sel.sampleHex||'')){console.error('ground=Sampled needs sampleHex (#RRGGBB), sampleBase and sampleTone (Light or Dark).');process.exit(1)}
const PL=['subway','bus','taxi','car','train','platform','gate','lounge','plane','ferry','lobby','cafe','street'];
if(sel.moment){const m=sel.moment;delete sel.moment;
  const err=[];if(typeof m.fr!=='string'||m.fr.length<20)err.push('fr: one sentence, the frozen instant');if(!['before','during','after'].includes(m.b))err.push('b: before, during or after');if(typeof m.g!=='string'||!m.g)err.push('g: where the eyes go');if(m.pl&&!PL.includes(m.pl))err.push('pl: one of '+PL.join(', ')+', or leave it out');
  if(err.length){console.error('Moment needs: '+err.join('; '));process.exit(1)}
  if(sel.facet!=='Professional'){console.error('A new moment is for the Professional hero (facet Professional).');process.exit(1)}
  if(sel.style!=='Candid'){console.error('A new moment needs style Candid; it was '+sel.style+'.');process.exit(1)}
  if(m.pl==='street'||PL.slice(0,10).includes(m.pl))sel.setting='In transit';else if(m.pl==='lobby')sel.setting='Lobby';else if(m.pl==='cafe')sel.setting='Café';
  if(!JSON.parse(arg).shot)sel.shot='Medium shot';
  AD.MOMENTS=['early','mid','senior','exec'].map(s=>({s,t:'any',d:0,w:m.fr,fr:m.fr,b:m.b,g:m.g,pl:m.pl,at:m.pl?undefined:(m.at||''),pair:m.pair?1:0,set:[sel.setting],pr:[]}));
}
AD.reroll&&AD.reroll();
if(cmd==='route'){const prompt=AD.build(sel.facet,sel),h=AD.modelHint(sel.facet,sel);console.log(JSON.stringify({prompt,model:h.model,alt:h.alt,why:h.why},null,1))}else console.log(cmd==='build'?AD.build(sel.facet,sel):AD.place(sel));
