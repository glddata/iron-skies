import {test} from 'node:test';import assert from 'node:assert/strict';
import {ROUTE,gateX,containingGate,crossGate} from '../src/routes.ts';
test('left and right gates have separate physical openings',()=>{assert.equal(containingGate(gateX(0),8),0);assert.equal(containingGate(gateX(1),8),1);assert.equal(containingGate(0,8),undefined);assert.equal(containingGate(-18,1.4),0);assert.equal(containingGate(18,15),1);});
test('must actually cross the gate plane before choosing',()=>{assert.deepEqual(crossGate(-5,-1,-11,8),{crossed:false});assert.deepEqual(crossGate(-1,1,-11,8),{crossed:true,selected:0});assert.deepEqual(crossGate(-1,1,11,8),{crossed:true,selected:1});});
test('missing both gates does not choose an upgrade',()=>{assert.deepEqual(crossGate(-1,1,0,8),{crossed:true,selected:undefined});assert.deepEqual(crossGate(-1,1,11,ROUTE.centerY+ROUTE.halfHeight+1),{crossed:true,selected:undefined});});
test('crossing is edge-triggered, not repeatedly selected after passage',()=>{assert.deepEqual(crossGate(1,2,11,8),{crossed:false});assert.deepEqual(crossGate(0,5,11,8),{crossed:false});});
