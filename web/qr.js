// QR Code Model 2, version 8, error correction L, byte mode, mask 0.
// Two data blocks of 97 bytes, each with 24 Reed-Solomon parity bytes.
export function qrMatrix(text){
 const bytes=[...new TextEncoder().encode(text)];if(bytes.length>192)throw new Error('QR 주소는 192바이트 이내여야 합니다. 교실 링크를 복사해 안내해 주세요.');
 const bits=[],push=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>>i&1)};push(4,4);push(bytes.length,8);for(const b of bytes)push(b,8);push(0,Math.min(4,194*8-bits.length));while(bits.length%8)bits.push(0);let words=[];for(let i=0;i<bits.length;i+=8)words.push(bits.slice(i,i+8).reduce((n,b)=>(n<<1)|b,0));for(let p=0;words.length<194;p++)words.push(p%2?0x11:0xec);
 const mul=(a,b)=>{let out=0;for(;b;b>>>=1){if(b&1)out^=a;a<<=1;if(a&256)a^=0x11d}return out};let gen=[1],pow=1;for(let i=0;i<24;i++){const next=Array(gen.length+1).fill(0);gen.forEach((v,j)=>{next[j]^=v;next[j+1]^=mul(v,pow)});gen=next;pow=mul(pow,2)}
 const parity=data=>{const r=Array(24).fill(0);for(const v of data){const f=v^r.shift();r.push(0);for(let j=0;j<24;j++)r[j]^=mul(gen[j+1],f)}return r};const blocks=[words.slice(0,97),words.slice(97)],ecc=blocks.map(parity),code=[];for(let i=0;i<97;i++)for(let b=0;b<2;b++)code.push(blocks[b][i]);for(let i=0;i<24;i++)for(let b=0;b<2;b++)code.push(ecc[b][i]);const dataBits=[];for(const byte of code)for(let i=7;i>=0;i--)dataBits.push(byte>>>i&1);
 const n=49,m=Array.from({length:n},()=>Array(n).fill(false)),fixed=Array.from({length:n},()=>Array(n).fill(false));const set=(x,y,v)=>{if(x>=0&&y>=0&&x<n&&y<n){m[y][x]=!!v;fixed[y][x]=true}};
 for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const[cx,cy]of[[3,3],[n-4,3],[3,n-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4)}
 for(const x of [6,24,42])for(const y of [6,24,42]){if((x===6&&y===6)||(x===6&&y===42)||(x===42&&y===6))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(x+dx,y+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
 const format=()=>{let v=8,r=v;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);v=((v<<10)|r)^0x5412;const bit=i=>v>>>i&1;for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));for(let i=0;i<8;i++)set(n-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,n-15+i,bit(i));set(8,n-8,true)};format();
 let r=8;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1f25);const version=(8<<12)|r;for(let i=0;i<18;i++){const a=n-11+i%3,b=Math.floor(i/3);set(a,b,version>>>i&1);set(b,a,version>>>i&1)}
 let index=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++){const up=((right+1)&2)===0,y=up?n-1-vert:vert;for(let j=0;j<2;j++){const x=right-j;if(!fixed[y][x]){m[y][x]=!!(dataBits[index++]??0);if((x+y)%2===0)m[y][x]=!m[y][x]}}}}
 return m;
}
export function qrSVG(text){const m=qrMatrix(text),size=m.length+8;let path='';for(let y=0;y<m.length;y++)for(let x=0;x<m.length;x++)if(m[y][x])path+=`M${x+4} ${y+4}h1v1h-1z`;return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 ${size} ${size}" role="img" aria-label="교실 접속 QR 코드"><rect width="${size}" height="${size}" fill="white"/><path d="${path}" fill="#17294b"/></svg>`}
