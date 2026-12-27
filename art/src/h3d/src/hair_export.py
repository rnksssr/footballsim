import sys; sys.path.insert(0,'/home/claude/h3d/src')
from make3 import *
b,tag,w=sys.argv[1:4]; c=pickle.load(open(f'/home/claude/h3d/out/c_{b}_{tag}.pkl','rb')); x=Ex(c); x.occ([],0,[]); x.hairs(w.split(','))
import shutil; [shutil.copy(OUT+f'h_{b}_{q}.bin','/home/claude/h3d/web3/') for q in w.split(',')]
