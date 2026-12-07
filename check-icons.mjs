import * as lr from './node_modules/lucide-react/dist/esm/lucide-react.mjs';
const keys = Object.keys(lr).filter(k => /^(Mail|Arrow|Menu|X$)/.test(k));
console.log(keys.join(', '));
