fs=require('fs'),e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',[n]=fs.readdirSync(I)
o=q='',f=1
for(c of fs.readFileSync(I+'/'+n))c-34?c==44?q||f++:c-10||(o+=f+'\n',f=1,q=0):q^=1
fs.writeFileSync(O+'/'+n.slice(0,-2)+'out',o)
