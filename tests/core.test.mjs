import test from 'node:test'
import assert from 'node:assert/strict'
import {languageFromRequest} from '../lib/locale.js'
import {validateContact,makeMessage,smtpOptions,checkRate,RECIPIENT} from '../lib/contact.js'
const sample={name:'Test Visitor',email:'visitor@example.com',type:'wedding',message:'Test enquiry',locale:'en',consent:'yes',phone:'+123456789',date:'2027-05-01',guests:'80',venue:'Berlin',budget:'3000 EUR'}
test('country routing, locale persistence and fallback',()=>{
 assert.equal(languageFromRequest({country:'DE'}),'de')
 assert.equal(languageFromRequest({country:'NL'}),'nl')
 assert.equal(languageFromRequest({country:'GB',acceptLanguage:'de'}),'en')
 assert.equal(languageFromRequest({preference:'en',country:'NL'}),'en')
 assert.equal(languageFromRequest({acceptLanguage:'fr-FR,de-DE;q=0.8,nl;q=0.9'}),'nl')
 assert.equal(languageFromRequest({}),'en')
})
test('validate enquiry and protect SMTP addressing',()=>{
 const data=validateContact(sample)
 assert.ok(data)
 const message=makeMessage(data,'test@example.com')
 assert.equal(message.to,RECIPIENT)
 assert.equal(message.replyTo,sample.email)
 assert.ok(message.text.includes('Berlin'))
 assert.equal(validateContact({...sample,email:'a@b.com\r\nBCC: c@d.com'}),null)
 assert.equal(validateContact({...sample,consent:''}),null)
 assert.equal(validateContact({...sample,website:'bot'}),null)
 assert.equal(validateContact({...sample,guests:'2001'}),null)
 assert.equal(validateContact({...sample,date:'2027-02-30'}),null)
 assert.equal(validateContact({...sample,type:'unknown'}),null)
 assert.equal(validateContact({...sample,message:'x'.repeat(4001)}),null)
})
test('SMTP requires configuration and encryption',()=>{
 assert.equal(smtpOptions({}),null)
 const env={SMTP_HOST:'example.com',SMTP_USER:'user',SMTP_PASS:'test',SMTP_FROM:'sender@example.com'}
 assert.equal(smtpOptions({...env,SMTP_PORT:'465'}).transport.secure,true)
 assert.equal(smtpOptions({...env,SMTP_PORT:'587'}).transport.requireTLS,true)
})
test('rate limit resets after fifteen minutes',()=>{
 for(let i=0;i<5;i++)assert.equal(checkRate('unit-test',1000),true)
 assert.equal(checkRate('unit-test',1000),false)
 assert.equal(checkRate('unit-test',1000+15*60*1000),true)
})
