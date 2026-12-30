// File lists, platform specs and ready-to-paste copy for each adaptation.
const A = 'adaptations/';
const seq = (dir, pre, n) => Array.from({ length: n }, (_, i) => `${A}${dir}/${pre}${String(i + 1).padStart(2, '0')}.jpg`);

export const ADAPT = {
  behance: {
    title: 'Behance: the presentation',
    why: 'RetroStyle Games builds its own Behance projects as a show in the style of the game: tall key art with the title lettered like a game logo, a short intro, looping videos and wireframe sliders you can drag. This adaptation follows that recipe and swaps the site\'s dark UI for the world of the pack: sky, grass, wooden signs and gold lettering. The videos and sliders work right here. On Behance they are video modules and JuxtaposeJS embeds, the same tool the studio uses.',
    spec: [
      ['Modules', '9 images, 3 videos, 3 sliders'],
      ['Images', '1400 px wide, 2800 px retina files'],
      ['Videos', 'MP4, 1920 px wide, looped'],
      ['Sliders', 'Wireframe and material pairs for JuxtaposeJS'],
      ['Cover', '808 × 632 px'],
      ['Background', '#86BF3D, no spacing between modules'],
    ],
    copyLabel: 'Project title, description and tags',
    copy: `<p><b>Stylized Tower Defence | 3D Asset Pack</b></p>
<p>Everything a tower defence level needs in one stylized kit: 6 tower families with 3 upgrade tiers, 3 rigged enemies with 15 animations, a Royal Fortress that grows and a modular island to build routes on. 268 unique meshes, 175 PBR textures, 12 Niagara VFX. A free kit with 71 meshes lets you test it in your project first.</p>
<p class="tags">tower defence, game assets, 3D asset pack, stylized, low poly, PBR, Unity, Unreal Engine, game ready, environment art</p>`,
    bg: '#86bf3d',
    modules: [
      { t: 'img', src: `${A}behance/be-01.jpg`, h: 1680, alt: 'Stylized Tower Defence, 3D asset pack: title over the fortress island' },
      { t: 'text', html: `<p>Building a tower defence game and tired of grey-box towers? Stylized Tower Defence is our complete 3D kit for the genre: six tower families that upgrade twice, three rigged enemies, a fortress that grows with the player and a modular island to route your waves across.</p><p>It is game-ready for Unity 6, Unreal Engine 5.8 and any FBX pipeline. Start with the free kit, then get the full pack when your prototype is fun.</p>` },
      { t: 'img', src: `${A}behance/be-02.jpg`, h: 720, alt: 'What is inside: 268 meshes, 18 towers, 3 enemies, 15 animations, 175 textures, 12 VFX' },
      { t: 'video', src: 'assets/video/trailer.mp4', poster: 'assets/video/trailer-poster.jpg', w: 1920, h: 1080, alt: 'Gameplay trailer' },
      { t: 'img', src: `${A}behance/be-03.jpg`, h: 1130, alt: 'Six tower families: Ballista, Cannon, Flame, Frost, Lightning, Totem' },
      { t: 'slider', before: `${A}behance/bj-towers-w.jpg`, after: `${A}behance/bj-towers-m.jpg`, h: 560, alt: 'Six towers' },
      { t: 'img', src: `${A}behance/be-04.jpg`, h: 1270, alt: 'Every tower in three upgrade tiers' },
      { t: 'video', src: `${A}behance/video-effects.mp4`, poster: `${A}behance/video-effects.jpg`, w: 1920, h: 1080, alt: 'Attack effects of the six towers' },
      { t: 'img', src: `${A}behance/be-05.jpg`, h: 1050, alt: 'Three enemies: Runner, Crusher and Slime' },
      { t: 'video', src: `${A}behance/video-enemies.mp4`, poster: `${A}behance/video-enemies.jpg`, w: 1920, h: 760, alt: 'Enemy animations' },
      { t: 'slider', before: `${A}behance/bj-enemies-w.jpg`, after: `${A}behance/bj-enemies-m.jpg`, h: 800, alt: 'Three enemies' },
      { t: 'img', src: `${A}behance/be-06.jpg`, h: 1010, alt: 'Royal Fortress in three tiers and the Spawner Cave' },
      { t: 'slider', before: `${A}behance/bj-fortress-w.jpg`, after: `${A}behance/bj-fortress-m.jpg`, h: 800, alt: 'Fortress tiers and Spawner Cave' },
      { t: 'img', src: `${A}behance/be-07.jpg`, h: 1640, alt: 'Modular island kit: tiles, cliffs, rivers, bridges and foliage' },
      { t: 'img', src: `${A}behance/be-08.jpg`, h: 1330, alt: 'Free kit against the full pack' },
      { t: 'img', src: `${A}behance/be-09.jpg`, h: 900, alt: 'Get the full pack or download the free kit' },
    ],
    downloads: [
      { href: `${A}view.html?p=behance`, label: 'Open the full project' },
      { href: `${A}behance-upload-kit.zip`, label: 'Upload kit (.zip)' },
    ],
  },
  artstation: {
    title: 'ArtStation: the craft',
    why: 'ArtStation is where artists and art leads look, and they judge the models before they read a word. Copy shrinks to captions and the renders take the whole 16:9 plate: a hero shot, the line-up, the upgrade tiers, wireframe splits and a texture breakdown of the enemy atlas.',
    spec: [
      ['Plates', '7 images, 1920 × 1080 px'],
      ['Thumbnail', '1000 × 1000 px, square crop'],
      ['Watermark', 'RetroStyle Games mark on every plate'],
      ['Medium', 'Digital 3D, Real-time'],
    ],
    copyLabel: 'Artwork title, description and tags',
    copy: `<p><b>Stylized Tower Defence, 3D asset pack</b></p>
<p>Game-ready tower defence kit by RetroStyle Games. 268 unique meshes from 2 to 5,952 triangles, 175 PBR textures (115 at 2048 × 2048), 3 rigged enemies with 5 clips each. Ships for Unity 6, Unreal Engine 5.8 and as FBX. Wireframes and texture maps are in the gallery.</p>
<p class="tags">#gameart #stylized #towerdefense #lowpoly #gameassets #pbr #unrealengine #unity3d #environmentart #props</p>`,
    images: seq('artstation', 'as-', 7),
    downloads: [
      { href: `${A}view.html?p=artstation`, label: 'Open all plates' },
      { href: `${A}artstation-upload-kit.zip`, label: 'Upload kit (.zip)' },
    ],
  },
  instagram: {
    title: 'Instagram: two seconds per frame',
    why: 'In the feed nobody reads specs, so every frame carries one claim in large type under one render. Post and carousel use 4:5, the tallest format the feed allows. The Reel is a 20 second vertical cut of the trailer: gameplay, upgrade tiers, VFX, enemies, topology, then the free kit.',
    spec: [
      ['Static post', '1080 × 1350 px, 4:5'],
      ['Carousel', '7 slides, 1080 × 1350 px'],
      ['Reel', '1080 × 1920 px, 20 s, 30 fps, H.264'],
      ['Safe zones', 'Text clear of top 250 px and bottom 320 px'],
    ],
    copyLabel: 'Caption and hashtags',
    copy: `<p>Building a tower defence game? This kit covers the whole level: 6 tower families with 3 upgrade tiers, 3 rigged enemies, a fortress and a modular island. 268 meshes for Unity, Unreal Engine and FBX.</p>
<p>Start with the free kit: 71 meshes, link in bio.</p>
<p class="tags">#gamedev #indiedev #towerdefense #gameassets #3dart #stylized #lowpoly #unity3d #unrealengine #gameart</p>`,
    post: `${A}instagram/ig-post.jpg`,
    carousel: Array.from({ length: 7 }, (_, i) => `${A}instagram/ig-c${i + 1}.jpg`),
    reel: `${A}instagram/reel.mp4`,
    reelPoster: `${A}instagram/reel-cover.jpg`,
    downloads: [
      { href: `${A}view.html?p=instagram`, label: 'Open all frames' },
      { href: `${A}instagram-upload-kit.zip`, label: 'Upload kit (.zip)' },
    ],
  },
};
