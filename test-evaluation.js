const {classify}=require('./model');
const cases=[['none of the websites load even with wifi connected','no_connection'],['every device stopped getting internet','no_connection'],['connected to wifi but browser will not open pages','no_connection'],['internet down on my home network','no_connection'],
['one room upstairs has very low signal','weak_signal'],['video stutters when far from the router','weak_signal'],['wireless coverage in bedroom is poor','weak_signal'],['wifi drops away from the router','weak_signal'],
['I need to join wifi on my new tablet','connect_device'],['where is the password to join my network','connect_device'],['phone will not connect to my wifi network','connect_device'],['add laptop to home wifi','connect_device'],
['streaming apps on television keep freezing','television'],['smart tv picture is blank','television'],['set top box has no picture','television'],['tv app will not stream','television'],
['new modem arrived and needs installation','setup'],['need help connecting router cables for setup','setup'],['first time broadband setup with new modem','setup'],['where should I position new router','setup'],
['pineapple delivery arrived late',null],['router',null],['please help',null],['how can I access my account',null],['very poor quality',null]];
let correct=0,wrong=0,abstain=0,correctAbstain=0;
for(const [s,want] of cases){let r=classify(s);if(r.intent===want){if(want===null)correctAbstain++;else correct++}else if(r.intent===null)abstain++;else wrong++;console.log(JSON.stringify({text:s,expected:want,predicted:r.intent,confidence:Math.round(r.confidence*100)}))}
console.log(JSON.stringify({cases:cases.length,correct,correctAbstain,abstain,wrong,note:'Synthetic development stress set; not real-world or held-out user validation.'}));
