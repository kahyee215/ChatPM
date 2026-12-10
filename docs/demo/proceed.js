// Both the card and the background importer use this reducer.
function applyProceed(state, job, result, acceptConflict) {
    const id = job.id, chat = job.chatIndex;
    if (!state.active[chat]?.includes(id)) return "任务已移出进行中；此次结果未写入";
    if (state.proceedApplied?.[id] === job.token && !acceptConflict) return "进度已同步";
    if (result.request !== job.token || typeof result.complete !== "boolean" ||
        !Array.isArray(result.steps) || !result.steps.length ||
        !result.steps.every(s => typeof s.text === "string" && s.text.trim() &&
            typeof s.done === "boolean" && typeof s.block === "string" && !(s.done && s.block.trim())) ||
        result.complete !== result.steps.every(s => s.done)) throw Error("任务结果或完成状态无效");
    const clean = text => text.trim().replace(/。+$/g,"").replace(/。+/g,"；");
    const fields = steps => steps.map(s => [clean(s.text), s.done, clean(s.block || ""), !!s.started, !!s.manualCheck]);
    const changed = JSON.stringify(fields(state.tasks[id])) !== JSON.stringify(fields(job.steps)) ||
        JSON.stringify(state.copy[id]) !== JSON.stringify(job.copy) || (state.titles && state.titles[id] !== job.title);
    state.proceedApplied ||= {};
    state.proceedApplied[id] = job.token;
    const checkedByUser = state.tasks[id].filter(s=>s.manualCheck);
    const clashes = checkedByUser.some(old=>!result.steps.some(next=>clean(next.text)===clean(old.text) && next.done===old.done));
    if ((changed || clashes) && !acceptConflict) {
        state.proceedReview ||= {};
        state.proceedReview[id] = {job,result};
        return "卡片已有手动修改；请在任务行比较更新";
    }
    if (state.proceedReview) delete state.proceedReview[id];
    state.tasks[id] = result.steps.map(s => ({text:clean(s.text),done:s.done,block:clean(s.block),...(checkedByUser.some(old=>clean(old.text)===clean(s.text) && old.done===s.done)?{manualCheck:true}:{})}));
    state.proceedOptions ||= {};
    state.proceedOptions[id] = result.complete || !Array.isArray(result.options) ? [] :
        result.options.filter(o=>typeof o==="string" && o.trim()).slice(0,3);
    if (result.complete) {
        state.active.forEach((list,c) => {
            if (!list.includes(id) && !state.archive[c].includes(id)) return;
            for (const key of ["active","pins","archive"]) state[key][c]=state[key][c].filter(i=>i!==id);
            state.history[c].unshift([id,"已完成"]);
        });
        return "目标已验收；任务已进入历史";
    }
    return "进度已同步；预计还剩 "+result.steps.filter(s=>!s.done).length+" 步";
}
