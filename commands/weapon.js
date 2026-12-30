const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const armas = [
    {
        titulo: "(𝐒𝑖𝑑𝑒 𝐅𝑙𝑎𝑠ℎ)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1569546985214709892)`,
        imagen: "https://media.discordapp.net/attachments/1563026316104572990/1569541346598060183/cbe8504a4436ec72c5d49e9dee8f24a0.png?ex=6af3d4c9&is=6af28349&hm=da4724ff708f3c0a6018f99f181804ccedcdeff8ecf55eb37c89a759c0b38510&=&format=webp&quality=lossless",
        peso: 2.5,
        color: 0xfff9f2
    },
    {
            titulo: "(𝑷𝑖𝑛𝑝𝑜𝑖𝑛𝑡 𝑫𝑎𝑛𝑔𝑒𝑟)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1569550165289861184)`,
            imagen: "https://media.discordapp.net/attachments/1563015921109569738/1569538893534077018/IMG_20261109_232610.jpg?ex=6af3d280&is=6af28100&hm=d1a52e103b73df71518a6a14ffca56890f6255e67fb76022e0d64595e1c215e8&=&format=webp",
            peso: 2.5,
            color: 0x008080    
    },
    {
            titulo: "(𝑸𝑢𝑖𝑐𝑘 𝑹𝑒𝑓𝑙𝑒𝑥𝑒𝑠)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1569551240738897971)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1569551240298242169/1b58a5bb9dfd57c8206fdfd9fd637da8.jpg?ex=6af3de00&is=6af28c80&hm=e1cd218bbccb8110918579d609ec8c77f1518f9705086b560e23500842c2cb1f&=&format=webp",
            peso: 2.5,
            color: 0xc5ccd3  
    },
    {
            titulo: "(𝑯𝑖𝑔𝒉 𝑱𝑢𝑚𝑝)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1569551444527550566)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1569551444011655328/IMG_20261109_190220.jpg?ex=6af3de31&is=6af28cb1&hm=c49daed8067ea005f32f0f48a86c69d7246f480d3e3afea30bbc9481b43526f9&=&format=webp",
            peso: 2.5,
            color: 0x474037
    },
    {
            titulo: "(𝐓𝐞𝐜𝐡𝐧𝐢𝐜𝐚𝐥 𝐃𝐫𝐢𝐛𝐛𝐥𝐢𝐧𝐠)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568551729119891546)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568551728708714548/rypzv1f1pl8c1.png?ex=6af03b22&is=6aeee9a2&hm=e6925a7d6e5aefbe4080e8de634f50dea11cf8b0ff375418160a5a88f1579afc&=&format=webp&quality=lossless",
            peso: 2.5,
            color: 0x008080
    },
    {
            titulo: "(𝑪𝒂𝒓𝒈𝒂 𝑭í𝒔𝒊𝒄𝒂)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1572718038288044114)`,
            imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572419764071039098/8d19aae16798806aaf8c23fd98f8d03d.jpg?ex=6afef645&is=6afda4c5&hm=3a0ddde783cf0236a746ab5abe47313fa2dc2c16a06efd26e02894bff8158496&format=webp",
            peso: 2.5,
            color: 0xdca336
    },
    {
            titulo: "(𝑷𝒊𝒏𝒐𝒄𝒉𝒐)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1572718038288044114)`,
            imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572314832609218611/9b584ff5890c78e86a9828c0c077c7f6.jpg?ex=6b1a440c&is=6b18f28c&hm=b6d07b83be20308939ecbed971330cd08d8330540d55b77d925cf6c7e85ba55f&format=webp",
            peso: 2.5,
            color: 0x39de3d
    },
    {
            titulo: "(𝑴𝒊𝒄𝒓𝒐𝒘𝒂𝒗𝒆 𝑺𝒉𝒐𝒕)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1572718038288044114)`,
            imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572317862683738303/21ac3db39d3b852d66ef9ed5a02536b5.jpg?ex=6aff401e&is=6afdee9e&hm=36ba30c39d40eaadb0c1ce8f8123aa7e335e8724e84f1cde30cbdd80d7aba655&format=webp&width=384&height=384",
            peso: 2.5,
            color: 0xa2a2a9
    },
    {
            titulo: "(𝐆𝐨 - 𝐠𝐨, 𝐬𝐡𝐚𝐫𝐤 𝐦𝐨𝐭𝐨𝐫!)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1572718038288044114)`,
            imagen: "https://media.discordapp.net/attachments/1572239028777123990/1572397379921911829/image.png?ex=6afee16d&is=6afd8fed&hm=62b498c7a6d26463f2be51b6bc1967f02556acd5008e4f8e0266821aaca75c0c&format=webp&quality=lossless&width=512&height=363",
            peso: 2.5,
            color: 0x39de3d
    },
    {
            titulo: "(𝑫𝑖𝑟𝑒𝑐𝑡 𝑺𝐻𝑂𝑇)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568547564796514384)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568547564427550780/798ce58ae6d0bc2f0fd1bc4844e726b1.jpg?ex=6af03741&is=6aeee5c1&hm=35fb50b412cbfaf0af9e07d53076b92b40fc83ba77174bb5a0e81a74784f7e52&=&format=webp",
            peso: 2.5,
            color: 0x7fdc56
    },
    {
            titulo: "(𝑺𝑒𝑐𝑜𝑛𝑑 𝑻𝑜𝑢𝑐𝒉)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568548709296504893)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568548708906180618/IMG_20261104_205137.jpg?ex=6b1a6852&is=6b1916d2&hm=d263d5ebc608d6e6573808f5c285d0c64cc2f0045b21e5bdf1b7081934e4a6f9&format=webp",
            peso: 2.5,
            color: 0x7fdc56
    },
    {
            titulo: "(𝑷𝑎𝑛𝑡𝘩𝑒𝑟 𝑺𝑛𝑖𝑝𝑒𝑟)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568547926291255367)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568547925838266469/4934f7513390c9cf9184fd98ca1d0940.jpg?ex=6b1a6797&is=6b191617&hm=570d19a99177c25f23207d5f2294c442b88b004c3da50b468e0f32cd75f77a8d&format=webp",
            peso: 2.5,
            color: 0xe396f6
    },
    {
            titulo: "(𝑲𝐞𝐲 𝑹𝐡𝐲𝐭𝒎)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568551435832926328)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568551435518349382/6m5uzroebi1a1.png?ex=6b1a6adc&is=6b19195c&hm=9c7b6871cffed1294e4cceed1e75fb3f79b397681823a40f61e3cc700d03b016&format=webp&quality=lossless&width=1024&height=728",
            peso: 2.5,
            color: 0xd5efb0
    },
    {
            titulo: "(𝐄𝑓𝑓𝑒𝑐𝑡𝑖𝑣𝑒 𝐒𝑝𝑎𝑐𝑖𝑛𝑔)",
            texto: `[___Haz click aquí para ver la información completa__](https://discord.com/channels/1562651581340582039/1567750298867605656/1568549700192440360)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568549699802374164/e87e9b7702e6408c94f7592ff67055fd.webp?ex=6b1a693e&is=6b1917be&hm=0d6675729dde132dc405f38df436073ceeca1ce31ef8834c46de34822320ff77&format=webp",
            peso: 2.5,
            color: 0x421f60
    },
    {
            titulo: "(𝐂𝒉𝒐𝒑 𝐅𝒆𝒊𝒏𝒕𝒔)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568549524132069416)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568549523570163813/7r92m2h2xc8c1.png?ex=6b1a6914&is=6b191794&hm=b5c6c24cea62643a349854ed1f4d51386c69430126eb8936fc7c6787d89a152e&format=webp&quality=lossless",
            peso: 2.5,
            color: 0xb31212
    },
    {
            titulo: "(𝑳𝑒𝑔 𝑪𝑎𝑛𝑛𝑜𝑛.)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568548815412269057)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568548814921670756/IMG_20261104_200223.jpg?ex=6b1a686b&is=6b1916eb&hm=16b7cef79514ca3c45836d3ebac10435256d327922c8fd5d9e68cf300be52d53&format=webp",
            peso: 2.5,
            color: 0xe18e0d
    },
    {
            titulo: "(𝑶𝒇𝒇𝑩𝒂𝒍𝒍 𝑴𝒐𝒗𝒆𝒎𝒆𝒏𝒕𝒔.)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568757620221808742)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568757619919687680/f25f7c880e188af3bb91ff6b9d61a994.png?ex=6b1a8222&is=6b1930a2&hm=d4c615d00336da5897ebde8a2dd241f8e6798609f790417e8fdc2f5988965e87&format=webp&quality=lossless&width=446&height=640",
            peso: 2.5,
            color: 0xe9c182
    },
    {
            titulo: "(𝐃𝒓𝒊𝒃𝒃𝒍𝒊𝒏𝒈 𝐂𝒂𝒑𝒂𝒃𝒊𝒍𝒊𝒕𝒊𝒆𝒔.)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568556366656700559)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568556366694584360/fb3357frkgeb1.png?ex=6b1a6f74&is=6b191df4&hm=05acd13058ec9536cce913fb292d1b03f7d4d64d6bacb72e7472b3d83edd1931&format=webp&quality=lossless&width=400&height=640",
            peso: 2.5,
            color: 0x000000
    },
    {
            titulo: "(𝑺𝒑𝒊𝒅𝒆𝒓 𝑾𝒆𝒃.)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1569553925269495820)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1569553925219295345/image.png?ex=6b1a1c00&is=6b18ca80&hm=8718ca769d412001bb7ef1db7f2d4bffd56958a419b508066cabe70696bdb271&format=webp&quality=lossless",
            peso: 2.5,
            color: 0xeaaa44
    },
    {
            titulo: "(𝟏𝑣𝟏 𝐄𝑚𝑝𝑒𝑟𝑜𝑟.)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1568553744638025801)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1568553744441016411/image-2.webp?ex=6b1a6d02&is=6b191b82&hm=97f53413edacb8c02dfb1eaf92c1ccb9c26546ff08c68c4a91409a1d82c8e4cf&format=webp",
            peso: 2.5,
            color: 0xeaaa44
    },
    {
            titulo: "(𝑫𝒐𝒃𝒃𝒆𝒓𝒎𝒂𝒏.)",
            texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750298867605656/1569559816949727292)`,
            imagen: "https://media.discordapp.net/attachments/1567750298867605656/1569559816593088522/image.png?ex=6b1a217d&is=6b18cffd&hm=43b4e53e2a8e49742050b779db55cd9b9825d1d8f0227ab767de3868481eeccc&format=webp&quality=lossless",
            peso: 2.5,
            color: 0xeaaa44
    },
    {
        titulo: "(𝐑𝑎𝑣𝑒𝑛 𝐓ℎ𝑖𝑒𝑓 ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1569548406320533587)`,
        imagen: "https://media.discordapp.net/attachments/1563026316104572990/1569508634725974056/ae66bec8468787afffc7150c960b0a7e.png?ex=6b1a9a92&is=6b194912&hm=5ad20cad91db87dced5281eb7286f92ecad7c2ae23d6cb462dc6480dc81cf844&format=webp&quality=lossless",
        peso: 1.5,
        color: 0x3B2358
    },
    {
        titulo: "(  𝐔𝑛𝑑𝑒𝑟𝑑𝑜𝑔 ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1569548828888010853)`,
        imagen: "https://media.discordapp.net/attachments/1563026316104572990/1569501196807577641/e3f93d8602bdd7dd06cc441e73ae4715.png?ex=6b1a93a5&is=6b194225&hm=85081ac669348ae80ca754fe9d28bfdd997423118939717b57db5efa7cc28333&format=webp&quality=lossless",
        peso: 1.5,
        color: 0xbfbf1f
    },
    {
        titulo: "( 𝐂𝑜𝑛𝑠𝑡𝑟𝑖𝑐𝑡𝑖𝑜𝑛 ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1569549528254648360)`,
        imagen: "https://media.discordapp.net/attachments/1563026316104572990/1569183668579082331/0b19591e963a5328d18fa9990c67fbc8.png?ex=6b1abd6c&is=6b196bec&hm=84722eb8be29cd442285db6bf745a05abf8d61db87367d68907bb3927bf190a1&format=webp&quality=lossless",
        peso: 1.5,
        color: 0x9acd32
    },
    {
        titulo: "(𝑲𝑖𝑛𝑔 𝑺𝒉𝑜𝑡 ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1569551628254707772)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1569551628346990676/2f60fe6edfdf9e815f56e2acb9abdbeb.jpg?ex=6b1ac29d&is=6b19711d&hm=1a5d9c78c42393fd124108be72c304c60412fecd7a1a0e9b7c910f4939db2a83&format=webp",
        peso: 1.5,
        color: 0xe62e2e
    },
    {
        titulo: "(𝑵𝒊𝒏𝒋𝒂 𝑺𝒕𝒆𝒑𝒔. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572716618595836105)`,
        imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572294873271369800/73e5138cb852f8d95ce0e0b537a328a4.jpg?ex=6b1ada35&is=6b1988b5&hm=58824c0325e0bfece5edc8313f6f32743e028edaff10b9ddfeaca3972dff37b0&format=webp",
        peso: 1.5,
        color: 0xa8e6a8
    },
    {
        titulo: "(𝑺𝒄𝒂𝒗𝒆𝒏𝒈𝒆𝒓. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572717050369941636)`,
        imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572297309469802587/8eaf37f6d207bbbf2e22f6ca463ce35c.jpg?ex=6b1a33ba&is=6b18e23a&hm=8d2e91908c09e8d8eb5471d45332c2379bc3a3a9bc10534d64d67f62c15e5ca6&format=webp",
        peso: 1.5,
        color: 0xd48888
    },
    {
        titulo: "(𝑮𝒚𝒓𝒐 𝑺𝒉𝒐𝒕. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572715303899758694)`,
        imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572300884015190076/0e94f284f899dcee959b3a789aa73fa6.jpg?ex=6b1a370e&is=6b18e58e&hm=9dac1c5561d7d39fbf9be320fcd32e759baa3e82ed2a8bfec93f132fb5f970d0&format=webp",
        peso: 1.5,
        color: 0xf08c3a
    },
    {
        titulo: "(𝑷𝒉𝒚𝒔𝒊𝒄𝒂𝒍 𝑴𝒐𝒏𝒔𝒕𝒆𝒓. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1573478003185557574)`,
        imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572312438056157315/9b6f5e964ed55e000c33c01cb82a73d9.jpg?ex=6b1a41d1&is=6b18f051&hm=e8f348b433d3cfa4a5689f5c310ce9542002226eed4937cfbef536c4c60c5029&format=webp",
        peso: 1.5,
        color: 0x4a7a3a
    },
    {
        titulo: "(𝑮𝒍𝒂𝒎. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572717835678122144)`,
        imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572313322290679961/7a414415e742ad4e895aaed20eb58371.jpg?ex=6b1a42a4&is=6b18f124&hm=d9d528a4673a208aaa2bf9a18db92816cf392b29a65aeb3650dcaddcf4425cfc&format=webp&width=712&height=1024",
        peso: 1.5,
        color: 0x2b2b2b
    },
    {
        titulo: "(𝑬𝒙𝒑𝒍𝒐𝒔𝒊𝒗𝒆 𝑺𝒑𝒆𝒆𝒅. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572715986329669672)`,
        imagen: "https://media.discordapp.net/attachments/1572263133085442058/1572317248524390500/a598fce122caf5e53c545807ecb580f0.jpg?ex=6b1a464c&is=6b18f4cc&hm=f2ab20a1bbc51d75eb9c15490cf44c48b3f9a2e5519f9d57aee896d1a0e3610a&format=webp",
        peso: 1.5,
        color: 0x4a4a4a
    },
    {
        titulo: "(𝑰𝑙𝑙𝑢𝑠𝑜𝑟𝑦 𝑷𝑎𝑠𝑠𝑖𝑛𝑔 ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572720825121902672)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1572720824522113206/image.png?ex=6b1a6ca8&is=6b191b28&hm=da13a70286b37627eddc193ae86253977c9b129993f9011b8b0f88ed33be1add&format=webp&quality=lossless",
        peso: 1.5,
        color: 0xb0107a
    },
    {
        titulo: "(𝟏ᨈ𝟐 𝚁𝚎𝚕𝚒𝚊𝚋𝚕𝚎 𝙲𝚘𝚗𝚗𝚎𝚌𝚝𝚘𝚛. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1574077261043466411)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1574077260556796105/image.png?ex=6b1abeaf&is=6b196d2f&hm=8730c3b5326eff8846d286f394f32d641759282da765c586ffe594683560f4b2&format=webp&quality=lossless",
        peso: 1.5,
        color: 0xefc0c8
    },
    {
        titulo: "(𝑾𝒊𝒛𝒂𝒓𝒅 𝑫𝒓𝒊𝒃𝒃𝒍𝒊𝒏𝒈. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572718460709113898)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1572718459723190393/image.png?ex=6b1a6a74&is=6b1918f4&hm=47deb163760727903e57d9e588f6b7ee2c2e39c0d28a1086cd675d04a5b21b84&format=webp&quality=lossless",
        peso: 1.5,
        color: 0xb0107a
    },
    {
        titulo: "(𝑷𝒓𝒆𝒄𝒊𝒔𝒊𝒐𝒏 𝑷𝒂𝒔𝒔𝒊𝒏𝒈. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572718976042143835)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1572718975509471322/image.png?ex=6b1a6aef&is=6b19196f&hm=c9717f3497c5e71dab2a83b0035fdf47ea89d3e0b24fd846dab74c4537a471cb&format=webp&quality=lossless",
        peso: 1.5,
        color: 0x7ec8e3
    },
    {
        titulo: "(𝑺𝒍𝒊𝒑𝒑𝒆𝒓𝒚 𝑫𝒓𝒊𝒃𝒃𝒍𝒊𝒏𝒈. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1572719395187326987)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1572719394864373781/image.png?ex=6b1a6b53&is=6b1919d3&hm=9f40bc5cd5a418f683720fdec696f17b3416ee3d54ca17e25b5d0a8f405339d7&format=webp&quality=lossless&width=712&height=1024",
        peso: 1.5,
        color: 0x7ec8e3
    },
    {
        titulo: "(𝑰𝑟𝑜𝑛 𝑴𝑎𝑟𝑘𝑠𝑚𝑎𝑛. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1568559167613182002)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1568559167214460928/IMG_20261022_004835.jpg?ex=6b1a720f&is=6b19208f&hm=e10a1a9c51dd6ab68acf169c17fefd27faeb054fc619146a19737be3c6321020&format=webp",
        peso: 1.5,
        color: 0x8a828d
    },
    {
        titulo: "(𝑨𝑙𝑙 𝑹𝑜𝑢𝑛𝑑𝑒𝑟. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1568558595602255872)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1568558595262513183/IMG_20261022_032111.jpg?ex=6b1a7187&is=6b192007&hm=d4d3597c41b607c2026139929d855fc416cf6d042423c3f49e1e5f9f85b9dd77&format=webp",
        peso: 1.5,
        color: 0x8e12c2
    },
    {
        titulo: "(𝐄𝒎𝒑𝒆𝒓𝒐𝒓'𝒔 𝐑𝒐𝒖𝒕𝒆 ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1568551164369313862)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1568551163995889815/ch-250-spoilers-what-the-last-play-of-the-chapter-tells-us-v0-n2vw4bddnggc1.png?ex=6b1a6a9b&is=6b19191b&hm=d6db86ae1d47991b39f98da48b0e0ae1d149f37f3620397e32baae5801847602&format=webp&quality=lossless&width=1280&height=919",
        peso: 1.5,
        color: 0x5a8ae0
    },
    {
        titulo: "(𝐂𝑢𝑟𝑣𝑒 𝐒𝑡𝑟𝑒𝑎𝑚 . ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1568550525140598856)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1568550524956184626/image-1.webp?ex=6b1a6a03&is=6b191883&hm=0b93251e11fdf64fe55b9d0965b0cd369999a81e153e33d748aba13c20011cd4&format=webp",
        peso: 1.5,
        color: 0x3bceb0
    },
    {
        titulo: "(𝑩𝑟𝑒𝑎𝑘𝑡h𝑟𝑜𝑢h𝑔. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1568550791684300893)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1568550791369986108/1323f52a1255d43763bd350672a63e7d.jpg?ex=6b1a6a42&is=6b1918c2&hm=ee9787a62368ffb6a2d146c4f6e541845b97a3a4ab4033b406bf8376ac487caf&format=webp",
        peso: 1.5,
        color: 0xc0156b
    },
    {
        titulo: "(𝑨𝑐𝑟𝑜𝑏𝑎𝑡𝑖𝑐 𝑺𝑡𝑟𝑖𝑘𝑖𝑛𝑔. ꒷︶)",
        texto: `[___Haz click aquí para ver la información completa___](https://discord.com/channels/1562651581340582039/1567750423505539173/1568559513592795267)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1583022705173733396/image.png?ex=6b26da88&is=6b258908&hm=8cd2646cb40dc299520d34a827c4ee1097bc4241d32f541d8b99a67cd7e84b0e&format=webp&quality=lossless",
        peso: 1.5,
        color: 0x21d34a
    },
    {
        titulo: "(𝑵𝒊𝒎𝒃𝒍𝒆 𝑫𝒓𝒊𝒃𝒃𝒍𝒊𝒏𝒈. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1572725320421736481)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1572725320157499433/image.png?ex=6b1a70d8&is=6b191f58&hm=1a8e06dd6b64147b50692e92a2db035ab0381e6a893790684c22a14ce5d5ee0a&format=webp&quality=lossless",
        peso: 1,
        color: 0x2aa0b0 
    },
    {
        titulo: "(𝑩𝒂𝒄𝒌𝒔𝒑𝒊𝒏. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1572725638303842484)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1572725638002118716/image.png?ex=6b1a7123&is=6b191fa3&hm=086e2b563c3085c674d33dc2d31e8ca747fc54dd0e01e16b050f7bf931df91b2&format=webp&quality=lossless",
        peso: 1,
        color: 0x2aa0b0 
    },
    {
        titulo: "(𝐀𝑐𝑒 𝐄𝑎𝑡𝑒𝑟 ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1569547583628509184)`,
        imagen: "https://media.discordapp.net/attachments/1563026316104572990/1569522544254394449/a2eba5f936989c3829ee9b8698b2d851.png?ex=6b1aa786&is=6b195606&hm=8577cad5d619c8d182ddb729a2682881224e2d5a3126b08b7f5f056bcb70116d&format=webp&quality=lossless",
        peso: 1,
        color: 0x7a5a90 
    },
    {
        titulo: "(𝑺𝑛𝑎𝑘𝑒 𝑩𝑖𝑡𝑒 ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1569551132282454147)`,
        imagen: "https://media.discordapp.net/attachments/1563015921109569738/1569549757209247845/608c3215fe2e043e1c4bbefedc476842.jpg?ex=6b1ac0de&is=6b196f5e&hm=f9353164be59de35d04f3780803af0eaa24174cdfb0e53c84d237b390c6389cf&format=webp",
        peso: 1,
        color: 0x9acd32 
    },
    {
        titulo: "(𝑴𝒐𝒏𝒔𝒕𝒆𝒓 𝑫𝒓𝒊𝒃𝒃𝒍𝒊𝒏𝒈. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1572718641277964368)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1572718640862855188/image.png?ex=6b1a6a9f&is=6b19191f&hm=4c8333358ee619627b9ad4cf2d83587aeb0d24783ff8115a7bdb4801f20af239&format=webp&quality=lossless",
        peso: 1,
        color: 0xe8d020 
    },
    {
        titulo: "(𝑬𝑚𝑝𝑒𝑟𝑜𝑟 𝑰𝑚𝑝𝑎𝑐𝑡. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568554408482963526)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568554407925125170/IMG_20261023_170423.jpg?ex=6b1a6da1&is=6b191c21&hm=9e7e2063ac9e2f75ad93e17acaf3bbd8ebd894a899eae98c00df64ba038ed30d&format=webp",
        peso: 1,
        color: 0x5a8ae0 
    },
    {
        titulo: "(𝑩𝑒𝑎𝑢𝑡𝑖𝑓𝑢𝑙 𝑷𝑟𝑒𝑐𝑖𝑠𝑖𝑜𝑛. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568554690315034776)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568554689996263435/IMG_20261023_173521.jpg?ex=6b1a6de4&is=6b191c64&hm=ee1bf2da6cbea7a0a8f51cc98f95bcb66c6ef70e62318f721a8da2f814acafa4&format=webp",
        peso: 1,
        color: 0xbb1b3f 
    },
    {
        titulo: "(𝐃𝑖𝑎𝑏𝑙𝑒 𝐏𝑜𝑙𝑦𝑣𝑎𝑙𝑒𝑛𝑡𝑒. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568555176002981968)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568555175667568771/9acbf1721c0e578c3895006120ea169b.webp?ex=6b1a6e58&is=6b191cd8&hm=40aa96dfc5e089392c3d4e95f6388b5bc6b7f99c362b5b8a1a49483346ce5719&format=webp",
        peso: 1,
        color: 0xf0e0b8 
    },
    {
        titulo: "(𝑷𝑒𝑟𝑓𝑒𝑐𝑡 𝑻𝑖𝑚𝑖𝑛𝑔.  ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1572719760100036618)`,
        imagen: "https://cdn.discordapp.com/attachments/1567750454824149043/1572719759789789455/image.png?ex=6b1bbd2a&is=6b1a6baa&hm=755697ddefa22780e4c4d9471632c49fc835f349b24f143fe20e76f25b0f2677",
        peso: 1,
        color: 0x5c0120 
    },
    {
        titulo: "(𝐅ormless . ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568555947201134592)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568555946853142529/c0bd47db2d58516a85ec5621526213f4.jpg?ex=6b1a6f10&is=6b191d90&hm=51c04f83ee00aae1b0579c1e7f86325c1df70ab86099b8e7bd939c9f606b5fae&format=webp",
        peso: 1,
        color: 0xc101b8
    },
    {
        titulo: "(𝑫𝑒𝑎𝑑 𝑩𝑎𝑙𝑙 ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568557187469414412)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568557187377406023/IMG_20261025_190316.jpg?ex=6b1a7037&is=6b191eb7&hm=265216eac0516ada335f9c55a22d55add41f900a057adddf38d6251a4b9a76d4&format=webp",
        peso: 1,
        color: 0xa0a0a0 
    },
    {
        titulo: "(𝐙𝑜𝑚𝑏𝑖𝑒 𝐃𝑟𝑖𝑏𝑏𝑙𝑖𝑛𝑔 . ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568560670130049044)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568560669492772915/1f5a143d62b90e00938e3ea29b51cb2f.jpg?ex=6b1a7376&is=6b1921f6&hm=4919d2cb9235f0362daacd15ceaea7deb70c10831b754c5e289d17f22953fdc5&format=webp",
        peso: 1,
        color: 0x7a5a90 
    },
    {
        titulo: "(𝑪𝑜𝑢𝑛𝑡𝑒𝑟 𝑫𝑟𝑖𝑏𝑏𝑙𝑖𝑛𝑔. ꒷︶)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1568757242013024456)`,
        imagen: "https://media.discordapp.net/attachments/1567750454824149043/1568757241681543326/ab5294972c25a7b89bda8133b95bd555.jpg?ex=6b1a81c8&is=6b193048&hm=6fcf371259f810d0b6917baaadf9467e5d52dd5ef5eafd38c35120fa08f25bcb&format=webp",
        peso: 1,
        color: 0xbb1b3f 
    },
    {
        titulo: "(𝐄𝐱-𝐅𝐨𝐫𝐜𝐞𝐝 𝐃𝐞𝐟𝐞𝐧𝐬𝐞)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1582537129454473397))`,
        imagen: "https://media.discordapp.net/attachments/1572239028777123990/1577512490567213076/image.png?ex=6b22a0be&is=6b214f3e&hm=936f5ca1f051241b36d66fb699b096ec89fedffd2d64d9cdd9d0d3661bf0e627&format=webp&quality=lossless",
        peso: 1,
        color: 0xffde40
    },

    {
        titulo: "(𝙏𝙖𝙣𝙠 𝙎𝙩𝙮𝙡𝙚)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750423505539173/1582537707786080276)`,
        imagen: "https://media.discordapp.net/attachments/1572239028777123990/1580387960140861582/4b993dacfd4cf22df306a54c6882fa4d.jpg?ex=6b228abb&is=6b21393b&hm=a2e583c7d0785f535d6925c1001d471737e19e982233c5a569b1cd322b25969c&format=webp",
        peso: 1.5,
        color: 0xd9b400
    },
    {
        titulo: "(𝑹𝒂𝒊𝒏𝒃𝒐𝒘 𝑪𝒖𝒕-𝑰𝒏)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750454824149043/1582538877430661202)`,
        imagen: "https://media.discordapp.net/attachments/1578056265958035598/1582309146940801024/e2q6nerrvnbh1.png?ex=6b22f07a&is=6b219efa&hm=69fc69146034e3990892ad62ac9a524e405b0cb37945c79c5eaa516f1a330566&format=webp&quality=lossless&width=1024&height=736",
        peso: 1,
        color: 0xcfe2f3
    },

    {
        titulo: "(𝑺𝒆𝒄𝒓𝒆𝒕 𝑳𝒆𝒂𝒅𝒆𝒓)",
        texto: `[Haz click aquí para ver la información completa](https://discord.com/channels/1562651581340582039/1567750423505539173/1583024452705456162)`,
        imagen: "https://media.discordapp.net/attachments/1567750423505539173/1583024465279979530/image.png?ex=6b26dc2b&is=6b258aab&hm=70aaa4aac651475b43010daa35551b3048e91f0246ea738b6d4f9b92ef6c279f&format=webp&quality=lossless",
        peso: 1.5,
        color: 0x5cecff
    },


];

module.exports = {
    name: 'weapon',
    data: new SlashCommandBuilder()
        .setName('weapon')
        .setDescription('Ven a demostrar cuáles son tus armas y habilidades en el campo de juego.'),
    
    async execute(interaction) {
        // Selección ponderada por peso
        const totalPeso = armas.reduce((sum, t) => sum + t.peso, 0);
        let random = Math.random() * totalPeso;
        let resultado = armas[armas.length - 1];

        for (const a of armas) {
            random -= a.peso;
            if (random <= 0) {
                resultado = a;
                break;
            }
        }

        const embed = new EmbedBuilder()
            .setTitle(`**__${resultado.titulo}__**`)
            .setDescription(resultado.texto)
            .setImage(resultado.imagen)
            .setColor(resultado.color)
            .setFooter({ text: `Usado por ${(interaction.user || interaction.author).tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};