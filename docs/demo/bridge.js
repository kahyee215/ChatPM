window.chatpmLang=parent.demoLang();
window.openai={widgetState:{privateContent:{version:5,data:structuredClone(parent.demoState())}},setWidgetState:async v=>parent.saveCard(v.privateContent.data),sendFollowUpMessage:async()=>{}};
window.webkit={messageHandlers:{
 managerAction:{postMessage:m=>parent.managerAction(m,window)},
 proceed:{postMessage:async job=>{const request=crypto.randomUUID(),steps=job.steps.map(s=>({...s})),index=steps.findIndex(s=>!s.done);if(index>=0){steps[index].done=true;steps[index].block=''}const receipt=window.chatpmApplyProceed({...job,token:request},{request,steps,options:[],complete:steps.every(s=>s.done)});parent.didProceed();return ui(receipt)}},
 explain:{postMessage:async raw=>parent.describeTask(JSON.parse(raw))},
 splitTask:{postMessage:async()=>parent.simulateSplit()}
}};
