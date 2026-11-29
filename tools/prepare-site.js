/* Stage only public, static deliverables; npm dependencies stay out of hosting.
   tools/deploy-pages.js publishes the same entries to the gh-pages branch. */
const fs=require('node:fs'),path=require('node:path');
const entries=['index.html','.nojekyll','css','js','assets','registry','r','docs','llms.txt','llms-full.txt','LICENSE'];
module.exports={entries};
if(require.main===module){
 const root=path.resolve(__dirname,'..'),output=path.resolve(root,'.artifacts','site');
 if(!output.startsWith(root+path.sep)||path.dirname(output)!==path.join(root,'.artifacts'))throw Error('Unsafe static-site staging path');
 fs.rmSync(output,{recursive:true,force:true});fs.mkdirSync(output,{recursive:true});
 for(const entry of entries){
  fs.cpSync(path.join(root,entry),path.join(output,entry),{recursive:true});
 }
 console.log('Staged public static files in '+path.relative(root,output));
}
