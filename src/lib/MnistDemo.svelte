<script lang="ts">
    import { onDestroy, onMount } from 'svelte';
    import { asset } from '$app/paths';
    let M: any = null;                   // the WebAssembly module, once loaded
    let status = $state('Loading model…');

    let run = $state(0);

    let input = new Float64Array(784);
    let inputPtr = 0;
    let digit = $state<number | null>(null);
    let probs = $state<number[]>([]);

    // CNN visualization
    let conv1 = $state(new Float64Array(0));
    let conv2 = $state(new Float64Array(0));
    let hidden = $state<number[]>([]);

    const conv1Maps = $derived(splitMaps(conv1,8,24,24))
    const conv2Maps = $derived(splitMaps(conv2,16,10,10));

    let width = 280;
    let height = 280;
    let color  = '#22d3ee';
    let ready = $state(false);

    let canvas: HTMLCanvasElement;
    let context : CanvasRenderingContext2D;
    let isDrawing = false;
    let last = {x:0,y:0};
    let data : Uint8ClampedArray<ArrayBuffer>;

    // preprocessing canvas
    let small: HTMLCanvasElement;
    let sctx: CanvasRenderingContext2D;

    onMount(async () => {
        // 1. load mnist.js, and tell it where mnist.wasm lives on the site
        context = canvas.getContext('2d')!;
        context.lineWidth = 20;
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.strokeStyle = color;

        
        sctx = small.getContext('2d',{willReadFrequently:true})!;
        sctx.imageSmoothingEnabled = true;
        sctx.imageSmoothingQuality = 'high';
        const { default: createModule } = await import(/* @vite-ignore */ asset('/mnist/mnist.js'));
        M = await createModule({ locateFile: (f: string) => asset(`/mnist/${f}`) });

        // 2. download the weights and put them in Emscripten's file system
        const bytes = new Uint8Array(await (await fetch(asset('/mnist/best_weights.bin'))).arrayBuffer());
        M.FS.writeFile('/w.bin', bytes);
        const layers = M.ccall('load_model', 'number', ['string'], ['/w.bin']);
        ready = layers === 10;
        status = layers === 10 ? 'Model ready: draw a digit' : 'Model failed to load';
        inputPtr = M._malloc(784*8);
    });
    onDestroy(() =>{if(M && inputPtr) M._free(inputPtr);})
    function pos(e: PointerEvent){
        const r = canvas.getBoundingClientRect();
        return {x:(e.clientX - r.left) * width /r.width,
                y:(e.clientY - r.top) * height /r.height
        }
    }
    function start(e: PointerEvent){
        canvas.setPointerCapture(e.pointerId)
        isDrawing = true;
        last = pos(e);
    }
    function move(e: PointerEvent){
        if(!isDrawing) return;
        const p = pos(e);
        context.beginPath();
        context.moveTo(last.x,last.y);
        context.lineTo(p.x,p.y);
        context.stroke();
        last = p;
    }
    function preprocess(){
        data = context.getImageData(0,0,280,280).data;
        let minX = 280,minY = 280;
        let maxX=-1,maxY = -1;

        for(let y = 0;y<280;y++){
            for(let x = 0;x <280;x++){
                if(data[(y*280 +x)*4+3] > 0){
                    if(x < minX) minX = x;
                    if(x > maxX) maxX = x;
                    if(y < minY) minY = y;
                    if(y > maxY) maxY = y;
                }
            }
        }
        // transform to smaller canvas that can be read almost by the CNN
        if(maxX < 0) return false;
        const w = maxX - minX + 1;
        const h = maxY - minY + 1;
        const scale = 20 / Math.max(w,h);
        const dw = w *scale;
        const dh = h*scale;
        sctx.clearRect(0,0,28,28);
        sctx.drawImage(canvas,minX,minY,w,h,
            (28-dw)/2,(28-dh)/2,dw,dh
        );
        //weigh by center of ink
        const img = sctx.getImageData(0,0,28,28).data;
        let tot = 0, sumX = 0, sumY=0;
        for(let y = 0;y<28;y++){
            for(let x = 0;x <28;x++){
                const idx = y*28+x;
                const alp = img[(idx)*4+3];
                tot += alp;
                sumX += x *alp;
                sumY += y * alp;
            }
        }
        const cx = sumX /tot;
        const cy = sumY /tot;

        const shiftX = Math.round(14-cx);
        const shiftY = Math.round(14-cy);
        sctx.clearRect(0,0,28,28);
        sctx.drawImage(canvas,minX,minY,w,h,
            (28-dw)/2+shiftX,(28-dh)/2+shiftY,dw,dh
        );
        const final = sctx.getImageData(0, 0, 28, 28).data;
        for (let i = 0; i < 784; i++) input[i] = final[i * 4 + 3] / 255;
        return true;
    }
    function predict(){
        if(!ready)return;
        if(!preprocess()){status = 'Draw a digit first'; return;}
        M.HEAPF64.set(input,inputPtr/8);
        digit = M._predict(inputPtr);
        probs = Array.from(readLayer(9));
        status = `Predicted Digit is ${digit} (${(probs[digit]*100).toFixed(1)}%)`
        conv1 = readLayer(1);
        conv2 = readLayer(4);
        hidden = Array.from(readLayer(7));
        run++;
    }
    function end(){
        if(!isDrawing) return;
        isDrawing = false;
    }
    function clear(){
        context.clearRect(0,0,width,height);
        sctx.clearRect(0,0,28,28);
        digit = null;
        probs = [];
        conv1 = new Float64Array(0);
        conv2 = new Float64Array(0);
        hidden = [];
        status = ready ? 'Model ready: draw a digit':status;
    }
    function readLayer(i:number):Float64Array{
        const n = M._layer_size(i);
        const p = M._layer_output(i)/8;
        return M.HEAPF64.slice(p,p+n);
    }
    function splitMaps(vals: Float64Array,count: number, h:number, w:number):Float64Array[]{
        const size = h * w;
        const maps: Float64Array[] = [];
        for(let k = 0; k < count; k++){
            maps.push(vals.subarray(k*size,(k+1)*size));
        }
        return maps
    }
    type MapParams = {vals: Float64Array,w:number,h:number};
    function hexToRgb(hex: string): number[] {
        let h = hex.trim().replace('#', '');
        if (h.length === 3) h = h.split('').map(c => c + c).join('');
        const n = parseInt(h, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function drawMap(can: HTMLCanvasElement, params:MapParams){
        const ctx = can.getContext('2d')!;
        function paint({vals,w,h}: MapParams){
            const css = getComputedStyle(can);
            const on = hexToRgb(css.getPropertyValue('--teal') || '#0e7490');
            const off = hexToRgb(css.getPropertyValue('--sheet')||'#ffffff');

            let min = Infinity, max = -Infinity;
            for(const v of vals) {if(v<min) min =v; if(v>max)max = v;}
            const range = max-min;
            const img = ctx.createImageData(w,h);
            for(let i = 0;i< w*h;i++){
                const t = range >0 ? (vals[i] - min)/range:0;
                img.data[i * 4]     = off[0] + (on[0] - off[0]) * t;
                img.data[i * 4 + 1] = off[1] + (on[1] - off[1]) * t;
                img.data[i * 4 + 2] = off[2] + (on[2] - off[2]) * t;
                img.data[i * 4 + 3] = 255;
            }
            ctx.putImageData(img,0,0);
        }
        paint(params);
        return{update: paint}
    }
</script>

<p class="status" aria-live='polite'>{status}</p>
<div class="top">
    <div class="draw">
        <canvas {width} {height} bind:this={canvas} class="board"
            onpointerdown={start} onpointerup={end} onpointercancel={end} onpointermove={move}
            aria-label="Drawing area: draw a digit from 0 to 9"></canvas>
        <div class="controls">
            <button class="primary" onclick={predict} disabled={!ready}>Predict</button>
            <button onclick={clear}>Clear</button>
        </div>
    </div>
    {#key run}
        {#if probs.length}
            <div class='stage result' style="--d: 3">
                <h4>Result</h4>
                <ol class="bars">
                {#each probs as p, d}
                    <li class:win={d === digit}>
                        <span class="label">{d}</span>
                        <span class="track"><span class="bar" style:width={`${p * 100}%`}></span></span>
                        <span class="pct">{(p * 100).toFixed(0)}%</span>
                    </li>
                {/each}
                </ol>
            </div>
        {/if}
    {/key}
</div>


<section class="pipeline" aria-label="What each layer of the Network Detects">
    <figure class="stage-static">
        <h4>Input 28x28</h4>
        <canvas width="28" height="28" bind:this={small} class="prev"></canvas>
    </figure>
    {#key run}
        {#if conv1.length}
                <div class="stage" style="--d: 0">
                    <h4>Conv 1 · 8 filters</h4>
                    <div class="maps">
                        {#each conv1Maps as m}
                        <canvas width="24" height="24" class="map c1"
                                use:drawMap={{ vals: m, w: 24, h: 24 }}></canvas>
                        {/each}
                    </div>
                </div>

                <div class="stage" style="--d: 1">
                    <h4>Conv 2 · 16 filters</h4>
                    <div class="maps">
                        {#each conv2Maps as m}
                        <canvas width="10" height="10" class="map c2"
                                use:drawMap={{ vals: m, w: 10, h: 10 }}></canvas>
                        {/each}
                    </div>
                </div>

                <div class="stage" style="--d: 2">
                    <h4>Hidden · 64</h4>
                    <div class="cells">
                        {#each hidden as v}<span style:opacity={0.08 + 0.92 * v}></span>{/each}
                    </div>
                </div>
        {/if}
    {/key}
</section>


<style>

    .top { display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: flex-start; --s:1.6;}
    .board {
    background: #000; touch-action: none; border-radius: 10px; cursor: crosshair;
    width: calc(240px*var(--s)); max-width: 100%; border: 1.5px solid var(--line);
    }
    .result { flex: 1; min-width: 200px; max-width: 360px; }

    .pipeline {
    display: flex; flex-wrap: wrap; align-items: flex-start;
    gap: 1rem 1.75rem;
    margin-top: 1.25rem; padding-top: 1rem;
    border-top: 1.5px dashed var(--line);
    --s:1.2
    }
    .pipeline h4, .result h4 { font: 700 1.05rem var(--hand); color: var(--muted); margin: 0 0 0.35rem; }
    .stage-static { margin: 0; }

    .prev { width: calc(84px*var(--s)); height: calc(84px*var(--s)); image-rendering: pixelated; background: #000;
            border-radius: 5px; border: 1px solid var(--line); }

    .maps { display: grid; grid-template-columns: repeat(4, auto); gap: 3px; justify-content: start; }
    .map  { image-rendering: pixelated; border-radius: 2px; border: 1px solid var(--line); }
    .c1    { width: calc(44px * var(--s));  height: calc(44px * var(--s)); }
    .c2    { width: calc(28px * var(--s));  height: calc(28px * var(--s)); }

    .cells { display: grid; grid-template-columns: repeat(8, calc(9px*var(--s))); gap: 2px; }
    .cells span { width: calc(9px*var(--s)); height: calc(9px*var(--s)); border-radius: 2px; background: var(--teal); }

    .bars li { margin-bottom: 0.15rem; }
    .track { height: calc(0.6rem*var(--s)); }

    .status { font: 700 1.35rem var(--hand); color: var(--teal-deep); margin: 0 0 0.75rem; }

    /* result bars */
    .win .bar{background: var(--teal);}
    .win .label,
    .win .pct {color: var(--teal-deep);}
    
    .bars { list-style: none; margin: 0; padding: 0; }
    .bars li {
    display: grid;
    grid-template-columns: 1.2rem 1fr 2.8rem;   /* label | bar | percent */
    align-items: center; gap: 0.5rem;
    margin-bottom: 0.15rem;
    }
    .label { font: 700 1.2rem var(--hand); color: var(--muted); text-align: center; }
    .track { background: var(--surface); border-radius: 99px; height: 0.6rem; overflow: hidden; }
    .bar   { display: block; height: 100%; background: var(--line); border-radius: 99px; }
    .pct   { font: 600 0.85rem var(--display); color: var(--muted); text-align: right; }

    /* the winning digit */
    .top .bar   { background: var(--teal); }
    .top .label,
    .top .pct   { color: var(--teal-deep); }

    /* button css */
    .controls { display: flex; gap: 0.75rem; margin-top: 0.9rem; }
    button {
    font: 600 0.95rem var(--display);
    padding: 0.5rem 1.15rem; border-radius: 99px;
    border: 1.5px solid var(--teal); background: transparent; color: var(--teal);
    cursor: pointer; transition: background 0.15s, color 0.15s, transform 0.1s;
    }
    button:hover { background: var(--paper); }
    button:active { transform: translateY(1px); }
    button:focus-visible { outline: 3px solid var(--signal); outline-offset: 2px; }
    button.primary { background: var(--teal); color: var(--paper); }
    button.primary:hover { background: var(--teal-deep); }
    button:disabled { opacity: 0.45; cursor: not-allowed; }

    @media (prefers-reduced-motion: no-preference) {
    .stage {
        animation: reveal 0.4s ease-out both;
        animation-delay: calc(var(--d) * 220ms);   /* 0, 220, 440, 660 ms */
    }
    /* bars grow from zero once the result stage appears */
    .result .bar {
        animation: grow 0.6s ease-out both;
        animation-delay: calc(3 * 220ms + 150ms);
    }
    }
    @keyframes reveal { from { opacity: 0; transform: translateY(8px); } }
    @keyframes grow   { from { width: 0; } }
</style>