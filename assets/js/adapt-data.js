// File lists, platform specs and ready-to-paste copy for each adaptation.
const A = 'adaptations/';
const seq = (dir, pre, n) => Array.from({ length: n }, (_, i) => `${A}${dir}/${pre}${String(i + 1).padStart(2, '0')}.jpg`);

export const ADAPT = {
  behance: {
    title: 'Behance: the long read',
    why: 'Behance visitors scroll one tall project, so the case becomes eleven stacked modules in the same order as this page: what it is, what is inside, proof of quality, Free against Full, call to action. Every interaction gets a static twin. The slider turns into split renders and the tier switch into a full upgrade matrix.',
    spec: [
      ['Modules', '11 images, 1400 px wide'],
      ['Retina files', '2800 px wide, Behance maximum'],
      ['Cover', '808 × 632 px'],
      ['Creative fields', 'Game Design, 3D Art'],
    ],
    copyLabel: 'Project title, description and tags',
    copy: `<p><b>Stylized Tower Defence: 3D Asset Pack for Unity and Unreal Engine</b></p>
<p>Everything a tower defence level needs in one stylized kit: 6 tower families with 3 upgrade tiers, 3 rigged enemies with 15 animations, a Royal Fortress that grows and a modular island to build routes on. 268 unique meshes, 175 PBR textures, 12 Niagara VFX. A free kit with 71 meshes lets you test it in your project first.</p>
<p class="tags">tower defence, game assets, 3D asset pack, stylized, low poly, PBR, Unity, Unreal Engine, game art, environment art</p>`,
    images: seq('behance', 'be-', 11),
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
