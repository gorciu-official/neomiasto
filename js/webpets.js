var _a;
window.name = '';
var searchParams = new URLSearchParams(location.search);
var jsonEntryName = 'pet-';
searchParams.forEach(function (_value, key) {
    jsonEntryName += key;
});
var json = {
    mood: 3,
    name: (_a = searchParams.get('name')) !== null && _a !== void 0 ? _a : 'Becker',
    coins: 10,
};
var loadPetsData = function () {
    var dataStr = localStorage.getItem('petsdata');
    if (!dataStr)
        return {};
    try {
        return JSON.parse(dataStr);
    }
    catch (_a) {
        return {};
    }
};
var savePetsData = function (data) {
    localStorage.setItem('petsdata', JSON.stringify(data));
};
var petsData = loadPetsData();
if (!petsData[jsonEntryName]) {
    petsData[jsonEntryName] = {
        coins: json.coins,
        mood: json.mood,
    };
}
var localStoragePetItem = petsData[jsonEntryName];
setInterval(function () {
    localStoragePetItem.coins++;
    savePetsData(petsData);
}, 1000);
