let engine18
async function readLine18(gray,w,h,bg=255){
 if(!engine18)engine18=(async()=>{
 ort.env.wasm.numThreads=1
 ort.env.wasm.wasmPaths=new URL('./',document.baseURI).href
 const [session,d]=await Promise.all([ort.InferenceSession.create('ch_PP-OCRv4_rec_infer.onnx',{executionProviders:['wasm']}),fetch('ppocr_keys_v1.txt').then(r=>r.text())])
 return [session,['',...d.trimEnd().split(/\r?\n/),' ']]
 })()
 const [net,keys]=await engine18
 let a=w,b=0,c=h,d=0
 for(let i=0;i<w*h;i++)if(Math.abs(gray[i]-bg)>65){a=Math.min(a,i%w);b=Math.max(b,i%w);c=Math.min(c,i/w|0);d=Math.max(d,i/w|0)}
 if(a>b)return ''
 let pad=Math.max(1,Math.round((d-c+1)*.09)),H=d-c+1+2*pad,W=b-a+1+2*pad
 let width=Math.min(1600,Math.ceil(W*48/H)),cols=Math.max(320,Math.ceil(width/32)*32),size=cols*48,buf=new Float32Array(size*3)
 const pix=(x,y)=>x<0||y<0||x>=w||y>=h?bg:gray[y*w+x]
 for(let j=0;j<48;j++)for(let i=0;i<width;i++){
 let x=a-pad+(i+.5)*W/width-.5,y=c-pad+(j+.5)*H/48-.5,X=Math.floor(x),Y=Math.floor(y),f=x-X,g=y-Y
 let v=(1-g)*((1-f)*pix(X,Y)+f*pix(X+1,Y))+g*((1-f)*pix(X,Y+1)+f*pix(X+1,Y+1))
 buf[j*cols+i]=(bg<128?255-v:v)/127.5-1
 }
 buf.set(buf.subarray(0,size),size);buf.set(buf.subarray(0,size),size*2)
 let out=(await net.run({[net.inputNames[0]]:new ort.Tensor('float32',buf,[1,3,48,cols])}))[net.outputNames[0]],k=out.dims.at(-1),prev=-1,text=''
 for(let i=0;i<out.data.length;i+=k){let id=0;for(let j=1;j<k;j++)if(out.data[i+j]>out.data[i+id])id=j
 if(id&&id!==prev&&out.data[i+id]>.38)text+=keys[id]||''
 prev=id}
 return text.trim()
}
