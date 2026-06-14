// Replaces VillagerConfig's wandering trader trades.
// Strips vanilla biome-resource trades; the trader now only accepts
// NyagiBytes scrap in exchange for industrial goods.
// Mirrors: config/paxi/datapacks/compression/data/minecraft/trades/wanderingtrader.json

// ===== Debug toggle =====
// TEST_MODE=true  → every trader shows all 9 trades (no random selection), for verification
// TEST_MODE=false → production, random selection per num_to_select
const TEST_MODE = false
// ========================

// Build a MerchantOffer NBT entry.
// 1.20.1 item NBT uses {id, Count: byte}.
function makeOffer(buyId, buyCount, sellId, sellCount, buyBId, buyBCount) {
    const offer = {
        buy: Item.of(buyId, buyCount).toNBT(),
        sell: Item.of(sellId, sellCount).toNBT(),
        buyB: Item.of('minecraft:air', 0).toNBT(),
        maxUses: NBT.i(5),
        uses: NBT.i(0),
        rewardExp: NBT.b(1),
        xp: NBT.i(1),
        priceMultiplier: NBT.f(0.0),
        specialPrice: NBT.i(0),
        demand: NBT.i(0)
    }
    if (buyBId) {
        offer.buyB = Item.of(buyBId, buyBCount).toNBT()
    }
    return offer
}

// Trade groups: [num_to_select, [trades]]
// num_to_select = how many random picks from this group appear on the trader
// Single-input trade:  [buyId, buyCount, sellId, sellCount]
// Two-input trade:     [buyId, buyCount, sellId, sellCount, buyBId, buyBCount]
const TRADE_GROUPS = [
    // Group 1: electronic scrap → IE circuits
    [1, [
        ['nyagibits_bytes:scrap_electronic', 64, 'immersiveengineering:circuit_board', 12],
        ['nyagibits_bytes:scrap_electronic', 64, 'immersiveengineering:connector_lv', 12]
    ]],
    // Group 2: metal scrap → IE steel plate / steel mix
    [1, [
        ['nyagibits_bytes:scrap_metal', 64, 'immersiveengineering:plate_steel', 64],
        ['nyagibits_bytes:scrap_metal', 64, 'nyagibits_bytes:mix_steel_1080', 5, 'nyagibits_bytes:scrap_metal', 64]
    ]],
    // Group 3: hazardous scrap → explosives
    [1, [
        ['nyagibits_bytes:scrap_hazardous', 64, 'minecraft:tnt', 12],
        ['nyagibits_bytes:scrap_hazardous', 64, 'quark:gunpowder_sack', 32]
    ]],
    // Group 4: misc scrap → various industrial goods (pick 2)
    [2, [
        ['nyagibits_bytes:scrap_structural', 64, 'immersiveengineering:steel_scaffolding_standard', 64],
        ['nyagibits_bytes:scrap_organic', 64, 'botania:overgrowth_seed', 3],
        ['nyagibits_bytes:scrap_waste', 64, 'immersiveengineering:plate_duroplast', 12]
    ]]
]

// Fisher-Yates shuffle, return first N (or all in TEST_MODE).
function pickRandom(groupTrades, count) {
    if (TEST_MODE) return groupTrades.slice()
    const arr = groupTrades.slice()
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp
    }
    return arr.slice(0, count)
}

function applyCustomTrades(entity) {
    if (entity.getType() !== 'minecraft:wandering_trader') return

    const selected = []
    for (const [pickCount, trades] of TRADE_GROUPS) {
        for (const t of pickRandom(trades, pickCount)) {
            selected.push(makeOffer(t[0], t[1], t[2], t[3], t[4], t[5]))
        }
    }

    let data = entity.getNbt()
    data.Offers = { Recipes: selected }
    entity.setNbt(data)
}

// Main entry: inject custom trades whenever a wandering trader spawns.
EntityEvents.spawned(event => {
    applyCustomTrades(event.entity)
})

// ============================================================
// Fallback handler (disabled by default)
// ------------------------------------------------------------
// Use this only if the world contains leftover wandering traders from
// the VillagerConfig era (NBT still holds vanilla trades). On right-
// click, their trades get rewritten to the NyagiBytes version.
//
// Fresh worlds / fresh traders don't need this — EntityEvents.spawned
// already covers them.
//
// To enable: remove the /* */ wrapping the block below.
// ============================================================
/*
ItemEvents.entityInteracted(event => {
    const { target } = event
    if (target.getType() !== 'minecraft:wandering_trader') return

    let data = target.getNbt()
    // If Offers has no nyagibits_bytes item, rewrite
    const recipes = data.Offers && data.Offers.Recipes
    if (!recipes || recipes.length === 0) {
        applyCustomTrades(target)
        return
    }
    const firstBuyId = recipes[0].buy && recipes[0].buy.id
    if (firstBuyId !== 'nyagibits_bytes:scrap_electronic' &&
        firstBuyId !== 'nyagibits_bytes:scrap_metal' &&
        firstBuyId !== 'nyagibits_bytes:scrap_hazardous' &&
        firstBuyId !== 'nyagibits_bytes:scrap_structural' &&
        firstBuyId !== 'nyagibits_bytes:scrap_organic' &&
        firstBuyId !== 'nyagibits_bytes:scrap_waste') {
        applyCustomTrades(target)
    }
})
*/
