[n]=(f=require('fs')).readdirSync('/input/'),
f.writeFileSync('/output/'+n.replace(/in$/,'out'),f.readFileSync('/input/'+n,'utf8').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
