# Fauna Harvest — Animal Armor Drops Add-on for Minecraft Bedrock

Fauna Harvest is a Minecraft Bedrock Edition add-on in which more than 100 creatures drop crafting materials that can be used to craft armor sets. Whenever a tracked animal or hostile creature dies, it drops a random amount of a material such as leather (hide), rabbit hide, feathers, string, bones, turtle scutes, armadillo scutes, phantom membranes, slime balls, magma cream, honeycomb, ink sacs or more. These vanilla materials feed into included crafting recipes for a reinforced leather armor set (helmet, chestplate, leggings, boots) and a scute shell helmet, giving animal hunting a real purpose: gearing up.

## Features

- Script-driven loot: a behavior pack script listens for entity deaths and spawns the matching material at the creature's location.
- Over 100 tracked creature types, including cows, pigs, sheep, horses, llamas, wolves, foxes, turtles, armadillos, bees, frogs, fish, dolphins, zombies, skeletons, spiders, slimes, blazes, endermen, ravagers, wardens and many more.
- Balanced random drop amounts (for example, cows drop 2–4 leather, spiders drop 1–3 string).
- Six new crafting recipes: reinforced leather helmet, chestplate, leggings and boots (leather + string) and a scute shell helmet (turtle scutes + leather).
- Uses only vanilla items, so no custom textures are required to play.
- Works as a standard behavior pack + resource pack pair, compatible with modern Bedrock versions (min engine 1.26.40, script API @minecraft/server 2.9.0).

## Install

1. Obtain the two pack folders, `Fauna_Harvest_BP` (behavior pack) and `Fauna_Harvest_RP` (resource pack), or a packaged `.mcaddon` containing both.
2. On a device with Minecraft Bedrock Edition, open the `.mcaddon` file (double-click on Windows, tap on mobile) — both packs import automatically. If you only have the folders, copy them into your `development_behavior_packs` and `development_resource_packs` folders instead.
3. Create or edit a world, go to the Behavior Packs section and activate "Fauna Harvest", then go to Resource Packs and activate "Fauna Harvest Resources".
4. Start the world. No further configuration is needed.

## Use

1. Enter your world and hunt or fight any tracked creature, such as a cow, sheep, spider, turtle or skeleton.
2. When the creature dies, it drops its material on the ground — walk over it to collect (cows give leather, chickens give feathers, spiders give string, turtles give turtle scutes, and so on).
3. Craft armor at a crafting table:
   - Reinforced leather helmet: leather in an "L L / LLL"-style helmet shape with string reinforcing (pattern: string-leather-string on top row, leather on the sides below).
   - Reinforced leather chestplate: leather in the chestplate shape with a string in the center of the middle row.
   - Reinforced leather leggings: leather in the leggings shape with a string in the center of the top row.
   - Reinforced boots: leather on the outer spots of the top row and string on the outer spots of the bottom row.
   - Scute shell helmet: a row of turtle scutes, a row with scutes at the sides, and a row of leather.
4. Equip the crafted armor as usual and keep farming creatures to repair your supply of materials.

## Notes

- All drops are vanilla items; no custom PNG textures are included, so the resource pack only supplies pack metadata.
- Recipes use standard `crafting_table` shaped recipes with format version 1.20.10.
- Drops fire from the `entityDie` event, so they work in survival gameplay in any dimension.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/b12fe9f6-3c13-47d2-b2bc-863fb9820a02?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=b12fe9f6-3c13-47d2-b2bc-863fb9820a02
