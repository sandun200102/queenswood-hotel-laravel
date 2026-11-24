export const img={hero:'https://queenswoodcottage.com/img/assets/117997196.jpg',about:'https://queenswoodcottage.com/img/assets/118227999.jpg',dining:'https://queenswoodcottage.com/img/assets/queens-wood-restaurant%20%282%29.jpg',exterior:'https://x.cdrst.com/foto/hotel-sf/128a0d5b/granderesp/foto-hotel-128a02b1.jpg',garden:'https://www.nuwaraeliyahotels.net/data/Pics/OriginalPhoto/6310/631076/631076541/queenswood-cottage-nuwara-eliya-pic-1.JPEG'};
export const fallbackRooms=[{id:'sample1',name:'Heritage Deluxe Room',description:'Elegant comfort and a serene garden view.',price:32000,capacity:2,image_url:'https://hotelsinsrilanka.lk/images/10/MqEbkqzTJGbWdFgpMWdl.jpg'},{id:'sample2',name:'Colonial Suite',description:'A spacious retreat with timeless character.',price:48000,capacity:3,image_url:'https://x.cdrst.com/foto/hotel-sf/128a0d57/granderesp/foto-hotel-128a02ad.jpg'},{id:'sample3',name:'Family Suite',description:'Memorable moments for the whole family.',price:62000,capacity:4,image_url:'https://cf.bstatic.com/xdata/images/hotel/max1024x768/575310064.jpg?k=c1ed9f5f781992a3ab923a8c0ae60da7fcf852a4a02a5c3901b42b726e7a8778&o='}];

const legacyPhotoReplacements = {
  '1542314831-068cd1dbfeeb': img.hero,
  '1611892440504-42a792e24d32': fallbackRooms[0].image_url,
  '1590490360182-c33d57733427': fallbackRooms[1].image_url,
  '1566665797739-1674de7a421a': fallbackRooms[2].image_url,
};

export function replaceLegacyPhoto(url) {
  const stockPhotoId = url?.match(/^https:\/\/images\.unsplash\.com\/photo-([\w-]+)(?:\?|$)/)?.[1];
  return legacyPhotoReplacements[stockPhotoId] ?? url;
}
