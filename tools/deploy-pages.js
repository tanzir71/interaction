/* Publish the committed site to the gh-pages branch, which GitHub Pages serves as-is.
   GitHub Actions stay disabled, so this replaces the deploy job in .github/workflows/pages.yml.
   Pages must be set to "Deploy from a branch: gh-pages, /" (done on 2026-11-29).

   Usage: node tools/deploy-pages.js [--dry-run] [--skip-checks] [--no-wait] [--force]
   --force pushes a new deploy even when gh-pages already holds the same files.

   It deploys HEAD exactly as committed: the working tree must be clean and HEAD must already be
   on origin/main. The public entries listed in tools/prepare-site.js are taken byte-for-byte from
   HEAD's tree (no copying, no line-ending conversion), plus a deploy.json naming the source commit.
   The fast gates run first unless --skip-checks; run verify-library yourself beforehand. */
const {execFileSync}=require('node:child_process');
const crypto=require('node:crypto'),path=require('node:path');
const {entries}=require('./prepare-site.js');
process.chdir(path.resolve(__dirname,'..'));

const OPTIONS=['--dry-run','--skip-checks','--no-wait','--force'];
const args=new Set(process.argv.slice(2));
const fail=message=>{console.error('deploy-pages: '+message);process.exit(1);};
for(const arg of args)if(!OPTIONS.includes(arg))fail('unknown option '+arg+' (options: '+OPTIONS.join(' ')+')');

const run=(cmd,argv,input)=>execFileSync(cmd,argv,{encoding:'utf8',input,maxBuffer:1<<28,stdio:[input===undefined?'ignore':'pipe','pipe','pipe']});
const git=(...argv)=>run('git',argv).trim();
const gitIn=(input,...argv)=>run('git',argv,input).trim();
const ok=(...argv)=>{try{git(...argv);return true;}catch{return false;}};

// 1. Deploy only what is committed and already on GitHub.
if(git('status','--porcelain'))fail('working tree has changes; commit or stash them first (HEAD is what gets deployed)');
git('fetch','-q','origin');
const head=git('rev-parse','HEAD'),short=head.slice(0,8);
if(!ok('merge-base','--is-ancestor',head,'refs/remotes/origin/main'))fail('HEAD '+short+' is not on origin/main; push main first');

// 2. Fast gates (the same loop AGENTS.md lists, minus the browser checks).
if(!args.has('--skip-checks')){
  const gates=[
    ['tools/verify-registry.js'],['tools/verify-stage.js'],['tools/build-registry.js','--check'],
    ['tools/verify-motion.js','--strict'],['--test','tools/runtime.test.js','tools/shell.test.js'],
    ['tools/verify-catalog-titles.js'],
  ];
  for(const gate of gates){
    const label=gate.join(' ');
    try{run(process.execPath,gate);console.log('ok   '+label);}
    catch(error){console.error(String(error.stdout||'').slice(-3000)+String(error.stderr||'').slice(-2000));fail('gate failed: node '+label);}
  }
  console.log('Fast gates pass. Browser checks (verify-library, audit-keyboard) are not run here.');
}

// 3. Build the gh-pages tree from HEAD's own objects.
const listing=git('ls-tree',head,'--',...entries);
const found=new Set(listing.split('\n').map(line=>line.split('\t')[1]));
const missing=entries.filter(entry=>!found.has(entry));
if(missing.length)fail('HEAD is missing public entries: '+missing.join(', '));

const parent=ok('rev-parse','--verify','-q','refs/remotes/origin/gh-pages')?git('rev-parse','refs/remotes/origin/gh-pages'):null;
if(parent&&!args.has('--force')&&git('ls-tree',parent,'--',...entries)===listing){
  const live=ok('cat-file','-e',parent+':deploy.json')?JSON.parse(git('cat-file','blob',parent+':deploy.json')).source.slice(0,8):'unknown';
  console.log('gh-pages already serves this content (deployed from '+live+'); nothing to push. Use --force to redeploy.');
  process.exit(0);
}

const marker=JSON.stringify({source:head,subject:git('log','-1','--format=%s',head),deployedAt:new Date().toISOString()},null,2)+'\n';
const markerBlob=gitIn(marker,'hash-object','-w','--stdin');
const tree=gitIn(listing+'\n100644 blob '+markerBlob+'\tdeploy.json\n','mktree');
const message='Deploy site from main '+short+'\n\n'+git('log','-1','--format=%s',head)+'\n';
const commit=gitIn(message,'commit-tree',tree,...(parent?['-p',parent]:[]));
const fileCount=git('ls-tree','-r','--name-only',commit).split('\n').length;
console.log('Built gh-pages commit '+commit.slice(0,8)+' from main '+short+' ('+fileCount+' files'+(parent?', parent '+parent.slice(0,8):', first deploy')+')');

if(args.has('--dry-run')){console.log('Dry run: nothing pushed.');process.exit(0);}

// 4. Push. A fast-forward from origin/gh-pages, so a concurrent deploy makes this fail rather than overwrite it.
try{run('git',['push','-q','origin',commit+':refs/heads/gh-pages']);}
catch(error){console.error(String(error.stderr||''));fail('push to gh-pages failed');}
console.log('Pushed gh-pages '+commit.slice(0,8)+'.');

// 5. Wait for GitHub Pages to serve it.
const remote=git('remote','get-url','origin').match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
if(!remote){console.log('origin is not a GitHub remote; skipping the live check.');process.exit(0);}
const [,owner,repo]=remote;
const site=repo.toLowerCase()===owner.toLowerCase()+'.github.io'?'https://'+repo+'/':'https://'+owner.toLowerCase()+'.github.io/'+repo+'/';
if(args.has('--no-wait')){console.log('Not waiting. Live site: '+site);process.exit(0);}

const sha256=data=>crypto.createHash('sha256').update(data).digest('hex');
const indexHash=sha256(execFileSync('git',['cat-file','blob',head+':index.html']));
const deadline=Date.now()+10*60*1000;
(async()=>{
  process.stdout.write('Waiting for '+site+' ');
  while(Date.now()<deadline){
    try{
      const response=await fetch(site+'deploy.json?t='+Date.now(),{cache:'no-store'});
      if(response.ok&&(await response.json()).source===head){
        const index=Buffer.from(await (await fetch(site+'index.html?t='+Date.now(),{cache:'no-store'})).arrayBuffer());
        console.log('\nLive: '+site+' serves main '+short+(sha256(index)===indexHash?' (index.html matches)':' (index.html differs; check the site)'));
        process.exit(sha256(index)===indexHash?0:1);
      }
    }catch{}
    process.stdout.write('.');
    await new Promise(resolve=>setTimeout(resolve,10000));
  }
  console.log('\nPushed, but '+site+' did not show '+short+' within 10 minutes. Check Settings > Pages (source must be gh-pages, /).');
  process.exit(1);
})();
