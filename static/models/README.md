Put your .glb models here. The names must match the `models` list in src/lib/projects.ts.
Already added: lightsaber, keyblade, king, bishop, pawn. Still to export (uncomment them in projects.ts once added):

    gameboy-sp.glb        (export from gameboy_sp.SLDASM)
    rubiks-cube.glb       (export from Rubiks_cube.SLDASM)
    firestick-remote.glb  (export from Firestick_remote.SLDPRT)
    lamp.glb              (export from lamp.SLDPRT)
    usb.glb               (export from usb.SLDPRT)

Export from SolidWorks: open the part or assembly > File > Save As > Extended Reality (*.GLB).
For an assembly, export the .SLDASM; that one file includes every part, so you don't export the parts separately.

If a file is over about 5 MB, compress it:
    npx @gltf-transform/cli optimize in.glb out.glb --compress draco --texture-compress webp --texture-size 1024 --simplify false
(--simplify false keeps every triangle. By default the tool removes about 20% of them, which can lose fine detail.)
