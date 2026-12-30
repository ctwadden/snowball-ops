const esbuild=require('esbuild')
for(const [entry,out] of [['classic/main.js','whiteout/whiteout.js'],['main.js','last-stand/arena.js']]){
 esbuild.buildSync({entryPoints:[entry],outfile:'../'+out,bundle:true,minify:true,target:'es2020',legalComments:'inline'})
}
esbuild.buildSync({entryPoints:['lab.js'],outfile:'../operators/lab.js',bundle:true,minify:true,target:'es2020',legalComments:'inline'})
