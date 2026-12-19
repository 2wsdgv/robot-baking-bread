# One Image: A Friendly Robot Trying to Bake Bread

An entry for the make.fun bounty "One Image: A Friendly Robot Trying
to Bake Bread"
(https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef).

The picture: a tiny, earnest kitchen robot dusted head to toe in
flour, chef hat tilted sideways, proudly hoisting a hilariously
lopsided sourdough loaf almost as big as itself in a warm kitchen —
one clear comic idea, family-friendly, no text or watermark.
Square, 1024x1024 PNG.

The PNG is stored as base64 text in `image.b64` (a single line) so
the repository is plain UTF-8; `main.ts` decodes it at run time.
The stored copy is a 256-colour quantized PNG (543,918 bytes) of the
original generated picture, visually checked after quantization.

## Run

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the picture to `out/entry.png`. Inside the grader the
output directory is `/output`.

## License

MIT — see `LICENSE`.
