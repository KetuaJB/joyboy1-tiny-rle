f=require('fs'),[n]=f.globSync('/in*/*')
f.writeFileSync(n.replace(/in/g,'out'),(''+f.readFileSync(n)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))