a=require('fs')
a.writeFileSync((n='input/'+a.readdirSync('input')).replace(/^in|in$/g,'out'),a.readFileSync(n,'utf8').replace(/^.+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))