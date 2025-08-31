function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function validateGridSize(size) {
    return size > 0 && size <= 20; // Example validation for grid size
}

function cloneObject(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}