/* Builds a local TLS-only SMTP sink; never sends a real email. Requires openssl, npm run build. */
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync,cpSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync,spawn} from 'node:child_process'
import {SMTPServer} from 'smtp-server'
cpSync('public','.next/standalone/public',{recursive:true})
cpSync('.next/static','.next/standalone/.next/static',{recursive:true})
const dir=mkdtempSync(join(tmpdir(),'maheer-smtp-'))
const cert=join(dir,'cert.pem'),key=join(dir,'key.pem')
execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1','-subj','/CN=localhost','-addext','subjectAltName=DNS:localhost,IP:127.0.0.1','-keyout',key,'-out',cert],{stdio:'ignore'})
let received, child
const smtp=new SMTPServer({
 secure:true,key:readFileSync(key),cert:readFileSync(cert),authMethods:['PLAIN','LOGIN'],
 onAuth(auth,session,cb){if(auth.username==='test'&&auth.password==='local-test-only')cb(null,{user:auth.username});else cb(new Error('Unexpected auth'))},
 onData(stream,session,cb){let chunks=[];stream.on('data',d=>chunks.push(d));stream.on('end',()=>{received={to:session.envelope.rcptTo.map(x=>x.address),body:Buffer.concat(chunks).toString()};cb(null)})}
})
try{
 await new Promise((resolve,reject)=>{smtp.once('error',reject);smtp.listen(0,'127.0.0.1',resolve)})
 const base='http://127.0.0.1:3051'
 child=spawn(process.execPath,['.next/standalone/server.js'],{env:{...process.env,PORT:'3051',HOSTNAME:'127.0.0.1',NODE_EXTRA_CA_CERTS:cert,SMTP_HOST:'127.0.0.1',SMTP_PORT:String(smtp.server.address().port),SMTP_SECURE:'true',SMTP_USER:'test',SMTP_PASS:'local-test-only',SMTP_FROM:'Maheer Events <sender@example.com>'},stdio:'inherit'})
 for(let i=0;i<50;i++){try{if((await fetch(base+'/en')).ok)break}catch{}await new Promise(r=>setTimeout(r,200))}
 const payload={name:'Integration Test',email:'visitor@example.com',type:'wedding',locale:'de',message:'Test-only SMTP delivery',consent:'yes',guests:'80',venue:'Berlin'}
 const response=await fetch(base+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json',Origin:base},body:JSON.stringify(payload)})
 assert.equal(response.status,200,await response.text())
 assert.deepEqual(received.to,['komal@maheerevents.com'])
 assert.match(received.body,/Reply-To: visitor@example.com/i)
 assert.match(received.body,/Test-only SMTP delivery/)
 const invalid=await fetch(base+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,email:'invalid'})})
 assert.equal(invalid.status,400)
 console.log('PASS: Enquiry delivered through authenticated TLS SMTP to a local sink; recipient, Reply-To, content and invalid input verified.')
}finally{
 if(child)child.kill()
 await new Promise(resolve=>smtp.close(resolve))
 rmSync(dir,{recursive:true,force:true})
}
