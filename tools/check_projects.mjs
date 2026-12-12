import assert from 'node:assert/strict';
import {visibleProjects, commercialRows} from '../assets/projects.js';
const cards=[{role:'shoot-edit',name:'shooting'},{role:'editor',name:'editing'},{role:'assistant-editor',name:'assisting'},{role:'editor',name:'second edit'}];
assert.deepEqual(visibleProjects(cards,'editor').map(p=>p.name),['editing','second edit']);
assert.deepEqual(visibleProjects(cards,'shoot-edit').map(p=>p.name),['shooting']);
assert.deepEqual(visibleProjects(cards,'assistant-editor').map(p=>p.name),['assisting']);
assert.deepEqual(visibleProjects(cards,'all',2),cards.slice(0,2));
assert.deepEqual(visibleProjects(cards,'missing'),[]);
assert.deepEqual(visibleProjects(cards,'all'),cards);
console.log('Passed: role distinctions, ordering, complete-card limits and empty filters. Browser layout checks are separate.');

assert.deepEqual(commercialRows(10,900,20,3).map(r=>r.end-r.start),[3,3,3,1]);
assert.deepEqual(commercialRows(4,900,20,3).map(r=>r.end-r.start),[3,1]);
assert.equal(commercialRows(10,350,12,1).length,10);
assert.ok(commercialRows(10,900,20,3).every(row=>row.height===commercialRows(10,900,20,3)[0].height));
console.log('Passed: Commercial retains three columns and identical card sizes after expansion.');
