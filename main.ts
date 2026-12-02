import*as f from'fs'
import{brotliDecompressSync as b}from'zlib'
let c=b(f.readFileSync('/bot/d'))
Function('f',c)(f)