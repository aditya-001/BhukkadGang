const english = [
  ["Campus ke andar","On campus"],["Gate 1 ke paas","Near Gate 1"],["Gate 2 ke paas","Near Gate 2"],["GLA ke paas aur Chaumuhan","Around GLA and Chaumuhan"],
  ["Stationery, roz ka saamaan aur snacks","Stationery, essentials and snacks"],["Chai aur snacks","Tea and snacks"],["Pizza aur snacks","Pizza and snacks"],
  ["Printing aur photocopy","Printing and photocopying"],["Public number nahi mila","No public phone number found"],["Anda snacks","Egg snacks"],
  ["GLA ke paas kirana, printing aur roz ke kaam ki dukaanen.","Find groceries, printing and everyday essentials near GLA."],
  ["Baaki shops","Other shops"],["Baaki","Other"],["Aas-paas ke","Nearby"],["Kirana aur dairy","Groceries and dairy"],["Ghar ka saamaan","Home goods"],
  ["Timings nahi mili","Hours unavailable"],["Somvaar se Shanivaar","Monday to Saturday"],["Ravivaar","Sunday"],["Roz ·","Daily ·"],["GLA ke paas","near GLA"],["ke paas","near"],
  ["Yeh purani menu photos hain. Aaj ke daam order link par dekho.","These are older menu photos. Check the ordering page for current prices."],["Menu photo ka source","Menu photo source"],
  ["GLA University ke paas","Near GLA University"],["Call karke order karo","Call to order"],["Daam shop ke menu se hain.","Prices are from the shop menu."],
  ["RestroIQ par menu dekho","View menu on RestroIQ"],
  ["GLA University, Mathura ke paas kya milta hai, kitne ka hai aur kahaan milega? BhukkadGang par sab ek jagah dekho.","Find food near GLA University, Mathura. See menus, prices and directions in one place."],
  ["₹100 mein kya milega? Dish ka naam likho ya apna budget chuno. Phir menu dekho, dukaan ko call karo ya Maps par raasta dhoondho.","What can you get for ₹100? Search for a dish or choose a budget. Then check the menu, call the shop or get directions."],
  ["Daam online menu se hain. Dukaan par daam alag ho sakte hain. Delivery ke liye order link par apna gate ya hostel daal kar check karo.","Online prices may differ from in-store prices. Enter your gate or hostel on the ordering page to check delivery."],
  ["Swiggy par order ka option hai. Apne gate ya hostel ke liye","You can order on Swiggy. For your gate or hostel,"],
  ["Swiggy par diye gaye kuch daam. Order se pehle final daam dekh lena.","Selected Swiggy prices. Check the final price before ordering."],
  ["Canteen ne online daam nahi diye hain. Call karke poochho.","The canteen does not list prices online. Call to ask."],
  ["Online menu nahi mila. Aaj kya mil raha hai aur kitne ka hai, call karke poochho.","No online menu found. Call to check today's menu and prices."],
  ["Is outlet ka phone number nahi mila.","No phone number found for this outlet."],
  ["Dil par tap karke apni pasandida shops yahaan rakho.","Tap the heart to save your favourite shops here."],
  ["Koi shop nahi mili. Doosra naam ya filter aazmaao.","No shops found. Try another name or filter."],
  ["BhukkadGang ko behtar banaane mein madad karo","Help us improve BhukkadGang"],
  ["₹100 tak ka khaana dekho","See food up to ₹100"],["₹100 tak dekho","Browse up to ₹100"],["₹100 tak","Up to ₹100"],
  ["Bhookh lagi?","Hungry?"],["Kya khaayein?","What sounds good?"],["Budget apna,","Your budget,"],["pasand apni.","your pick."],
  ["Aas-paas ki","Nearby"],["Shop ya dish ka naam likho","Search for a shop or dish"],
  ["Shop ya dish dhoondho","Search for a shop or dish"],["Shops yahaa hain","Browse shops"],["Sabhi shops dekho","Show all shops"],["Shops dekho","Explore shops"],
  ["Abhi khuli hain","Open now"],["Abhi khuli hai","Open now"],["Abhi band hai","Closed now"],["Sabhi","All"],["Pasandida","Favourites"],
  ["Aaj kya khaayein?","What are we eating today?"],["Wapas jaao","Back to home"],["Upar jaao","Back to top"],["Doston ko bhejo","Share with friends"],[" par bhejo"," sharing"],
  ["ko pasandida banao","save to favourites"],["Menu aur jaankari","Menu and details"],["Jaankari dekho","View details"],
  ["Menu aur daam","Menu and prices"],["Menu ke liye call karo","Call for the menu"],["Call karo","Call shop"],["Raasta dekho","Get directions"],
  ["Pakka pata nahi. Call karke poochho.","Delivery unconfirmed. Call to ask."],["Call karke poochho","Call to ask"],["Delivery milegi?","Delivery"],
  ["Swiggy par dekho","Check Swiggy"],["delivery check karo","check delivery"],["Swiggy par menu dekho","View menu on Swiggy"],
  ["Canteen ki website dekho","Visit the canteen website"],["Roz khulti hai","Open daily"],["agli subah","next morning"],["Band karo","Close"],
  ["Gate 1 ke paas","Near Gate 1"],["GLA campus ke andar","Inside GLA campus"],["GLA ke saamne","Opposite GLA University"],["CNG pump ke paas","near the CNG station"],
  ["Chai ke saath apna samosa","Samosa mascot holding chai"],["Khaane ka naksha","Food map illustration"]
];
let useEnglish = false;
try { useEnglish = localStorage.bgLanguage === 'en'; } catch {}
const switcher = document.querySelector('#language');
if (useEnglish) {
  document.documentElement.lang = 'en';
  document.title = 'BhukkadGang | Food near GLA University';
  switcher.textContent = 'Roman Hindi';
  switcher.setAttribute('aria-label', 'Switch to Roman Hindi');
}
switcher.onclick = () => {
  try { localStorage.bgLanguage = useEnglish ? 'hi-Latn' : 'en'; } catch { return; }
  location.reload();
};
const englishText = value => english.reduce((result, [from, to]) => result.replaceAll(from, to), value);
function translate(root) {
  if (!useEnglish) return;
  const convert = englishText;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) walker.currentNode.nodeValue = convert(walker.currentNode.nodeValue);
  for (const element of root.querySelectorAll('[aria-label],[placeholder],[alt]')) {
    for (const name of ['aria-label', 'placeholder', 'alt']) {
      if (element.hasAttribute(name)) element.setAttribute(name, convert(element.getAttribute(name)));
    }
  }
}
