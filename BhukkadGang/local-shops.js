const localStores = {
  'Campus ke andar': [
    ['GD Subway','Stationery, roz ka saamaan aur snacks','GLA campus, Bharthia','','','ChIJkcZ9TABtczkR065WaaRcTx4'],
    ['Medical Store','Medical','JH4V+QXG, Bharthia','Somvaar se Shanivaar · 8:40 AM – 8 PM','','ChIJ_VlIieRsczkRr8MpbZDut2Q'],
    ['GLA Canteen','Chai aur snacks','GLA campus, Bharthia','Roz · 10 AM – 11 PM','9897035395','ChIJjTlJhuNsczkRtCu97oJS3a0'],
  ],
  'Gate 1 ke paas': [
    ['Love Cafe & Food Point','Chai aur snacks','Sisodiya Hostel, Gate 1, Bharthia','Roz · 1 PM – 1 AM','9389056598','ChIJA9K6qQZtczkRps3oeKhxqnU'],
  ],
  'Gate 2 ke paas': [
    ['UP16 Pizza & Cefa','Pizza aur snacks','GLA Gate 2 ke saamne','Roz · 10 AM – 4 AM','','ChIJvRAivkBtczkRupl-ex9eeQk'],
  ],
  'GLA ke paas aur Chaumuhan': [
    ['Welcome Computer','Printing aur photocopy','Main Mathura Road, GLA ke paas, Bharthia','Somvaar se Shanivaar · 8 AM – 8 PM','8860652322','ChIJ2zP6jzdtczkR6cEPy1IFHHs'],
    ['Megha Janseva Kendra','Computer services','NH-2, GLA ke paas, Chaumuhan','Somvaar se Shanivaar · 9 AM – 7 PM<br>Ravivaar · 10 AM – 4 PM','7017046603','ChIJbTT2nUdtczkRmW24NvUNiGI'],
    ['Shri Ji Kirana Store','Kirana aur dairy','Chaumuhan, Mathura','Roz · 6 AM – 9 PM','6396231272','ChIJLebzpl1tczkROAHLESJDaKU'],
    ['Bharat Kirana Store','Ghar ka saamaan','NH-2, Durges Inter College ke paas, Akbarpur','Roz · 7 AM – 8 PM','8791365520','ChIJM3Aw9KoUczkRuUj7-hmDyxw'],
    ['Hariom Janseva Kendra','Computer services','Cheno Baba Market, Zila Sahkari Bank ke paas, Chaumuhan','Roz · 9 AM – 5 PM','','ChIJ2SxMiKltczkRnlvjUTlYHf4'],
    ['Divyanshi Digital Service','Jan Seva Kendra','NH-19, Canara Bank ke paas, Chaumuhan','Roz · 10 AM – 6 PM','7302941199','ChIJi6IGAT1tczkRLL7Ev0PDX3A'],
    ['AK Jan Seva Kendra','Jan Seva Kendra','1 Yadav Market, Chaumuhan','','8171168192','ChIJl3sZdrJtczkRgiD1i2xDhhE'],
    ['Narayan Medical Store','Medical','Main Market, Chaumuhan','Roz · 8 AM – 8 PM','9837627445','ChIJMXIdmcBsczkROJAQAWdKI8I'],
    ['Rahul Medical Store','Medical','Shop 4, Thamu Thok, Chamunda Mandir ke paas, Chaumuhan','','9012906613','ChIJ4d-UdhxtczkRgImDebWBlPg'],
    ['Jarraha Medical Store','Medical','Shop 4, Canara Bank ke paas, NH-2, Chaumuhan','','9058743551','ChIJG1bj8hhtczkRRabrwbfqMMc'],
    ['Shri Durga Medical Store','Medical','Chaumuhan, Mathura','','9897951393','ChIJaXzIDW9tczkRy2r_GV7EFj4'],
    ['Surati Egg Zone','Anda snacks','The Food Street, NH-2, GLA ke paas, Chaumuhan','Roz · 12 PM – 11 PM','8445091124','ChIJZf84w7dtczkRRWdVTl4Gqtw'],
  ],
};

function localStoreCard([name,type,place,hours,phone,id]) {
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ' ' + place) + '&query_place_id=' + id;
  return `<article><p class="state">${type}</p><h3>${name}</h3><p>${place}</p><p>${hours || 'Timings nahi mili'}</p>
  <p>${phone ? '+91 ' + phone : 'Public number nahi mila'}</p>
  <div class="actions">${phone ? '<a class="action primary" href="tel:+91' + phone + '">Call karo</a>' : ''}<a class="action" target="_blank" rel="noopener" href="${map}">Raasta dekho ↗</a></div></article>`;
}

document.querySelector('#local-grid').innerHTML = Object.entries(localStores).map(([area,stores]) =>
  `<div class="local-group"><h3>${area}</h3><div class="grid">${stores.map(localStoreCard).join('')}</div></div>`
).join('');
