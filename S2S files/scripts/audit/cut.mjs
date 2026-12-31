import s from"node:fs";const l=JSON.parse(process.argv[2]);for(const[e,n]of Object.entries(l)){const t=s.readFileSync(e,"utf8").split(`
`);for(const[o,r]of[...n].sort((c,i)=>i[0]-c[0]))t.splice(o-1,r-o+1),o-2>=0&&o-1<t.length&&!t[o-2].trim()&&!t[o-1].trim()&&t.splice(o-1,1);s.writeFileSync(e,t.join(`
`)),console.log(e,n.length,"cut")}
