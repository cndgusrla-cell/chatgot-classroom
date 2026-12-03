import fs from 'node:fs';
import path from 'node:path';
const source=process.argv[2]||'C:/Windows/Fonts/NotoSansKR-VF.ttf';
const dest=path.resolve('web/assets/chatgot-kr.ttf');
if(fs.existsSync(dest)){console.log('PDF font already present');process.exit(0)}
const font=fs.readFileSync(source),n=font.readUInt16BE(4),tables=[];
const keep=new Set(['head','hhea','hmtx','maxp','loca','glyf','cmap','name','OS/2','post','cvt ','fpgm','prep','gasp']);
for(let i=0;i<n;i++){const p=12+i*16,tag=font.toString('ascii',p,p+4),off=font.readUInt32BE(p+8),length=font.readUInt32BE(p+12);if(keep.has(tag)){const bytes=Buffer.from(font.subarray(off,off+length));if(tag==='head')bytes.writeUInt32BE(0,8);tables.push({tag,bytes})}}
tables.sort((a,b)=>a.tag.localeCompare(b.tag,'en'));
const count=tables.length,header=12+16*count,length=header+tables.reduce((n,t)=>n+Math.ceil(t.bytes.length/4)*4,0),out=Buffer.alloc(length);font.copy(out,0,0,4);out.writeUInt16BE(count,4);const pow=2**Math.floor(Math.log2(count));out.writeUInt16BE(pow*16,6);out.writeUInt16BE(Math.log2(pow),8);out.writeUInt16BE(count*16-pow*16,10);
const checksum=b=>{let s=0;for(let i=0;i<b.length;i+=4){let word=0;for(let j=0;j<4;j++)word=(word*256+(b[i+j]||0))>>>0;s=(s+word)>>>0}return s};let offset=header,headOffset;
for(let i=0;i<count;i++){const t=tables[i],p=12+16*i;out.write(t.tag,p,4,'ascii');out.writeUInt32BE(checksum(t.bytes),p+4);out.writeUInt32BE(offset,p+8);out.writeUInt32BE(t.bytes.length,p+12);t.bytes.copy(out,offset);if(t.tag==='head')headOffset=offset;offset+=Math.ceil(t.bytes.length/4)*4}
out.writeUInt32BE((0xb1b0afba-checksum(out))>>>0,headOffset+8);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,out);console.log(JSON.stringify({font:'Noto Sans KR static default instance, variable tables removed',bytes:out.length}));
