f=require('fs'),E=process.env,i=E.MAKEFUN_INPUT_DIR||'/input',o=E.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0],s=f.readFileSync(i+'/'+n,'utf8').split('\n').slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')
f.mkdirSync(o,{recursive:true}),f.writeFileSync(o+'/'+n.replace(/in$/,'out'),s)
