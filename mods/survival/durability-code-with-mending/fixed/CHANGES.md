# Changes in Fixed Version

## Pickaxe Material Order Fix

In the original script, `ITEM_DATA.Pickaxe.materials` had `"Moonstone"` placed before `"Gold"` at index 3:

```javascript
// Original:
Pickaxe: {
  materials: ["Wood", "Stone", "Iron", "Moonstone", "Gold", "Diamond", "Golem"],
  durability: [59, 131, 250, 32, 1561, 2031, 1801]
}
```

This caused Moonstone Pickaxes to receive 32 durability (intended for Gold) and Gold Pickaxes to receive 1561 durability (intended for Diamond), while Diamond Pickaxes received 2031 durability (intended for Moonstone).

In the fixed copy, `"Moonstone"` is moved after `"Diamond"` to match the axe material/durability alignment:

```javascript
// Fixed:
Pickaxe: {
  materials: ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Golem"],
  durability: [59, 131, 250, 32, 1561, 2031, 1801]
}
```

Now all materials match their intended durability values:
- Wood: 59
- Stone: 131
- Iron: 250
- Gold: 32
- Diamond: 1561
- Moonstone: 2031
- Golem: 1801
