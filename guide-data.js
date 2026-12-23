/* Original, carrier-independent guide content. */
(function(root){ const guides={
no_connection:{name:"No internet",mark:"01",desc:"Wi-Fi is connected, but pages won't load.",steps:[
["Check the router lights","Find the power and internet lights. If the power light is off, check the power connection.","Lights differ by model; rely on text labels or ask someone to describe them."],
["Check whether other devices work","Try loading a familiar webpage on another device, if one is available. If it works there, the issue may be limited to your original device.","You do not need to download anything or enter a password."],
["Restart only if it is safe","If your provider recommends it and no essential device relies on this connection, switch the router off, wait 30 seconds, switch it on, and wait a few minutes.","Do not factory reset. Skip this step if you can't safely reach the router."]]},
weak_signal:{name:"Weak or slow Wi-Fi",mark:"02",desc:"Connection drops, especially in another room.",steps:[
["Test closer to the router","If you can move safely, try using your device in a spot closer to the router.","If moving is difficult, ask someone you trust to test for you."],
["Reduce nearby obstructions","Keep the router in an open, upright position, away from large metal objects and closed cupboards.","Do not move heavy devices or disconnect cables."],
["Try another device","Check another device in the same room. If both are slow, document where the problem occurs for your provider.","A provider can assess coverage, capacity and placement options."]]},
connect_device:{name:"Connect a device",mark:"03",desc:"Join a phone, computer or tablet to Wi-Fi.",steps:[
["Open Wi-Fi settings","On your device, open Settings and choose Wi-Fi. Make sure Wi-Fi is switched on.","Names and menus may be different on your device."],
["Choose your own network","Look for the network name printed on your router or provided by your service provider.","Only select your own trusted network. Do not share your password here."],
["Enter the password on your device","Enter the Wi-Fi password directly into your device's own Wi-Fi settings. Check capitalization.","If you can't locate the password, ask your provider instead of resetting the router."]]},
television:{name:"TV or streaming",mark:"04",desc:"A connected TV or streaming app is not working.",steps:[
["Check the TV input","Make sure the television is on and the selected input is the one connected to your set-top box or streaming device.","Use your remote or device accessibility controls."],
["Check the connection","Open the TV's network settings and look for its connection status. Try a different app if available.","A streaming service outage may affect just one app."],
["Restart the app or TV gently","Close and open the streaming app. If appropriate, restart the TV using its normal power control.","Don't unplug hard-to-reach equipment, change accounts or reset the device."]]},
setup:{name:"Set up a router",mark:"05",desc:"Start using a new home internet router.",steps:[
["Locate the provider's setup instructions","Identify the router model and use the instructions provided with it. Keep the router on a stable, ventilated surface.","This guide is generic; exact ports and setup vary by model."],
["Check the labeled connections","With the equipment positioned safely, check that the provider's designated internet cable and power adapter are connected according to its instructions.","Do not force any cable or handle exposed wiring."],
["Wait for normal status","Power on as described in the provider's guide and allow the startup time. Then use your device's Wi-Fi settings to join your trusted network.","If activation is pending or indicators show an error, contact the provider."]]}
}; root.LinkGuideGuides=guides; if(typeof module!=="undefined")module.exports=guides; })(typeof globalThis!=="undefined"?globalThis:this);
