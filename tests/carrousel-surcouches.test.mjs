import test from 'node:test';
import assert from 'node:assert/strict';
import {verticalBannerOpacity} from '../src/lib/bannerOverlay.js';
test('absence de réglage : style historique',()=>{assert.equal(verticalBannerOpacity(undefined),undefined);assert.equal(verticalBannerOpacity(null),undefined);});
test('réglage vertical : 0 à 100 %',()=>{assert.equal(verticalBannerOpacity(0),0);assert.equal(verticalBannerOpacity(80),.8);assert.equal(verticalBannerOpacity(100),1);assert.equal(verticalBannerOpacity(150),1);assert.equal(verticalBannerOpacity(-10),0);assert.equal(verticalBannerOpacity(NaN),undefined);});
