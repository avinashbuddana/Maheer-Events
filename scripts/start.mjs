import {cpSync,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import env from '@next/env'
env.loadEnvConfig(process.cwd())
const dest=resolve('.next/standalone')
if(!existsSync(dest+'/server.js')){console.error('Run npm run build first.');process.exit(1)}
cpSync('public',dest+'/public',{recursive:true})
cpSync('.next/static',dest+'/.next/static',{recursive:true})
process.env.PORT ||= '3000'
process.env.HOSTNAME = process.env.BIND_HOST || '0.0.0.0'
await import(dest+'/server.js')
