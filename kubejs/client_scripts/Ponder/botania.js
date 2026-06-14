//Forgive me, for i am about to sin.
const WispParticleData = Java.loadClass("vazkii.botania.client.fx.WispParticleData")
const ParticleTypes = Java.loadClass("net.minecraft.core.particles.ParticleTypes")
const NixieTubeBE = Java.loadClass("com.simibubi.create.content.redstone.nixieTube.NixieTubeBlockEntity")
const ManaEnchanter = Java.loadClass("vazkii.botania.common.block.block_entity.ManaEnchanterBlockEntity")
const BlockEntity = Java.loadClass("net.minecraft.world.entity.Display$BlockDisplay")
const CompressedBotanics = Java.loadClass("com.pression.compressedbotanics.CompressedBotanics") //Yeah we're really doing this huh

Ponder.tags((e) => {
    e.createTag("compression:botania", "botania:lexicon", "Botania", "For all your floral needs", [
        "botania:apothecary_default",
        "botania:pure_daisy",
        "botania:crafty_crate",
        "botania:fel_pumpkin",
        "botania:cocoon",
        "botania:endoflame",
        "botania:entropinnyum",
        "botania:munchdew",
        "botania:gourmaryllis",
        "botania:narslimmus",
        "botania:hydroangeas",
        "botania:thermalily",
        "botania:rosa_arcana",
        "botania:enchanter",
        "botania:red_string",
        "botania:red_string_container",
        "botania:red_string_dispenser",
        "botania:red_string_fertilizer",
        "botania:red_string_comparator",
        "botania:red_string_relay",
        "botania:red_string_interceptor"
    ])

    // I got lazy
    function corporeaName(name) {
        return "botania:corporea_" + name
    }

    e.createTag("compression:corporea", "botania:corporea_spark", "Corporea", "Basically AE2", [
        corporeaName("spark"),
        corporeaName("block"),
        corporeaName("funnel"),
        corporeaName("interceptor"),
        corporeaName("retainer"),
        corporeaName("crystal_cube"),
        corporeaName("index")
    ])
})
//------------------------------------------------------------------
Ponder.registry((e) => {
//------------------------------------------------------------------
    //Petal Apothecary
    e.create("botania:apothecary_default")
        .scene("apothecary", "Crafting Using Apothecary", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([2,1,2], "botania:apothecary_default", false);
            scene.world.showSection([2,1,2], Facing.down);
            scene.idle(20);
            scene.overlay.showOutline(PonderPalette.GREEN, "airgap", [2,1,2], 60);
            scene.text(60, "这是一个花药台,在植物魔法中频繁用于制作花朵.", [2,1.5,2]);
            scene.idle(70);
            scene.text(60, "举个例子,让我们制作一朵白雏菊.", [2,1.5,2])
                .attachKeyFrame();
            scene.idle(70);
            scene.showControls(40, [2.5, 2.5, 2.5], "down")
                .rightClick()
                .withItem("minecraft:water_bucket");
            scene.idle(50);
            scene.particles.simple(5, "splash", [2.5,2.5,2.5]).density(5);
            scene.world.modifyBlock([2,1,2], () => Block.id("botania:apothecary_default").with("fluid", "water"), true);
            scene.idle(40);
            for(let i = 0;i<4;i++){
                var petal = scene.world.createItemEntity([2.5, 5, 2.5], [0, 0, 0], "botania:white_petal");
                scene.idle(10);
                scene.particles.simple(5, "splash", [2.5,2.5,2.5]).density(1);
                scene.idle(5);
                scene.world.modifyEntity(petal, discard);
                scene.idle(10);
            }
            scene.text(60, "添加完所有资源后,我们需要加入催化剂来将它们组合.", [2,1.5,2])
                .attachKeyFrame();
            scene.idle(70);
            const seed = scene.world.createItemEntity([2.5, 5, 2.5], [0, 0, 0], "minecraft:wheat_seeds");
            scene.idle(10);
            scene.particles.simple(5, "splash", [2.5,2.5,2.5]).density(1);
            scene.idle(5);
            scene.world.modifyEntity(seed, discard);
            const daisy = scene.world.createItemEntity([2.5,2,2.5], [-0.1,0.5,-0.1], "botania:pure_daisy");
            scene.world.modifyBlock([2,1,2], () => Block.id("botania:apothecary_default").with("fluid", "empty"), true);
            scene.markAsFinished()
        });

    //Pure Daisy
    e.create("botania:pure_daisy")
        .scene("pure_daisy", "Utilising The Pure Daisy", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:pure_daisy", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.overlay.showOutline(PonderPalette.WHITE, "airgap", [3,1,3], 60);
            scene.text(60, "这是一朵白雏菊,是一种功能花,会改变周围放置的方块或液体.", [3,1.5,3]);
            scene.idle(70);
            var positions = [[2,1,2], [3,1,2], [4,1,2], [4,1,3], [4,1,4], [3,1,4], [2,1,4], [2,1,3]]; //This represents the 8 surrounding block positions, in a circle.
            positions.forEach((pos) => {
                scene.world.setBlock(pos, "minecraft:smooth_stone",true);
                scene.world.showSection(pos, Facing.down);
                scene.idle(5);
            });
            scene.text(60, "现在我们等待一小段时间,平滑石头就会变为活石.", [3,1.5,3]);
            scene.idle(70);
            positions.forEach((pos) => {
                scene.particles.block(5, "botania:livingrock", [pos[0]+0.5, pos[1]+0.5, pos[2]+0.5]).density(5);
                scene.world.modifyBlock(pos, () => Block.id("botania:livingrock"), true);
                scene.idle(5);
            });
            scene.markAsFinished()
        });

    //Endoflame
    e.create("botania:endoflame")
        .scene("endoflame", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:endoflame", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵火红莲,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            const coal = scene.world.createItemEntity([2.5, 3, 2.5], [0, 0, 0], "minecraft:coal");
            scene.idle(10);
            //Inside of a modifyEntity is a different context, it runs during the ponder instead of beforehand and grants access to calling some java stuff.
            //This limits certain actions. For example, we cannot invoke the scene's particle creator and have to do it the java way.
            scene.world.modifyEntity(coal, (r) => { 
                r.getLevel().addParticle(ParticleTypes.FLAME, r.getX(), r.getY(), r.getZ(), 0,0,0)
                r.getLevel().addParticle(ParticleTypes.LARGE_SMOKE, r.getX(), r.getY()+0.1, r.getZ(), 0,0,0)
                r.discard(); 
            });
            //This line will show up many times in these ponders. If the flower has mana inside, it will sparkle. This number was chosen to maximise the sparkling.
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            scene.particles.simple(40, "flame", [3.2,1.75,3.4]).density(1);
            scene.text(60, "将煤等燃料丢在火红莲附近会被花朵消耗并产生魔力.", [3,1.5,3]);
            scene.idle(70);
            //Likewise, this one stops the sparkling.
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
            scene.addKeyframe()
            scene.text(80, "花会以自身为中心的7x7正方形内消耗大多数熔炉燃料\n(演示中消耗速度已加快)", [3,1.5,3]);
            var fuels = ["oak_log", "oak_planks", "stick", "bamboo", "charcoal", "dried_kelp_block", "oak_stairs", "blaze_rod"]
            var items = []
            fuels.forEach((fuel) => {
                items.push(scene.world.createItemEntity([Math.random()*7, 1, Math.random()*7], [0, 0.2, 0], "minecraft:"+fuel))
                scene.idle(1)
            })
            scene.idle(30)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            items.forEach((item) => {
                scene.world.modifyEntity(item, (r) => { 
                    r.getLevel().addParticle(ParticleTypes.FLAME, r.getX(), r.getY(), r.getZ(), 0,0,0)
                    r.getLevel().addParticle(ParticleTypes.LARGE_SMOKE, r.getX(), r.getY()+0.1, r.getZ(), 0,0,0)
                    r.discard(); 
                });
                scene.particles.simple(5, "flame", [3.2,1.75,3.4]).density(1);
                scene.idle(5)
            })           
            scene.idle(5)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.idle(20)
            scene.world.modifyBlock([3,1,3], () => Block.id("minecraft:air"), false)
            scene.addKeyframe();
            //This calls a function at the bottom of this file to generate the sequence showcasing linking the flower to a mana spreader.
            //The sequence is the same for all flowers, the only difference being which flower is shown.
            spreaderLinking(scene, "endoflame")
            scene.markAsFinished()
            })
            .scene("endoflame_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                //This function generates a sequence that explains the floral decay mechanic.
                //Parameters are the flower, item drops (the first one will be highlighted) and the leftover block
                floralEntropy(scene, "endoflame", ["nyagibits_bytes:endoflame_mush", "create:empty_blaze_burner", "supplementaries:ash"], "minecraft:campfire")
                scene.markAsFinished()
            });


    //Entropinnyum                    
    e.create("botania:entropinnyum")
        .scene("entropinnyum", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:entropinnyum", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵饕餮花,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            scene.addKeyframe()
            scene.world.setBlock([3,1,2], "minecraft:tnt", false);
            scene.world.showSection([3,1,2], Facing.down);
            scene.idle(25);
            scene.world.setBlock([3,1,2], "minecraft:air", false);
            scene.world.createEntity("minecraft:tnt", [3.5,1.1,2.5]) //The time to explode is 80 ticks
            scene.idle(20)
            scene.text(60, "它通过吸收TNT爆炸来生成可观的魔力.", [3,1.5,3]);
            scene.idle(60)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            for(let i = 0;i<10; i++){
                scene.particles.simple(5, "smoke", [3.5, 1, 2.5])
                scene.idle(1)
            }
            scene.text(60, "由复制机制造的TNT也能生效,但产生的魔力少得多.", [3,1.5,3]);
            scene.idle(30)
            scene.world.createEntity("minecraft:tnt", [3.5,1.1,2.5])
            scene.idle(50)
            scene.text(60, "如果它的魔力缓存尚未清空,它将§c不会§r吸收爆炸!", [3,1.5,3]);
            scene.addKeyframe()
            scene.idle(30)
            scene.world.modifyBlock([3,1,3], () => Block.id("minecraft:air"), true)
            //kablooey
            for(let i = 0;i<5;i++){
                scene.particles.simple(1, "explosion", [3.5+(Math.random()*6-3),1+(Math.random()),2.5+(Math.random()*6-3)])
            }
            scene.idle(2)
            for(let i = 0;i<5;i++){
                scene.particles.simple(1, "explosion", [3.5+(Math.random()*6-3),1+(Math.random()),2.5+(Math.random()*6-3)])
            }
            scene.idle(30)
            scene.addKeyframe()
            spreaderLinking(scene, "entropinnyum")
            scene.markAsFinished()
            })
            .scene("entropinnyum_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                floralEntropy(scene, "entropinnyum", ["nyagibits_bytes:entropinnyum_mush", "immersiveengineering:blastbrick", "minecraft:gunpowder"], "minecraft:tnt")
                scene.idle(45)
                scene.addKeyframe()
                //The generated scene is not capped off in the function. This allows adding more afterwards.
                scene.text(60, "我当然希望你准备了某种装置,在此时切断已点燃TNT的供应.", [3,1.5,3]).placeNearTarget();
                scene.idle(40)
                scene.world.createEntity("minecraft:tnt", [3.5,1.1,2.5])
                scene.idle(25)
                scene.text(60, "否则……", [3,1.5,3]).placeNearTarget();
                scene.idle(55)
                scene.world.modifyBlock([3,1,3], () => Block.id("minecraft:air"), false)
                //kablooey
                for(let i = 0;i<5;i++){
                    scene.particles.simple(1, "explosion", [3.5+(Math.random()*6-3),1+(Math.random()),3.5+(Math.random()*6-3)])
                }
                scene.idle(2)
                for(let i = 0;i<5;i++){
                    scene.particles.simple(1, "explosion", [3.5+(Math.random()*6-3),1+(Math.random()),3.5+(Math.random()*6-3)])
                }
                scene.markAsFinished()
            });

    //Munchdew
    e.create("botania:munchdew")
        .scene("munchdew", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:munchdew", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵噬草花,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            scene.addKeyframe()
            var leaves = []
            for(let x = 1; x<6; x++){ //Fill in a 5x5 square with leaves, except the middle tile, which has the flower.
                for(let z = 1; z<6; z++){
                    var pos = [x, 1, z]
                    if(!(x == 3 && z == 3)){
                        leaves.push(pos)
                        scene.world.setBlock(pos, "minecraft:oak_leaves", false);
                        scene.world.showSection(pos, Facing.down);
                        scene.idle(1)
                    }
                }
            }
            leaves.sort(() => Math.random() - 0.5) //This is a simple method to scramble an array. Doing this lets us remove the leaves in a random order.
            scene.text(100, "它以每秒5个方块的速度吞食\n17x16x17立方体内的所有树叶来产生魔力.", [3,1.5,3]);
            scene.idle(10)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            leaves.forEach((leaf) => {
                scene.world.setBlock(leaf, "minecraft:air", true);
                scene.idle(4)
            })
            scene.world.hideSection([3,1,1], Facing.down); //To replay the showSection animation, the positions must be "hidden" again first.
            scene.world.hideSection([3,1,2], Facing.down);
            scene.idle(20)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
            scene.addKeyframe();
            scene.text(80, "一旦错过进食机会,它会停止工作并进入80秒冷却.", [3,1.5,3]);
            scene.world.setBlock([3,1,1], "minecraft:oak_leaves", false)
            scene.world.showSection([3,1,1], Facing.down);
            scene.idle(10)
            scene.world.setBlock([3,1,1], "minecraft:air", true)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            scene.idle(20)
            scene.world.setBlock([3,1,2], "minecraft:oak_leaves", false)
            scene.world.showSection([3,1,2], Facing.down);
            scene.idle(40)

            scene.world.hideSection(util.select.layer(1), Facing.up); //This just hides the entire layer. Remember, we showed a whole 5x5 earlier, keeping it shown would mess with the next sequence.
            scene.idle(15)
            scene.addKeyframe()
            spreaderLinking(scene, "munchdew")
            scene.markAsFinished()
            })
            .scene("munchdew_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                floralEntropy(scene, "munchdew", ["nyagibits_bytes:munchdew_mush", "nyagibits_bytes:raw_petrified_wood", "biomeswevegone:leaf_pile"], "minecraft:mangrove_propagule")
                scene.markAsFinished()
            });

    //Gourmaryllis
    e.create("botania:gourmaryllis")
        .scene("gourmaryllis", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:gourmaryllis", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵美食花,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            scene.addKeyframe()
            const apple = scene.world.createItemEntity([2.5, 4, 2.5], [0, 0.1, 0], "minecraft:apple");
            scene.idle(10)
            scene.world.modifyEntity(apple, discard);
            scene.text(60, "它通过消耗丢在它旁边一格内的食物物品来产生魔力.", [3,1.5,3]);
            //Food particles, more or less accurate to the real behaviour. Debating moving them to a function, this part repeats a fair bit.
            for(let i = 0;i<10;i++){
                scene.particles.item(2, "minecraft:apple", [3.1, 1.8, 3.3]).motion([(Math.random()-0.5)/5,(Math.random())/5,(Math.random()-0.5)/5])
                scene.idle(4)
            }
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            scene.idle(25)
            scene.addKeyframe()
            const steak = scene.world.createItemEntity([2.5, 4, 2.5], [0, 0.1, 0], "minecraft:cooked_beef");
            scene.idle(10)
            scene.world.modifyEntity(steak, discard);
            //Note: the fact that the scaling is exponential already reveals more than the lexica botania.
            //But for reference, saturation is ignored and it gives foodValue*foodValue*70 base mana. So a steak (8 points) will give 4 times the base mana than an apple (4 points)
            scene.text(80, "食物营养越高,消化所需时间越长.\n但产生的魔力会指数级增长.", [3,1.5,3]);
            for(let i = 0;i<20;i++){
                scene.particles.item(2, "minecraft:cooked_beef", [3.1, 1.8, 3.3]).motion([(Math.random()-0.5)/5,(Math.random())/5,(Math.random()-0.5)/5])
                scene.idle(4)
            }
            scene.idle(10)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
            scene.addKeyframe()
            const steak2 = scene.world.createItemEntity([2.5, 4, 2.5], [0, 0.1, 0], "minecraft:cooked_beef");
            scene.idle(10)
            scene.world.modifyEntity(steak2, discard);
            scene.text(80, "一次只能消化一件物品.\n期间任何额外的食物\n§c都将被浪费.", [3,1.5,3]);
            var steak3
            for(let i = 0;i<20;i++){
                
                if(i==10) steak3 = scene.world.createItemEntity([2.5, 4, 2.5], [0, 0.1, 0], "minecraft:cooked_beef");
                if(i==12) scene.world.modifyEntity(steak3, discard);
                scene.particles.item(2, "minecraft:cooked_beef", [3.1, 1.8, 3.3]).motion([(Math.random()-0.5)/5,(Math.random())/5,(Math.random()-0.5)/5])
                scene.idle(4)
            }
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            scene.idle(10)
            scene.addKeyframe()
            //I tried to pick out a list of foods with one drumstick of food value.
            var foods = ["minecraft:cod", "minecraft:cookie", "minecraft:glow_berries", "minecraft:sweet_berries", "farmersdelight:minced_beef", "farmersdelight:bacon", "minecraft:mutton", "minecraft:chicken"]
            scene.text(80, "多样性是关键.食物种类越丰富,产生的魔力越多,上限为8种不同食物.", [3,1.5,3]);
            foods.forEach((food) => {
                var foodItem = scene.world.createItemEntity([2.5, 3, 2.5], [0, 0.1, 0], food);
                scene.idle(5)
                scene.world.modifyEntity(foodItem, discard);
                for(let i = 0;i<5;i++){
                    scene.particles.item(1, food, [3.1, 1.8, 3.3]).motion([(Math.random()-0.5)/5,(Math.random())/5,(Math.random()-0.5)/5])
                    scene.idle(1)
                }
            })
            scene.idle(15)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
            scene.addKeyframe()
            scene.text(80, "然而,连续多次使用相同食物会减缓消化速度,并带来严重递减的收益.", [3,1.5,3]);
            //Again, for context, repeating the same food applies a 1/<times repeated> multiplier. So yeah, alternate at least 2 foods!
            var bread = scene.world.createItemEntity([2.5, 3, 2.5], [0, 0.1, 0], "minecraft:bread");
            scene.idle(5)
            scene.world.modifyEntity(bread, discard);
            for(let i = 0;i<5;i++){
                scene.particles.item(2, "minecraft:bread", [3.1, 1.8, 3.3]).motion([(Math.random()-0.5)/5,(Math.random())/5,(Math.random()-0.5)/5])
                scene.idle(4)
            }
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            scene.idle(5)
            var bread2 = scene.world.createItemEntity([2.5, 3, 2.5], [0, 0.1, 0], "minecraft:bread");
            scene.idle(5)
            scene.world.modifyEntity(bread2, discard);
            for(let i = 0;i<5;i++){
                scene.particles.item(2, "minecraft:bread", [3.1, 1.8, 3.3]).motion([(Math.random()-0.5)/5,(Math.random())/5,(Math.random()-0.5)/5])
                scene.idle(8)
            }
            scene.idle(10)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.idle(15)
            scene.addKeyframe()
            spreaderLinking(scene, "gourmaryllis")
            scene.markAsFinished()
            })
            .scene("gourmaryllis_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                floralEntropy(scene, "gourmaryllis", ["nyagibits_bytes:gourmaryllis_mush", "nyagibits_bytes:mixed_seeds", "farmersdelight:rotten_tomato"], "architects_palette:bread_slab")
                scene.markAsFinished()
            });

    //Narslimmus
    e.create("botania:narslimmus")
        .scene("narslimmus", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:narslimmus", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵捕泥怪花,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            scene.addKeyframe()
            scene.text(70, "它通过吸收靠近花朵2格内的任何史莱姆生物来产生魔力.", [3,1.5,3]);
            scene.idle(20)
            const slime = scene.world.createEntity("minecraft:slime", [2.5,1,2.5], b => {
                //Loads an nbt tag. Position is repeated here otherwise it might get messed up)
                b.load("{Size: 1, Pos: [2.5d, 1d, 2.5d], Rotation: [135.0f, 0.0f]}")
            })
            scene.idle(30)
            scene.world.modifyEntity(slime, discard);
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            //This...does not happen with the actual flower. So much for the lexica botania saying it makes a sticky mess! But yeah, this is just visual flair.
            for(let i = 0;i<10;i++) scene.particles.item(1, "minecraft:slime_ball", [2.5,1,2.5]).motion([(Math.random()-0.5)/3, (Math.random())/3, (Math.random()-0.5)/3])
            scene.idle(25)
            scene.addKeyframe()
            scene.text(60, "更大的史莱姆会产生更多魔力.", [3,1.5,3]);
            scene.idle(20)
            const slimeBig = scene.world.createEntity("minecraft:slime", [2.5,1,2.5], b => {
                b.load("{Size: 3, Pos: [2.5d, 1d, 2.5d], Rotation: [135.0f, 0.0f]}")
            })
            scene.idle(30)
            scene.world.modifyEntity(slimeBig, discard);
            for(let i = 0;i<30;i++) scene.particles.item(1, "minecraft:slime_ball", [2.5,1,2.5]).motion([(Math.random()-0.5)/2, (Math.random())/2, (Math.random()-0.5)/2])
            scene.idle(25)
            scene.addKeyframe()
            scene.showControls(80, [3,2,3], "down").withItem(Item.of("botania:slime_bottle", "{active:1b}")); //The active nbt tag switches it to the version where the slime is bouncing around.
            scene.text(80, "史莱姆必须自然生成.使用瓶装史莱姆来寻找合适地点.", [3,1.5,3]);
            scene.idle(75)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.idle(15)
            scene.addKeyframe()
            spreaderLinking(scene, "narslimmus")
            scene.markAsFinished()
            })
            .scene("narslimmus_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                floralEntropy(scene, "narslimmus", ["nyagibits_bytes:narslimmus_mush", "minecraft:slime_ball", "botania:rune_wrath"], "minecraft:slime_block")
                scene.markAsFinished()
            });                    


    //Hydroangeas
    e.create("botania:hydroangeas")
        .scene("hydroangeas", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:hydroangeas", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵水绣球,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            scene.addKeyframe()
            //This was probably overcomplicated. could have directly placed the water next to it like i did for the thermalily and lava.
            var positions = [[2,1,3], [3,1,2], [4,1,3], [3,1,4], [2,1,1], [4,1,1], [2,1,5], [4,1,5], [1,1,2], [1,1,4], [5,1,2], [5,1,4]]
            positions.forEach((pos) => {
                scene.world.setBlock(pos, "minecraft:cobblestone",true);
                scene.world.showSection(pos, Facing.down);
                scene.idle(2);
            });
            var water = [[2,1,2], [2,1,4], [4,1,2], [4,1,4]]
            water.forEach((pos) => scene.world.showSection(pos, Facing.down));
            scene.idle(10)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            water.forEach((pos) => {
                scene.world.setBlock(pos, "minecraft:water",true);
                scene.particles.simple(5, "splash", [pos[0]+0.5, pos[1]+1, pos[2]+0.5]).density(2);
                scene.idle(2);
            });
            scene.text(70, "它通过吸收周围的水源方块来产生少量魔力.", [3,1.5,3]);
            scene.idle(75)
            water.forEach((pos) => {
                scene.world.setBlock(pos, "minecraft:air",true);
                //More visual flair!
                scene.particles.simple(15, "splash", [pos[0]+0.5, pos[1]+1, pos[2]+0.5]).density(3);
                scene.idle(15);
            });
            scene.idle(10)
            scene.text(70, "雨天可以加快生产速度,但仍很微薄.", [3,1.5,3]);
            scene.idle(75)
            scene.world.hideSection(util.select.layer(1), Facing.up); //We placed a lot of blocks, so this is faster.
            scene.idle(15)
            positions.forEach((pos) => {
                scene.world.setBlock(pos, "minecraft:air",false); //And cleanup the cobblestone.
            });
            scene.addKeyframe()
            spreaderLinking(scene, "hydroangeas")
            scene.markAsFinished()
            })
            .scene("hydroangeas_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                floralEntropy(scene, "hydroangeas", ["nyagibits_bytes:hydroangeas_mush", "minecraft:pufferfish", "minecraft:seagrass"], "minecraft:tube_coral_block")
                scene.idle(45)
                scene.text(70, "注意:水绣球的常规3天凋零计时在此已被禁用.", [3,1.5,3]).placeNearTarget();
                scene.idle(75)
                scene.markAsFinished()
            });                       
                
                
    //Thermalily
    e.create("botania:thermalily")
        .scene("thermalily", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                scene.idle(10);
                scene.world.setBlock([3,1,3], "botania:thermalily", false);
                scene.world.showSection([3,1,3], Facing.down);
                scene.idle(20);
                scene.text(50, "这是一朵热爆花,众多产能花之一.", [3,1.5,3]);
                scene.idle(55);
                scene.addKeyframe()
                scene.world.showSection([2,1,3], Facing.down)
                scene.idle(10)
                scene.world.setBlock([2,1,3], "minecraft:lava", false)
                scene.particles.block(1, "minecraft:lava", [2.5, 2, 3.5]).density(5);
                scene.idle(10)
                scene.text(70, "它通过吸收附近的岩浆源方块来产生大量魔力.", [3,1.5,3]);
                scene.idle(15)
                scene.world.setBlock([2,1,3], "minecraft:air", true)
                scene.particles.block(10, "minecraft:lava", [2.5, 1.5, 3.5]).density(3);
                scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
                //This function is to separate out making a stream of particles. Note that scene.idle will get called for that long.
                //false spawns the red burn particles, true spawns the gray cooldown smoke. Also, the particles are exaggerated a bit for better visibility.
                thermalilyParticles(scene, 60, false)
                scene.text(70, "吸收岩浆后,它将持续产生魔力约45秒.", [3,1.5,3]);
                thermalilyParticles(scene, 70, false)
                scene.idle(20)
                scene.addKeyframe()
                scene.text(70, "当魔力产出停止时,它会进入冷却期.", [3,1.5,3]);
                thermalilyParticles(scene, 80, true)

                scene.world.hideSection([2,1,3], Facing.up)

                scene.text(70, "冷却时间从20秒到整整5分钟不等.", [3,1.5,3]);
                thermalilyParticles(scene, 80, true)
                scene.idle(10)
                scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
                scene.addKeyframe()
                scene.text(70, "可以使用比较器读取冷却状态.", [2.5,1.5,4]);
                scene.world.setBlock([3,1,4], "minecraft:comparator", false)
                scene.world.modifyBlock([3,1,4], (cmp) => cmp.with("facing", "north"), false)
                scene.world.showSection([3,1,4], Facing.down)
                scene.idle(5)
                scene.world.setBlock([3,1,5], "create:nixie_tube", false)
                scene.world.modifyBlock([3,1,5], (display) => display.with("facing", "west"), false)
                scene.world.showSection([3,1,5], Facing.down)
                scene.idle(75)
                scene.text(70, "比较器仅在产生魔力时无输出.", [2.5,1.5,4]);
                scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
                thermalilyParticles(scene, 80, false)
                scene.text(70, "冷却开始时,比较器根据长度输出信号.", [2.5,1.5,4]);
                scene.world.modifyBlock([3,1,4], (cmp) => cmp.with("powered", true), false)
                //NOTE: This is the only currently known way to make nixie tubes function correctly. It looks jank, and that's because it is.
                //Also note that the inside of that block is pseudo-java, not javascript.
                scene.world.modifyBlockEntity([3,1,5], NixieTubeBE, (nix) => {
                    nix.updateRedstoneStrength(4);
                    nix.updateDisplayedStrings()
                })
                thermalilyParticles(scene, 80, true)
                scene.text(70, "信号强度每20秒冷却增加1级.", [2.5,1.5,4]);
                scene.world.modifyBlockEntity([3,1,5], NixieTubeBE, (nix) => {
                    nix.updateRedstoneStrength(12);
                    nix.updateDisplayedStrings()
                })
                thermalilyParticles(scene, 80, true)
                scene.text(90, "比较器信号不会随时间下降.需要玩家自己想办法利用该数值来延迟下一块岩浆的放置.", [2.5,1.5,4]);
                //I don't think i can add anything here to visualize this further.
                scene.idle(100)
                scene.world.hideSection([3,1,4, 5,1,5], Facing.up)
                scene.idle(20)
                scene.world.setBlocks([3,1,4, 5,1,5], "minecraft:air", false)
                scene.addKeyframe()
                scene.text(70, "热爆花一次只能吸收一块岩浆.", [3,1.5,3]);
                scene.idle(75)
                scene.world.setBlock([2,1,3], "minecraft:lava", false)
                //For some reason, it plays the showsection animation anyway. So we're just adding it.
                scene.world.showSection([2,1,3], Facing.down)
                scene.particles.block(1, "minecraft:lava", [2.5, 2, 3.5]).density(5);
                scene.text(70, "如果你在它产生魔力或冷却期间试图放置更多岩浆……", [2.5,1.5,3]);
                var positions = [[3,1,3], [1,1,3], [2,1,2], [2,1,4]]
                scene.world.showSection([1,1,2, 2,1,4], Facing.down)
                scene.idle(40)
                positions.forEach((pos) => { //This was...weird to setup right. Idk why.
                    scene.world.setBlock(pos, "minecraft:lava", true)
                    scene.world.modifyBlock(pos, (lava) => lava.with("level", "1"), false)
                })
                scene.idle(40)
                scene.world.hideSection(util.select.layer(1), Facing.up);
                scene.idle(20)
                
                scene.addKeyframe()
                spreaderLinking(scene, "thermalily")
                scene.markAsFinished()
                })
                .scene("thermalily_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                    scene.showBasePlate();
                    floralEntropy(scene, "thermalily", ["nyagibits_bytes:thermalily_mush", "nyagibits_bytes:raw_volcanic_sulfur", "botania:rune_fire"], "minecraft:obsidian")
                    scene.markAsFinished()
                });    

    //Rosa Arcana
    e.create("botania:rosa_arcana")
        .scene("rosa_arcana", "Generating Mana", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:rosa_arcana", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(20);
            scene.text(50, "这是一朵启命英,众多产能花之一.", [3,1.5,3]);
            scene.idle(55);
            scene.addKeyframe()
            scene.text(90, "它从经验中产生魔力.会吸取站在旁边的玩家的经验.", [3,1.5,3]);
            //Well, you can't summon a player in a ponder. This will have to do.
            //scene.showControls(70, [3.5,2,3.5], "down").withItem("minecraft:player_head");
            const stand = scene.world.createEntity("minecraft:armor_stand", [4,1,4], b => {
                //Loads an nbt tag. Position is repeated here otherwise it might get messed up)
                b.load('{Pos: [4d, 1d, 4d], Rotation: [135.0f, 0.0f], NoBasePlate:true,ArmorItems:[{id:"immersiveengineering:armor_faraday_boots",Count:1},{id:"immersiveengineering:armor_faraday_leggings",Count:1},{id:"immersiveengineering:armor_faraday_chestplate",Count:1},{id:"minecraft:player_head",Count:1}]}')
            })
            for(let i = 0;i<100;i++){
            scene.particles.simple(1, "smoke", [4,1.75,4]).density(5).motion([Math.random()/5-0.1, Math.random()/2-0.1, Math.random()/5-0.1]);
        }
            
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            scene.idle(80)
            
            scene.particles.simple(1, "smoke", [4,1.75,4]).density(5).motion([Math.random()/5-0.1, Math.random()/2-0.1, Math.random()/5-0.1]);

            scene.world.modifyEntity(stand, discard)
            scene.idle(20)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
            scene.addKeyframe()
            scene.text(70, "它还会吸收自身一格范围内的任何经验球.", [3,1.5,3]);
            var values = [1,3,7,17,37,73,149,307,617,1237,2477] //These are the minimum values for each orb size. 
            var orbs = []
            values.forEach(xp => {
                var x = Math.random()*2+2.5;
                var y = Math.random()*30+15;
                var z = Math.random()*2+2.5;
                //WARNING: This only works because i hijacked the experience orb rendering in compressed create recipes!
                //Otherwise, they would use the actual player's camera angle instead of the ponder's.
                orbs.push(scene.world.createEntity("minecraft:experience_orb", [x,y,z], o => {
                    o.load("{Pos:["+x+"d,"+y+"d,"+z+"d], Value:"+xp+"}")
                }))
                scene.idle(2)
            })
            scene.idle(60)
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
            orbs.forEach((orb) => {
                scene.world.modifyEntity(orb, discard)
                scene.idle(2)
            })

            scene.idle(80)
            scene.addKeyframe()
            scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 0)
            scene.text(120, "丢在它附近的已附魔物品会像被砂轮处理一样剥离附魔,并转化为经验球.不影响诅咒.", [3,1.5,3]);
            var items = ["immersiveengineering:armor_faraday_chestplate", "aiotbotania:livingrock_aiot", "minecraft:elytra", "immersiveengineering:survey_tools"] //Just 4 random enchantable items.
            //The book is done separately because it turns into a different item instead of "itself, but witout enchants"
            var enchanted = scene.world.createItemEntity([2.5, 3, 2.5], [0, 0.2, 0], "minecraft:enchanted_book");
                scene.idle(15)
                scene.world.modifyEntity(enchanted, discard)
                var unenchanted = scene.world.createItemEntity([2.5, 1, 2.5], [0, 0.2, 0], "minecraft:book");
                //And yeah it actually does spawn a burst of xp orbs, like a grindstone.
                var orbs2 = []
                for(let i = 0;i<5;i++){
                    //Note that the orbs have some innate deltaMovement on their own upon spawning.
                    orbs2.push(scene.world.createEntity("minecraft:experience_orb", [3.5, 1, 3.5], o => o.setMotion(Math.random()/5+0.1,-0.5,Math.random()/5+0.1)))
                }
                scene.idle(5)
                orbs2.forEach(orb => scene.world.modifyEntity(orb, discard))
                scene.world.modifyBlockEntityNBT([3,1,3], flower => flower.mana = 60000)
                scene.idle(15)
                scene.world.modifyEntity(unenchanted, discard)
            items.forEach((item) => {
                var enchanted = scene.world.createItemEntity([2.5, 3, 2.5], [0, 0.2, 0], Item.of(item).enchant("mending", 1));
                scene.idle(15)
                scene.world.modifyEntity(enchanted, discard)
                var unenchanted = scene.world.createItemEntity([2.5, 1, 2.5], [0, 0.2, 0], item);
                var orbs3 = []
                for(let i = 0;i<5;i++){
                    orbs3.push(scene.world.createEntity("minecraft:experience_orb", [3.5, 1, 3.5], o => o.setMotion(Math.random()/5+0.1,-0.5,Math.random()/5+0.1)))
                }
                scene.idle(5)
                orbs3.forEach(orb => scene.world.modifyEntity(orb, discard))
                scene.idle(15)
                scene.world.modifyEntity(unenchanted, discard)
            })
            scene.idle(10)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.idle(15)
            scene.addKeyframe()
            spreaderLinking(scene, "rosa_arcana")
            scene.markAsFinished()
            })
            .scene("rosa_arcana_decay","Decaying Flowers", "kubejs:botania_7x7", (scene, util) => {
                scene.showBasePlate();
                floralEntropy(scene, "rosa_arcana", ["nyagibits_bytes:rosa_arcana_mush", "minecraft:experience_bottle", "minecraft:glass_bottle"], "botania:enchanter")
                scene.idle(45)
                scene.addKeyframe()
                scene.idle(15)
                scene.text(80, "如果魔力附魔台方块出现在有效结构之外,你只有一游戏刻的时间……", [3,1.5,3]).placeNearTarget();
                scene.idle(45)
                //TODO: again, ugly ass hack to access the level directly!
                const burst = scene.world.createEntity("botania:mana_burst", [0,0,0])
                for(let i = 0;i<100;i++){
                    scene.world.modifyEntity(burst, (b) => {
                        b.getLevel().addParticle(WispParticleData.wisp(Math.random()/3,Math.random(),Math.random(),Math.random(),true),
                        3.5 + (Math.random() * 0.2 - 0.1), 1.9 + (Math.random() * 0.2 - 0.1), 3.5 + (Math.random() * 0.2 - 0.1),
                        Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1)
                    })
                }
                scene.world.setBlock([3,1,3], "minecraft:lapis_block", true)
                scene.idle(40)
                scene.markAsFinished()
            }); 


    e.create("botania:fel_pumpkin")
        .scene("fel_pumpkin", "No Fortress? No Problem. (kinda)", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:fel_pumpkin", false)
            scene.world.modifyBlock([3,1,3], (cur) => cur.with("facing", "north"), false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(80, "邪恶南瓜可以帮助你在没有要塞的情况下获得可靠的烈焰粉供应.", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(65)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.idle(20)
            scene.world.setBlock([3,1,3], "minecraft:iron_bars", false)
            scene.idle(10) 
            scene.addKeyframe()
            scene.text(80, "要使用它,将其放在两块铁栏杆上方,方法如同搭建雪人.", [3.5,3.5,3.5]).placeNearTarget();
            scene.idle(20)
            scene.world.showSection([3,1,3], Facing.down)
            scene.idle(20)
            scene.world.setBlock([3,2,3], "minecraft:iron_bars", false)
            scene.world.showSection([3,2,3], Facing.down)
            scene.idle(20)
            scene.world.setBlock([3,3,3], "botania:fel_pumpkin", false)
            scene.world.modifyBlock([3,3,3], (cur) => cur.with("facing", "north"), false)
            scene.world.showSection([3,3,3], Facing.down)
            scene.idle(20)
            scene.world.setBlocks([3,1,3, 3,3,3], "minecraft:air", true)
            const blaze = scene.world.createEntity("minecraft:blaze", [3.5,1,3.5])
            scene.text(60, "会生成一个烈焰人.但它并非普通的烈焰人.", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(65)
            scene.world.modifyEntity(blaze, (b) => discard)
            for(let i = 0;i<100;i++){ //lol, blaze go kablooey
                scene.particles.simple(1, "flame", [3.5,1.75,3.5]).density(1).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]);
            }
            const powder = scene.world.createItemEntity([3.5, 1.5, 3.5], [-0.1, 0.2, -0.1], Item.of("minecraft:blaze_powder", 10))
            scene.idle(20)
            scene.text(60, "它不会掉落烈焰棒,而是掉落少量烈焰粉.", [3,1,3]).placeNearTarget();
            scene.idle(65)
            scene.world.modifyEntity(powder, discard)
            scene.world.hideSection([3,1,3, 3,3,3], Facing.down)
            scene.idle(10)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,1,3], "minecraft:iron_bars", false)
            scene.world.setBlock([3,2,3], "minecraft:iron_bars", false)
            scene.world.setBlock([3,3,3], "botania:fel_pumpkin", false)
            scene.world.modifyBlock([3,3,3], (cur) => cur.with("facing", "north"), false)
            scene.world.showSection([3,1,3, 3,3,3], Facing.east)
            scene.idle(15)
            scene.world.setBlocks([3,1,3, 3,3,3], "minecraft:air", true)
            const blaze2 = scene.world.createEntity("minecraft:blaze", [3.5,1,3.5])
            scene.idle(10)
            scene.text(100, "从邪恶南瓜生成的烈焰人可以像平常一样用于烈焰人燃烧室.", [3.5,1.5,3.5]).placeNearTarget();
            scene.showControls(60, [3.5,3,3.5], "down")
                .rightClick()
                .withItem("create:empty_blaze_burner");
            scene.idle(50)
            scene.world.modifyEntity(blaze2, discard)
            scene.particles.simple(20, "smoke", [3.5, 1.5, 3.5])
            scene.world.createItemEntity([3.5, 1.5, 3.5], [-0.1, 0.2, -0.1], "create:blaze_burner")
            scene.idle(50)
            scene.markAsFinished()
        });


    e.create("botania:cocoon")
        .scene("cocoon_of_caprice", "New World, Perfect World", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            scene.world.setBlock([3,1,3], "botania:cocoon", false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(60, "要使用随想之茧,必须将其放在地上.", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(65)
            scene.addKeyframe()
            scene.idle(5)
            scene.text(60, "几分钟后……", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(50)
            scene.world.setBlock([3,1,3], "minecraft:air", true)
            const piglet = scene.world.createEntity("minecraft:pig", [3.5,1,3.5], (p) => p.setAge(-24000))
            scene.idle(15)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.text(60, "会从其中生成一个生物!如果可能,该生物会是幼体.", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(65)
            scene.world.modifyEntity(piglet, discard)
            scene.particles.simple(3, "poof", [3.5, 1, 3.5]).density(3)
            scene.particles.simple(3, "smoke", [3.5, 1, 3.5]).density(3)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(5)
            scene.world.setBlock([3,1,3], "botania:cocoon", false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(60, "大多数时候,你会得到常见的农场动物.", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(65)
            scene.world.setBlock([3,1,3], "minecraft:air", true)
            const panda = scene.world.createEntity("minecraft:panda", [3.5,1,3.5], (p) => p.setAge(-24000))
            scene.text(75, "但有小概率会从一组稀有动物中挑选!", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(80)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.world.modifyEntity(panda, discard)
            scene.particles.simple(3, "poof", [3.5, 1, 3.5]).density(3)
            scene.particles.simple(3, "smoke", [3.5, 1, 3.5]).density(3)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlocks([0,1,0, 6,1,6], "botania:mana_glass", false)
            scene.world.setBlocks([1,1,1, 5,1,5], "minecraft:water", false)
            scene.world.setBlock([3,1,3], "botania:cocoon", false)
            scene.world.modifyBlock([3,1,3], (cur) => cur.with("waterlogged", "true"), false)
            scene.world.showSection([0,1,0,6,1,6], Facing.down)
            scene.idle(10)
            scene.text(55, "如果茧被放置在水里或水边……", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(60)
            scene.world.setBlock([3,1,3], "minecraft:water", true)
            const puffer = scene.world.createEntity("minecraft:pufferfish", [3.5,1,3.5], p => p.setPuffState(2))
            scene.idle(5)
            scene.text(55, "会生成一只水生生物!", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(60)
            scene.world.modifyEntity(puffer, discard)
            scene.particles.simple(3, "poof", [3.5, 1, 3.5]).density(3)
            scene.particles.simple(3, "smoke", [3.5, 1, 3.5]).density(3)
            scene.idle(5)
            scene.world.setBlocks([0,2,0, 6,2,6], "botania:mana_glass", false)
            scene.world.setBlocks([1,2,1, 5,2,5], "minecraft:water", false)
            scene.world.setBlock([3,2,3], "botania:cocoon", false)
            scene.world.modifyBlock([3,2,3], (cur) => cur.with("waterlogged", "true"), false)
            scene.world.showSection([0,2,0,6,2,6], Facing.down)
            scene.idle(30)
            scene.world.setBlock([3,2,3], "minecraft:water", true)
            const dolphin = scene.world.createEntity("minecraft:dolphin", [3.5,1.5,3.5])
            scene.idle(5)
            scene.text(60, "水生茧有自己的一组稀有生物可供生成.", [3.5,2,3.5]).placeNearTarget();
            scene.idle(30)
            scene.markAsFinished()
        })
        .scene("cocoon_manipulation", "Bending the Odds", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate()
            scene.idle(5)
            scene.world.setBlock([3,1,3], "botania:cocoon", false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(70, "茧会对某些物品产生反应,无论是丢在它上面还是与之交互.", [3.5,1.5,3.5]).placeNearTarget();
            scene.idle(75)
            scene.addKeyframe()
            scene.text(90, "使用紫颂果会增加获得潜影贝的几率!§c实用……", [3.5,1.5,3.5]).placeNearTarget();
            scene.showControls(90, [3.5,2,3.5], "down")
                .rightClick()
                .withItem("minecraft:chorus_fruit");
            scene.idle(30)
            scene.world.setBlock([3,1,3], "minecraft:air", true)
            const shulker = scene.world.createEntity("minecraft:shulker", [3.5,1,3.5])
            scene.idle(50)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.world.modifyEntity(shulker, discard)
            scene.particles.simple(3, "poof", [3.5, 1, 3.5]).density(3)
            scene.particles.simple(3, "smoke", [3.5, 1, 3.5]).density(3)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,1,3], "botania:cocoon", false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(90, "而使用盖亚精灵将保证生成一个稀有生物.不确定你为什么要这么做……", [3.5,1.5,3.5]).placeNearTarget();
            scene.showControls(90, [3.5,2,3.5], "down")
                .rightClick()
                .withItem("botania:life_essence");
            scene.idle(30)
            scene.world.setBlock([3,1,3], "minecraft:air", true)
            const cat = scene.world.createEntity("minecraft:cat", [3.5,1,3.5], g => {
                g.setAge(-24000)
            })
            scene.idle(50)
            scene.world.hideSection([3,1,3], Facing.up)
            scene.world.modifyEntity(cat, discard)
            scene.particles.simple(3, "poof", [3.5, 1, 3.5]).density(3)
            scene.particles.simple(3, "smoke", [3.5, 1, 3.5]).density(3)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,1,3], "botania:cocoon", false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(90, "《植物魔法辞典》提到茧对绿宝石有反应,但似乎并非如此.", [3.5,1.5,3.5]).placeNearTarget();
            scene.showControls(90, [3.5,2,3.5], "down")
                .rightClick()
                .withItem("minecraft:emerald");
            scene.idle(45)
            scene.particles.simple(1, "angry_villager", [3, 1.5, 3])
            scene.idle(50)
            scene.markAsFinished()
        });

    e.create("botania:crafty_crate")
        .scene("crafty_crate", "The OG crafter", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.idle(5)
            scene.world.setBlock([2,2,2], "botania:crafty_crate", false)
            scene.world.showSection([2,2,2], Facing.down)
            scene.idle(5)
            scene.text(90, "这是一个精巧木箱.用得好,它是非常强大的自动化工具.", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(90)
            scene.addKeyframe()
            scene.idle(10)
            
            //The ingredients for the Botania Assembly, in the correct order
            const botaniaAssembly = ["nyagibits_bytes:semi_organic_substrate", "nyagibits_bytes:magnetic_hematite", "nyagibits_bytes:sealant", "nyagibits_bytes:mystic_fertilizer", "create:brass_casing", "nyagibits_bytes:terrarium", "nyagibits_bytes:soil_conditioner", "nyagibits_bytes:living_frame", "nyagibits_bytes:organic_pseudo_logic"]
            //This is a set of 9 positions that can be used as offsets to display a 3z3 grid to visualize crafting
            const offsets = [[0,0,0],[-0.5, -0.43, 1.1], [-1, -0.85, 2.17],[0,-1.27,0], [-0.5, -1.7, 1.1],  [-1, -2.12, 2.17],[0,-2.54,0], [-0.5, -2.97, 1.1], [-1, -3.39, 2.17]]
            scene.text(150, "它能容纳9件物品.一旦有了9件物品,就会尝试处理合成配方.物品按从左到右、从上到下的顺序输入.", [2.5,2.5,2.5]).placeNearTarget();
            scene.world.setBlock([2,3,2], "create:chute", false)
            scene.world.showSection([2,3,2], Facing.down)
            scene.idle(10)
            for(let i = 0;i<9;i++){
                var item = scene.world.createItemEntity([2.5, 4.5, 2.5], [0.0, 0.2, 0.0], botaniaAssembly[i])
                scene.idle(12)
                scene.world.modifyEntity(item, discard) //6,1,-3
                scene.showControls(200-(i*18), [4+offsets[i][0],4+offsets[i][1],-2+offsets[i][2]], "down").withItem(botaniaAssembly[i])                  
                scene.idle(5)
            }
            var assembly = scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "nyagibits_bytes:botania_assembly")
            scene.idle(10)
            scene.text(70, "合成产物从下方弹出.", [2.5,1,2.5]).placeNearTarget();
            scene.idle(80)
            scene.addKeyframe()
            scene.text(100, "如果箱子里的物品不足9件,或者配方无效,则不会发生任何事.", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(110)
            scene.showControls(80, [2.5,2.5,2.5], "down").withItem("botania:twig_wand");
            scene.text(80, "手持森林法杖可以让你看到内部物品.", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(90)
            scene.showControls(140, [2.5,2.5,2.5], "down").rightClick().withItem("botania:twig_wand");
            scene.text(140, "使用法杖将强制用当前库存进行合成(如果可能),否则弹出内容物.", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(140)
            scene.world.modifyEntity(assembly, discard);
            scene.idle(10)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlocks([2,1,0, 2,1,1], "botania:livingrock_bricks", false)
            scene.world.showSection([2,1,0, 2,1,1], Facing.down)
            scene.idle(10)
            scene.world.setBlock([2,2,1], "minecraft:comparator", false)
            scene.world.modifyBlock([2,2,1], cmp => cmp.with("facing", "south"), false)
            scene.world.setBlock([2,2,0], "create:nixie_tube", false)
            scene.world.modifyBlock([2,2,0], nix => nix.with("facing", "west"), false)
            scene.world.showSection([2,2,0, 2,2,1], Facing.down)
            scene.idle(10)
            scene.text(150, "比较器会根据所含物品数量输出信号.", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(10)
            for(let i = 1;i<10;i++){
                var item = scene.world.createItemEntity([2.5, 4.5, 2.5], [0.0, 0.2, 0.0], "botania:placeholder")
                scene.idle(12)
                scene.world.modifyEntity(item, discard)
                if(i == 1) scene.world.modifyBlock([2,2,1], cmp => cmp.with("facing", "south").with("powered", "true"), false)
                scene.world.modifyBlockEntity([2,2,0], NixieTubeBE, (nix) => {
                    nix.updateRedstoneStrength(nix.getRedstoneStrength()+1);
                    nix.updateDisplayedStrings()})
                scene.idle(5)
            }
            scene.idle(20)
            scene.world.hideSection([2,1,0, 2,2,1], Facing.up)
            scene.idle(10)
            scene.world.setBlocks([2,1,0, 2,2,1], "minecraft:air", false)
            scene.addKeyframe()
            scene.text(100, "对于有空槽的配方,请用合成占位符填充.", [2.5,2.5,2.5]).placeNearTarget();
            scene.showControls(100, [2.5,2.5,2.5], "down").withItem("botania:placeholder");
            scene.idle(110)
            scene.text(150, "举例来说,我们来合成一个工作台.", [2.5,2.5,2.5]).placeNearTarget();
            const craftingTable = ["minecraft:oak_log", "minecraft:oak_planks", "botania:placeholder", "minecraft:oak_planks", "minecraft:oak_log", "botania:placeholder","botania:placeholder","botania:placeholder","botania:placeholder"]
            for(let i = 0;i<9;i++){
                var item = scene.world.createItemEntity([2.5, 4.5, 2.5], [0.0, 0.2, 0.0], craftingTable[i])
                scene.idle(12)
                scene.world.modifyEntity(item, discard)
                scene.showControls(200-(i*18), [4+offsets[i][0],4+offsets[i][1],-2+offsets[i][2]], "down").withItem(craftingTable[i])   
                scene.idle(5)
            }
            var output = []
            output.push(scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "minecraft:crafting_table"))
            output.push(scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "botania:placeholder"))
            output.push(scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "botania:placeholder"))
            output.push(scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "botania:placeholder"))
            output.push(scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "botania:placeholder"))
            scene.text(70, "所有占位符都会与产物一同弹出.", [2.5,1,2.5]).placeNearTarget();
            scene.idle(70)
            output.forEach(item => {
                scene.world.modifyEntity(item, discard)
                scene.idle(1)
            })
            scene.idle(10)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(100, "可以应用合成样本来自动限制某些槽位.", [2.5,2.5,2.5]).placeNearTarget();
            scene.showControls(100, [2.5,2.5,2.5], "down").rightClick().withItem("botania:pattern_2_2");
            scene.idle(110)
            scene.world.modifyBlock([2,2,2], crate => crate.with("pattern", "crafty_2_2"), false)
            scene.idle(10)
            scene.text(100, "红色槽位现在被锁定,并视为已有占位符.", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(110)
            scene.text(80, "我们再试一次合成工作台.", [2.5,2.5,2.5]).placeNearTarget();
            var table2Indexes = [0,1,3,4]
            var table2placeholders = [2,5,6,7,8]
            for(let i = 0;i<4;i++){
                var j = table2Indexes[i]
                var item = scene.world.createItemEntity([2.5, 4.5, 2.5], [0.0, 0.2, 0.0], craftingTable[table2Indexes[i]])
                scene.idle(12)
                scene.showControls(100-(i*18), [4+offsets[j][0],4+offsets[j][1],-2+offsets[j][2]], "down").withItem(craftingTable[table2Indexes[i]])   
                scene.world.modifyEntity(item, discard)
                scene.idle(5)
            }
            for(let i = 0;i<5;i++){
                var j = table2placeholders[i]
                scene.showControls(100-(3*18), [4+offsets[j][0],4+offsets[j][1],-2+offsets[j][2]], "down").withItem("botania:pattern_2_2")
                scene.idle(1)   
            }
            var outputTable = scene.world.createItemEntity([2.5,1.5,2.5], [0.0,0.0,0.0], "minecraft:crafting_table");
            scene.text(70, "这次不需要占位符了!", [2.5,1,2.5]).placeNearTarget();
            scene.idle(70);
            scene.world.modifyEntity(outputTable, discard)
            scene.idle(10)
            scene.addKeyframe()
            scene.idle(10)
            var patterns = ["1_1", "2_2", "1_2", "2_1", "1_3", "3_1", "2_3", "3_2", "donut"]
            scene.text(150, "结合使用样本和占位符,你可以利用精巧木箱自动化任意合成配方.", [2.5,2.5,2.5]).placeNearTarget();
            patterns.forEach(pattern => {
                scene.world.modifyBlock([2,2,2], crate => crate.with("pattern", "crafty_"+pattern+""), false)
                scene.idle(20)
            })
            scene.text(100, "唯一的限制,是你物品输入的效率.祝你好运!", [2.5,2.5,2.5]).placeNearTarget();
            scene.idle(100)
            scene.markAsFinished()
        })

    e.create("botania:enchanter")
        .scene("mana_enchanter", "Enchanting with Mana", "kubejs:mana_enchanter_ponder", (scene, util) => {
            scene.showBasePlate()
            scene.scaleSceneView(0.75)
            scene.text(100, "魔力附魔台是一种结构,允许你将附魔从书复制到物品上.")
            scene.idle(110)
            scene.idle(20)
            scene.text(70, "从这个黑曜石图案开始.", [6.5,1,6.5]).placeNearTarget();
            scene.idle(80)
            scene.text(100, "然后,在这些位置放置10朵神秘花.任意神秘花都可以.")
            scene.idle(40)
            scene.world.showSection([0,1,0, 14,1,14], Facing.down)
            scene.idle(70)
            scene.text(100, "注意:彩色草仅用于视觉效果,其下方的实际方块无关紧要.")
            scene.idle(110)
            scene.text(70, "在外围的花朵上方放置6个魔力塔.")
            scene.idle(40)
            scene.world.showSection([0,2,0, 14,2,14], Facing.down)
            scene.world.hideSection([6,1,6], Facing.down)//This is to do the proper animation for the lapis block
            scene.idle(40)
            scene.text(80, "最后,在中间放一个青金石块.", [6.5,1.5,6.5]).placeNearTarget();
            scene.idle(40)
            scene.world.setBlock([6,1,6], "minecraft:lapis_block", false)
            scene.world.showSection([6,1,6], Facing.down)
            scene.idle(50)
            scene.text(100, "要构造成附魔台,在青金石块上使用森林法杖.", [6.5,1.5,6.5]).placeNearTarget();
            scene.showControls(100, [6.5,2,6.5], "down").rightClick().withItem("botania:twig_wand");
            scene.idle(40)
            scene.world.setBlock([6,1,6], "botania:enchanter", false)
            scene.world.modifyBlock([6,1,6], ench => ench.with("facing", "z"), false)
            var burst = scene.world.createEntity("botania:mana_burst", [0,0,0])
                    for(let i = 0;i<100;i++){
                        scene.world.modifyEntity(burst, (b) => {
                            b.getLevel().addParticle(WispParticleData.wisp(Math.random()/3,Math.random(),Math.random(),Math.random(),true),
                            6.5 + (Math.random() * 0.2 - 0.1), 1.9 + (Math.random() * 0.2 - 0.1), 6.5 + (Math.random() * 0.2 - 0.1),
                            Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1)
                        })
                    }
            
            scene.idle(70)
            scene.world.modifyEntity(burst, discard)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(100, "在附魔台方块上使用你想要附魔的物品.", [6.5,1.5,6.5]).placeNearTarget();
            scene.showControls(100, [6.5,2.5,6.5], "down").rightClick().withItem("aiotbotania:livingrock_aiot");
            scene.idle(40)
            //scene.world.modifyBlockEntityNBT([6,1,6], ench => ench.item = {id: "aiotbotania:livingrock_aiot", Count:1})
            //The actual enchanter doesn't have an item entity sitting on top. But setting it the intended way...it doesn't animate.
            const aiot = scene.world.createItemEntity([6.5, 2, 6.5], [0, 0, 0], "aiotbotania:livingrock_aiot")
            scene.idle(70)
            scene.text(100, "该物品必须尚未附魔.诅咒也算附魔.", [6.5,1.5,6.5]).placeNearTarget();
            scene.idle(110)
            scene.text(100, "然后,将带有想要复制到物品上的附魔的附魔书丢在附魔台附近.", [6.5,1.5,6.5]).placeNearTarget();
            scene.idle(20)
            var books = []
            for(let i = 0;i<4;i++){
                books.push(scene.world.createItemEntity([6.5,3,5], [Math.random()/20, Math.random()/5,Math.random()/20], "minecraft:enchanted_book"))
                scene.idle(15)
            }
            scene.idle(30)
            scene.showControls(100, [6.5,2,6.5], "down").rightClick().withItem("botania:twig_wand");
            scene.text(100, "要开始附魔,在附魔台上使用森林法杖.", [6.5,1.5,6.5]).placeNearTarget();
            scene.idle(50)
            scene.world.modifyBlockEntityNBT([6,1,6], ench => ench.stage=2)
            scene.idle(1)
            scene.world.modifyBlockEntity([6,1,6], ManaEnchanter, (ench) => {
                ench.commonTick(ench.getLevel(), ench.getBlockPos(), ench.getBlockState(), ench);
            })
            scene.idle(60)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(100, "附魔台启动了!现在可以取回附魔书.", [6.5,1.5,6.5]).placeNearTarget();
            scene.idle(50)
            books.forEach(book => {
                scene.world.modifyEntity(book, discard)
                scene.idle(10)
            })
            scene.idle(20)
            scene.text(70, "但附魔台上的物品无法移除.", [6.5,1.5,6.5]).placeNearTarget();
            scene.showControls(70, [6.5,3,6.5], "down").rightClick().withItem("minecraft:barrier");
            scene.idle(80)
            scene.world.hideSection([9,1,6 , 10,1,6], Facing.up)
            scene.text(80, "附魔台如今需要接收魔力……大量的魔力.", [6.5,1.5,6.5]).placeNearTarget();
            scene.idle(30)
            scene.world.setBlock([10,1,6], "botania:mana_pool", false)
            scene.world.modifyBlockEntityNBT([10,1,6], pool => pool.mana = 1000000)
            scene.world.showSection([10,1,6], Facing.down)
            scene.idle(10)
            scene.world.setBlock([9,1,6], "botania:mana_spreader", false)
            scene.world.showSection([9,1,6], Facing.down)
            scene.idle(10)
            manaBurst(scene, [9.75, 0.55, 7.55], [7.75, 0.55, 7.55], 15, 1)
            scene.idle(40)
            scene.text(150, "这可能要花上一段时间.可以使用更快的魔力发射器配置,或最好使用火花.", [6.5,1.5,6.5]).placeNearTarget();
            scene.showControls(70, [6.5,3,6.5], "down").rightClick().withItem("botania:spark");
            for(let i = 0;i<10;i++) manaBurst(scene, [9.75, 0.55, 7.55], [7.75, 0.55, 7.55], 15, 1)
            scene.idle(20)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.modifyBlockEntityNBT([6,1,6], ench => {
                ench.stage=3
                ench.stageTicks=0
            })
            scene.idle(60)
            scene.world.modifyBlockEntityNBT([6,1,6], ench => {
                ench.stage=0
                ench.stageTicks=0
            })
            scene.world.modifyEntity(aiot, discard)
            const enchantedAiot = scene.world.createItemEntity([6.5, 2, 6.5], [0, 0, 0], Item.of("aiotbotania:livingrock_aiot").enchant("mending", 1))
            scene.idle(20)
            scene.text(80, "最后,你可以取回附魔物品.", [6.5,2,6.5]).placeNearTarget();
            scene.showControls(70, [6.5,2.5,6.5], "down").rightClick()
            scene.idle(60)
            scene.world.modifyEntity(enchantedAiot, discard)
            scene.idle(30)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(100, "如果在任何时候,结构的任何一部分被移除……", [6.5,2.5,1.5]).placeNearTarget();
            scene.idle(50)
            scene.world.setBlock([6,2,1], "minecraft:air", true)
            scene.idle(5)
            const burst2 = scene.world.createEntity("botania:mana_burst", [0,0,0])
            for(let i = 0;i<100;i++){
                scene.world.modifyEntity(burst2, (b) => {
                    b.getLevel().addParticle(WispParticleData.wisp(Math.random()/3,Math.random(),Math.random(),Math.random(),true),
                    6.5 + (Math.random() * 0.2 - 0.1), 1.9 + (Math.random() * 0.2 - 0.1), 6.5 + (Math.random() * 0.2 - 0.1),
                    Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1)
                })
            }
            scene.world.setBlock([6,1,6], "minecraft:lapis_block", true)
            scene.idle(50)
            scene.world.modifyEntity(burst2, discard)
            scene.markAsFinished()
        })

    e.create("botania:corporea_spark")
        .scene("corporea_start", "Corporea Basics", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10)
            const master = createSparkAt(scene, 2.5, 1.5, 2.5, true, false)
            const notMaster = createSparkAt(scene, 2.5, 2.5, 2.5, false, false)
            scene.text(160, "由于技术限制,物质火花将由带釉陶瓦表示,主火花和非主火花分别为淡蓝色和粉红色(分别为底部和顶部).")
            scene.idle(160)
            scene.world.modifyEntity(master, discard)
            scene.world.modifyEntity(notMaster, discard)
            scene.idle(10)
            scene.addKeyframe()
            scene.text(70, "物质火花的放置有一些限制……")
            scene.idle(75)
            scene.world.setBlock([1, 1, 2], "minecraft:chest", false)
            scene.world.setBlock([2, 1, 2], "minecraft:barrel", false)
            scene.world.setBlock([3, 1, 2], "create:item_vault", false)
            scene.world.modifyBlock([3,1,2], (vault) => vault.with("axis", "z"), false)
            scene.world.showSection([[1, 1, 2], [3, 1, 2]], Facing.down)
            scene.text(90, "……它们必须放置在容器上……")
            scene.idle(10)
            const overChest = createSparkAt(scene, 1.5, 2.5, 2.5, false)
            const overBarrel = createSparkAt(scene, 2.5, 2.5, 2.5, false)
            const overVault = createSparkAt(scene, 3.5, 2.5, 2.5, false)
            scene.idle(70)
            scene.world.hideSection([[1, 1, 2], [3, 1, 2]], Facing.up)
            scene.world.modifyEntity(overChest, discard)
            scene.world.modifyEntity(overBarrel, discard)
            scene.world.modifyEntity(overVault, discard)
            scene.idle(15)
            scene.world.setBlock([1, 1, 2], "botania:corporea_crystal_cube", false)
            scene.world.setBlock([2, 1, 2], "botania:corporea_block", false)
            scene.world.setBlock([3, 1, 2], "botania:corporea_funnel", false)
            scene.world.showSection([[1, 1, 2], [3, 1, 2]], Facing.down)
            scene.text(90, "……或者放置在专门的物质方块上.")
            scene.idle(10)
            const overCube = createSparkAt(scene, 1.5, 2.5, 2.5, false)
            const overBlock = createSparkAt(scene, 2.5, 2.5, 2.5, false)
            const overFunnel = createSparkAt(scene, 3.5, 2.5, 2.5, false)
            scene.idle(70)
            scene.world.hideSection([1, 1, 2], Facing.up)
            scene.world.hideSection([3, 1, 2], Facing.up)
            scene.world.modifyEntity(overCube, discard)
            scene.world.modifyEntity(overFunnel, discard)
            scene.idle(15)
            scene.addKeyframe()
            scene.text(80, "破坏火花所在的方块会将其作为物品掉落……")
            scene.idle(35)
            scene.world.destroyBlock([2, 1, 2])
            scene.world.modifyEntity(overBlock, discard)
            scene.idle(1)
            const sparkItem = scene.world.createItemEntity([2.5, 2.5, 2.5], [0.0, 0.2, 0.0], "botania:corporea_spark")
            scene.world.hideSection([2, 1, 2], Facing.up)
            scene.idle(55)
            scene.world.modifyEntity(sparkItem, discard)
            scene.world.setBlock([2, 1, 2], "botania:corporea_block", false)
            scene.world.showSection([2, 1, 2], Facing.down)
            scene.text(120, "……潜行时用森林法杖右键点击火花也可以将其捡起.")
            scene.idle(10)
            const wrenchedSpark = createSparkAt(scene, 2.5, 2.5, 2.5, false)
            scene.idle(30)
            scene.showControls(40, [2.5, 3, 2.5], "down")
                .rightClick()
                .withItem("botania:twig_wand")
                .whileSneaking()
            scene.idle(55)
            scene.world.modifyEntity(wrenchedSpark, discard)
            scene.idle(1)
            scene.world.createItemEntity([2.5, 2.5, 2.5], [0.0, 0.2, 0.0], "botania:corporea_spark")
            scene.idle(20)
            scene.markAsFinished()
        })
        .scene("corporea_network", "Corporea Networking", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.idle(10)
            scene.world.setBlock([1, 1, 2], "minecraft:barrel", false)
            scene.world.setBlock([3, 1, 2], "minecraft:barrel", false)
            scene.world.showSection([[1, 1, 2], [3, 1, 2]], Facing.down)
            scene.idle(5)
            scene.text(105, "8格范围内的火花会连接形成一个网络……")
            scene.idle(10)
            createSparkAt(scene, 1.5, 2.5, 2.5, false)
            scene.idle(20)
            createSparkAt(scene, 3.5, 2.5, 2.5, false)
            scene.idle(20)
            for(let i = 0; i < 3; i++) {
                scene.overlay.showLine(PonderPalette.WHITE, [1.5, 2.5, 2.5], [3.5, 2.5, 2.5], 10)
                scene.idle(20)
            }
            scene.idle(10)
            scene.text(70, "……每个火花会将其下方的方块暴露给网络的其他部分.")
            for(let i = 0; i < 3; i++) {
                scene.overlay.showOutline(PonderPalette.GREEN, "barrel1", [1,1,2], 10);
                scene.overlay.showOutline(PonderPalette.GREEN, "barrel2", [3,1,2], 10);
                scene.idle(20)
            }
            scene.world.hideSection([2, 1, 2], Facing.up)
            scene.idle(15)
            scene.text(85, "然而,网络要能工作,内部某处必须存在一个主火花.")
            scene.world.setBlock([2, 1, 2], "botania:corporea_block", false)
            scene.world.showSection([2, 1, 2], Facing.down)
            scene.idle(10)
            createSparkAt(scene, 2.5, 2.5, 2.5, true)
            scene.idle(80)
            scene.text(80, "有了主火花,网络现在可以任由你使用了!", [2.5, 2.5, 2.5]).placeNearTarget()
            scene.idle(85)
            scene.world.setBlock([2, 1, 2], "create:item_vault", true)
            scene.text(120, "值得注意的是,尽管主火花拥有与普通火花相同的放置限制,但它§o不会§r暴露其下方方块的物品栏……")
                .attachKeyFrame();
            scene.idle(80)
            for(let i = 0; i < 3; i++) {
                scene.overlay.showOutline(PonderPalette.RED, "vault", [2,1,2], 10);
                scene.idle(20)
            }
            scene.idle(30)
            scene.world.setBlock([2, 1, 2], "botania:corporea_index", true)
            scene.text(100, "……但它§o会§r允许该方块访问网络.")
            scene.idle(40)
            for(let i = 0; i < 3; i++) {
                scene.overlay.showOutline(PonderPalette.GREEN, "vault", [2,1,2], 10);
                scene.idle(20)
            }
            scene.markAsFinished()
        })
        .scene("corporea_network_advanced", "Advanced Corporea Networking", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.idle(9)
            scene.world.setBlock([2, 1, 2], "botania:corporea_block", false)
            scene.idle(1)
            scene.world.showSection([2, 1, 2], Facing.down)
            scene.text(80, "火花默认起始颜色为\"white\" network, represented here by wool...")
            scene.idle(10)
            const master1 = createSparkAt(scene, 2.5, 2.5, 2.5, true)
            const whiteColor = colorSparkAt(scene, 2.5, 2.5, 2.5, "white")
            scene.idle(75)
            scene.text(100, "……但这可以通过直接对火花使用染料来更改.")
            scene.idle(10)
            scene.showControls(40, [2.5, 3, 2.5], "down")
                .rightClick()
                .withItem("pink_dye")
            scene.idle(35)
            scene.world.modifyEntity(whiteColor, discard)
            const pinkColor = colorSparkAt(scene, 2.5, 2.5, 2.5, "pink", true)
            scene.idle(65)
            scene.world.modifyEntity(master1, discard)
            scene.world.modifyEntity(pinkColor, discard)
            scene.world.hideSection([2, 1, 2], Facing.up)
            scene.idle(10)
            scene.world.setBlock([1, 1, 1], "botania:corporea_block", false)
            scene.world.setBlock([3, 1, 1], "botania:corporea_block", false)
            scene.world.setBlock([1, 1, 3], "botania:corporea_block", false)
            scene.world.setBlock([3, 1, 3], "botania:corporea_block", false)
            scene.world.setBlock([2, 1, 2], "minecraft:air", false)
            scene.world.showSection([[3, 1, 3], [1, 1, 1]], Facing.down)
            scene.text(100, "不同颜色网络中的火花不会相互连接……")
                .attachKeyFrame()
            scene.idle(10)
            createSparkAt(scene, 1.5, 2.5, 1.5, false)
            createSparkAt(scene, 3.5, 2.5, 1.5, false)
            createSparkAt(scene, 1.5, 2.5, 3.5, false)
            createSparkAt(scene, 3.5, 2.5, 3.5, false)
            colorSparkAt(scene, 1.5, 2.5, 1.5, "white", false)
            colorSparkAt(scene, 3.5, 2.5, 1.5, "magenta", false)
            colorSparkAt(scene, 1.5, 2.5, 3.5, "white", false)
            colorSparkAt(scene, 3.5, 2.5, 3.5, "magenta", false)
            scene.idle(20)
            for(let i = 0; i < 3; i++) {
                scene.overlay.showLine(PonderPalette.RED, [1.5, 2.5, 1.5], [3.5, 2.5, 1.5], 10)
                scene.overlay.showLine(PonderPalette.RED, [1.5, 2.5, 3.5], [3.5, 2.5, 3.5], 10)
                scene.idle(20)
            }
            scene.idle(25)
            scene.text(80, "……但它们会继续与相同颜色的火花连接.")
            scene.idle(30)
            for(let i = 0; i < 3; i++) {
                scene.overlay.showLine(PonderPalette.GREEN, [1.5, 2.5, 1.5], [1.5, 2.5, 3.5], 10)
                scene.overlay.showLine(PonderPalette.GREEN, [3.5, 2.5, 1.5], [3.5, 2.5, 3.5], 10)
                scene.idle(20)
            }
            scene.text(80, "这允许实现类似AE2子网络的配置.")
            scene.idle(15)
            scene.markAsFinished()
        })
    
    e.create("botania:corporea_block")
        .scene("corporea_block", "Simple as can be", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.idle(9)
            scene.world.setBlock([2, 1, 2], "botania:corporea_block", false)
            scene.idle(1)
            scene.world.showSection([2, 1, 2], Facing.down)
            scene.text(60, "物质方块极其简单……")
            scene.idle(65)
            scene.text(80, "……它们是可以放置火花的方块.")
            scene.idle(10)
            createSparkAt(scene, 2.5, 2.5, 2.5, false, true)
            scene.idle(70)
            scene.text(80, "它们作为一种放置火花而又不向网络添加功能性方块的方法非常有用.")
            scene.idle(15)
            scene.markAsFinished()
        })

    e.create("botania:corporea_funnel")
        .scene("corporea_funnel", "I want that here, please", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate()
            scene.idle(9)
            scene.world.setBlock([3, 2, 3], "botania:corporea_funnel", false)
            scene.world.setBlock([3, 1, 3], "minecraft:barrel", false)
            scene.idle(1)
            scene.world.showSection([[3, 1, 3], [3, 2, 3]], Facing.down)
            scene.text(80, "物质漏斗是使用物质进行自动化的主要方法用来检索物品.")
            scene.idle(10)
            createSparkAt(scene, 3.5, 3.5, 3.5, true)
            scene.idle(70)
            scene.text(120, "漏斗要请求的物品类型,取决于放置在漏斗上的物品展示框中的物品,所以这个漏斗会请求圆石楼梯.", [2.5, 3.2, 2]).placeNearTarget()
            var frame = itemFrame(scene, 3, 2, 2, "north", "minecraft:cobblestone_stairs", 0, true)
            scene.idle(125)
            scene.world.setBlock([2,2,3], "minecraft:lever", false)
            scene.world.modifyBlock([2,2,3], (lever) => lever.with("facing", "west").with("face", "wall"), false)
            scene.world.showSection([2,2,3], Facing.east)
            scene.idle(10)
            scene.addKeyframe()
            scene.text(60, "当接收到红石脉冲时,漏斗就会发出它的请求...", [2.3, 3, 3]).placeNearTarget()
            scene.idle(45)
            scene.world.modifyBlock([2,2,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([2, 2, 3])
            scene.idle(20)
            scene.text(70, "...并把取出的物品放入它们下方的容器里.", [2.8, 1.5, 3]).placeNearTarget()
            scene.idle(5)
            scene.showControls(50, [3.3, 1.6, 3], "right").withItem("minecraft:cobblestone_stairs")
            scene.idle(50)
            scene.world.modifyBlock([2,2,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(20)
            scene.text(80, "请求物品的数量,取决于展示框内物品的旋转角度.", [2.5, 3.2, 2]).placeNearTarget()
                .attachKeyFrame()
            scene.idle(15)
            scene.world.modifyEntity(frame, discard)
            scene.idle(1)
            frame = itemFrame(scene, 3, 2, 2, "north", "minecraft:cobblestone_stairs", 5, true)
            scene.idle(74)
            scene.world.modifyBlock([2,2,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([2, 2, 3])
            scene.idle(25)
            var item = Item.of("minecraft:cobblestone_stairs", 32)
            scene.showControls(50, [3.3, 1.6, 3], "right").withItem(item)
            scene.text(50, "取出了32个圆石楼梯.", [2.8, 1.5, 3]).placeNearTarget()
            scene.idle(55)
            scene.text(100, "每个旋转状态具体会请求多少物品,可以在书中找到.")
            scene.markAsFinished()
        })

    e.create("botania:corporea_interceptor")
        .scene("corporea_interceptor", "I can't find 'em, there's only soup", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate()
            scene.idle(9)
            scene.world.setBlock([3, 1, 3], "botania:corporea_interceptor", false)
            scene.world.setBlock([3, 1, 4], "minecraft:redstone_lamp", false)
            scene.world.setBlock([5, 1, 3], "botania:corporea_funnel", false)
            scene.world.setBlock([1, 1, 3], "botania:corporea_funnel", false)
            scene.idle(1)
            scene.world.showSection([1, 1, 3], Facing.down)
            scene.world.showSection([3, 1, 3], Facing.down)
            scene.world.showSection([3, 1, 4], Facing.down)
            scene.world.showSection([5, 1, 3], Facing.down)
            scene.text(120, "物质拦截器是使用物质进行自动化的一个极其强大的工具,它允许网络对它无法处理的请求做出反应.")
            scene.idle(10)
            createSparkAt(scene, 3.5, 2.5, 3.5, true)
            createSparkAt(scene, 5.5, 2.5, 3.5, false)
            createSparkAt(scene, 1.5, 2.5, 3.5, false)
            scene.idle(30)
            scene.world.setBlock([0, 1, 3], "minecraft:lever", false)
            scene.world.setBlock([4, 1, 3], "minecraft:lever", false)
            scene.idle(1)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.world.modifyBlock([4,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(4)
            scene.world.showSection([0, 1, 3], Facing.east)
            scene.world.showSection([4, 1, 3], Facing.east)
            scene.idle(35)
            itemFrame(scene, 5, 1, 2, "north", "minecraft:oak_planks", 0, true)
            scene.idle(10)
            itemFrame(scene, 1, 1, 2, "north", "minecraft:cobblestone", 0, true)
            scene.idle(10)
            const filterFrame1 = itemFrame(scene, 3, 1, 2, "north", "minecraft:cobblestone", 0, true)
            scene.idle(30)
            scene.text(100, "拦截器所响应的请求,是根据方块上物品展示框里的物品来过滤的.在这个例子里,过滤的是圆石.", [2.5, 2.3, 2])
                .placeNearTarget()
                .attachKeyFrame()
            scene.idle(105)
            scene.text(80, "当网络中一个匹配拦截器过滤条件的请求无法被满足时...")
            scene.idle(20)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "funnel_1", [1, 1, 3], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([0, 1, 3])
            scene.idle(20)
            scene.text(80, "...这时拦截器就会发出一格红石刻的全强度红石脉冲.", [3.2, 2.5, 4]).placeNearTarget()
            scene.idle(25)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "false"), false)
            scene.idle(20)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(35)
            scene.text(80, "当一个§o不匹配§r过滤条件的请求无法被满足时...")
            scene.idle(20)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "funnel_2", [5, 1, 3], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.world.modifyBlock([4,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([4, 1, 3])
            scene.idle(20)
            scene.text(80, "...那么拦截器就会忽略它,不会发出脉冲.", [3.2, 2.5, 4]).placeNearTarget()
            scene.idle(20)
            scene.world.modifyBlock([4,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(60)
            scene.addKeyframe()
            scene.text(100, "一个拦截器可以设置多个请求类型的过滤,只要相应的物品展示框在就行.", [3, 1.2, 4])
                .placeNearTarget()
                .attachKeyFrame()
            scene.idle(20)
            const filterFrame2 = itemFrame(scene, 2, 1, 3, "west", "minecraft:oak_planks", 0, true)
            scene.idle(80)
            scene.text(250, "这样拦截器就会对匹配其上任何物品的请求做出响应.")
            scene.idle(20)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "funnel_1", [1, 1, 3], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([0, 1, 3])
            scene.idle(20)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "false"), false)
            scene.idle(20)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "funnel_2", [5, 1, 3], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.world.modifyBlock([4,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([4, 1, 3])
            scene.idle(20)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "false"), false)
            scene.idle(20)
            scene.world.modifyBlock([4,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(25)
            scene.text(100, "拦截器也可以不放置任何物品展示框,在这种情况下,它会拦截§o所有§r未完成的请求.")
                .attachKeyFrame()
            scene.idle(10)
            scene.world.modifyEntity(filterFrame1, discard)
            scene.world.modifyEntity(filterFrame2, discard)
            for(let i = 0; i < 20; i++) {
                var pos = (i % 2 == 0) ? [3.5, 1.5, 3] : [3, 1.5, 3.5]
                scene.particles.simple(1, "smoke", pos).density(5).motion([Math.random()/8-0.1, Math.random()/8-0.1, Math.random()/8-0.1]).lifetime(10);
            }
            scene.idle(25)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "funnel_1", [1, 1, 3], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([0, 1, 3])
            scene.idle(20)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 4], (lamp) => lamp.with("lit", "false"), false)
            scene.markAsFinished()
            scene.idle(20)
            scene.world.modifyBlock([0,1,3], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
        })

    e.create("botania:corporea_retainer")
        .scene("corporea_retainer", "What did I come here for?", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.idle(9)
            scene.world.setBlock([3, 1, 1], "botania:corporea_retainer", false)
            scene.world.setBlock([3, 1, 2], "botania:corporea_interceptor", false)
            scene.world.setBlock([3, 1, 3], "minecraft:redstone_lamp", false)
            scene.world.setBlock([1, 1, 2], "minecraft:barrel", false)
            scene.world.setBlock([1, 2, 2], "botania:corporea_funnel", false)
            scene.idle(1)
            scene.world.showSection([[3, 1, 1], [3, 1, 3]], Facing.down)
            scene.world.showSection([[1, 1, 2], [1, 2, 2]], Facing.down)
            scene.idle(10)
            scene.text(100, "存储器是物质自动化的另一个基础工具,它能让未完成的请求重新发出.")
            const spark1 = createSparkAt(scene, 3.5, 2.5, 2.5, true)
            const spark2 = createSparkAt(scene, 1.5, 3.5, 2.5, false)
            scene.world.setBlock([0, 2, 2], "minecraft:lever", false)
            scene.world.setBlock([2, 1, 1], "minecraft:lever", false)
            scene.world.modifyBlock([0, 2, 2], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.world.modifyBlock([2, 1, 1], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(10)
            scene.world.showSection([0, 2, 2], Facing.east)
            scene.world.showSection([2, 1, 1], Facing.east)
            scene.idle(15)
            const frame1 = itemFrame(scene, 2, 1, 2, "west", "minecraft:cobblestone", 0, true)
            scene.idle(10)
            const frame2 = itemFrame(scene, 1, 2, 1, "north", "minecraft:cobblestone", 0, true)
            scene.idle(70)
            scene.text(100, "为了让存储器发挥作用,它必须紧挨着拦截器放置.", [3.3, 1.5, 2]).placeNearTarget()
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "interceptor", [[3, 1, 1], [3, 1, 2]], 10)
                scene.idle(20)
            }
            scene.idle(35)
            scene.text(120, "当一个存储器旁边的拦截器捕捉到一个未完成的请求时...").attachKeyFrame()
            scene.idle(20)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "funnel", [1, 2, 2], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.world.modifyBlock([0, 2, 2], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([0, 2, 2])
            scene.idle(20)
            scene.world.modifyBlock([3, 1, 3], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 3], (lamp) => lamp.with("lit", "false"), false)
            scene.idle(20)
            scene.world.modifyBlock([0,2,2], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(10)
            scene.text(80, "...存储器将会\"retain\" the request that was made...", [3.1, 1.5, 2]).placeNearTarget()
            scene.showControls(50, [4.6, 0.5, 2], "right").withItem("minecraft:cobblestone")
            scene.idle(85)
            scene.text(80, "...并且在被施加红石脉冲时,会再次发出这个请求.")
            scene.idle(20)
            scene.world.modifyBlock([2, 1, 1], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "true"), false)
            scene.effects.indicateRedstone([2, 1, 1])
            scene.idle(20)
            scene.showControls(50, [1.6, 1.5, 2], "right").withItem("minecraft:cobblestone")
            scene.idle(25)
            scene.world.modifyBlock([2, 1, 1], (lever) => lever.with("facing", "west").with("face", "wall").with("powered", "false"), false)
            scene.idle(35)
            scene.text(200, "存储器会记录3样东西...").attachKeyFrame()
            scene.idle(30)
            scene.text(100, "...请求的是什么物品,(根据模式)请求的数量...", [2.3, 2.2, 2]).placeNearTarget()
            scene.idle(105)
            scene.text(80, "...以及是谁发出的请求.", [1, 2.3, 2]).placeNearTarget()
            scene.idle(90)
            scene.text(100, "存储器在接收到红石脉冲时,使用这些信息来重现请求.")
            scene.idle(105)
            scene.world.hideSection([[0, 1, 1], [3, 2, 3]], Facing.up)
            scene.world.modifyEntity(spark1, discard)
            scene.world.modifyEntity(spark2, discard)
            scene.world.modifyEntity(frame1, discard)
            scene.world.modifyEntity(frame2, discard)
            scene.idle(15)
            scene.world.setBlock([3, 1, 1], "botania:corporea_retainer", false)
            scene.world.setBlock([3, 1, 2], "botania:corporea_interceptor", false)
            scene.world.setBlock([3, 1, 3], "minecraft:redstone_lamp", false)
            scene.world.setBlock([2, 1, 1], "minecraft:comparator", false)
            scene.world.setBlock([1, 1, 1], "create:nixie_tube", false)
            scene.world.setBlock([1, 1, 2], "minecraft:air", false)
            scene.world.modifyBlock([2, 1, 1], (c) => c.with("powered", "false").with("facing", "east"), false)
            scene.world.modifyBlock([1, 1, 1], (c) => c.with("facing", "west"), false)
            scene.world.modifyBlockEntity([1, 1, 1], NixieTubeBE, (tube) => { // mostly just here so I can have the example
                tube.updateRedstoneStrength(0);
                tube.updateDisplayedStrings()
            })
            scene.world.showSection([[1, 1, 1], [3, 1, 3]], Facing.down)
            scene.idle(10)
            createSparkAt(scene, 3.5, 2.5, 2.5, true)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(5)
            scene.text(80, "存储器也能与比较器交互...", [2, 1, 2]).placeNearTarget()
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "comparator", [2, 1, 1], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.text(120, "...比较器发出的信号强度代表了存储器将要请求的物品数量...", [1, 1.5, 1.5]).placeNearTarget()
            scene.idle(125)
            scene.text(100, "...更确切地说,是该数值以2为底的对数向下取整后再加一的结果.", [1, 1.5, 1.5]).placeNearTarget()
            scene.idle(100)
            scene.addKeyframe()
            scene.idle(5)
            scene.text(80, "例如,请求数量为4时...")
            scene.idle(40)
            scene.world.modifyBlock([3, 1, 3], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 3], (lamp) => lamp.with("lit", "false"), false)
            scene.idle(5)
            scene.effects.indicateRedstone([2, 1, 1])
            scene.world.modifyBlock([2, 1, 1], (c) => c.with("powered", "true").with("facing", "east"), false)
            scene.world.modifyBlockEntity([1, 1, 1], NixieTubeBE, (tube) => {
                tube.updateRedstoneStrength(3);
                tube.updateDisplayedStrings()
            })
            scene.idle(35)
            scene.text(90, "...信号强度会是3.", [0.4, 2.2, 1]).placeNearTarget()
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "comparator", [1, 1, 1], 10)
                scene.idle(20)
            }
            scene.idle(20)
            scene.text(80, "而请求数量为5时...")
            scene.idle(40)
            scene.world.modifyBlock([3, 1, 3], (lamp) => lamp.with("lit", "true"), false)
            scene.idle(5)
            scene.world.modifyBlock([3, 1, 3], (lamp) => lamp.with("lit", "false"), false)
            scene.idle(5)
            scene.effects.indicateRedstone([2, 1, 1])
            scene.idle(35)
            scene.text(90, "...信号强度依然是3.", [0.4, 2.2, 1]).placeNearTarget()
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "comparator", [1, 1, 1], 10)
                scene.idle(20)
            }
            scene.markAsFinished()
        })
        .scene("corporea_retainer_modes", "Walls of Text: What was that again?", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.world.setBlock([2, 1, 2], "botania:corporea_retainer", false)
            scene.world.showSection([2, 1, 2], Facing.down)
            scene.idle(15)
            scene.text(150, "为了保持一致性,引用\"the request\" in this scene mean a request for a stack of items with half a stack visible in the network.")
            scene.idle(160)
            scene.addKeyframe()
            scene.text(100, "存储器有两种模式,用来决定在请求失败后它们会保存什么数值...")
            scene.idle(105)
            scene.text(100, "...默认情况下,它会始终维持最初请求的数量.")
            scene.idle(105)
            scene.text(120, "例如,尽管网络中可见的数量只有32,但这个请求会使存储器保存的数值为64.")
            scene.idle(125)
            scene.addKeyframe()
            scene.text(130, "要切换存储器的模式,你只需用森林法杖右键点击它.")
            scene.idle(40)
            scene.showControls(60, [2.5, 2, 2.5], "down")
                .rightClick()
                .withItem("botania:twig_wand")
            scene.idle(95)
            scene.addKeyframe()
            scene.text(100, "在第二种模式下,存储器会保留一次请求中缺少的物品数量...")
            scene.idle(105)
            scene.text(120, "...这意味着该请求会导致存储器维持一个32的请求数量,因为这是满足最初请求所需要的数量.")
            scene.idle(125)
            scene.text(120, "在第二种模式下时,存储器能够\"re-catch\" the request it sends out when powered.")
            scene.idle(125)
            scene.text(100, "这使得即使合成器速度跟不上,也能完成大量的请求.")
            scene.idle(50)
            scene.markAsFinished()
        })
    
    e.create("botania:corporea_crystal_cube")
        .scene("corporea_crystal_cube", "Stock checking", "kubejs:botania_5x5", (scene, util) => {
            scene.scaleSceneView(1.75)
            scene.showBasePlate()
            scene.idle(9)
            scene.world.setBlock([3, 1, 2], "minecraft:barrel", false)
            scene.world.setBlock([1, 1, 2], "botania:corporea_crystal_cube", false)
            scene.idle(1)
            scene.world.showSection([3, 1, 2], Facing.down)
            scene.world.showSection([1, 1, 2], Facing.down)
            scene.idle(10)
            const spark1 = createSparkAt(scene, 3.5, 2.5, 2.5, false)
            const spark2 = createSparkAt(scene, 1.5, 2.5, 2.5, true)
            scene.idle(10)
            scene.text(100, "水晶魔方是使用物质网络追踪物品库存的主要方式.", [0.7, 2.3, 2]).placeNearTarget()
            scene.idle(105)
            scene.text(80, "水晶魔方追踪哪种物品,可以通过手持物品右键点击来设置.")
            scene.idle(20)
            scene.showControls(60, [1.5, 2, 2.5], "down")
                .rightClick()
                .withItem("minecraft:cobblestone")
            scene.idle(30)
            scene.world.modifyBlockEntityNBT([1, 1, 2], true, (cube) => {
                cube.requestTarget = {
                    "id": "minecraft:cobblestone",
                    "Count": 1
                }
                cube.itemCount = 0
            })
            for(let i = 0; i < 5; i++) {
                scene.particles.simple(1, "cloud", [1.5, 1.5, 2.5]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(15);
            }
            scene.idle(35)
            scene.text(100, "显示的数字代表了该物品在网络中有多少存量.")
            scene.world.setBlock([3, 1, 3], "minecraft:hopper", false)
            scene.world.modifyBlock([3, 1, 3], (hopper) => hopper.with("facing", "north"), false)
            scene.world.showSection([3, 1, 3], Facing.north)
            scene.idle(20)
            const items = scene.world.createItemEntity([3.5, 2.5, 3.5], [0, 0.2, 0], "32x minecraft:cobblestone")
            scene.idle(35)
            scene.world.modifyEntity(items, discard)
            scene.idle(5)
            scene.world.hideSection([3, 1, 3], Facing.south)
            scene.world.modifyBlockEntityNBT([1, 1, 2], true, (cube) => {
                cube.itemCount = 32
            })
            for(let i = 0; i < 5; i++) {
                scene.particles.simple(1, "cloud", [1.5, 1.5, 2.5]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(10);
            }
            scene.idle(45)
            scene.text(80, "可以通过手持法杖潜行右键点击来锁定魔方,防止意外修改...").attachKeyFrame()
            scene.idle(10)
            scene.showControls(30, [1.5, 2, 2.5], "down")
                .rightClick()
                .whileSneaking()
                .withItem("botania:twig_wand")
            scene.idle(75)
            scene.text(60, "...解锁操作也是同样的方式.")
            scene.idle(65)
            scene.text(60, "魔方也能够为其设置的物品发出请求...").attachKeyFrame()
            scene.idle(65)
            scene.text(80, "...左键点击它会请求单个物品...")
            scene.idle(10)
            scene.showControls(30, [1.5, 2, 2.5], "down")
                .leftClick()
            scene.idle(35)
            scene.world.modifyBlockEntityNBT([1, 1, 2], true, (cube) => {
                cube.itemCount = 31
            })
            const singleCobble = scene.world.createItemEntity([1.5, 2.1, 2.5], [0, 0.1, -0.15], "minecraft:cobblestone")
            scene.idle(30)
            scene.world.modifyEntity(singleCobble, discard)
            scene.idle(10)
            scene.text(80, "...而在潜行时左键点击则会请求一整组.")
            scene.idle(10)
            scene.showControls(30, [1.5, 2, 2.5], "down")
                .leftClick()
                .whileSneaking()
            scene.idle(35)
            scene.world.modifyBlockEntityNBT([1, 1, 2], true, (cube) => {
                cube.itemCount = 0
            })
            const multiCobble = scene.world.createItemEntity([1.5, 2.1, 2.5], [0, 0.1, -0.15], "31x minecraft:cobblestone")
            scene.idle(30)
            scene.world.modifyEntity(multiCobble, discard)
            scene.idle(20)
            scene.world.hideSection([3, 1, 2], Facing.up)
            scene.world.hideSection([1, 1, 2], Facing.up)
            scene.world.modifyEntity(spark1, discard)
            scene.world.modifyEntity(spark2, discard)
            scene.idle(15)
            scene.world.setBlock([2, 1, 3], "botania:corporea_crystal_cube", false)
            scene.world.setBlock([2, 1, 2], "minecraft:comparator", false)
            scene.world.setBlock([2, 1, 1], "create:nixie_tube", false)
            scene.world.modifyBlock([2, 1, 2], (c) => c.with("powered", "false").with("facing", "south"), false)
            scene.world.modifyBlock([2, 1, 1], (c) => c.with("facing", "west"), false)
            scene.world.modifyBlockEntity([2, 1, 1], NixieTubeBE, (tube) => { // mostly just here so I can have the example
                tube.updateRedstoneStrength(0);
                tube.updateDisplayedStrings()
            })
            scene.world.modifyBlockEntityNBT([2, 1, 3], (cube) => {
                cube.requestTarget = {
                    "id": "minecraft:cobblestone",
                    "Count": 1
                }
                cube.itemCount = 0
            })
            scene.world.showSection([[2, 1, 1], [2, 1, 3]], Facing.down)
            scene.idle(10)
            createSparkAt(scene, 2.5, 2.5, 3.5, true)
            scene.idle(10)
            scene.text(100, "魔方可以与比较器交互,信号强度代表该物品当前的库存量...").attachKeyFrame()
            scene.idle(105)
            scene.text(100, "...更确切地说,信号强度是该物品库存量的以2为底的对数再加一的结果.")
            scene.idle(105)
            scene.text(60, "例如,如果库存数量是4...")
            scene.idle(10)
            scene.world.modifyBlockEntityNBT([2, 1, 3], (cube) => {
                cube.itemCount = 4
            })
            for(let i = 0; i < 5; i++) {
                scene.particles.simple(1, "cloud", [2.5, 1.5, 3.5]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(10);
            }
            scene.idle(50)
            scene.world.modifyBlock([2, 1, 2], (c) => c.with("powered", "true").with("facing", "south"), false)
            scene.effects.indicateRedstone([2, 1, 2])
            scene.world.modifyBlockEntity([2, 1, 1], NixieTubeBE, (tube) => {
                tube.updateRedstoneStrength(3);
                tube.updateDisplayedStrings()
            })
            scene.idle(5)
            scene.text(80, "...那么信号强度会是3.")
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "tube", [2, 1, 1], 10)
                scene.idle(20)
            }
            scene.idle(15)
            scene.text(60, "或者,如果数量是65...")
            scene.idle(10)
            scene.world.modifyBlockEntityNBT([2, 1, 3], (cube) => {
                cube.itemCount = 65
            })
            for(let i = 0; i < 5; i++) {
                scene.particles.simple(1, "cloud", [2.5, 1.5, 3.5]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(10);
            }
            scene.idle(50)
            scene.effects.indicateRedstone([2, 1, 2])
            scene.world.modifyBlockEntity([2, 1, 1], NixieTubeBE, (tube) => {
                tube.updateRedstoneStrength(7);
                tube.updateDisplayedStrings()
            })
            scene.idle(5)
            scene.text(80, "...那么信号强度会是7.")
            scene.idle(10)
            for(var i = 0; i < 3; i++){
                scene.overlay.showOutline(PonderPalette.RED, "tube", [2, 1, 1], 10)
                scene.idle(20)
            }
            scene.markAsFinished()
        })

    e.create("botania:corporea_index")
        .scene("corporea_index", "Walls Of Text: Requesting", "kubejs:botania_5x5", (scene, util) => {
            scene.showBasePlate()
            scene.idle(10)
            scene.world.setBlock([2, 1, 2], "botania:corporea_index", false)
            scene.world.showSection([2, 1, 2], Facing.down)
            scene.idle(10)
            createSparkAt(scene, 2.5, 2.5, 2.5, true)
            scene.text(120, "物质索引是从网络请求物品的主要方式,也基本上是你的物质网络的核心...")
            scene.idle(125)
            scene.text(80, "...它会拦截聊天信息并将其解读为物品请求.")
            scene.idle(85)
            scene.text(80, "当距离索引2.5格范围以内时...").attachKeyFrame()
            scene.idle(5)
            for(let i = 0;i<100;i++){
                scene.particles.simple(1, "smoke", [1.5,1.25,3.5]).density(5).motion([Math.random()/5-0.1, Math.random()/2-0.1, Math.random()/5-0.1]);
            }
            const stand = scene.world.createEntity("minecraft:armor_stand", [1.5,1,3.5], b => {
                b.load(`{
                    Pos: [1.5d, 1d, 3.5d], Rotation: [225.0f, 0.0f],
                    ArmorItems:[{id:"immersiveengineering:armor_faraday_boots",Count:1},{id:"immersiveengineering:armor_faraday_leggings",Count:1},{id:"immersiveengineering:armor_faraday_chestplate",Count:1},{id:"minecraft:player_head",Count:1}],
                    Pose: { Head: [20.0f, 0.0f] }, NoBasePlate: 1b, ShowArms: 1b
                }`)
            })
            scene.idle(80)
            scene.text(100, "...就会出现一个光圈,表示你的消息将被当作请求来处理.")
            // ======== little bit of shenanigans
            const expansionTime = 15 // edit if timing needs to change
            const steps = 2.5 / expansionTime
            const vals = [[0, 0, steps], [0, 0, -steps], [steps, 0, 0], [-steps, 0, 0]]
            var ents = []
            for(var i = 0; i < 4; i++) {
                ents[i] = scene.world.createEntity("minecraft:block_display", [2.5, 1, 2.5], (o) => {
                    o.load(`{transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],scale:[0.5f,0.5f,0.5f],translation:[-0.25f,-0.25f,-0.25f]},block_state:{Name:"minecraft:magenta_concrete_powder"},Pos:[2.5d,1d,2.5d]}`)
                })
            }
            for(var i = 0; i < expansionTime; i++) {
                vals.forEach((val, idx) => {
                    scene.world.modifyEntity(ents[idx], (e) => {
                        var newPos = e.position().add(val)
                        e.setPos(newPos)
                    })
                })
                scene.idle(1)
            }
            scene.idle(105 - expansionTime)
            // ======== shenanigans over, normal code resumes
            scene.idle(10)
            scene.text(90, "有几种不同的方式来表达请求,每种方式请求的物品数量不同.").attachKeyFrame()
            scene.idle(95)
            scene.text(105, "向索引请求\"X (item)\" will request X of the item from the network...")
            scene.idle(105)
            scene.text(120, "...以及请求\"X stacks of (item)\" will request X times 64 of the item.")
            scene.idle(125)
            scene.text(100, "还可以使用通配符来不那么精确地指定请求的物品.")
            scene.idle(105)
            scene.text(120, "关于索引用法的更多具体信息可以在书中找到.")
            scene.idle(50)
            scene.markAsFinished()
        })



        //RED STRING START

    e.create("botania:red_string")
        .scene("red_string_basics", "Not Actually Wireless", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(10);
            const red_stringed = {
                "container": [1,1,4],
                "dispenser": [3,1,4],
                "fertilizer": [5,1,4],
                "comparator": [5,1,2],
                "relay": [3,1,2],
                "interceptor": [1,1,2]
            }

            scene.text(120, "红线系列方块能够与另一个方块建立无形的连接.");
            for(const [id, pos] of Object.entries(red_stringed)) {
                scene.world.setBlock(pos, "botania:red_string_"+id, false)
                scene.world.modifyBlock(pos, (rs) => rs.with("facing", "north"), false)
                scene.world.showSection(pos, Facing.down)
                scene.idle(15)
            }
            scene.idle(30)
            scene.world.hideSection([1,1,2, 5,1,4], Facing.up)
            scene.idle(20)
            scene.world.setBlocks([1,1,2, 5,1,4], "minecraft:air", false)
            scene.idle(10)
            scene.addKeyframe()
            scene.idle(10)

            scene.world.setBlock([3,1,5], "botania:red_string_container", false)
            scene.world.modifyBlock([3,1,5], (rs) => rs.with("facing", "north"), false)
            scene.world.showSection([3,1,5], Facing.down)
            scene.idle(10)
            scene.text(80, "每种红线方块连接到特定类别的方块.", [3.5,1.5,5.5]).placeNearTarget();
            scene.world.setBlock([3,1,1], "minecraft:barrel", false)
            scene.world.showSection([3,1,1], Facing.down)
            scene.idle(90)
            scene.world.setBlock([1,1,3], "botania:red_string_container", false)
            scene.world.modifyBlock([1,1,3], (rs) => rs.with("facing", "up"), false)
            scene.world.showSection([1,1,3], Facing.down)
            scene.idle(10)
            scene.text(90, "连接从带有红点的面开始,沿直线延伸.", [1.5,1.5,3.5]).placeNearTarget();
            scene.world.setBlock([1,4,3], "minecraft:barrel", false)
            scene.world.showSection([1,4,3], Facing.down)
            scene.idle(100)
            scene.text(90, "此外,目标必须在红线方块的8格范围以内.", [1.5,1.5,3.5]).placeNearTarget();
            scene.idle(80)
            scene.world.hideSection([1,1,3, 1,4,3], Facing.west)
            scene.idle(15)
            scene.world.setBlocks([1,1,3, 1,4,3], "minecraft:air", false)
            scene.idle(5)
            scene.text(90, "通常,这种连接是不可见的.要在世界中看到它,手持森林法杖.", [3.5,1.5,3.5])
            scene.showControls(90, [3.5,2,3.5], "down").withItem("botania:twig_wand");
            scene.idle(100)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,1,3], "minecraft:obsidian", false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.text(70, "红线连接可以穿过其他方块.", [3.5,1.5,3.5])
            scene.idle(80)
            scene.world.setBlock([3,1,1], "botania:red_string_container", true)
            scene.world.modifyBlock([3,1,1], (rs) => rs.with("facing", "west"), false)
            scene.idle(10)
            scene.world.setBlock([1,1,1], "minecraft:barrel", false)
            scene.world.showSection([1,1,1], Facing.down)
            scene.text(90, "红线方块本身§o不能§r成为目标.", [3.5,1.5,1.5])
            scene.idle(100)
            scene.world.setBlock([4,1,1], "botania:red_string_container", true)
            scene.world.modifyBlock([4,1,1], (rs) => rs.with("facing", "west"), false)
            scene.world.setBlock([5,1,1], "botania:red_string_container", true)
            scene.world.modifyBlock([5,1,1], (rs) => rs.with("facing", "west"), false)
            scene.world.showSection([4,1,1,5,1,1], Facing.down)
            scene.text(90, "这意味着你可以创建一排方块,全部连接到同一个目标.", [4.5,1.5,1.5])
            scene.idle(100)
            scene.world.hideSection([0,1,0,6,6,6], Facing.up)
            scene.idle(15)
            scene.world.setBlocks([0,1,0,6,6,6], "minecraft:air", false)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,1,3], "botania:red_string_container", false)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "north"), false)
            scene.world.showSection([3,1,3], Facing.down)
            scene.idle(5)
            const barrels = [[3,1,1],[1,1,3], [5,1,3], [3,1,5]]
            barrels.forEach((pos) => {
                scene.world.setBlock(pos, "minecraft:barrel", false)
                scene.world.showSection(pos, Facing.down)
                scene.idle(5)
            })
            scene.idle(10)
            scene.text(150, "潜行时使用森林法杖,可以沿目标面的轴线将方块旋转90度.", [3.5,1.5,3.5])
            scene.showControls(80, [3.5,2,3.5], "down")
                    .rightClick()
                    .whileSneaking()
                    .withItem("botania:twig_wand");
            scene.idle(70)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "west"), false)
            scene.idle(20)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "south"), false)
            scene.idle(20)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "east"), false)
            scene.idle(20)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "north"), false)
            scene.idle(30)
            scene.text(150, "除非你指向有红点的面或其对面,那样的话它会翻转过去.", [3.5,1.5,3.5])
            scene.idle(50)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "south"), false)
            scene.idle(40)
            scene.world.modifyBlock([3,1,3], (rs) => rs.with("facing", "north"), false)
            scene.idle(70)
            scene.text(150, "手持森林法杖并看向红线方块,会高亮显示它的目标.", [3.5,1.5,3.5])
            scene.showControls(130, [3.5,2,3.5], "down")
                    .withItem("botania:twig_wand");
            scene.idle(30)
            scene.overlay.showOutline(PonderPalette.WHITE, "airgap", [3,1,1], 100);
            scene.idle(100)    
            scene.markAsFinished()
        });

    e.create("botania:red_string_container")
        .scene("red_string_container", "Remote I/O", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            redStringBasicsDisclaimer(scene);
            scene.world.setBlock([3,1,5], "botania:red_string_container", false)
            scene.world.modifyBlock([3,1,5], (rs) => rs.with("facing", "north"), false)
            scene.text(100, "红线容器可以连接到大多数能容纳物品的方块.", [3.5,1.5,5.5]).placeNearTarget();
            scene.world.setBlock([3,1,1], "minecraft:barrel", false)
            var sec = scene.world.showIndependentSection([3,1,1,3,1,5], Facing.DOWN);
            scene.idle(100)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,2,5], "create:chute", false)
            scene.world.showSection([3,2,5], Facing.down)
            scene.text(100, "然后它表现得就像那个容器一样,允许自动化输入...", [3.5,2.5,5.5]).placeNearTarget();
            scene.idle(30)
            var item = scene.world.createItemEntity([3.5, 3.5, 5.5], [0.0, 0.2, 0.0], "minecraft:yellow_wool")
            scene.idle(12)
            scene.world.modifyEntity(item, i => i.discard())
            scene.showControls(50, [3.5,1.5,1.5], "down").withItem("minecraft:yellow_wool");
            scene.idle(60)
            scene.world.moveSection(sec, [0,2,0], 10)
            scene.idle(25)
            var dropped = scene.world.createItemEntity([3.5, 1.5, 5.5], [0.0, 0.0, 0.0], "minecraft:yellow_wool")
            scene.text(70, "...或自动化输出!", [3.5,1.1,5.5]).placeNearTarget();
            scene.idle(80)
            scene.world.moveSection(sec, [0,-2,0], 10)
            scene.idle(10)
            scene.world.setBlock([3,1,1], "minecraft:furnace", true)
            scene.world.modifyBlock([3,1,1], (f) => f.with("facing", "west"), false)
            scene.world.modifyEntity(dropped, i => i.discard())
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(150, "与有侧面输入/输出限制的方块(例如熔炉)交互时,会使用并遵守红线容器自身的朝向侧面.", [3.5,1.5,5.5]).placeNearTarget();
            scene.idle(60)

            var oak = scene.world.createItemEntity([3.5, 3.5, 5.5], [0.0, 0.2, 0.0], "minecraft:oak_log")
            scene.idle(12)
            scene.world.modifyEntity(oak, i => i.discard())
            scene.showControls(200, [3.5,2,1.5], "down").withItem("minecraft:oak_log");
            scene.idle(90)
            scene.text(150, "尽管连接是建立在这个侧面,但木头位于顶部槽位中,因为它是从容器的顶面输入的.", [3.5,1.5,1.5]).placeNearTarget();
            scene.idle(70)
            scene.markAsFinished()
        });

    e.create("botania:red_string_dispenser")
        .scene("red_string_dispenser", "Remote Firing Control", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            redStringBasicsDisclaimer(scene);
            scene.world.setBlock([3,1,5], "botania:red_string_dispenser", false)
            scene.world.modifyBlock([3,1,5], (rs) => rs.with("facing", "north"), false)
            scene.text(100, "红线发射器是红线容器的一个特化变种.", [3.5,1.5,5.5]).placeNearTarget();
            scene.world.setBlock([3,1,1], "minecraft:dispenser", false)
            scene.world.modifyBlock([3,1,1], (d) => d.with("facing", "west"), false)
            var sec = scene.world.showIndependentSection([3,1,1,3,1,5], Facing.DOWN);
            scene.idle(110)
            scene.text(70, "它只连接到发射器和投掷器.", [3.5,1.5,1.5]).placeNearTarget();
            scene.idle(80)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,2,5], "create:chute", false)
            scene.world.showSection([3,2,5], Facing.down)
            scene.text(140, "如同容器一样,它允许向连接的方块输入和提取物品.", [3.5,2.5,5.5]).placeNearTarget();
            scene.idle(50)
            var item = scene.world.createItemEntity([3.5, 3.5, 5.5], [0.0, 0.2, 0.0], "minecraft:arrow")
            scene.idle(12)
            scene.world.modifyEntity(item, i => i.discard())
            scene.showControls(50, [3.5,1.5,1.5], "down").withItem("minecraft:arrow");
            scene.idle(90)
            scene.world.hideSection([3,2,5], Facing.up)
            scene.world.moveSection(sec, [2,1,0], 10)
            scene.idle(15)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(120, "施加一个红石信号将激活连接的发射器/投掷器.", [4.5,2.5,5.5]).placeNearTarget();
            scene.world.setBlock([4,2,5], "minecraft:lever", false)
            scene.world.modifyBlock([4,2,5], (l) => l.with("facing", "west"), false)
            scene.world.showSection([4,2,5], Facing.east)
            scene.idle(60)
            scene.world.modifyBlock([4,2,5], (l) => l.with("facing", "west").with("powered", "true"), false)
            scene.effects.indicateRedstone([4,1,5])
            scene.idle(2)
            var arrow = scene.world.createEntity("minecraft:arrow", [5, 2.5, 1.5], o => {
                o.load("{Pos: [4d, 2.5d, 1.5d], Motion: [-0.6d, 0.1d, 0d]}")
            })
            for(let i = 0;i<20;i++){
                scene.particles.simple(1, "smoke", [5, 2.5, 1.5]).density(1).motion([-Math.random()/5, Math.random()/10-0.05, Math.random()/10-0.05]);
            }
            
            scene.idle(60)
            scene.markAsFinished()
        });


    e.create("botania:red_string_fertilizer")
        .scene("red_string_fertilizer", "Remote Bonemealing", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            redStringBasicsDisclaimer(scene);
            scene.world.setBlock([3,1,5], "botania:livingrock_bricks", false)
            scene.world.showSection([3,1,5], Facing.down)
            scene.idle(5)
            scene.world.setBlock([3,2,5], "botania:red_string_fertilizer", false)
            scene.world.modifyBlock([3,2,5], (rs) => rs.with("facing", "north"), false)
            scene.world.showSection([3,2,5], Facing.down)
            scene.idle(5)
            scene.world.setBlock([3,1,1], "minecraft:farmland", false)
            scene.world.modifyBlock([3,1,1], (f) => f.with("moisture", "7"), false)
            scene.world.showSection([3,1,1,3,2,1], Facing.down)
            scene.idle(15)
            scene.world.setBlock([3,2,1], "minecraft:wheat", false)
            scene.world.modifyBlock([3,2,1], (f) => f.with("age", "0"), true)
            scene.text(100, "红线滋养器连接到可以接受骨粉的方块,比如作物和树苗.", [3.5,2.5,1.5]).placeNearTarget();
            scene.idle(110)
            scene.addKeyframe()
            scene.idle(10)
            scene.showControls(100, [3.5,2.5,5.5], "down").rightClick().withItem("minecraft:bone_meal");
            scene.text(100, "对滋养器使用骨粉,效果会转而施加到连接的方块上.", [3.5,2.5,5.5]).placeNearTarget();
            scene.idle(50)
            scene.world.modifyBlock([3,2,1], (f) => f.with("age", "7"), true)
            for(let i = 0;i<20;i++){
                scene.particles.simple(1, "composter", [3+Math.random(), 2+Math.random(), 1+Math.random()/2]).density(1);
            }
            scene.idle(60)
            scene.text(100, "骨粉的施加也可以由发射器或部署器完成.", [3.5,2.5,5.5])
            scene.idle(30)
            scene.world.setBlock([4,2,5], "minecraft:dispenser", false)
            scene.world.modifyBlock([4,2,5], (d) => d.with("facing", "west"), false)
            scene.world.showSection([4,2,5], Facing.west)
            scene.idle(30)
            scene.world.setBlock([3,4,5], "create:deployer", false)
            scene.world.modifyBlock([3,4,5], (d) => d.with("facing", "down"), false)
            scene.world.showSection([3,4,5], Facing.down)
            scene.idle(40)
            scene.markAsFinished()
            
        });



   e.create("botania:red_string_comparator")
        .scene("red_string_comparator", "Remote Reading", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            redStringBasicsDisclaimer(scene);
            scene.world.setBlock([4,1,5], "botania:red_string_comparator", false)
            scene.world.modifyBlock([4,1,5], (rs) => rs.with("facing", "north"), false)
            scene.text(100, "红线比较器连接到大多数可以与之用红石比较器交互的方块.", [4.5,1.5,5.5]).placeNearTarget();
            scene.world.setBlock([4,1,1], "minecraft:barrel", false)
            scene.world.showSection([4,1,1,4,1,5], Facing.DOWN);
            scene.idle(105)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([3,1,5], "minecraft:comparator", false)
            scene.world.modifyBlock([3,1,5], (cmp) => cmp.with("facing", "east"), false)
            scene.world.showSection([3,1,5], Facing.east)
            scene.world.setBlock([3,1,1], "minecraft:comparator", false)
            scene.world.modifyBlock([3,1,1], (cmp) => cmp.with("facing", "east"), false)
            scene.world.showSection([3,1,1], Facing.east)
            scene.idle(10)
            scene.world.setBlock([2,1,5], "create:nixie_tube", false)
            scene.world.modifyBlock([2,1,5], (nix) => nix.with("facing", "west"), false)
            scene.world.showSection([2,1,5], Facing.down)
            scene.world.setBlock([2,1,1], "create:nixie_tube", false)
            scene.world.modifyBlock([2,1,1], (nix) => nix.with("facing", "west"), false)
            scene.world.showSection([2,1,1], Facing.down)
            scene.idle(20)
            scene.text(150, "从红线方块读取的比较器信号强度,会与直接从目标方块读取的一致.", [3.5,1.5,5.5]);
            scene.idle(60)
            scene.world.modifyBlock([3,1,5], (cmp) => cmp.with("facing", "east").with("powered", "true"), false)
            scene.effects.indicateRedstone([3,1,5])
            scene.world.modifyBlock([3,1,1], (cmp) => cmp.with("facing", "east").with("powered", "true"), false)
            scene.effects.indicateRedstone([3,1,1])
            scene.world.modifyBlockEntity([2,1,5], NixieTubeBE, (nix) => {
                nix.updateRedstoneStrength(12);
                nix.updateDisplayedStrings()
            })
            scene.world.modifyBlockEntity([2,1,1], NixieTubeBE, (nix) => {
                nix.updateRedstoneStrength(12);
                nix.updateDisplayedStrings()
            })
            scene.idle(100)
            scene.markAsFinished()
        });


   e.create("botania:red_string_relay")
        .scene("red_string_relay", "Remote Botanics", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            redStringBasicsDisclaimer(scene);
            scene.world.setBlock([3,1,5], "botania:red_string_relay", false)
            scene.world.modifyBlock([3,1,5], (rs) => rs.with("facing", "north"), false)
            scene.world.showSection([3,1,5], Facing.down)
            scene.world.showSection([3,1,1], Facing.down)
            scene.text(90, "红线欺骗器可以说是其中最为复杂的一个.", [3.5,1.5,5.5]).placeNearTarget();
            scene.idle(100)
            const validTargets = ["minecraft:dandelion", "minecraft:brown_mushroom", "minecraft:blue_orchid", "botania:yellow_mystical_flower", "minecraft:potted_blue_orchid", "minecraft:potted_red_mushroom", "minecraft:potted_pink_tulip", "botania:potted_red_mystical_flower", "botania:light_blue_mystical_flower"]
            scene.text(170, "它以大多数普通的花、蘑菇和简单的神秘花为目标.目标可以种在花盆里.", [3.5,1,1.5]).placeNearTarget();
            validTargets.forEach(target => {
                scene.world.setBlock([3,1,1], target, true)
                scene.idle(20)
            })
            scene.idle(20)
            const invalidTargets = ["botania:red_floating_flower", "botania:endoflame", "botania:narslimmus", "botania:blue_floating_flower", "botania:bellethorn", "botania:pure_daisy", "botania:floating_manastar"]
            scene.text(130, "浮空花、功能花或产能花§o不是§r有效的目标.", [3.5,1,1.5]).placeNearTarget();
            invalidTargets.forEach(target => {
                scene.world.setBlock([3,1,1], target, true)
                scene.idle(20)
            })
            scene.idle(10)
            scene.world.setBlock([3,1,1], "botania:black_mystical_flower", true)
            scene.idle(10)
            scene.addKeyframe()
            scene.idle(10)
            scene.text(90, "要使用欺骗器,需在其上方放置一朵功能花或产能花.", [3.5,1.5,5.5]).placeNearTarget();
            scene.idle(50)
            scene.world.setBlock([3,2,5], "botania:endoflame", false)
            scene.world.showSection([3,2,5], Facing.down)
            scene.idle(50)

            scene.text(100, "被欺骗的花现在会表现得(大致上)如同处于目标位置一样.", [3.5,1,1.5]).placeNearTarget();
            scene.idle(50)

            var item = scene.world.createItemEntity([3.5, 3.5, 0.5], [0.0, 0.2, 0.0], "minecraft:oak_log")
            scene.idle(40)
            scene.world.modifyEntity(item, (r) => { 
                    r.getLevel().addParticle(ParticleTypes.FLAME, r.getX(), r.getY(), r.getZ(), 0,0,0)
                    r.getLevel().addParticle(ParticleTypes.LARGE_SMOKE, r.getX(), r.getY()+0.1, r.getZ(), 0,0,0)
                    r.discard(); 
                });
                scene.particles.simple(40, "flame", [3.7,2.55,5.4]).density(1);
            scene.world.modifyBlockEntityNBT([3,2,5], flower => flower.mana = 60000)
            scene.idle(20)
            scene.text(100, "那块原木本应在末影花的作用范围之外,但它处于欺骗位置的作用范围内.", [3.5,1,0.5]).placeNearTarget();
            scene.idle(110)
            scene.text(100, "注意:功能花的魔力输入/输出和物品输入仍然发生在原始位置.", [3.5,1.5,5.5]).placeNearTarget();
            scene.idle(100)
            scene.world.hideSection([0,1,0, 6,6,6], Facing.up)
            scene.idle(15)
            scene.world.setBlocks([0,1,0, 6,6,6], "minecraft:air", false)
            scene.idle(5)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([1,1,1], "botania:red_mystical_flower", false)
            scene.world.showSection([1,1,1], Facing.down)
            scene.idle(5)
            scene.world.setBlock([1,1,5], "botania:red_string_relay", false)
            scene.world.modifyBlock([1,1,5], rs => rs.with("facing", "north"), false)
            scene.world.showSection([1,1,5], Facing.down)
            scene.idle(5)
            scene.world.setBlock([5,1,1], "botania:red_string_relay", false)
            scene.world.modifyBlock([5,1,1], rs => rs.with("facing", "west"), false)
            scene.world.showSection([5,1,1], Facing.down)
            scene.idle(5)
            scene.world.setBlock([1,2,5], "botania:dreadthorn", false)
            scene.world.showSection([1,2,5], Facing.down)
            scene.idle(5)
            scene.world.setBlock([5,2,1], "botania:pollidisiac", false)
            scene.world.showSection([5,2,1], Facing.down)
            scene.text(150, "多个欺骗器可以连接到同一个目标,每个承载自己的花.这允许在单一位置叠加多个效果.", [1.5,1.5,1.5]).placeNearTarget();
            scene.idle(150)
            scene.markAsFinished()
        });




   e.create("botania:red_string_interceptor")
        .scene("red_string_interceptor", "Remote Trolling", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            redStringBasicsDisclaimer(scene);
            scene.world.setBlock([3,1,5], "botania:red_string_interceptor", false)
            scene.world.modifyBlock([3,1,5], (rs) => rs.with("facing", "north"), false)
            scene.text(100, "红线干涉器连接的是... '任何足够复杂的方块'.", [3.5,1.5,5.5]).placeNearTarget();
            scene.world.setBlock([3,1,1], "minecraft:furnace", false)
            var sec = scene.world.showIndependentSection([3,1,1,3,1,5], Facing.DOWN);
            scene.idle(110)
            scene.text(90, "实际上,它指的是那些可以与玩家进行交互的方块.", [3.5,1.5,5.5]).placeNearTarget();
            scene.idle(100)
            scene.addKeyframe()
            scene.idle(10)
            scene.world.setBlock([4,1,5], "minecraft:redstone_lamp", false)
            scene.world.showSection([4,1,5], Facing.down)
            scene.text(100, "每当目标方块被右键点击时,干涉器就会发出一个红石脉冲.", [3.5,1.5,5.5]).placeNearTarget();
            scene.showControls(100, [3.5,2.5,1.5], "down").rightClick()
            scene.idle(50)
            scene.world.modifyBlock([4,1,5], (l) => l.with("lit", "true"), false)
            scene.effects.indicateRedstone([4,1,5])
            scene.idle(5)
            scene.effects.indicateRedstone([4,1,5])
            scene.world.modifyBlock([4,1,5], (l) => l.with("lit", "false"), false)
            scene.idle(55)
            scene.showControls(150, [3.5,2.5,1.5], "down").withItem("create:deployer")
            scene.text(100, "这种交互不一定非得来自玩家.部署器也能触发它.", [3.5,1.5,1.5]).placeNearTarget();
            scene.idle(100)
            scene.markAsFinished()
        });



});

//This creates a small bit at the start of each red string block to tell players that the basics of red string are covered in another ponder
function redStringBasicsDisclaimer(scene){
    scene.idle(10)
    scene.showControls(190, [3.5,1.5,3.5], "down").withItem("botania:red_string");
    scene.text(90, "红线连接的基础知识在红线的思索条目中有介绍.", [3.5,1.5,3.5]).placeNearTarget();
    scene.idle(100)
    scene.text(80, "如果你还没看过,务必先去看看那个.", [3.5,1.5,3.5]).placeNearTarget();
    scene.idle(90)
    scene.addKeyframe()
    scene.idle(10)
}


// with that many duplicate lambdas we might as well have a function for it
function discard(entity) { entity.discard() }

//This is to condense the repeated blocks of particle spawning for the thermalily.
//Cooldown is a boolean. False makes the burn particles, true makes the cooldown "smoke"
function thermalilyParticles(scene, time, cooldown){
    //TODO: This is jank. figure out how to access the level object without spawning in an entity.
    var burst = scene.world.createEntity("botania:mana_burst", [0,0,0])
    var r = cooldown ? 0.1 : 0.7;
    var gb = cooldown ? 0.1 : 0.05;

    for(let i = 0; i<time; i++){
        scene.world.modifyEntity(burst, (b) => {
            b.getLevel().addParticle(WispParticleData.wisp(Math.random()/2,r,gb,gb,false),
            3.25 + (Math.random() * 0.2 - 0.1), 1.9 + (Math.random() * 0.2 - 0.1), 3.5 + (Math.random() * 0.2 - 0.1),
            0, Math.random()/40, 0)
        })
        scene.idle(1)
    }

    scene.world.modifyEntity(burst, discard)
}


//This function sets up a scene that illustrates the floral entropy mechanic
//the items parameter should be an array of the possible drops, ideally with the mush as the first one.
function floralEntropy(scene, flower, items, block){
    scene.addKeyframe()
    scene.idle(10)
    scene.world.setBlock([3,1,3], "botania:"+flower, false);
    scene.world.showSection([3,1,3], Facing.down);
    scene.text(75, "§c熵增终将降临.\n§r这些花无法承受永远产生魔力的压力.", [3,1.5,3]).placeNearTarget();
    scene.idle(80);
    scene.text(55, "在经过了足够长的时间,并且产生了足够多的魔力之后...", [3,1.5,3]).placeNearTarget();
    scene.idle(60)
    scene.addKeyframe()
    scene.text(15, "§c§kgibberishtextgobrrr\n§c§knoneedtotranslatethis\n§c§kitisjustforvisualflair", [3,1.5,3]).placeNearTarget();
    scene.world.setBlock([3,1,3], block, true);
    var itemEntities = []
    items.forEach((item) => {
        itemEntities.push(scene.world.createItemEntity([3.5, 1.5, 3.5], [(Math.random()-0.5)/3,(Math.random()/2),(Math.random()-0.5)/3], item))
    })
    scene.idle(20)
    scene.text(65, "它将会破碎成一堆烂泥和其他一些物品.", [3,1.5,3]).placeNearTarget();
    //Yeah, you can just do this to show an item without any controls. neat, huh
    scene.showControls(100, [3.5,2,3.5], "down")
                    .withItem(items[0]);
    scene.idle(70) 
    //Ngl, the timings around these keep feeling off. Adjust as needed.
    scene.text(65, "在花原来所在的位置也可能会留下一个方块.", [3,1.5,3]).placeNearTarget();
    scene.idle(70)
    scene.text(70, "你将会需要烂泥来推进流程.\n最好把花朵的生产自动化!", [3,1.5,3]).placeNearTarget();
    scene.idle(30)
    itemEntities.forEach((item) => {
        scene.world.modifyEntity(item, discard)
    })
}

// This function can be called to generate the sequence explaining linking flowers to spreaders.
// Pass it the scene object and the name of the flower you want to show up
function spreaderLinking(scene, flower){
    scene.text(65, "要使用产能花,必须将其连接到一个魔力发射器.", [5.5,1.5,3.5]).placeNearTarget();
    scene.world.setBlock([5,1,3], "botania:mana_spreader", false);
    scene.world.showSection([5,1,3], Facing.east);
    scene.idle(35);
    scene.world.setBlock([1,1,3], "botania:mana_pool", false);
    scene.world.showSection([1,1,3], Facing.down);
    scene.idle(35);
    scene.text(50, "要么把花放在一个现有的发射器附近...", [5.5,1.5,1.5]).placeNearTarget();
    scene.world.setBlock([5,1,1], "botania:"+flower, false);
    scene.world.showSection([5,1,1], Facing.down);
    scene.idle(55)
    scene.text(85, "...要么使用森林法杖手动连接它.", [5.5,1.5,1.5]).placeNearTarget();
    scene.idle(20)
    scene.showControls(35, [5.5,2,1.5], "down")
                    .rightClick()
                    .whileSneaking()
                    .withItem("botania:twig_wand");
    scene.overlay.showOutline(PonderPalette.WHITE, "airgap", [5,1,1], 40);                    
    scene.idle(35)
    scene.showControls(35, [5.5,2,3.5], "down")
                    .rightClick()
                    .withItem("botania:twig_wand");
    scene.overlay.showOutline(PonderPalette.WHITE, "airgap", [5,1,3], 40);                    
    scene.idle(35)
    //It's slightly offset because it looks nicer. Fiddle with it if needed
    //NOTE: this calls scene.idle, take that into account
    manaBurst(scene, [5.75, 0.55, 4.55], [2.75, 0.55, 4.55], 20, 1)
    scene.world.modifyBlockEntityNBT([1,1,3], true, (nbt) => {
        nbt.mana = 160;
    })

}

//Oh boy here we go.
//First off, look at the const at the top of this file, and add it if you don't have it in yours.
//Parameters in order. Scene object, start position x, y, z, end position x, y, z, time in ticks to get from start to end and size multiplier (optional)
function manaBurst(scene, start, end, time, size){
    //Calculate the travel distance in each of the 3 axis
    var dX = end[0]-start[0]
    var dY = end[1]-start[1]
    var dZ = end[2]-start[2]
    //And the step size
    dX = (dX/time)
    dY = (dY/time)
    dZ = (dZ/time)

    //Spawn a mana burst, position is irrelevant, it doesn't work.
    const burst = scene.world.createEntity("botania:mana_burst", [0,0,0], b => {
        //All of these are needed for the burst to show up. We set the starting position here.        
        b.load("{color: 2162464, Pos:["+start[0]+"d,"+start[1]+"d,"+start[2]+"d], startingMana: 160, mana: "+(160*size)+", shooterUUID: 0}")
    })
    //This is just for a bit of visual flair at the start of the burst
    for(let n = 0; n<5; n++){
        scene.world.modifyEntity(burst, (r) => {
            r.getLevel().addParticle(WispParticleData.wisp(0.25*size,0.125,1,0.125,false),r.getX(),r.getY(),r.getZ(), (Math.random()-0.5)/25,(Math.random()-0.5)/25,(Math.random()-0.5)/25)
        });
    }

    for(let i = 0; i<time; i++){
        scene.world.modifyEntity(burst, (r) => {
            //Spawn the missing central particle at the burst's location.
            r.getLevel().addParticle(WispParticleData.wisp(0.25*size,0.125,1,0.125,false),r.getX(),r.getY(),r.getZ(), 0,0,0)
            //Move the burst. This is jank. Just setting it to the value of a variable won't work.
            r.setX(r.getX()+dX)
            r.setY(r.getY()+dY)
            r.setZ(r.getZ()+dZ)
        });
        //Wait until the next tick
        scene.idle(1)
    }
    //I don't want to import the other particle. So just spawn a bunch of particles to indicate impact.
    for(let n = 0; n<10; n++){
        scene.world.modifyEntity(burst, (r) => {
            r.getLevel().addParticle(WispParticleData.wisp(0.15*size,0.125,1,0.125,false),r.getX(),r.getY(),r.getZ(), (Math.random()-0.5)/25,(Math.random()-0.5)/25,(Math.random()-0.5)/25)
        });
    }
    //Finally, discard the burst so that it doesn't linger.
    scene.world.modifyEntity(burst, discard)

}

// ======= CORPOREA STUFF =======

// since it'll be done a lot, might as well make functions

/**
 * Creates a corporea "spark" at the provided location
 * @param {PonderSceneBuilder} scene The scene builder to place the spark in
 * @param {Number} x The x coordinate to place the "spark" at
 * @param {Number} y The y coordinate to place the "spark" at
 * @param {Number} z The z coordinate to place the "spark" at
 * @param {Boolean} isMaster Whether the corporea spark is a "master" spark, determines what to display it as
 * @param {false|undefined} particle Whether to skip causing particles when creating the "spark", must be a literal `false`
 * @returns The element link for the created spark
 */
function createSparkAt(scene, x, y, z, isMaster, particle) {
    var block = (isMaster ? "minecraft:light_blue_glazed_terracotta" : "minecraft:pink_glazed_terracotta")
    if(particle !== false) {
        for(let i = 0; i < 5; i++) {
            scene.particles.simple(1, "cloud", [x, y, z]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(10);
        }
    }
    return scene.world.createEntity("minecraft:block_display", [x, y, z], (o) => {
        o.load(`{transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],scale:[0.5f,0.5f,0.5f],translation:[-0.25f,-0.25f,-0.25f]},block_state:{Name:"${block}"},Pos:[${x}d,${y}d,${z}d]}`)
    })
}

/**
 * Colors the spark at the provided location, the coordinates should match was passed into `createSparkAt`
 * @param {PonderSceneBuilder} scene The scene builder to place the spark in
 * @param {Number} x The x coordinate of the "spark" to color
 * @param {Number} y The y coordinate of the "spark" to color
 * @param {Number} z The z coordinate of the "spark" to color
 * @param {String} color The prefix for the color of wool to use as the color
 * @param {true|undefined} particle Whether to cause particles when coloring the "spark", must be a literal `true`
 * @returns The element link for the created color marker
 */
function colorSparkAt(scene, x, y, z, color, particle) {
    const block = `minecraft:${color}_wool`
    if(particle === true) {
        for(let i = 0; i < 5; i++) {
            scene.particles.simple(1, "cloud", [x+0.2, y+0.2, z-0.2]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(4);
        }
    }
    return scene.world.createEntity("minecraft:block_display", [x, y, z], (o) => {
        o.load(`{transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],scale:[0.25f,0.25f,0.25f],translation:[-0.125f,-0.125f,-0.125f]},block_state:{Name:"${block}"},Pos:[${x+0.2}d,${y+0.2}d,${z-0.2}d]}`)
    })
}

const frameDirRotations = {
    "up": [0.0, -90.0, 1],
    "down": [0.0, 90.0, 0],
    "west": [90.0, 0, 4],
    "east": [-90.0, 0, 5],
    "north": [180.0, 0.0, 2],
    "south": [0.0, 0.0, 3]
}
const frameDirOffsets = {
    "up": [0.5, 0.03125, 0.5],
    "down": [0.5, 0.96875, 0.5],
    "west": [0.96875, 0.5, 0.5],
    "east": [0.03125, 0.5, 0.5],
    "north": [0.5, 0.5, 0.96875],
    "south": [0.5, 0.5, 0.03125]
}

/**
 * Creates an item frame at the provided block location, with the specified orientation.
 * 
 * If you're e.g. placing an item frame on top of a block, provide the coordinates for one _above_ the block it will be placed on
 * @param {PonderSceneBuilder} scene The scene to place the item frame in
 * @param {Number} x The x coordinate of the block the frame will be placed _in_
 * @param {Number} y The y coordinate of the block the frame will be placed _in_
 * @param {Number} z The z coordinate of the block the frame will be placed _in_
 * @param {String} face The string representation of what way the frame will be facing
 * @param {String|undefined} item The resource location of the item to place in the frame, or `undefined` if no item
 * @param {Number} rotation The number of clockwise 45-degree rotations the item should have (gets modulo-ed by 8), is ignored if `item` is `undefined`
 * @param {true|undefined} particle Whether to cause particles when creating the item frame, must be a literal `true`
 * @returns The element link for the created item frame
 */
function itemFrame(scene, x, y, z, face, item, rotation, particle) {
    const rotations = frameDirRotations[face]
    const posOffsets = frameDirOffsets[face]
    var newX = x+posOffsets[0]
    var newY = y+posOffsets[1]
    var newZ = z+posOffsets[2]
    var tag = `{Rotation:[${rotations[0]}.0f,${rotations[1]}.0f],TileX:${x},TileY:${y},TileZ:${z},Facing:${rotations[2]}b`
    if(item) {
        rotation = (rotation || 0) % 8 // guarantee an actual value in range
        tag += `,Item:{id:"${item}",Count:1b},ItemRotation:${rotation}b` // only try to load the item if it's been passed a value
    }
    tag += "}"
    if(particle === true) {
        for(let i = 0; i < 5; i++) {
            scene.particles.simple(1, "cloud", [newX, newY, newZ]).density(5).motion([Math.random()/5-0.1, Math.random()/5-0.1, Math.random()/5-0.1]).lifetime(6);
        }
    }
    return scene.world.createEntity("minecraft:item_frame", [x, y, z], (o) => {
        o.load(tag)
    })
}
            
//------------------------------------------------------------------
