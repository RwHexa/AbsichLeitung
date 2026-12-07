const fs=require('fs'),k=require('katex');let h=fs.readFileSync('abhandlung.html','utf8');
h=h.replace(/\\\((.+?)\\\)/gs,(_,t)=>k.renderToString(t,{output:'html',throwOnError:true,strict:false}));
const [a,b]=h.split('</head>');
h=a+'</head>'+b.replace(/~/g,'&nbsp;').replace(/(?<![\w-])((?:DIN VDE |DIN )?(?:0100|0298|18015)-\d+)/g,'<span class="n">$1</span>').replace(/(LS-Schalter|16-A-Absicherung|30-mA-RCD|14-m-Leitung)/g,'<span class="n">$1</span>');
fs.writeFileSync('abhandlung_druck.html',h);
