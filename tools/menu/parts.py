# Cuts the single pieces the menu scenes are built from out of Hakan's "Low Poly Ultimate Asset Pack", at real size (1 unit = 1 m).
# usage: python3 -I parts.py <pack.glb> <out.bin>      (textures/ beside the glb; the pack is bought: keep it and the output out of the repo)
# out: u32 json length, json [[key,name,group,verts,tris,scale],..], then per piece: verts i16x3, colour u8x3 + kind u8 (1 window glass, 2 lamp), index u16/u32, each block padded to 4
import sys,os,json,struct,math,numpy as np
code=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'city.py')).read()
exec(code[:code.index('sys.path.insert')])
LIB={
'Towers':"13 tower_a,1 tower_bent,3690 tower_tall,3692 tower_slim,3694 tower_b,3699 tower_c,3717 tower_d,3722 tower_e,3731 tower_f,3755 tower_round",
'City':"3697 offices_long,3698 bank,3702 flats_brick_a,3709 town_hall,3711 mill_a,3714 flats_brick_b,3719 flats_brick_c,3724 mill_b,3728 corner_cafe,3732 flats_brick_d,3733 offices_curved,3735 offices_blue,3741 flats_brick_e,3742 garage_hall,3745 clinic,3747 parking_block,3754 theatre,3763 brickworks,3777 dark_block,3781 dark_offices,3821 dark_offices_low,3927 glass_block,3801 terrace_a,3832 terrace_b,23 diner,39 shop_a,45 shop_red,65 shop_brown,71 flats_pink,74 shop_cream,105 shop_brick,121 shop_b,123 arcade,340 burger_bar,110 petrol_station,189 petrol_shop",
'Houses':"149 house_green_roof,199 house_blue_roof,162 cabin_porch,139 house_big,100 house_teal,290 barn,288 church,3768 lodge,131 timber_house_a,84 timber_house_b,120 timber_house_c,157 stone_church",
'East':"7 pagoda_palace,42 castle_white,64 tea_house,66 temple_red,83 pagoda_tower,151 castle_gate,202 castle_keep,373 temple_long,465 temple_low,1078 red_gate,1589 torii,1293 shrine,97 noodle_stand,1968 wall_corner,1964 wall_white,2463 wall_white_long",
'Racing':"41 stand_curved,96 stand_curved_low,113 stand_double,158 stand,152 race_control,179 pits,75 pits_long,88 pits_row,16 tower_block,195 fire_engine,2079 tyres,2593 barrier_a,3035 barrier_b",
'Harbour and air':"82 airliner,144 airliner_small,119 crane_yellow,102 cargo_ship,103 yacht,363 sailboat,364 tugboat,306 speedboat,21 oil_rig,61 radar_tower,98 mast_red,3794 control_tower,374 lighthouse,452 containers,3921 container_blue,939 container_open,1386 dock_crane,156 harbour_crane,557 shuttle,450 seaplane,615 jet_bridge,3362 wind_turbine",
'Roads and rail':"808 flyover_junction,1281 flyover,1400 flyover_bend,1087 motorway_signs,1275 volcano,247 train_red,311 train_blue,70 train_old,753 train_silver,940 train_fast,401 bus,161 bus_modern,622 school_bus,451 camper,405 tuktuk,1741 lamp_a,1949 lamp_b,1433 lamp_double,1645 lamp_dark,1774 lamp_globe,2508 lamp_old,1204 lamp_wide,944 iron_fence,2459 wood_fence,1050 bus_stop,339 drinks_machine,2187 barrel,2132 crate,145 motel_sign,2384 burger_sign,2081 burger_giant",
'Fair':"548 ferris_wheel,107 roller_coaster,468 circus_tent,428 swing_ride,263 drop_tower,218 balloon_blue,268 balloon_orange,210 stall_shirts,343 stall_pizza,338 stall_burgers,160 carousel",
'Trees':"458 palm_tall,1067 palm_a,903 palm_b,1165 palm_bent,1592 dead_tree_a,1911 dead_tree_b,2243 dead_tree_c,227 maple_red,332 maple_bent,916 blossom,133 tree_a,515 tree_b,1565 tree_c,1573 tree_d,3320 pine_a,3324 pine_b,3337 pine_thin,3344 cypress,1301 pine_tall,1306 pine_c,2515 pine_snow_a,2519 pine_snow_b,1218 tree_snow,467 tree_snow_wide,1423 bush_a,1430 bush_b,2888 bush_round,2446 hedge",
'Land':"2158 rock_a,2175 rock_b,1409 rock_c,2181 rock_d,1910 rock_stack,1402 rock_dark,2830 rock_e,173 mountain_dark,174 mesa_hat,285 cliff_green,368 hill_low,367 hill_big,411 plateau,644 cliff_sand,806 crater_hill,809 plateau_sand,708 volcano_low,1244 pyramid,3600 pyramid_white,3393 pyramid_step,896 sphinx,1916 cactus,3364 obelisk,213 cloud_a,214 cloud_b,396 cloud_c",
'Garage':"970 rack_tall,1396 rack,1406 toolbox,1015 tyre_stack,2079 tyre_wide,2657 tyre_b,2956 rim_red,1236 drum_orange,2132 crate_grey,1467 crate_big,183 brick_pallet,1124 forklift,1291 ladder,1802 gas_bottle,673 generator,1542 exhaust,1672 speaker_small,1508 speaker_wall,1422 paint_bucket,2051 tool_cabinet,1999 compressor,2904 drawer_unit,2320 laptop,1438 desk,1759 stool_table,1641 desk_lamp,2990 monitor,818 cork_board,817 wire_board,1516 bin_steel,217 motorbike_red,309 moped_red,678 bicycle,1123 scooter,362 formula_car",
'Home':"513 sofa_corner,577 sofa_big,906 sofa,1302 armchair,1769 chair_wood,387 gaming_chair,2896 table_white,2902 chair_black,716 coffee_machine,1227 sink_unit,1444 fridge,722 drinks_fridge,601 arcade_red,474 arcade_dance,475 arcade_race,392 pinball_yellow,551 pinball_purple,345 table_football,600 jukebox,605 guitar_black,725 guitar_flame,1238 guitar_blue,846 planter_big,1096 plant_tall,729 plant_bamboo,2901 plant_ball,1814 floor_lamp,2302 lamp_shade,2025 tv,3457 screen_wall,1788 picture_mountain,1798 picture_red,1969 rug_check,1819 trophy,360 stairs_spiral,1304 cube_shelf,316 book_shelf,1346 table_tennis,1614 basketball_hoop,255 dog_black",
'Industry':"327 cooling_tower,29 power_plant,436 water_tower,810 water_tower_wood,3925 silo,447 lander,3766 refinery",
}
GLASS=(22,37,45);LAMP=(242,224,207);LAMPS={1741,1949,1433,1645,1774,2508,1204}
meta=[];blob=[];tot=0
for group,items in LIB.items():
    for it in items.split(','):
        i,key=it.strip().split(' ');i=int(i);o=objs[i];t=o['t'].astype(float);c=o['c']
        k=(c==GLASS).all(1).astype(np.uint8)
        if i in LAMPS: k[(c==LAMP).all(1)]=2
        if i==548: k[(c==(255,255,255)).all(1)]=3
        if i in LAMPS and not (k==2).any(): h=t[:,:,1].mean(1)>t[...,1].max()*.86;k[h&(c.min(1)>=150)]=2
        sc=max(1e-3,np.abs(t).max()/32000);Q=np.concatenate([np.round(t.reshape(-1,3)/sc),np.repeat(np.c_[c,k],3,0)],1).astype(np.int32)
        U,inv=np.unique(Q,axis=0,return_inverse=True);tri=inv.reshape(-1,3);tri=tri[(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2])]
        meta.append([key,key.replace('_',' ').capitalize(),group,len(U),len(tri),sc]);b=U[:,:3].astype('<i2').tobytes();b+=b'\0'*(-len(b)%4);b+=U[:,3:].astype(np.uint8).tobytes()
        b+=tri.astype('<u4' if len(U)>65535 else '<u2').tobytes();b+=b'\0'*(-len(b)%4);blob.append(b);tot+=len(tri)
        print(key,np.round(o['s'],1).tolist(),len(tri),'glass',int((k==1).sum()),'lamp',int((k==2).sum()))
h=json.dumps(meta,separators=(',',':')).encode();h+=b' '*(-len(h)%4)
open(sys.argv[2],'wb').write(struct.pack('<I',len(h))+h+b''.join(blob));print(len(meta),'pieces',tot,'tris',os.path.getsize(sys.argv[2]),'bytes')
