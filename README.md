# object-identification-ml-model

Names the object in a photo: 686 everyday objects, plus any you teach it.

- `docs/`  the web page and the model. Run locally: `cd docs && python3 -m http.server`, then open http://localhost:8000
- `build/` how it was made. Add object names in `labels.txt`, then run `embed_labels.py` and `pack_app.py`.

Model: Google SigLIP 2 (ViT-B/32, 256px), pretrained, 8-bit weights. Weights come from
storage.googleapis.com/big_vision (`siglip2/siglip2_b32_256.npz`, `gemma_tokenizer.model`).

Tested on 1,985 objects cropped from LVIS validation photos (314 object types, many small or partly hidden):
right first guess 59.4%, in top three 77.8%, in top five 83.2%.
The app's confidence wording and taught-object threshold were chosen on these same photos (`calibrate.py`).

The web page lives in `docs/` so that GitHub Pages can serve it: Settings > Pages > Deploy from a branch > `main`, `/docs`.

Third-party parts: SigLIP 2 weights by Google (Apache 2.0); ONNX Runtime Web by Microsoft (MIT), the `ort*` files in `docs/`.
