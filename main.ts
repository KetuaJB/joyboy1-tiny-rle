f=require('fs'),[p]=f.globSync('input/*'),
f.writeFileSync(`out${p.slice(2,-2)}out`,(''+f.readFileSync(p)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))