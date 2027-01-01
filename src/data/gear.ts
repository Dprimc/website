// The gear on the home lab page, in groups. Copy this shape for each group:
//
// {
//   name: 'Networking',
//   items: [
//     { name: 'Product name', use: 'What I use it for, in one sentence.', link: 'https://www.amazon.co.uk/dp/...?tag=your-id-21' },
//   ],
// },
//
// Use your own Amazon affiliate links (SiteStripe makes them). Leave out prices, star ratings
// and Amazon's photos: its rules don't allow them to be typed or copied in.
interface GearGroup {
  name: string;
  items: { name: string; use: string; link: string }[];
}

export const gear: GearGroup[] = [];

// Stops the build if a link would not earn commission or does not go to Amazon.
for (const item of gear.flatMap((group) => group.items)) {
  const url = new URL(item.link);
  const short = ['amzn.to', 'amzn.eu'].includes(url.hostname);
  const amazon = /^(www\.)?amazon\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(url.hostname);
  if (!short && !(amazon && url.searchParams.get('tag'))) {
    throw new Error(`src/data/gear.ts: "${item.name}" needs an Amazon affiliate link with your tag in it.`);
  }
}
