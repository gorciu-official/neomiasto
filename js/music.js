let gorciu_music = {
    tracks: { "default": "calm-before-the-storm" },
    currentlyPlaying: "calm-before-the-storm",
    audio: null
};

async function makeMusicUrl(trackName) {
    const response = await fetch(`music/${trackName}.txt`);
    if (!response.ok) throw new Error(`response not ok for ${trackName}`);
    const base64 = (await response.text()).trim();
    return `data:audio/mpeg;base64,${base64}`;
}

async function play() {
    if (!gorciu_music.audio) {
        const url = await makeMusicUrl(gorciu_music.currentlyPlaying);
        gorciu_music.audio = new Audio(url);
    }
    try {
        gorciu_music.audio.loop = true;
        await gorciu_music.audio.play();
        console.log("gorciu's music: playing", gorciu_music.currentlyPlaying);
    } catch (e) {
        console.log("gorciu's music: play error", e);
        throw e;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await play();
    } catch {
        const music = document.createElement('p');
        music.textContent = `Autoplay is disabled. Try enabling it or `;
        const musiclink = document.createElement('a');
        musiclink.href = '#';
        musiclink.textContent = 'play music anyways!';
        musiclink.addEventListener('click', () => {
            play();
            music.remove();
        });
        music.appendChild(musiclink);
        music.style.color = 'white';
        music.style.backgroundColor = 'red';
        music.style.padding = '5px';
        music.style.position = 'absolute';
        music.style.top = '25px';
        music.style.left = '25px';
        music.style.left = '25px';
        music.style.boxShadow = '2px 2px 2px black';
        musiclink.style.color = 'white';
        document.body.appendChild(music);
    }
});