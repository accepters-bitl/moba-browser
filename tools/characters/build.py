"""Rebuild GLBs and transparent portraits: blender -b -P tools/characters/build.py"""
import math
from pathlib import Path
import bpy
from mathutils import Vector

OUT = Path(__file__).resolve().parents[2] / "apps/web/public/assets/characters"
OUT.mkdir(exist_ok=True, parents=True)

def material(name, rgb):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Roughness"].default_value = .47
    return mat

def shape(name, pos, size, mat, angle=0, kind="round"):
    if kind == "round":
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, location=pos)
    else:
        bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=1, depth=2, location=pos)
    obj = bpy.context.object
    obj.name = name
    obj.scale = size
    obj.rotation_euler.y = angle
    obj.data.materials.append(mat)
    if kind == "round":
        for poly in obj.data.polygons:
            poly.use_smooth = True
    return obj

def segment(name, a, b, radius, mat):
    start, end = Vector(a), Vector(b)
    obj = shape(name, (start+end)/2, (radius,radius,(end-start).length/2+radius*.55), mat)
    obj.rotation_euler = (end-start).to_track_quat('Z','Y').to_euler()

def build(hero):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    nova = hero == "nova"
    ink = material("Midnight",(0.018,.015,.042))
    suit = material("Enamel",(.52,.012,.055) if nova else (.014,.064,.09))
    trim = material("Insignia",(1,.57,.065) if nova else (.025,.87,.67))
    skin = material("Skin",(.53,.245,.15) if nova else (.88,.52,.31))
    hair = material("Hair",(.63,.57,.8) if nova else (.38,.082,.023))
    white = material("Eye light",(.97,.92,1))
    shape("Chest armor",(0,0,1.05),(.36,.23,.46),suit)
    shape("Belt",(0,-.012,.83),(.322,.237,.084),ink)
    shape("Buckle",(0,-.24,.84),(.08,.028,.065),trim)
    shape("Collar",(0,0,1.4),(.24,.2,.1),ink)
    shape("Chest crest",(0,-.229,1.16),(.085,.026,.12),trim,.38,"point")
    for side in [-1,1]:
        x = side
        knee = (x*.30,-.05,.45)
        foot = (x*.40,-.045,.14)
        segment("Thigh",(x*.16,0,.82),knee,.158,suit)
        segment("Greave",knee,foot,.146,ink)
        shape("Boot",(foot[0],-.10,.13),(.178,.245,.126),ink)
        shape("Knee guard",(knee[0],-.163,.47),(.11,.055,.115),trim)
        elbow=(x*.47,.008,1.04)
        hand=(x*.49,-.21,1.19 if nova else 1.04)
        segment("Sleeve",(x*.28,0,1.28),elbow,.123,suit)
        shape("Pauldron",(x*.30,0,1.29),(.16,.18,.15),suit)
        segment("Bracer",elbow,hand,.122,trim)
        shape("Glove",hand,(.135,.135,.157),ink)
    shape("Face",(0,0,1.88),(.51,.407,.5),skin)
    shape("Hair cap",(0,.06,2.09),(.534,.427,.354),hair)
    for x in [-1,1]:
        shape("Ear",(x*.477,.007,1.84),(.084,.08,.13),skin)
        shape("Visor wing",(x*.205,-.345,1.945),(.246,.085,.151),suit,-x*.17)
        shape("Eye",(x*.193,-.416,1.934),(.133,.04,.093),white,-x*.14)
        shape("Iris",(x*.174,-.453,1.932),(.064,.018,.082),trim)
        shape("Pupil",(x*.174,-.469,1.937),(.039,.012,.057),ink)
        shape("Catchlight",(x*.174-.014,-.48,1.966),(.017,.008,.018),white)
        shape("Brow",(x*.20,-.414,2.042),(.131,.027,.023),ink,-x*.2)
    shape("Nose",(0,-.393,1.819),(.056,.049,.056),skin)
    shape("Smile",(.015,-.379,1.735),(.067,.013,.013),ink,-.11)
    for i in range(6):
        x=(i-2.5)*.145
        shape("Swept fringe",(x,-.29+abs(x)*.21,2.185+abs(x)*.12),(.15,.17,.218),hair,.58)
    if nova:
        for i in range(6):
            shape("Comet braid",(-.34-i*.04,.18,2.27-i*.171),(.195-i*.013,.16,.18),hair,-.2)
        shape("Cape",(-.12,.19,1.05),(.38,.09,.51),suit,-.22)
    else:
        for i in range(5):
            shape("Flame lock",((i-2)*.147,.015,2.366),(.14,.15,.167),hair,.66,"point")
        segment("Pulse staff",(-.93,-.24,1.24),(.94,-.24,.93),.043,ink)
        for x,z in [(-.91,1.24),(.92,.93)]:
            shape("Staff emitter",(x,-.24,z),(.083,.063,.064),trim)
    bpy.ops.export_scene.gltf(filepath=str(OUT/f"{hero}.glb"),export_format='GLB')
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    scene.cycles.samples=8
    scene.render.film_transparent=True
    scene.world=bpy.data.worlds.new("Studio")
    scene.world.color=(.28,.28,.28)
    for pos,power,size in [((-3,-4,6),480,4),((3,-2,4),280,3),((0,3,5),650,3)]:
        bpy.ops.object.light_add(type='AREA', location=pos)
        light=bpy.context.object
        light.data.energy=power
        light.data.shape='DISK'
        light.data.size=size
        light.rotation_euler=(Vector((0,0,1.2))-light.location).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add(location=((-.65 if nova else .65),-6,2.0))
    cam=bpy.context.object
    cam.rotation_euler=(Vector((0,0,1.24))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO'
    cam.data.ortho_scale=2.75
    scene.camera=cam
    scene.render.resolution_x=480
    scene.render.resolution_y=600
    scene.render.resolution_percentage=100
    scene.render.filepath=str(OUT/f"{hero}.png")
    bpy.ops.render.render(write_still=True)

for character in ("nova","flux"):
    build(character)
