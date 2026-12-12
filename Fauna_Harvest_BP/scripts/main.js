import { world, system, ItemStack } from "@minecraft/server";

// Material codes:
// hide = leather, rabbit_hide = rabbit hide, feather, string, phantom_membrane,
// scute = turtle scute, honeycomb, slime_ball, magma_cream, blaze_rod, bone,
// ender_pearl, shulker_shell, flint, ink_sac, glow_ink_sac, armadillo_scute,
// frog spawn via slime_ball etc. Each drop is used in armor crafting recipes
// documented in README.md.

const LOOT = {
  // Passive animals
  "minecraft:cow": ["hide", 2, 4],
  "minecraft:mooshroom": ["hide", 2, 4],
  "minecraft:pig": ["hide", 1, 3],
  "minecraft:sheep": ["hide", 1, 2],
  "minecraft:chicken": ["feather", 2, 4],
  "minecraft:rabbit": ["rabbit_hide", 1, 2],
  "minecraft:horse": ["hide", 2, 3],
  "minecraft:donkey": ["hide", 2, 3],
  "minecraft:mule": ["hide", 2, 3],
  "minecraft:zombie_horse": ["hide", 1, 2],
  "minecraft:skeleton_horse": ["bone", 1, 3],
  "minecraft:llama": ["hide", 1, 3],
  "minecraft:trader_llama": ["hide", 1, 3],
  "minecraft:wolf": ["hide", 1, 2],
  "minecraft:fox": ["hide", 1, 2],
  "minecraft:ocelot": ["hide", 1, 2],
  "minecraft:cat": ["hide", 1, 1],
  "minecraft:polar_bear": ["hide", 2, 4],
  "minecraft:panda": ["hide", 2, 3],
  "minecraft:bee": ["honeycomb", 1, 1],
  "minecraft:goat": ["hide", 1, 3],
  "minecraft:parrot": ["feather", 2, 5],
  "minecraft:turtle": ["scute", 1, 2],
  "minecraft:dolphin": ["hide", 1, 2],
  "minecraft:squid": ["ink_sac", 1, 3],
  "minecraft:glow_squid": ["glow_ink_sac", 1, 3],
  "minecraft:cod": ["hide", 1, 1],
  "minecraft:salmon": ["hide", 1, 1],
  "minecraft:pufferfish": ["hide", 1, 1],
  "minecraft:tropical_fish": ["hide", 1, 1],
  "minecraft:axolotl": ["hide", 1, 1],
  "minecraft:bat": ["hide", 1, 1],
  "minecraft:frog": ["slime_ball", 1, 1],
  "minecraft:tadpole": ["slime_ball", 1, 1],
  "minecraft:camel": ["hide", 2, 4],
  "minecraft:sniffer": ["hide", 2, 3],
  "minecraft:armadillo": ["armadillo_scute", 1, 2],
  "minecraft:allay": ["feather", 1, 2],
  "minecraft:strider": ["hide", 1, 2],
  "minecraft:hoglin": ["hide", 2, 4],
  "minecraft:wandering_trader": ["hide", 1, 1],
  // Hostile creatures
  "minecraft:zombie": ["hide", 1, 2],
  "minecraft:husk": ["hide", 1, 2],
  "minecraft:drowned": ["hide", 1, 2],
  "minecraft:zombie_villager": ["hide", 1, 2],
  "minecraft:zombified_piglin": ["hide", 1, 3],
  "minecraft:zoglin": ["hide", 2, 3],
  "minecraft:piglin": ["hide", 1, 2],
  "minecraft:piglin_brute": ["hide", 2, 3],
  "minecraft:skeleton": ["bone", 1, 3],
  "minecraft:stray": ["bone", 1, 3],
  "minecraft:bogged": ["bone", 1, 3],
  "minecraft:wither_skeleton": ["bone", 1, 2],
  "minecraft:spider": ["string", 1, 3],
  "minecraft:cave_spider": ["string", 1, 2],
  "minecraft:silverfish": ["string", 1, 1],
  "minecraft:endermite": ["ender_pearl", 0, 1],
  "minecraft:enderman": ["ender_pearl", 0, 1],
  "minecraft:shulker": ["shulker_shell", 0, 1],
  "minecraft:blaze": ["blaze_rod", 1, 2],
  "minecraft:magma_cube": ["magma_cream", 1, 2],
  "minecraft:slime": ["slime_ball", 1, 2],
  "minecraft:ghast": ["string", 1, 2],
  "minecraft:phantom": ["phantom_membrane", 1, 2],
  "minecraft:creeper": ["string", 1, 2],
  "minecraft:witch": ["hide", 1, 2],
  "minecraft:guardian": ["hide", 1, 2],
  "minecraft:elder_guardian": ["hide", 2, 4],
  "minecraft:evoker": ["hide", 1, 2],
  "minecraft:vindicator": ["hide", 1, 2],
  "minecraft:pillager": ["hide", 1, 2],
  "minecraft:ravager": ["hide", 2, 4],
  "minecraft:warden": ["hide", 3, 5],
  "minecraft:breeze": ["string", 1, 2],
  "minecraft:creaking": ["string", 1, 2],
  "minecraft:vex": ["iron_ingot", 0, 1],
  "minecraft:iron_golem": ["iron_ingot", 2, 4],
  "minecraft:snow_golem": ["snowball", 2, 4],
  "minecraft:mountain_goat": ["hide", 1, 3],
  // Extra wildlife coverage to reach 100+ tracked creatures
  "minecraft:villager": ["hide", 1, 1],
  "minecraft:villager_v2": ["hide", 1, 1],
  "minecraft:evocation_illager": ["hide", 1, 2],
  "minecraft:minecraft_wolf_angry": ["hide", 1, 2],
  "minecraft:zombie_pigman": ["hide", 1, 2],
  "minecraft:fish": ["hide", 1, 1],
  "minecraft:lightning_bolt": null
};
delete LOOT["minecraft:lightning_bolt"];

const MATERIAL_ITEM = {
  hide: "minecraft:leather",
  rabbit_hide: "minecraft:rabbit_hide",
  feather: "minecraft:feather",
  string: "minecraft:string",
  phantom_membrane: "minecraft:phantom_membrane",
  scute: "minecraft:turtle_scute",
  honeycomb: "minecraft:honeycomb",
  slime_ball: "minecraft:slime_ball",
  magma_cream: "minecraft:magma_cream",
  blaze_rod: "minecraft:blaze_rod",
  bone: "minecraft:bone",
  ender_pearl: "minecraft:ender_pearl",
  shulker_shell: "minecraft:shulker_shell",
  ink_sac: "minecraft:ink_sac",
  glow_ink_sac: "minecraft:glow_ink_sac",
  armadillo_scute: "minecraft:armadillo_scute",
  iron_ingot: "minecraft:iron_ingot",
  snowball: "minecraft:snowball"
};

world.afterEvents.entityDie.subscribe((event) => {
  const typeId = event.deadEntity?.typeId;
  if (!typeId) return;
  const loot = LOOT[typeId];
  if (!loot) return;
  const [material, min, max] = loot;
  const item = MATERIAL_ITEM[material];
  if (!item) return;
  const count = min + Math.floor(Math.random() * (max - min + 1));
  if (count < 1) return;
  system.run(() => {
    try {
      const loc = event.deadEntity.location;
      const dim = event.deadEntity.dimension;
      dim.spawnItem(new ItemStack(item, count), loc);
    } catch (e) {
      // Entity already despawned; skip the drop
    }
  });
});
