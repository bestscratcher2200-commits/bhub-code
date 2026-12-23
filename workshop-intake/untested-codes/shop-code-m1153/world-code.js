onPlayerBoughtShopItem = (id, cKey, iKey, item, input) => {
    if (cKey === 'shop') {

        let cost = +item.buyButtonText[1].str; // cost number moved to index 1

        if (api.getInventoryItemAmount(id, item.currency) >= cost) {
            api.removeItemName(id, item.currency, cost);
            api.giveItem(id, iKey, item.amount);
        }
    }
};

api.configureShopCategory('shop', {
    autoSelectCategory: true,
    customTitle: 'Shop',
    sortPriority: 100,
});

api.createShopItem('shop', 'Watermelon Slice', {
    image: 'Watermelon Slice',
    currency: 'Gold Coin',
    amount: 1,
    buyButtonText: [
        { str: 'Costs: ' },
        { str: '50' },
        { icon: 'Gold Coin' }
    ],
    customTitle: 'Watermelon Slice',
    description: 'Your Gonna Get Jump Boost :)',
    sortPriority: 100
});

api.createShopItem('shop', 'Banana', {
    image: 'Banana',
    currency: 'Gold Coin',
    amount: 1,
    buyButtonText: [
        { str: 'Costs: ' },
        { str: '50' },
        { icon: 'Gold Coin' }
    ],
    customTitle: 'Banana',
    description: 'Gonna Get Double Jump I Think :=',
    sortPriority: 100
});
