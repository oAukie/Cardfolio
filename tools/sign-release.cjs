'use strict'
// Maintainer tool. Generate once on the publisher's own Windows account.
// Private material never goes into the repository or the distributed app.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {execFileSync}=require('node:child_process'),{gzipSync}=require('node:zlib')
const keyDir=path.join(process.env.LOCALAPPDATA,'JJsCardCornerPublisher')
const keyFile=path.join(keyDir,'publisher.dpapi')
const dir=path.resolve(process.argv[2]||'.')
const pubFile=path.join(dir,'publisher.pem')
function protect(value,decode=false){
 const cmd=decode?'ConvertTo-SecureString -String $s; [System.Net.NetworkCredential]::new("",$secure).Password':'ConvertTo-SecureString -String $s -AsPlainText -Force; ConvertFrom-SecureString $secure'
 return execFileSync(path.join(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/powershell.exe'),['-NoProfile','-NonInteractive','-Command','$ErrorActionPreference="Stop"; $s=[Console]::In.ReadToEnd(); $secure='+cmd],{input:value,encoding:'utf8',windowsHide:true,env:{...process.env,PSModulePath:path.join(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/Modules')},stdio:['pipe','pipe','pipe']}).trim()
}
if(process.argv[3]==='--init'){
 fs.mkdirSync(keyDir,{recursive:true})
 if(fs.existsSync(keyFile))throw Error('Publisher already initialized.')
 const {privateKey}=crypto.generateKeyPairSync('ed25519')
 const encoded=privateKey.export({type:'pkcs8',format:'der'}).toString('base64')
 fs.writeFileSync(keyFile,protect(encoded),{flag:'wx',flush:true})
}
const raw=protect(fs.readFileSync(keyFile,'utf8'),true)
const key=crypto.createPrivateKey({key:Buffer.from(raw,'base64'),type:'pkcs8',format:'der'})
const pem=crypto.createPublicKey(key).export({type:'spki',format:'pem'})
if(process.argv[3]==='--init'||process.argv[3]==='--public'){
 fs.mkdirSync(dir,{recursive:true})
 if(fs.existsSync(pubFile)&&fs.readFileSync(pubFile,'utf8')!==pem)throw Error('Key mismatch.')
 fs.writeFileSync(pubFile,pem)
 console.log('Publisher public key exported.')
}else{
 if(!process.argv[3]||!process.argv[3].endsWith('.jju'))throw Error('Specify the output .jju file.')
 if(fs.readFileSync(pubFile,'utf8')!==pem)throw Error('Wrong key for this build.')
 const files={}
 for(const name of ['index.html','server.cjs','profiles.cjs','stock.cjs','orderfile.cjs','ebay.cjs','update.cjs','version.json']){
  files[name]=fs.readFileSync(path.join(dir,name),'utf8')
 }
 const body=gzipSync(Buffer.from(JSON.stringify({product:'JJsCardCorner.win64.1',files})),{level:9})
 const signature=crypto.sign(null,body,key)
 fs.writeFileSync(process.argv[3],Buffer.concat([signature,body]))
 console.log('Signed',JSON.parse(files['version.json']).version,body.length)
}
