-- Add WD051 Dark Rose Metal template in Bunga category
INSERT OR REPLACE INTO wedding_templates (
  id,
  slug,
  name,
  category,
  description,
  cover_image_path,
  preview_image_path,
  design_config_json,
  animation_config_json,
  demo_data_json,
  status,
  sort_order,
  created_at,
  updated_at
) VALUES (
  'WD051',
  'raiyan-elena',
  'Dark Rose Metal',
  'Bunga',
  'Gothic dark crimson roses intertwined with metallic chrome thorns on obsidian black.',
  '/covers/wd051.svg',
  '/covers/wd051.svg',
  '{"layout":"gothic-metal","motif":"dark-rose-metal","fonts":{"display":"Playfair Display","script":"Great Vibes","body":"Montserrat"},"palette":{"bg":"#0e0c0f","surface":"#171419","coverTop":"#120d11","coverBottom":"#070508","coverText":"#f2e9eb","coverMuted":"#b49ca3","text":"#f0e7e9","muted":"#a8939a","accent":"#b81d38","accentLight":"#c9ced6","border":"rgba(184,29,56,0.45)","sealBg":"#8f1128","sealRing":"#d4d8df","sealText":"#ffffff"}}',
  '{"motion":"gentle-sway","particle":"crimson-petal","swayAmplitude":2.0,"duration":6.4,"parallax":true}',
  '{"slug":"raiyan-elena","templateId":"WD051","themeName":"Dark Rose Metal","themeStyle":"WD051 • Gothic dark crimson roses intertwined with metallic chrome thorns on obsidian black.","themeAccent":"#b81d38","badge":"WD051","eventTitle":"Walimatul Urus","groomShort":"Raiyan","brideShort":"Elena","groomFull":"Raiyan Iskandar bin Azhar","brideFull":"Elena Natasya binti Kamarul","hosts":"Keluarga Raiyan & Keluarga Elena","greeting":"Dengan penuh rasa kesyukuran ke hadrat Ilahi, kami menjemput Dato’ / Datin / Tuan / Puan / Encik / Cik sekeluarga ke majlis perkahwinan anakanda kami.","isoDate":"2028-11-25T19:30:00+08:00","dateText":"Sabtu, 25 November 2028","hijriText":"","timeText":"7:30 Malam – 11:00 Malam","venueName":"The Ruang Glass, Kuala Lumpur","venueAddress":"The Ruang Glass, Kuala Lumpur, Malaysia","googleMapsUrl":"https://maps.google.com/?q=The%20Ruang%20Glass%2C%20Kuala%20Lumpur","wazeUrl":"https://waze.com/ul?q=The%20Ruang%20Glass%2C%20Kuala%20Lumpur","schedule":[{"time":"7:30 Malam","title":"Ketibaan Tetamu & Sesi Bergambar"},{"time":"8:15 Malam","title":"Perarakan Masuk Pengantin & Bacaan Doa"},{"time":"8:45 Malam","title":"Jamuan Makan Malam & Persembahan"},{"time":"11:00 Malam","title":"Majlis Bersurai"}],"galleryCaptions":[{"title":"Obsidian Romance","subtitle":"2028"},{"title":"Dark Rose Portraits","subtitle":"Dark Rose Metal"},{"title":"Forever Together","subtitle":"Raiyan & Elena"}],"contacts":[{"name":"Wakil Keluarga Raiyan","phone":"+601164142959"},{"name":"Raiyan (Pengantin)","phone":"+601164142959"}],"giftBank":{"bank":"Maybank Islamic","accountName":"Raiyan & Elena","accountNumber":"1640 8821 9904"},"musicTitle":"Satu Shaf Dibelakangku","initialWishes":[{"id":"raiyan-elena-w1","name":"Keluarga & Sahabat","attendance":"Hadir","guests":2,"message":"Tahniah Raiyan & Elena! Semoga ikatan perkahwinan berkekalan hingga ke Jannah.","createdAt":"Baru sahaja"}]}',
  'active',
  51,
  '2026-12-11T14:50:00.000Z',
  '2026-12-11T14:50:00.000Z'
);
