/* Camera stand chooser data (20.12.2026). Prices in EUR from the shops named in each part, read on 20 Dec 2026.
   Interfaces: J = 1-1/8" (28 mm) junior, B = 5/8" (16 mm) baby, P = Sirui SVM top plate (1/4"/3/8" screw), S = Sirui SVM quick-release.
   Height and weight figures marked as estimates are ours. */
(function(){
var I='/img/chooser/';
function o(x){return x}
var steps=[
 {id:'base',label:{en:'Base',hr:'Baza'},note:{en:'The low part on the floor. Wider is steadier; wheels make it easy to move.',hr:'Niski dio na podu. Šira je mirnija; kotači olakšavaju pomicanje.'},options:[
  {id:'svmlf',name:'Sirui SVM-LF',maker:'Sirui',url:'https://store.sirui.com/de-fr/products/sirui-svm-rapid-system-one-step-height-adjustment-modular-monopod?variant=46349929611490',img:I+'st-svmlf.jpg?v=2',price:83.30,out:'S',fp:41,len:23,kg:0.72,load:10,
   specs:{en:'Aluminium pedal base, 41 cm across when open, 23 cm closed, 0.72 kg, 10 kg (5 kg fully open and tilted 45°). Fits only Sirui SVM columns. Included in the SVM-165P kit. Sirui EU store.',hr:'Aluminijska baza s pedalom, otvorena 41 cm, sklopljena 23 cm, 0,72 kg, 10 kg (5 kg potpuno otvorena i nagnuta 45°). Samo za Sirui SVM stupove. Dolazi u kompletu SVM-165P. Sirui EU trgovina.'},
   pros:[{en:'Pedal frees 20° tilt and a 360° turn',hr:'Pedala otpušta nagib od 20° i okret od 360°'},{en:'Lightest base here, 0.72 kg',hr:'Najlakša baza ovdje, 0,72 kg'}],
   cons:[{en:'Only 41 cm wide: tips easily at 2 m',hr:'Samo 41 cm: na 2 m lako se prevrne'},{en:'Fits only Sirui SVM columns',hr:'Odgovara samo Sirui SVM stupovima'}]},
  {id:'neewer',name:'NEEWER ST002',maker:'Neewer',url:'https://eu.neewer.com/products/neewer-st002-heavy-duty-stainless-steel-light-stand-66605625',img:I+'st-neewer.jpg?v=2',price:109.99,out:'J',fp:75,len:44,kg:null,load:75,
   specs:{en:'Stainless steel rolling base, 75 cm footprint, 75 kg, locking casters, legs fold to 44 × 20 cm, 1-1/8" junior socket, junior-to-baby adapter included. Weight not published. Neewer EU store.',hr:'Baza od nehrđajućeg čelika na kotačima, 75 cm, 75 kg, kotači s kočnicom, noge se preklope na 44 × 20 cm, utor 1-1/8", adapter na 5/8" u kompletu. Težina nije navedena. Neewer EU trgovina.'},
   pros:[{en:'Wide 75 cm footprint and wheels',hr:'Široka, 75 cm, i na kotačima'},{en:'Folds to 44 × 20 cm',hr:'Preklopi se na 44 × 20 cm'}],
   cons:[{en:'Weight not published; steel is heavy',hr:'Težina nije navedena; čelik je težak'},{en:'Shiny steel shows on stage',hr:'Sjajni čelik se vidi na pozornici'}]},
  {id:'a2007',name:'Avenger A2007CB Mini Base',maker:'Avenger (Manfrotto)',url:'https://www.manfrotto.com/global-uk/c-stand-mini-base-a2007/',shop:'https://www.thomann.de/de/avenger_a2007cb_c_stand_mini_base.htm',img:I+'st-a2007.jpg?v=2',price:100.00,out:'J',fp:75,len:27,kg:2.7,load:null,
   specs:{en:'C-stand "turtle" mini base, black, 27 cm closed, 2.7 kg, about 75 cm footprint (Calumet), legs fold flat, 1-1/8" junior socket. Thomann €100.',hr:'Mala baza C-stalka ("kornjača"), crna, sklopljena 27 cm, 2,7 kg, oko 75 cm (Calumet), noge se preklope, utor 1-1/8". Thomann 100 €.'},
   pros:[{en:'Compact: 27 cm closed',hr:'Mala: sklopljena 27 cm'},{en:'Black, does not shine on stage',hr:'Crna, ne sjaji na pozornici'}],
   cons:[{en:'No wheels',hr:'Nema kotače'},{en:'Low and light for a 2 m column: use a sandbag',hr:'Niska i lagana za stup od 2 m: vreća s pijeskom'}]},
  {id:'kupo340',name:'Kupo 340 Roller Fold-Up Base',maker:'Kupo',url:'https://kupogrip.com/kupo-quick-action-roller-stand-fold-up-base/',shop:'https://mediagear.ee/product/kupo-340-quick-action-roller-stand-fold-up-base/',img:I+'st-kuporoller.jpg?v=2',price:189.37,out:'J',fp:null,len:39,kg:5.48,load:40,
   specs:{en:'Quick-action fold-up roller base (KS301411), casters, spring locks, a levelling leg, one leg extends +12 cm, 5.48 kg, 40 kg, folded 37.6 × 38.6 × 28.4 cm, junior socket. MediaGear.ee €189.37 (backorder).',hr:'Sklopiva baza na kotačima (KS301411), opružne kočnice, noga za niveliranje, jedna noga se produži 12 cm, 5,48 kg, 40 kg, sklopljena 37,6 × 38,6 × 28,4 cm, utor za junior. MediaGear.ee 189,37 € (po narudžbi).'},
   pros:[{en:'Levelling leg for uneven floors',hr:'Noga za niveliranje na neravnom podu'},{en:'Wheels and quick fold',hr:'Kotači i brzo sklapanje'}],
   cons:[{en:'Heaviest base: 5.48 kg',hr:'Najteža baza: 5,48 kg'},{en:'Most expensive; backorder in the EU',hr:'Najskuplja; u EU po narudžbi'}]}
 ]},
 {id:'lowext',label:{en:'Extension under the column',hr:'Produžetak ispod stupa'},note:{en:'A short steel piece between base and column, for more height. Junior bases only.',hr:'Kratki čelični dio između baze i stupa, za veću visinu. Samo za junior baze.'},options:[
  {id:'none',name:{en:'No extension',hr:'Bez produžetka'},none:true,price:0},
  {id:'c622',name:'Avenger C622',maker:'Avenger (Manfrotto)',url:'https://www.manfrotto.com/global-uk/universal-head-extension-small-c622/',shop:'https://www.calumet.de/product/manfrotto-avenger-stativverlaengerung-klein-16cm',img:I+'st-c622.jpg?v=2',price:58.00,inp:'J',out:'J',add:28,len:28,kg:1.59,
   specs:{en:'Steel junior extension, 28 cm, 1.59 kg; 1-1/8" pin below, 1-1/8" socket and a 5/8" pin on top. Calumet €58.',hr:'Čelični junior produžetak, 28 cm, 1,59 kg; dolje zatik 1-1/8", gore utor 1-1/8" i zatik 5/8". Calumet 58 €.'},
   pros:[{en:'Short, fits any bag',hr:'Kratak, stane u svaku torbu'},{en:'Also offers a 5/8" pin on top',hr:'Gore ima i zatik 5/8"'}],cons:[{en:'Heavy for 28 cm',hr:'Težak za 28 cm'},{en:'Adds only 28 cm',hr:'Dodaje samo 28 cm'}]},
  {id:'kupoext',name:'Kupo 027M Junior Extension 45 cm',maker:'Kupo',url:'https://kupogrip.com/kupo-kupo-junior-stand-extension-17-7in-45cm/',shop:'https://www.masterfoto.lv/en/tripod-accessories/29761-kupo-027m-junior-stand-extension-45cm-027m.html',img:I+'st-kupoext.jpg?v=2',price:78.95,inp:'J',out:'J',add:45,len:45,kg:1.8,
   specs:{en:'Junior extension KS080312, 45 cm, 1.8 kg; junior pin below, head with junior and baby sockets and a baby pin. masterfoto.lv €78.95 (backorder).',hr:'Junior produžetak KS080312, 45 cm, 1,8 kg; dolje junior zatik, gore utori za junior i baby te baby zatik. masterfoto.lv 78,95 € (po narudžbi).'},
   pros:[{en:'Adds the most height, 45 cm',hr:'Dodaje najviše, 45 cm'},{en:'Takes junior and baby parts',hr:'Prima junior i baby dijelove'}],cons:[{en:'45 cm long to pack',hr:'Dug 45 cm za pakiranje'},{en:'Backorder only',hr:'Samo po narudžbi'}]},
  {id:'c626',name:'Avenger C626',maker:'Avenger (Manfrotto)',url:'https://www.thomann.de/de/avenger_c626_long_steel_stand_ext.htm',img:null,price:65.00,inp:'J',out:'J',add:52,len:52,kg:1.89,
   specs:{en:'Long steel junior extension, 52 cm, 1.89 kg. Thomann €65 (no maker page found).',hr:'Dugi čelični junior produžetak, 52 cm, 1,89 kg. Thomann 65 € (stranica proizvođača nije pronađena).'},
   pros:[{en:'52 cm of extra height',hr:'52 cm dodatne visine'},{en:'In stock at Thomann',hr:'Na zalihi u Thomannu'}],cons:[{en:'52 cm piece: needs a longer bag',hr:'Komad od 52 cm: treba dulja torba'},{en:'No maker page to check',hr:'Nema stranice proizvođača'}]}
 ]},
 {id:'column',label:{en:'Column',hr:'Stup'},note:{en:'The tall telescopic part. Its closed length decides the bag.',hr:'Visoki teleskopski dio. Njegova sklopljena duljina određuje torbu.'},options:[
  {id:'svm165',name:'Sirui SVM-165P',maker:'Sirui',url:'https://store.sirui.com/de-fr/products/sirui-svm-rapid-system-one-step-height-adjustment-modular-monopod?variant=46350671380706',img:I+'st-svmcol.jpg?v=2',price:199.00,inp:'S',out:'P',max:165,len:82,kg:0.86,load:10,kit:true,
   specs:{en:'Carbon monopod, 3 sections, 36 to 24 mm, one-twist lock, 83–165 cm with its base, 82 cm closed, 10 kg. €199 is the kit WITH the SVM-LF pedal base. Top plate with 1/4" and 3/8" screw. Sirui EU store.',hr:'Karbonski monopod, 3 dijela, 36 do 24 mm, jedan okret za sve, 83–165 cm s bazom, sklopljen 82 cm, 10 kg. 199 € je komplet S bazom SVM-LF. Gornja pločica s vijkom 1/4" i 3/8". Sirui EU trgovina.'},
   pros:[{en:'Carbon: light, about 0.9 kg without base',hr:'Karbon: lagan, oko 0,9 kg bez baze'},{en:'All sections in one twist',hr:'Svi dijelovi jednim okretom'}],cons:[{en:'Only 165 cm without the SVM-E rod',hr:'Samo 165 cm bez produžetka SVM-E'},{en:'Bottom is a Sirui quick-release, not a C-stand pin',hr:'Dno je Siruijev brzi spoj, ne zatik C-stalka'}]},
  {id:'kupo20',name:'Kupo KS705011 Riser 20"',maker:'Kupo',url:'https://kupogrip.com/kupo-c-stand-riser-column-20in-black/',shop:'https://www.masterfoto.lv/en/light-stands/31260-kupo-ct-20mb-tube-c-stand-riser-column-20--black-ct-20mb-tube.html',img:I+'st-kupo20.jpg?v=2',price:99.95,inp:'J',out:'B',max:147,len:69,kg:2.85,
   specs:{en:'Black C-stand riser column, 3 sections 35/30/25 mm, 69 cm closed, 147 cm extended, 2.85 kg, junior pin below, baby pin on top. masterfoto.lv €99.95 (backorder).',hr:'Crni stup C-stalka, 3 dijela 35/30/25 mm, sklopljen 69 cm, izvučen 147 cm, 2,85 kg, dolje junior zatik, gore baby zatik. masterfoto.lv 99,95 € (po narudžbi).'},
   pros:[{en:'Thick 35 mm steel, packs to 69 cm',hr:'Debeo čelik 35 mm, sklopljen 69 cm'},{en:'Black',hr:'Crn'}],cons:[{en:'147 cm: needs an extension for 2 m',hr:'147 cm: za 2 m treba produžetak'},{en:'Steel is heavy',hr:'Čelik je težak'}]},
  {id:'a2014',name:'Avenger A2014CB Column 14',maker:'Avenger (Manfrotto)',url:'https://www.manfrotto.com/global-en/c-stand-column-14-a2014/',shop:'https://www.thomann.de/de/manfrotto_c_stand_column_14.htm',img:I+'st-a2014.jpg?v=2',price:109.00,inp:'J',out:'B',max:139,len:68,kg:2.2,check:true,
   specs:{en:'C-stand column, black, 68–139 cm, 2.2 kg, 68 cm closed. Thomann lists a 28 mm pin below and a 16 mm pin on top; Manfrotto calls both ends female: check before buying. Thomann €109.',hr:'Stup C-stalka, crni, 68–139 cm, 2,2 kg, sklopljen 68 cm. Thomann navodi zatik 28 mm dolje i 16 mm gore; Manfrotto oba kraja naziva ženskima: provjerite prije kupnje. Thomann 109 €.'},
   pros:[{en:'Lightest steel column, 2.2 kg',hr:'Najlakši čelični stup, 2,2 kg'},{en:'Packs to 68 cm',hr:'Sklopljen 68 cm'}],cons:[{en:'Shortest reach, 139 cm',hr:'Najmanji doseg, 139 cm'},{en:'End fittings not clear',hr:'Spojevi na krajevima nisu jasni'}]},
  {id:'a2020',name:'Avenger A2020 Column 20',maker:'Avenger (Manfrotto)',url:'https://www.manfrotto.com/global-en/c-stand-column-20-a2020/',shop:'https://www.thomann.de/de/manfrotto_c_stand_column_20.htm',img:I+'st-a2020.jpg?v=2',price:103.00,inp:'J',out:'B',max:206,min:95,len:95,kg:2.8,
   specs:{en:'Chrome C-stand column, 3 sections 35/30/20 mm, 95–206 cm, 2.8 kg. Thomann €103 (black A2020CB €115).',hr:'Kromirani stup C-stalka, 3 dijela 35/30/20 mm, 95–206 cm, 2,8 kg. Thomann 103 € (crni A2020CB 115 €).'},
   pros:[{en:'Reaches 2 m on its own',hr:'Sam doseže 2 m'},{en:'In stock at Thomann',hr:'Na zalihi u Thomannu'}],cons:[{en:'95 cm closed: no small bag',hr:'Sklopljen 95 cm: ne stane u malu torbu'},{en:'Thin 20 mm top section',hr:'Tanak gornji dio, 20 mm'}]},
  {id:'kupo40',name:'Kupo KS705112 Riser 40"',maker:'Kupo',url:'https://kupogrip.com/kupo-c-stand-riser-column-40in-silver/',img:I+'st-kupo40.jpg?v=2',price:109.95,inp:'J',out:'B',max:270,len:113,kg:4.2,
   specs:{en:'Silver C-stand riser, 113 cm closed, about 2.7 m extended (Kupo also lists 302 cm), 4.2 kg. masterfoto.lv €109.95.',hr:'Srebrni stup C-stalka, sklopljen 113 cm, izvučen oko 2,7 m (Kupo navodi i 302 cm), 4,2 kg. masterfoto.lv 109,95 €.'},
   pros:[{en:'Highest reach, about 2.7 m',hr:'Najveći doseg, oko 2,7 m'},{en:'Thick steel risers',hr:'Debeli čelični dijelovi'}],cons:[{en:'113 cm closed: not a bag item',hr:'Sklopljen 113 cm: nije za torbu'},{en:'Heaviest column, 4.2 kg',hr:'Najteži stup, 4,2 kg'}]}
 ]},
 {id:'topext',label:{en:'Extension on top (Sirui only)',hr:'Produžetak na vrhu (samo Sirui)'},note:{en:'Sirui\'s rod clicks in between the SVM column and its top plate.',hr:'Siruijeva šipka ulazi između stupa SVM i njegove gornje pločice.'},options:[
  {id:'none',name:{en:'No rod',hr:'Bez šipke'},none:true,price:0},
  {id:'svme',name:'Sirui SVM-E',maker:'Sirui',url:'https://store.sirui.com/de-fr/products/sirui-svm-rapid-system-one-step-height-adjustment-modular-monopod?variant=44766977130722',img:I+'st-svme.jpg?v=2',price:32.90,inp:'P',out:'P',add:30,len:32,kg:0.17,
   specs:{en:'Carbon extension rod, 32 cm long, 32 mm tube, 0.17 kg, 10 kg, adds 30 cm. Sirui does not say whether several may be stacked. Sirui EU store.',hr:'Karbonska produžna šipka, 32 cm, cijev 32 mm, 0,17 kg, 10 kg, dodaje 30 cm. Sirui ne navodi smije li se spojiti više njih. Sirui EU trgovina.'},
   pros:[{en:'Only 0.17 kg',hr:'Samo 0,17 kg'},{en:'Clicks in, no tools',hr:'Ulazi bez alata'}],cons:[{en:'Sirui SVM only',hr:'Samo za Sirui SVM'},{en:'Higher camera on a small base tips more easily',hr:'Viša kamera na maloj bazi lakše se prevrne'}]}
 ]},
 {id:'adapter',label:{en:'Head adapter',hr:'Adapter za glavu'},note:{en:'A C-stand column ends in a 5/8" pin; a video head needs a 3/8" screw. The Sirui top plate already has one.',hr:'Stup C-stalka završava zatikom 5/8"; video glavi treba vijak 3/8". Siruijeva pločica ga već ima.'},options:[
  {id:'none',name:{en:'No adapter',hr:'Bez adaptera'},none:true,price:0},
  {id:'m01438',name:'Manfrotto 014-38',maker:'Manfrotto',url:'https://www.manfrotto.com/global-de/adapter-16mm-hulse-mit-3-8-gewinde-014-38/',shop:'https://www.thomann.de/de/manfrotto_rapidadapter_01438.htm',img:I+'st-m01438.jpg?v=2',price:11.90,inp:'B',out:'3',len:6,kg:0.09,
   specs:{en:'5/8" (16 mm) socket to 3/8" male screw, aluminium, 90 g. Thomann €11.90.',hr:'Utor 5/8" (16 mm) na vijak 3/8", aluminij, 90 g. Thomann 11,90 €.'},
   pros:[{en:'Cheap and sold everywhere',hr:'Jeftin i svugdje ga ima'},{en:'Only 90 g',hr:'Samo 90 g'}],cons:[{en:'One small locking screw',hr:'Jedan mali vijak za kočenje'},{en:'Fits the 5/8" pin only',hr:'Samo za zatik 5/8"'}]},
  {id:'ks097',name:'Kupo KS-097 Ballhead Adapter',maker:'Kupo',url:'https://www.thomann.de/de/kupo_ks_097_ballhead_adapter_3_8.htm',img:I+'st-ks097.jpg?v=2',price:29.90,inp:'BJ',out:'3',len:8,kg:0.35,
   specs:{en:'16 mm socket inside a 28 mm pin, round plate with three set screws, 3/8" screw, aluminium, 350 g. Thomann €29.90 (out of stock on 20 Dec 2026).',hr:'Utor 16 mm unutar zatika 28 mm, okrugla pločica s tri vijka, vijak 3/8", aluminij, 350 g. Thomann 29,90 € (nije na zalihi 20. 12. 2026).'},
   pros:[{en:'Fits a 5/8" pin or a 1-1/8" socket',hr:'Odgovara zatiku 5/8" ili utoru 1-1/8"'},{en:'Wide plate holds the head firmly',hr:'Široka pločica čvrsto drži glavu'}],cons:[{en:'Out of stock',hr:'Nije na zalihi'},{en:'350 g',hr:'350 g'}]}
 ]},
 {id:'head',label:{en:'Fluid video head',hr:'Fluidna video glava'},note:{en:'All four have a 3/8" base. The head\'s load is the limit for the whole rig.',hr:'Sve četiri imaju bazu 3/8". Nosivost glave je granica cijele postave.'},options:[
  {id:'gm001',name:'NEEWER GM001',maker:'Neewer',url:'https://eu.neewer.com/products/neewer-gm001-metal-heavy-duty-video-tripod-fluid-head-66601705',img:I+'st-gm001.jpg?v=2',price:77.99,inp:'3',len:15,kg:0.69,load:6,h:10,
   specs:{en:'6 kg, 0.69 kg, 60 mm base with 3/8" socket, tilt −70/+90°, Manfrotto 501PL-type plate. Neewer EU store.',hr:'6 kg, 0,69 kg, baza 60 mm s utorom 3/8", nagib −70/+90°, pločica tipa Manfrotto 501PL. Neewer EU trgovina.'},
   pros:[{en:'Cheapest head',hr:'Najjeftinija glava'},{en:'Manfrotto-type plate',hr:'Pločica tipa Manfrotto'}],cons:[{en:'Drag not adjustable (per the page)',hr:'Otpor se ne podešava (prema stranici)'},{en:'No counterbalance figure',hr:'Protuteža nije navedena'}]},
  {id:'k5s',name:'iFootage Komodo K5S',maker:'iFootage',url:'https://eu.ifootagegear.com/products/komodo-k5s',img:I+'st-k5s.jpg?v=2',price:126.90,inp:'3',len:15,kg:0.82,load:5,h:11,
   specs:{en:'5 kg, 2.4 kg counterbalance, 0.82 kg, 65 mm base with 3/8", tilt −83/+90°, takes Manfrotto and DJI plates. iFootage EU store.',hr:'5 kg, protuteža 2,4 kg, 0,82 kg, baza 65 mm s 3/8", nagib −83/+90°, prima pločice Manfrotto i DJI. iFootage EU trgovina.'},
   pros:[{en:'Light, with portrait mode',hr:'Lagana, s okomitim položajem'},{en:'Takes Manfrotto and DJI plates',hr:'Prima pločice Manfrotto i DJI'}],cons:[{en:'5 kg ceiling',hr:'Najviše 5 kg'},{en:'Fixed counterbalance',hr:'Protuteža se ne mijenja'}]},
  {id:'vh10',name:'Sirui VH-10',maker:'Sirui',url:'https://store.sirui.com/de-fr/products/sirui-vh-10-fluid-videokopf-mit-schnellwechselplatte',img:I+'st-vh10.jpg?v=2',price:169.00,inp:'3',len:15,kg:0.92,load:6,h:10,
   specs:{en:'6 kg (13.2 lb), 0.92 kg, fixed spring counterbalance, variable tilt drag, fixed pan drag, separate pan and tilt locks. Sirui EU store.',hr:'6 kg (13,2 lb), 0,92 kg, stalna opruga za protutežu, podesiv otpor nagiba, stalan otpor okreta, odvojene kočnice. Sirui EU trgovina.'},
   pros:[{en:'Adjustable tilt drag',hr:'Podesiv otpor nagiba'},{en:'Separate pan and tilt locks',hr:'Odvojene kočnice okreta i nagiba'}],cons:[{en:'Pan drag fixed',hr:'Otpor okreta se ne podešava'},{en:'Dearer than the Neewer',hr:'Skuplja od Neewera'}]},
  {id:'s4pro',name:'Benro S4PRO',maker:'Benro',url:'https://benrousa.com/s4pro-video-head/',shop:'https://www.calumet.de/product/benro-s4pro-videoneiger',img:I+'st-s4pro.jpg?v=2',price:190.00,inp:'3',len:15,kg:1.1,load:4,h:12,
   specs:{en:'4 kg, 1.1 kg, 60 mm base with 3/8", two-step counterbalance, fixed drag, QR4PRO plate, tilt +90/−65°. Calumet €190.',hr:'4 kg, 1,1 kg, baza 60 mm s 3/8", protuteža u dva koraka, stalan otpor, pločica QR4PRO, nagib +90/−65°. Calumet 190 €.'},
   pros:[{en:'Two-step counterbalance',hr:'Protuteža u dva koraka'},{en:'Metal knobs',hr:'Metalni gumbi'}],cons:[{en:'Lowest load, 4 kg',hr:'Najmanja nosivost, 4 kg'},{en:'Most expensive head here',hr:'Najskuplja glava ovdje'}]}
 ]}
];
function find(s,id){for(var i=0;i<steps.length;i++)if(steps[i].id===s)for(var j=0;j<steps[i].options.length;j++)if(steps[i].options[j].id===id)return steps[i].options[j];return null}
function P(p){return{base:find('base',p.base),low:find('lowext',p.lowext),col:find('column',p.column),top:find('topext',p.topext),ad:find('adapter',p.adapter),head:find('head',p.head)}}
window.CHOOSER={steps:steps,
 presets:[{name:{en:'Setup 1 · Sirui, light',hr:'Postava 1 · Sirui, lagana'},picks:{base:'svmlf',lowext:'none',column:'svm165',topext:'svme',adapter:'none',head:'vh10'}},
          {name:{en:'Setup 2 · Neewer + Kupo, stable',hr:'Postava 2 · Neewer + Kupo, stabilna'},picks:{base:'neewer',lowext:'c622',column:'kupo20',topext:'none',adapter:'m01438',head:'vh10'}},
          {name:{en:'Budget',hr:'Povoljno'},picks:{base:'a2007',lowext:'c622',column:'kupo20',topext:'none',adapter:'m01438',head:'gm001'}},
          {name:{en:'Tallest',hr:'Najviša'},picks:{base:'neewer',lowext:'none',column:'a2020',topext:'none',adapter:'m01438',head:'vh10'}}],
 priceOf:function(o,p){if(o.id==='svmlf'&&p.column==='svm165')return 0;return o.price},
 check:function(p){var x=P(p),r=[],sir=x.base&&x.base.out==='S';
  function bad(en,hr){r.push({level:'bad',text:{en:en,hr:hr}})}function warn(en,hr){r.push({level:'warn',text:{en:en,hr:hr}})}
  if(x.base.id==='svmlf'&&x.col.id==='svm165')r.push({level:'ok',text:{en:'The SVM-LF base comes in the SVM-165P kit, so it costs nothing extra.',hr:'Baza SVM-LF dolazi u kompletu SVM-165P, pa ne košta ništa dodatno.'}});
  if(sir&&!x.low.none)bad('The Sirui base has no 1-1/8" socket: a junior extension cannot go on it.','Siruijeva baza nema utor 1-1/8": junior produžetak ne može na nju.');
  if(sir&&x.col.inp!=='S')bad('The Sirui base takes only Sirui SVM columns. Pick the SVM-165P or a junior base.','Siruijeva baza prima samo Sirui SVM stupove. Odaberite SVM-165P ili junior bazu.');
  if(!sir&&x.col.inp==='S')bad('The Sirui column has a Sirui quick-release at the bottom: it does not go into a 1-1/8" socket.','Siruijev stup dolje ima Siruijev brzi spoj: ne ulazi u utor 1-1/8".');
  if(!x.top.none&&x.col.out!=='P')bad('The SVM-E rod fits only the Sirui SVM column.','Šipka SVM-E odgovara samo Siruijevu stupu SVM.');
  if(x.col.out==='B'&&x.ad.none)bad('This column ends in a 5/8" pin: add a head adapter (5/8" to 3/8").','Ovaj stup završava zatikom 5/8": dodajte adapter za glavu (5/8" na 3/8").');
  if(x.col.out==='P'&&!x.ad.none)warn('The Sirui top plate already has a 3/8" screw: no adapter needed.','Siruijeva pločica već ima vijak 3/8": adapter ne treba.');
  if(x.col.check)warn('Check the A2014 end fittings with the shop before buying.','Provjerite spojeve na krajevima A2014 u trgovini prije kupnje.');
  if(x.base.id==='neewer'&&x.col.inp==='J')warn('Neewer does not name the columns its base was tested with; both use the 1-1/8" C-stand standard.','Neewer ne navodi s kojim stupovima je baza isprobana; oba dijela su standard C-stalka 1-1/8".');
  var h=height(x);if(x.base.fp&&h>180&&x.base.fp<50)warn('A '+x.base.fp+' cm base under a camera at about '+h+' cm tips over easily: keep a hand on it and use a sandbag.','Baza od '+x.base.fp+' cm pod kamerom na oko '+h+' cm lako se prevrne: držite je rukom i stavite vreću s pijeskom.');
  var len=pack(x);if(len>90)warn('The longest piece is '+len+' cm: it will not fit a small bag.','Najduži dio je '+len+' cm: ne stane u malu torbu.');
  if(!r.some(function(i){return i.level==='bad'}))r.unshift({level:'ok',text:{en:'All parts fit together.',hr:'Svi dijelovi pristaju jedan na drugi.'}});
  return r},
 summary:function(p){var x=P(p),h=height(x),w=0,unk=false;[x.base,x.low,x.col,x.top,x.ad,x.head].forEach(function(o){if(!o||o.none)return;if(o.kg==null)unk=true;else w+=o.kg});
  var lim=[x.head.load,x.base.load,x.col.load].filter(function(v){return v!=null});var load=Math.min.apply(null,lim);
  return[[{en:'Camera height',hr:'Visina kamere'},{en:'about '+h+' cm (our estimate)',hr:'oko '+h+' cm (naša procjena)'}],
   [{en:'Longest piece',hr:'Najduži dio'},{en:pack(x)+' cm',hr:pack(x)+' cm'}],
   [{en:'Weight',hr:'Težina'},{en:(unk?'over ':'about ')+w.toFixed(1)+' kg'+(unk?' (base weight not published)':''),hr:(unk?'više od ':'oko ')+w.toFixed(1).replace('.',',')+' kg'+(unk?' (težina baze nije navedena)':'')}],
   [{en:'Base width',hr:'Širina baze'},{en:x.base.fp?x.base.fp+' cm':'not published',hr:x.base.fp?x.base.fp+' cm':'nije navedena'}],
   [{en:'Load limit',hr:'Granica nosivosti'},{en:load+' kg (the weakest part)',hr:load+' kg (najslabiji dio)'}]]}
};
function height(x){var h;if(x.col.inp==='S')h=x.col.max+(x.top.none?0:x.top.add)+(x.head.h||10);else h=x.col.max+(x.low.none?0:x.low.add)+15+(x.head.h||10);return Math.round(h/5)*5}
function pack(x){var m=0;[x.base,x.low,x.col,x.top].forEach(function(o){if(o&&!o.none&&o.len&&o.len>m)m=o.len});return m}
})();
