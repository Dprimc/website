// The gear on the home lab page, in groups. Copy this shape for each group:
//
// {
//   name: 'Networking',
//   items: [
//     { name: 'Product name', use: 'What I use it for, in one sentence.', link: 'https://www.amazon.co.uk/dp/...?tag=your-id-21' },
//   ],
// },
//
// Leave out link for anything without one, such as gear best bought second-hand.
// Use your own Amazon affiliate links (SiteStripe makes them). Leave out prices, star ratings
// and Amazon's photos: its rules don't allow them to be typed or copied in.
interface GearGroup {
  name: string;
  items: { name: string; use: string; link?: string }[];
}

export const gear: GearGroup[] = [
  {
    name: 'In my home lab',
    items: [
      {
        name: 'Lenovo ThinkCentre M900',
        use: 'I have three of these in my home lab. One runs my OPNsense firewall, and I use the other two for Linux, AI testing and other IT projects. They are older, but still very useful for learning. Look for a second-hand or refurbished one.',
      },
      {
        name: 'Dell OptiPlex 7050',
        use: 'I set this up as a Minecraft server for my boys to play on with their friends. This is another older computer worth looking for second-hand or refurbished.',
      },
      {
        name: 'Synology NAS',
        use: 'I use it to back up my iPhone photos and other files, and as a file server.',
        link: 'https://link.amazon/B0eB4aRU8',
      },
      {
        name: 'TP-Link TL-SG116E switch',
        use: 'A 16-port gigabit managed switch that I use in my home lab.',
        link: 'https://www.amazon.co.uk/dp/B089KB35TV?th=1&linkCode=ll2&tag=denisprimc0e-21&linkId=6941c65495a25bb41e559cff223f6516&gaOptInStatus=true&ref_=as_li_ss_tl',
      },
      {
        name: 'Tapo P110M smart plugs (4-pack)',
        use: 'Wi-Fi smart plugs with energy monitoring that I use in my home lab.',
        link: 'https://link.amazon/B07uuNqE0',
      },
      {
        name: 'Tapo C200 camera',
        use: 'An indoor Wi-Fi camera that pans and tilts. I use it for testing in my home lab and as a security camera.',
        link: 'https://link.amazon/B00e12F7r',
      },
    ],
  },
  {
    name: 'For my videos and personal projects',
    items: [
      {
        name: 'Apple MacBook Air 13-inch (M5)',
        use: "My main personal computer. Compact, quiet and powerful enough for video editing, home lab projects and content creation. Everyone has a different budget. Mine is very low, and this is the computer I would recommend investing in.",
        link: 'https://link.amazon/B072XMwO0',
      },
      {
        name: 'Bluetooth mouse for MacBook',
        use: "I've used it for about a year and I'm very happy with it. For me, it was 100% worth the money.",
        link: 'https://link.amazon/B0dVg9tKP',
      },
      {
        name: 'PreSonus AudioBox 96',
        use: 'I bought this to record music, as I play guitar, but now I use it to record my voice for my YouTube videos. If I were buying a microphone just for voice, I would look at Shure or Rode.',
        link: 'https://link.amazon/B02Ol9QG6',
      },
    ],
  },
];

// Stops the build if a link does not go to Amazon or a full link has no tag.
// The tag inside a short link can't be checked here.
for (const item of gear.flatMap((group) => group.items)) {
  if (!item.link) continue;
  const url = new URL(item.link);
  const short = ['link.amazon', 'amzn.to', 'amzn.eu'].includes(url.hostname);
  const amazon = /^(www\.)?amazon\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(url.hostname);
  if (!short && !(amazon && url.searchParams.get('tag'))) {
    throw new Error(`src/data/gear.ts: "${item.name}" needs an Amazon affiliate link with your tag in it.`);
  }
}
