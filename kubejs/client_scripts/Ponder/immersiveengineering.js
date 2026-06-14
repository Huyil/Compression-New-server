Ponder.tags((e) => {
    e.createTag("compression:immersiveengineering", "immersiveengineering:manual", "Immersive Engineering", "The factory must grow.", [
        "immersiveengineering:hammer"
    ])
});
Ponder.registry((e) => {
    e.create("immersiveengineering:hammer")
        .scene("ie_hammah", "HAMMAH!", "kubejs:ie_base_5x5", (scene,util) => {
            scene.configureBasePlate(0,0,5);
            scene.showBasePlate();
            scene.idle(10);
            scene.text(60, "工程师锤是使用沉浸工程时最重要的工具之一,", [2.5,1,2.5]);
            var hammers = [];
            hammers.push(scene.world.createItemEntity([2.5,1,2.5], [0,0.4,0], "immersiveengineering:hammer"))
            for(let i = 0; i<20;i++){
                var hammer = scene.world.createItemEntity([2.5,1,2.5], [
                    (Math.random()/3)-0.16,
                    (Math.random())/2,
                    (Math.random()/3)-0.16
                ], "immersiveengineering:hammer");
                scene.world.modifyEntity(hammer, (e) => {e.noPhysics = true});
                hammers.push(hammer);
                scene.idle(2)
            }
            scene.idle(10);
            
            hammers.forEach((hammer) => {
                scene.world.modifyEntity(hammer, (e) => {e.discard()});
                scene.idle(1)
            })
            
            scene.idle(15);
            scene.addKeyframe();

            scene.world.setBlock([2,1,2], "minecraft:piston", false);
            scene.world.modifyBlock([2,1,2], (p) => p.with("facing", "north"), false)
            scene.world.showSection([2,1,2], Facing.DOWN);
            scene.idle(20);
            scene.showControls(120, [2.5, 2.5, 2.5], "down")
                    .rightClick()
                    .withItem("immersiveengineering:hammer");
            scene.text(50, "这把锤子可以用来旋转很多种方块.", [2.5,1,2.5]);

            scene.idle(60);
            let piston = scene.world.makeSectionIndependent([2,1,2]);
            for(let i=1;i<=4;i++){
                scene.world.rotateSection(piston, 0, 90, 0, 1)
                scene.idle(15);
            }
            scene.world.hideIndependentSection(piston, Facing.UP)
            scene.idle(20)
            scene.addKeyframe();

            scene.idle(5);
            scene.world.setBlock([2,1,2], "immersiveengineering:capacitor_lv", false);
            scene.world.showSection([2,1,2], Facing.DOWN);
            scene.idle(10);
            scene.showControls(140, [2.5, 2.5, 2.5], "down")
                    .rightClick()
                    .withItem("immersiveengineering:hammer");
            scene.text(60, "锤子还可以用来配置某些方块.", [2.5,1,2.5]);
            scene.idle(60);
            scene.text(80, "例如,右键点击蓄电器的某个面,可以设置该面是输入、输出,还是都不是.", [2.5,1,2.5]);
            scene.text(80, "提示:潜行右键点击会设置相反的面,如果支持的话!");
            scene.idle(20);
            scene.world.modifyBlockEntityNBT([2,1,2], true, (nbt) => {
                nbt.sideConfig_1 = 2;
            })
            scene.idle(20)
            scene.world.modifyBlockEntityNBT([2,1,2], true, (nbt) => {
                nbt.sideConfig_1 = 0;
            })
            scene.idle(20)
            scene.world.modifyBlockEntityNBT([2,1,2], true, (nbt) => {
                nbt.sideConfig_1 = 1;
            })
            scene.idle(20)


            scene.markAsFinished();
        })
        .scene("ie_multiblock_assembly", "Assembling Immersive Engineering Multiblocks", "kubejs:arc_furnace_ponder", (scene, util) => {
            scene.showBasePlate();
            scene.text(60, "锤子用于组装沉浸工程的多方块结构.");
            scene.idle(50)
            scene.scaleSceneView(0.7);
            scene.idle(10);
            scene.text(80, "首先,建造多方块结构.按照工程师手册中的说明进行,或使用多方块投影仪.", [4,1,2]);
            for(var i = 1; i<=5 ; i++){
                scene.world.showSection([2,i,2, 6,i,6], Facing.DOWN);
                scene.idle(15);
            }
            scene.idle(20);
            scene.addKeyframe();
            scene.idle(5);
            scene.text(60, "多方块结构建成后,用锤子右键点击正确的方块.", [4.5,1.5,2.5]);
            scene.showControls(130, [4.5, 2, 2.5], "down")
                    .rightClick()
                    .withItem("immersiveengineering:hammer");
            scene.idle(70)
            scene.overlay.showOutline(PonderPalette.RED, "airgap", [4,1,2], 80);
            scene.text(60, "手册中会高亮显示正确的方块.", [4.5,1.5,2.5]);
            var arc = scene.world.showIndependentSection([2,9,2, 6,13,6], Facing.DOWN);
            scene.world.moveSection(arc, [0,100,0], 0);
            scene.idle(40);
            scene.world.setBlocks([2,1,2, 6,5,6], "minecraft:air", false);          
            scene.world.moveSection(arc, [0,-108,0], 0);
            scene.idle(20);
            scene.text(60, "如果多方块结构建造错误,则不会发生任何事.");
            scene.markAsFinished();
        })
})
