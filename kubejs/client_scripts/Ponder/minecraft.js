Ponder.tags((e) => {
	e.createTag("compression:minecraft", "minecraft:crafting_table", "Minecraft Basics.", "The Basics of Basics!", [
		"minecraft:cobblestone",
		"minecraft:glass",
		"minecraft:oak_log",
		"minecraft:stone",
		"minecraft:basalt",
		"minecraft:respawn_anchor",
	]);
});
//------------------------------------------------------------------
Ponder.registry((e) => {
//------------------------------------------------------------------
    //Jay's Silly Ponders
    //Glass
        e.create("minecraft:glass").scene("Glass", "Blasted Sand", (scene, util) => {
            scene.showBasePlate();
            scene.idle(5);
            scene.world.setBlock([2,1,2], "minecraft:glass", false);
            scene.world.showSection([2,1,2], Facing.down);
            scene.idle(10);
            scene.text(80, "你可以透过这个看到…", [2.5,1,2.5]);
            scene.idle(20);
        });
    //Logs
        e.create("minecraft:oak_log").scene("Logs", "What did you expect?", (scene, util) => {
            scene.showBasePlate();
            scene.idle(5);
            scene.world.setBlock([2,1,2], "minecraft:oak_log", false);
            scene.world.showSection([2,1,2], Facing.down);
            scene.idle(10);
            scene.text(40, "你为什么要思考这个？", [2.5,1,2.5]);
            scene.idle(50);
            scene.text(40, "原木来自树木…", [2.5,1,2.5]);
            scene.idle(40);
        });
//------------------------------------------------------------------
	//Cobblestone
    e.create("minecraft:cobblestone") //creates scene for the item
        .scene("Cobblestone_Generator", "I want more cobble!", "kubejs:botania_7x7",(scene, util) => {
            scene.showBasePlate();
            scene.idle(20);
            scene.text(80, "收集了一些材料后,你或许会想制作一个圆石生成器.");
        	scene.idle(70);
        	scene.addKeyframe();
        	//first layer of the cobble gen-----------------------------------
            scene.world.setBlock([3,1,2], "botania:mana_glass", false);
            scene.world.showSection([3,1,2], Facing.down);
        	scene.world.setBlock([4,1,3], "botania:mana_glass", false);
        	scene.world.showSection([4,1,3], Facing.down);
        	scene.world.setBlock([3,1,4], "botania:mana_glass", false);
        	scene.world.showSection([3,1,4], Facing.down);
        	scene.world.setBlock([2,1,3], "botania:mana_glass", false);
        	scene.world.showSection([2,1,3], Facing.down);
        	scene.world.setBlock([1,1,3], "botania:mana_glass", false);
        	scene.world.showSection([1,1,3], Facing.down);
        	scene.idle(10);
        	//second layer and i already want to fucking die
        	scene.world.setBlock([5,2,3], "botania:mana_glass", false);
        	scene.world.showSection([5,2,3], Facing.down);
        	scene.world.setBlock([4,2,2], "botania:mana_glass", false);
        	scene.world.showSection([4,2,2], Facing.down);
        	scene.world.setBlock([4,2,4], "botania:mana_glass", false);
        	scene.world.showSection([4,2,4], Facing.down);
        	scene.world.setBlock([3,2,2], "botania:mana_glass", false);
        	scene.world.showSection([3,2,2], Facing.down);
        	scene.world.setBlock([1,2,2], "botania:mana_glass", false);
        	scene.world.showSection([1,2,2], Facing.down);
        	scene.world.setBlock([3,2,4], "botania:mana_glass", false);
        	scene.world.showSection([3,2,4], Facing.down);
        	scene.world.setBlock([1,2,4], "botania:mana_glass", false);
        	scene.world.showSection([1,2,4], Facing.down);
        	scene.world.setBlock([0,2,3], "botania:mana_glass", false);
        	scene.world.showSection([0,2,3], Facing.down);
        	scene.idle(10);
        	//how do i make liquid "flow" in fucking ponders
        	scene.showControls(30, [4.5,3,3.5], "down")
                .rightClick()
        		.withItem("water_bucket")
        	scene.world.showSection([3,2,3], Facing.down);
        	scene.world.showSection([3,1,3], Facing.down);
        	scene.idle(20);
        	scene.world.setBlock([4,2,3], "minecraft:water", false);
        	scene.world.showSection([4,2,3], Facing.down);
        	scene.idle(20);
        	scene.idle(5);
        	//here comes the flowing water
        	scene.world.setBlock([3,2,3], "minecraft:water", false);
        	scene.world.modifyBlock([3,2,3], (water) => water.with("level", "3"), false)
        	scene.idle(5);
        	//the other water
        	scene.world.setBlock([3,1,3], "minecraft:water", false);
        	scene.idle(10);
        	//and here comes the lava
        	scene.showControls(30, [1.5,3,3.5], "down")
                .rightClick()
        		.withItem("lava_bucket")
        	scene.world.showSection([2,2,3], Facing.down);
        	scene.idle(20);
        	scene.world.setBlock([1,2,3], "minecraft:lava", false);
        	scene.world.showSection([1,2,3], Facing.down);
        	scene.idle(40);
        	//AH FUCK ME I NOW I GOTTA MAKE SMOKE PARTICLES FOR THE COBBLE GENERATOR AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
        	scene.world.setBlock([2,2,3], "minecraft:cobblestone", true);
        	for(let i = 0; i<5;i++){
        		scene.particles.simple(2, "large_smoke", [Math.random()+2,3,Math.random()+3]).density(1);  //first variable is how long it goes for
        	}
        	scene.idle(40);
        	scene.addKeyframe();
        	scene.text(80, "圆石生成器通过让流动的熔岩无限接触水,从而生成圆石.");
        	scene.idle(90);
        	scene.text(50, "如果你破坏生成的圆石…", [2.5,2.5,3.5]);
        	scene.idle(60);
        	scene.world.setBlock([2,2,3], "minecraft:air", true);
        	scene.idle(30);
        	scene.world.setBlock([2,2,3], "minecraft:cobblestone", true);
        	for(let i = 0; i<5;i++){
        		scene.particles.simple(2, "large_smoke", [Math.random()+2,3,Math.random()+3]).density(1);  //first variable is how long it goes for
        	}
        	scene.idle(10);
        	scene.text(60, "…另一块圆石会取而代之.", [2.5,2.5,3.5]);
        	scene.idle(70);
        	scene.addKeyframe();
        	scene.text(80, "限制水流使其不触及熔岩源很重要.", [3.5,1.5,3.5]);
        	scene.idle(90);
        	scene.text(80, "如果不小心,熔岩会变成黑曜石,从而毁掉你的圆石生成器.", [1.5,2.5,3.5]);
        	scene.idle(90);
        	scene.addKeyframe();
        	scene.text(80, "这个过程很简单,但徒手挖掘圆石会变得非常单调…");
        	scene.idle(90);
        	scene.text(80, "你或许想找到一个更有§c创造性§r的解决方案…");
        	scene.idle(30);
        });
	//Stone-------------------------------------------------------------------------------------
	e.create("minecraft:stone")
        .scene("stone_generator", "A Stone Generator?", "kubejs:botania_7x7",(scene, util) => {
            scene.showBasePlate();
            scene.idle(20);
            scene.text(70, "虽然更复杂,但你也可以建造一个石头生成器.");
            scene.idle(80);
    		scene.addKeyframe();
			//first layer of the gen----------------------------
			scene.world.setBlock([3,1,2], "botania:mana_glass", false);
			scene.world.showSection([3,1,2], Facing.down);
			scene.world.setBlock([4,1,3], "botania:mana_glass", false);
			scene.world.showSection([4,1,3], Facing.down);
			scene.world.setBlock([3,1,4], "botania:mana_glass", false);
			scene.world.showSection([3,1,4], Facing.down);
			scene.world.setBlock([2,1,3], "botania:mana_glass", false);
			scene.world.showSection([2,1,3], Facing.down);
			scene.idle(10);
			//second layer of the gen---------------------------
			scene.world.setBlock([5,2,3], "botania:mana_glass", false);
			scene.world.showSection([5,2,3], Facing.down);
			scene.world.setBlock([4,2,2], "botania:mana_glass", false);
			scene.world.showSection([4,2,2], Facing.down);
			scene.world.setBlock([4,2,4], "botania:mana_glass", false);
			scene.world.showSection([4,2,4], Facing.down);
			scene.idle(10);
			//third layer of the gen lmao it's a copy paste from layer 1
			scene.world.setBlock([3,3,2], "botania:mana_glass", false);
			scene.world.showSection([3,3,2], Facing.down);
			scene.world.setBlock([4,3,3], "botania:mana_glass", false);
			scene.world.showSection([4,3,3], Facing.down);
			scene.world.setBlock([3,3,4], "botania:mana_glass", false);
			scene.world.showSection([3,3,4], Facing.down);
			scene.world.setBlock([2,3,3], "botania:mana_glass", false);
			scene.world.showSection([2,3,3], Facing.down);
			scene.idle(10);
			//time to ADD WATER AGAIN YIPEEEEEEE
			scene.showControls(30, [4.5,3,3.5], "down")
                .rightClick()
				.withItem("water_bucket")
			scene.world.showSection([3,2,3], Facing.down);
			scene.world.showSection([3,1,3], Facing.down);
			scene.idle(20);
			scene.world.setBlock([4,2,3], "minecraft:water", false);
			scene.world.showSection([4,2,3], Facing.down);
			scene.idle(20);
			scene.idle(5);
			//water flow part 1
			scene.world.setBlock([3,2,3], "minecraft:water", false);
			scene.world.modifyBlock([3,2,3], (water) => water.with("level", "2"), false)
			scene.idle(5);
			//water flow part 2
			scene.world.setBlock([3,1,3], "minecraft:water", false);
			scene.idle(10);
			//lava time
			scene.showControls(30, [3.5,4,3.5], "down")
                .rightClick()
				.withItem("lava_bucket")
			scene.idle(20);
			scene.world.setBlock([3,3,3], "minecraft:lava", false);
			scene.world.showSection([3,3,3], Facing.down);
			scene.idle(40);
			//stone.
			scene.world.setBlock([3,2,3], "minecraft:stone", true);
			for(let i = 0; i<5;i++){
				scene.particles.simple(2, "large_smoke", [Math.random()+3,3,Math.random()+3]).density(1);  //first variable is how long it goes for
			}
			scene.idle(5);
			scene.world.setBlock([3,1,3], "minecraft:air", true);
			scene.idle(20);
			scene.addKeyframe();
			//time to explain to these normies how this one works
			scene.text(60, "圆石生成器的工作原理是让熔岩在水旁边流动…");
    		scene.idle(70);
			scene.world.setBlock([3,2,3], "minecraft:air", true);
			scene.idle(5);
			scene.world.setBlock([3,2,3], "minecraft:water", false);
			scene.world.modifyBlock([3,2,3], (water) => water.with("level", "2"), false)
			scene.idle(5);
			scene.world.setBlock([3,1,3], "minecraft:water", false);
			scene.idle(10);
			scene.text(80, "石头生成器的工作原理是让熔岩在水上方流过.", [3.5,2.5,3.5]);
			scene.idle(60);
			scene.world.setBlock([3,2,3], "minecraft:stone", true);
			for(let i = 0; i<5;i++){
				scene.particles.simple(2, "large_smoke", [Math.random()+3,3,Math.random()+3]).density(1);  //first variable is how long it goes for
			}
			scene.idle(5);
			scene.world.setBlock([3,1,3], "minecraft:air", true);
			scene.idle(45);
			scene.addKeyframe();
			scene.text(80, "另外需要注意的是,熔岩一旦放置,不会在必要时才流动.它总是尽可能地流动.");
			scene.idle(90);
			scene.text(60, "这被称为\"Global Timer\".");
			scene.idle(70);
			scene.text(60, "\"Why is this important?\" you may ask.");
			scene.idle(70);
			scene.text(80, "如果你在不正确的时间破坏石头…");
			scene.idle(60);
			scene.world.setBlock([3,2,3], "minecraft:air", true);
			scene.idle(30);
			scene.world.setBlock([3,2,3], "minecraft:lava", false);
			scene.world.modifyBlock([3,2,3], (lava) => lava.with("level", "1"), false)
			scene.text(60, "…熔岩会在水流之前流动…", [3.5,2.5,3.5]);
			scene.idle(70);
			scene.world.setBlock([3,2,3], "minecraft:cobblestone", true);
			for(let i = 0; i<5;i++){
				scene.particles.simple(2, "large_smoke", [Math.random()+3,3,Math.random()+3]).density(1);  //first variable is how long it goes for
			}
			scene.idle(20);
			scene.text(80, "…结果会生成圆石而非石头.");
			scene.idle(100);
			scene.text(80, "哦,而且开采石头的速度比圆石快.\n§c请牢记这一点.§r");
			scene.idle(70);
			scene.markAsFinished();
        });
	//Basalt-------------------------------------------------------
    e.create("minecraft:basalt")
		.scene("basalt_generator", "Wait, you can make basalt?", "kubejs:botania_7x7",(scene, util) => {
			scene.showBasePlate();
			scene.idle(20);
			scene.text(70, "原版Minecraft的另一个巧妙功能是玄武岩生成器!");
			scene.idle(80);
			scene.addKeyframe();
			//alright ramblers lets get rambling--------------------
			scene.world.setBlock([3,1,3], "minecraft:soul_soil", false);
			scene.world.showSection([3,1,3], Facing.down);
			scene.world.setBlock([4,1,3], "botania:mana_glass", false);
			scene.world.showSection([4,1,3], Facing.down);
			scene.idle(10);
			scene.world.setBlock([4,2,2], "botania:mana_glass", false);
			scene.world.showSection([4,2,2], Facing.down);
			scene.world.setBlock([4,2,4], "botania:mana_glass", false);
			scene.world.showSection([4,2,4], Facing.down);
			scene.world.setBlock([5,2,3], "botania:mana_glass", false);
			scene.world.showSection([5,2,3], Facing.down);
    		scene.idle(10);
			scene.world.setBlock([2,2,3], "minecraft:blue_ice", false);
			scene.world.showSection([2,2,3], Facing.down);
			scene.idle(20);
			scene.showControls(30, [4.5,3,3.5], "down")
                .rightClick()
				.withItem("lava_bucket")
			scene.idle(20);
			scene.world.showSection([3,2,3], Facing.down);
			scene.world.setBlock([4,2,3], "minecraft:lava", false);
			scene.world.showSection([4,2,3], Facing.down);
			scene.idle(40);
			scene.world.setBlock([3,2,3], "minecraft:basalt", false);
			for(let i = 0; i<5;i++){
				scene.particles.simple(2, "large_smoke", [Math.random()+3,3,Math.random()+3]).density(1);  //first variable is how long it goes for
			}
			scene.idle(20);
			scene.addKeyframe();
			scene.text(60, "这个生成器在特定条件下工作:");
			scene.idle(70);
			scene.world.setBlock([3,2,3], "minecraft:air", true);
			scene.idle(30);
			scene.world.setBlock([3,2,3], "minecraft:lava", false);
			scene.world.modifyBlock([3,2,3], (lava) => lava.with("level", "1"), false)
			scene.idle(20);
			scene.text(60, "条件1:熔岩下方必须有灵魂土.", [3.5,1,3.5]);
			scene.idle(70);
			scene.text(60, "条件2:蓝冰必须与熔岩相邻.", [2.5,2,3.5]);
			scene.idle(70);
			scene.text(60, "如果两个条件都满足…");
			scene.idle(70);
			scene.world.setBlock([3,2,3], "minecraft:basalt", false);
			for(let i = 0; i<5;i++){
				scene.particles.simple(2, "large_smoke", [Math.random()+3,3,Math.random()+3]).density(1);  //first variable is how long it goes for
			}
			scene.idle(20);
			scene.text(60, "…玄武岩就会生成!", [3.5,2,3.5]);
			scene.idle(50);
			scene.markAsFinished();
        });
    //Respawn Anchor--------------------------------------------------
    e.create("minecraft:respawn_anchor")
		.scene("respawn_anchor", "What are beds for anyway?", "kubejs:botania_7x7", (scene, util) => {
            scene.showBasePlate();
            scene.idle(5);
            scene.world.setBlock([3,1,3], "minecraft:respawn_anchor", false);
            scene.world.showSection([3,1,3], Facing.down);
            scene.idle(10);
            scene.text(70, "这是重生锚.它可以让你设置重生点.", [3.5,2,3.5]);
            scene.idle(80);
			scene.text(70, "要使用它,只需手持荧石方块右键点击它.");
			scene.idle(30);
			scene.showControls(20, [3.5,2,3.5], "down")
                .rightClick()
				.withItem("glowstone")
			scene.idle(30);
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "1"), false)
			for(let i = 0; i<8;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.addKeyframe();
			scene.text(70, "它总共能储存4次充能,即需要4个荧石方块.");
			for(let i = 0; i<20;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.showControls(80, [3.5,2,3.5], "down")
                .rightClick()
				.withItem("glowstone")
			for(let i = 0; i<4;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "2"), false)
			for(let i = 0; i<4;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "3"), false)
			for(let i = 0; i<4;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "4"), false)
			for(let i = 0; i<4;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.addKeyframe();
			scene.text(70, "重生时,重生锚会消耗一次充能.");
			for(let i = 0; i<16;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "3"), false)
			scene.text(70, "你可以在这个圆圈中看到剩余充能次数.", [3.5,1.7,3]);
			for(let i = 0; i<16;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.addKeyframe();
			scene.text(70, "你可以通过朝向重生锚的发射器自动添加荧石.")
			for(let i = 0; i<10;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.setBlock([3,1,4], "minecraft:dispenser", false);
            scene.world.showSection([3,1,4], Facing.down);
			for(let i = 0; i<4;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "4"), false)
			for(let i = 0; i<6;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.text(70, "你可以使用比较器来计算锚还有多少次使用次数…")
			for(let i = 0; i<10;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.setBlock([3,1,2], "minecraft:comparator", false);
			scene.world.modifyBlock([3,1,2], (c) => c.with("facing", "south"), false)
            scene.world.showSection([3,1,2], Facing.down);
			for(let i = 0; i<2;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,2], (c) => c.with("powered", "true"), false)
			for(let i = 0; i<4;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.text(70, "…或者你可以使用侦测器,在你重生时发出脉冲信号.")
			for(let i = 0; i<10;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.setBlock([4,1,3], "minecraft:observer", false);
			scene.world.modifyBlock([4,1,3], (c) => c.with("facing", "west"), false)
			scene.world.showSection([4,1,3], Facing.down);
			for(let i = 0; i<5;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.setBlock([5,1,3], "minecraft:redstone_lamp", false);
			scene.world.showSection([5,1,3], Facing.down);
			for(let i = 0; i<5;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([3,1,3], (anchor) => anchor.with("charges", "3"), false)
			scene.world.modifyBlock([5,1,3], (lamp) => lamp.with("lit", "true"), false)
			for(let i = 0; i<1;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.world.modifyBlock([5,1,3], (lamp) => lamp.with("lit", "false"), false)
			for(let i = 0; i<10;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.text(70, "哦,别担心床的问题.§c相信我.§r");
			for(let i = 0; i<12;i++){
				scene.particles.simple(1, "reverse_portal", [Math.random()+3,2,Math.random()+3]).density(1).motion([0, 0.05, 0]);
				scene.idle(5);
			}
			scene.markAsFinished();
        });
});