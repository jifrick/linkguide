const assert=require('node:assert/strict'),{classify}=require('./model');
const cases=[
 ['internet stopped working','no_connection'],['all devices are offline','no_connection'],['wifi connected but pages not loading','no_connection'],
 ['slow wifi upstairs','weak_signal'],['weak signal far from router','weak_signal'],['wifi drops in bedroom','weak_signal'],
 ['connect a new phone to network','connect_device'],['wifi password rejected','connect_device'],['join wifi on laptop','connect_device'],
 ['streaming television problem','television'],['smart tv apps not loading','television'],['set top box blank','television'],
 ['install a new router','setup'],['first time modem setup','setup'],['plug in broadband router','setup'],
 ['pineapple xyz',null],['help',null],['',null],['  ',null],['router',null]];
let failed=0;
for(const [prompt,want] of cases){const out=classify(prompt);try{assert.equal(out.intent,want);assert(out.confidence>=0&&out.confidence<=1);console.log('PASS',prompt||'(empty)')}catch(e){failed++;console.log('FAIL',prompt,'expected',want,'got',out.intent,out.confidence)}}
if(failed){console.error(failed+' failures');process.exitCode=1}else console.log(cases.length+' tests passed');
