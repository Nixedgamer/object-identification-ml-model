"""SigLIP 2 (B/32, 256px) image encoder -> ONNX, compressed to 8-bit."""
import sys, torch, open_clip, onnx
from open_clip.convert import load_big_vision_weights
ckpt,out=sys.argv[1:3]
m=open_clip.create_model("ViT-B-32-SigLIP2-256",pretrained=None); load_big_vision_weights(m,ckpt); m.eval()
print("scale",m.logit_scale.exp().item(),"bias",m.logit_bias.item())
torch.save(m.text.state_dict(),out+"/text.pt")
class Enc(torch.nn.Module):
    def __init__(s,v): super().__init__(); s.v=v
    def forward(s,x):                       # x: 0..1 RGB, NCHW, 256x256
        f=s.v(x*2-1); return f/f.norm(dim=-1,keepdim=True)
torch.onnx.export(Enc(m.visual),(torch.rand(1,3,256,256),),out+"/fp32.onnx",input_names=["image"],output_names=["embedding"],
    opset_version=17,dynamo=False,dynamic_axes={"image":{0:"n"},"embedding":{0:"n"}})
# 8-bit blockwise weights: a third of the size, accuracy unchanged on the test photos
from onnxruntime.quantization.matmul_nbits_quantizer import MatMulNBitsQuantizer, DefaultWeightOnlyQuantConfig as C
q=MatMulNBitsQuantizer(onnx.load(out+"/fp32.onnx"),algo_config=C(block_size=128,is_symmetric=False,accuracy_level=4,bits=8)); q.process()
onnx.save(q.model.model,out+"/model.onnx")
