// The visualiser uses one fixed view for both designs. All geometry is in 1536 × 1024 scene coordinates.
const ART = (() => {
  const room = new Image(), atlas = new Image(), tiles = new Map(), textiles = new Map();
  room.src='assets/room.webp'; atlas.src='assets/atlas.webp';
  const newCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  const back=new Path2D('M388 316 Q374 264 381 264 C400 261 433 282 580 281 S769 256 770 265 Q773 269 762 314 L755 352 396 340Z M784 318 Q768 266 775 264 C792 259 837 284 965 281 C1114 280 1147 257 1158 264 Q1163 267 1150 318 L1136 372 800 370Z');
  const front=new Path2D('M358 466 C383 398 363 373 357 318 Q356 309 380 313 C492 336 657 333 753 312 Q770 309 766 322 C756 373 762 407 761 456Z M775 453 Q782 393 765 318 Q764 311 778 314 C876 336 1047 334 1155 313 Q1181 310 1178 321 C1172 361 1150 393 1179 470Z');
  const trim=new Path2D('M187 637 C179 603 232 527 280 494 C344 455 385 459 762 450 Q1097 456 1177 467 C1224 476 1257 491 1295 540 Q1353 611 1343 647 L1280 705 L215 700Z');
  const duvet=new Path2D('M58 942 L72 905 Q71 886 103 803 Q106 779 124 752 Q190 612 261 544 C280 525 294 523 341 519 C415 508 510 511 740 506 C1007 512 1166 503 1248 532 C1282 546 1388 687 1408 738 Q1446 831 1447 889 L1469 942 C1473 957 1368 937 1316 935 Q1289 938 1255 924 C1190 912 1140 921 1086 910 C1032 919 1007 908 960 914 L746 912 Q560 920 506 910 C455 921 444 908 382 918 Q363 920 338 915 Q297 920 278 917 Q249 928 218 926 C180 939 106 949 58 942Z');
  let original;
  const ready=Promise.all([room.decode(),atlas.decode()]).then(()=>{
    const ctx=newCanvas(1536,1024).getContext('2d');ctx.drawImage(room,0,0,1536,1024);
    original=ctx.getImageData(0,0,1536,1024).data;
  });
  // Mirror the edges of each printed textile to make a continuous repeat.
  function tile(p){
    if(tiles.has(p.id))return tiles.get(p.id);
    const c=newCanvas(512,512), ctx=c.getContext('2d');
    if(p.tile!==undefined){
      let w=atlas.width/2,h=atlas.height/2;
      if(p.tint)ctx.filter='hue-rotate('+p.tint+'deg)';
      for(let i=0;i<4;i++){
        ctx.setTransform(i%2?-1:1,0,0,i>1?-1:1,i%2?512:0,i>1?512:0);
        ctx.drawImage(atlas,(p.tile%2)*w+3,Math.floor(p.tile/2)*h+3,w-6,h-6,0,0,256,256);
      }
    } else {
      ctx.fillStyle=p.paper;ctx.fillRect(0,0,512,512);
      ctx.fillStyle=p.ink;
      for(let j=0;j< (p.check?2:1);j++){
        for(let i=0;i<512;i+=128){
          for(const [start,thick] of (p.check?[[22,4],[32,2],[40,5]]:[[22,12],[40,3],[48,2]]))
            ctx.fillRect(0,i+start,512,thick);
        }
        ctx.translate(512,0);ctx.rotate(Math.PI/2);
      }
    }
    if(p.tint){ctx.filter='none';ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='screen';ctx.fillStyle='#e3434a5a';ctx.fillRect(0,0,512,512)}
    tiles.set(p.id,c);return c;
  }
  // Map the textile to each piece. Compress the print at the head of the bed and vary
  // the coordinates with the photographed folds. The room itself remains stationary.
  function fabric(p){
    if(textiles.has(p.id))return textiles.get(p.id);
    const surface=newCanvas(1536,1024),ctx=surface.getContext('2d');
    const tex=tile(p).getContext('2d').getImageData(0,0,512,512).data;
    const out=ctx.createImageData(1536,1024), a=out.data;
    for(let y=262;y<950;y++){
      const t=Math.max(0,Math.min(1,(y-510)/135));
      const scale=y<450?1.03:1.24-.29*t;
      let v0=y<450?y:(y<620?256+(y-450)*1.88:576+(y-620)*.96);
      for(let x=56;x<1473;x++){
        let i=(y*1536+x)*4;
        const f=(original[i+1]-193)*.18;
        const u=Math.floor((x-738)*scale+f+7*Math.sin(y*.026+x*.017))&511;
        const v=Math.floor(v0-6*Math.sin(.024*x)+f*.85-(x-760)**2*.000032*t)&511;
        const k=(v*512+u)*4;
        a[i]=tex[k];a[i+1]=tex[k+1];a[i+2]=tex[k+2];a[i+3]=255;
      }
    }
    ctx.putImageData(out,0,0);
    if(textiles.size>3)textiles.delete(textiles.keys().next().value);
    textiles.set(p.id,surface);return surface;
  }
  const cloth=newCanvas(1536,1024), layer=cloth.getContext('2d');
  async function show(canvas,p,config,solid){
    const stamp=canvas.dataset.job=String((Number(canvas.dataset.job)||0)+1);
    await ready;if(stamp!==canvas.dataset.job)return;
    const ctx=canvas.getContext('2d'), pattern=layer.createPattern(fabric(p),'no-repeat');
    // Apply the room's highlights and shadows once, after the fabric layers are composited.
    layer.clearRect(0,0,1536,1024);
    for(const [shape,print] of [[back,config.full],[front,config.pillow],[trim,config.full],[duvet,true]]){
      layer.fillStyle=print?pattern:solid;layer.fill(shape);
    }
    ctx.drawImage(room,0,0,1536,1024);
    ctx.globalCompositeOperation='multiply';ctx.drawImage(cloth,0,0);
    ctx.globalCompositeOperation='source-over';
  }
  return {show,ready,tile};
})();
