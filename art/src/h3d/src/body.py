from mh import *
from pack import *
FACE={ # หน้าคม กรามชัด ตาเรียว จมูกโด่งพอดี
 'chin/chin-jaw-drop-decr':.25,'chin/chin-width-incr':.25,'chin/chin-prominent-incr':.25,'chin/chin-bones-incr':.35,'chin/chin-cleft-incr':.1,
 'head/head-oval':.25,'head/head-fat-decr':.35,'head/head-scale-horiz-decr':.15,
 'eyebrows/eyebrows-trans-down':.25,'eyebrows/eyebrows-angle-up':.15,'mouth/mouth-scale-horiz-incr':.15,'mouth/mouth-lowerlip-volume-incr':.2,'mouth/mouth-angles-up':.25,
 'nose/nose-width2-decr':.2,'nose/nose-hump-decr':.1,'neck/neck-scale-horiz-incr':.6,'neck/neck-scale-depth-incr':.4,'neck/neck-back-scale-depth-incr':.45,'measure/measure-neck-circ-incr':.35,'measure/measure-neck-height-decr':.12}
for s in 'lr': FACE.update({f'cheek/{s}-cheek-bones-incr':.35,f'cheek/{s}-cheek-inner-decr':.3,f'cheek/{s}-cheek-volume-decr':.3,f'eyes/{s}-eye-scale-incr':.12,f'ears/{s}-ear-wing-decr':.5,f'ears/{s}-ear-scale-decr':.15})
