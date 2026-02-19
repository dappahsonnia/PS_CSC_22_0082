/**
 * Save Textures Script
 * Run this in the browser console after loading index.html
 * to download all procedurally generated textures as .jpg files
 * for the assets/textures/ folder.
 *
 * Usage:
 *   1. Open index.html in a browser
 *   2. Open Developer Console (F12)
 *   3. Run: saveAllTextures()
 */

function saveAllTextures() {
    if (typeof TextureGenerator === 'undefined') {
        console.error('TextureGenerator not found. Make sure index.html is loaded first.');
        return;
    }

    const textures = TextureGenerator.textures;
    const names = Object.keys(textures);
    let delay = 0;

    names.forEach(function (name) {
        setTimeout(function () {
            const canvas = textures[name];
            const link = document.createElement('a');
            link.download = name + '.jpg';
            link.href = canvas.toDataURL('image/jpeg', 0.92);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            console.log('Downloaded: ' + name + '.jpg');
        }, delay);
        delay += 300; // stagger downloads
    });

    console.log('All ' + names.length + ' textures will download shortly.');
    console.log('Move them to assets/textures/ folder.');
}
