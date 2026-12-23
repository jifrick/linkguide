/* LinkGuide: tiny local multinomial Naive Bayes model, trained on original synthetic examples.
   No data leaves the device. This is intent classification, not a generative LLM. */
(function(root){
"use strict";
const examples={
 no_connection:["wifi not working","internet is down","no internet connection","router says no internet","cannot connect to the internet","wifi connected but nothing loads","internet completely stopped","nothing opens online","all devices offline","broadband stopped working","network unavailable","connected without internet","web browser page loading fails","websites fail to load after wifi connected"],
 weak_signal:["slow wifi in my bedroom","wifi weak far from router","connection drops upstairs","video buffering away from router","signal keeps dropping","wifi is slow in one room","low wifi bars","poor wireless signal","internet fine near router but slow upstairs","wifi intermittent in bedroom","coverage problem","weak signal"],
 connect_device:["connect my phone to wifi","add a new device to wireless network","join wifi on tablet","how do i find network name","connect my laptop to the router","new tv connect to wifi","cannot find wifi network on phone","forgot wifi network","how to connect device","new phone wifi setup","wifi password not accepted","join the network"],
 television:["tv won't show apps","streaming app keeps buffering on television","set top box is blank","smart tv cannot stream","no tv picture","television connected but streaming fails","set top box not working","remote control won't open netflix","tv apps not loading","video freezes on tv","tv screen blank","streaming television problem"],
 setup:["install new router","setting up broadband modem","where does router cable go","first time home internet setup","how to set up router","new wifi router arrived","plug in modem","start router for first time","new router installation","connect cables to router","how to position new router","setting up my home network"]
};
const keys=Object.keys(examples);
const tokenize=s=>(String(s).toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!["a","the","my","is","to","i","on","in","of","and","it","how","do","for","but","with"].includes(w));
const vocab=new Set(), counts={}, totals={};
for(const k of keys){counts[k]=Object.create(null);totals[k]=0;for(const sentence of examples[k])for(const w of tokenize(sentence)){vocab.add(w);counts[k][w]=(counts[k][w]||0)+1;totals[k]++;}}
function classify(text){
 const words=tokenize(text),known=words.filter(w=>vocab.has(w));
 if(new Set(known).size<2)return {intent:null,confidence:0,matched:[],reason:"Not enough familiar troubleshooting terms."};
 const scores=keys.map(k=>({intent:k,score:known.reduce((s,w)=>s+Math.log(((counts[k][w]||0)+1)/(totals[k]+vocab.size)),Math.log(1/keys.length))})).sort((a,b)=>b.score-a.score);
 const max=scores[0].score,den=scores.reduce((s,x)=>s+Math.exp(x.score-max),0);
 const confidence=1/den, runnerUp=Math.exp(scores[1].score-max)/den, coverage=known.length/Math.max(1,words.length);
 const matched=[...new Set(known.filter(w=>counts[scores[0].intent][w]))];
 const accepted=confidence>=.40&&confidence-runnerUp>=.10&&coverage>=.40&&matched.length>=2; return {intent:accepted?scores[0].intent:null,confidence,matched,reason:accepted?"Local classifier matched your words to a guide.":"More detail needed."};
}
root.LinkGuideModel={classify,examples,tokenize};
if(typeof module!=="undefined")module.exports=root.LinkGuideModel;
})(typeof globalThis!=="undefined"?globalThis:this);
