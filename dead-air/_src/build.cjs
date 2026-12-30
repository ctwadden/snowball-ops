const assets=Object.fromEntries(['range','snow','stone','metal','fir'].map(n=>[n,n+'.webp']))
require('esbuild').buildSync({entryPoints:['main.js'],outfile:'../arena.js',bundle:true,minify:true,target:'es2020',banner:{js:'window.assets='+JSON.stringify(assets)+';'},legalComments:'inline'})
