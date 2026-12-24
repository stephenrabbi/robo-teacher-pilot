const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../classroom/compliance.js'), 'utf8');

function harness(seed = {}) {
  const storage = new Map(Object.entries(seed));
  const nodes = new Map();
  function node(id) {
    if (nodes.has(id)) return nodes.get(id);
    const listeners = {};
    const el = {
      checked: false, value: '', textContent: '',
      classList: {add(){}, remove(){}}, focus(){},
      addEventListener(event, cb){(listeners[event] ||= []).push(cb);},
      dispatch(event) {
        const e = {blocked:false, preventDefault(){this.blocked=true;}, stopImmediatePropagation(){}};
        for (const f of listeners[event] || []) f(e);
        return e;
      }
    };
    nodes.set(id, el);
    return el;
  }
  const ctx = {window:{}, document:{
    getElementById: node,
    addEventListener(event, cb){if (event === 'DOMContentLoaded') cb();}
  }, localStorage:{
    getItem:k=>storage.get(k)??null, setItem:(k,v)=>storage.set(k,v),
    removeItem:k=>storage.delete(k)
  }};
  vm.runInNewContext(source, ctx);
  return {node, storage};
}

test('legacy and current browser acknowledgements never pre-check consent', () => {
  const h = harness({roboTeacherPrivacyConsentV1:'old',roboTeacherPrivacyConsentV2:'prior'});
  assert.equal(h.node('learnerConsent').checked,false);
  assert.equal(h.storage.has('roboTeacherPrivacyConsentV1'),false);
  assert.equal(h.storage.has('roboTeacherPrivacyConsentV2'),false);
  assert.equal(h.node('startLearning').dispatch('click').blocked,true);
  assert.equal(h.node('resumeLearning').dispatch('click').blocked,true);
});

test('affirmative permission acknowledgement is explicitly not verified consent', () => {
  const h = harness();
  h.node('learnerConsent').checked = true;
  assert.equal(h.node('startLearning').dispatch('click').blocked,false);
  const record = JSON.parse(h.storage.get('roboTeacherPrivacyConsentV2'));
  assert.equal(record.version,2);
  assert.equal(record.verified,false);
  assert.ok(record.acceptedAt);
});

test('shared device learner change or edited learner details requires fresh acknowledgement', () => {
  for (const [id,event] of [['changeLearner','click'],['pitchClearButton','click'],['learnerNickname','input'],['learnerCode','change'],['learnerClass','change']]) {
    const h=harness();
    h.node('learnerConsent').checked=true;
    h.node('startLearning').dispatch('click');
    h.node(id).dispatch(event);
    assert.equal(h.node('learnerConsent').checked,false,id);
    assert.equal(h.storage.has('roboTeacherPrivacyConsentV2'),false,id);
    assert.equal(h.node('resumeLearning').dispatch('click').blocked,true,id);
  }
});
