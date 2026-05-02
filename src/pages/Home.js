import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Login from "./Login";
import logoLight from "../assets/logo-black.png";
import logoDark from "../assets/logo-white.png";

const cars = {
  auto: [
    {
      name:"Peugeot 308 GT", price:9000, brand:"Peugeot", year:"2023", fuel:"Essence", seats:5, color:"Vert", trunk:470,
      img:"https://images.unsplash.com/photo-1686464904082-3e54b3179184?w=600",
      gallery:[
        { url:"https://images.unsplash.com/photo-1686464904082-3e54b3179184?w=900", label:"Extérieur" },
        { url:"https://photos.auto-moto.com/32/2023/09/photos/337171/zoom-peugeot-308-restyl%C3%A9e.webp", label:"Intérieur" },
        { url:"https://www.chasingcars.com.au/wp-content/uploads/2023/01/MY22-Peugeot-308-GT-Premium-Wagon-25.jpg", label:"Détail" }
      ]
    },
    {
      name:"Toyota Corolla Hybrid", price:7500, brand:"Toyota", year:"2024", fuel:"Hybride", seats:5, color:"Blanc", trunk:361,
      img:"https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=600",
      gallery:[
        { url:"https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=900", label:"Extérieur" },
        { url:"https://i.pcmag.com/imagery/reviews/06TS6g03E4x4u2SQGErr8D2-1.fit_lim.size_1280x768.v_1578100197.jpg", label:"Intérieur" },
        { url:"https://cars.usnews.com/static/images/Auto/custom/14429/2020_Corolla_Hybrid_LE_77.jpg", label:"Détail" }
      ]
    },
    {
      name:"VW Golf 8 R-Line", price:12000, brand:"VW", year:"2023", fuel:"Essence", seats:5, color:"Gris", trunk:380,
      img:"https://tse3.mm.bing.net/th/id/OIP.ClNy4N4Pj87yD9IXbZkzpgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse3.mm.bing.net/th/id/OIP.ClNy4N4Pj87yD9IXbZkzpgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://tse4.mm.bing.net/th/id/OIP.oxOGOwVaEZur0eZkyeM7RgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://www.largus.fr/images/styles/max_1300x1300/public/2024-07/audi-q6-e-tron-2023-007.jpg?itok=XSu0A_6_", label:"Détail" }
      ]
    },
    {
      name:"Citroen C3", price:8200, brand:"Citroen", year:"2022", fuel:"Essence", seats:5, color:"Gris", trunk:480,
      img:"https://tse2.mm.bing.net/th/id/OIP.pZycyiG1JI2pG3Qscb-CHAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse2.mm.bing.net/th/id/OIP.pZycyiG1JI2pG3Qscb-CHAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://www.hrmotor.com/wp-content/uploads/vehiculos/citroen-c3-aircross-1.2-puretech-110-c-series-01tqx00000356utiay-5.jpeg", label:"Intérieur" },
        { url:"https://a0.cdnfan.com/images/M/1/1/9/2/dacia-bigster_hd_163047.jpg", label:"Détails" }
      ]
    },
    {
      name:"Range Rover Sport", price:23000, brand:"Land Rover", year:"2024", fuel:"Diesel", seats:5, color:"Blanc", trunk:780,
      img:"https://images.unsplash.com/photo-1690801577571-8649d808103d?w=600",
      gallery:[
        { url:"https://images.unsplash.com/photo-1690801577571-8649d808103d?w=900", label:"Extérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.-q_KGzZRIVutFK5C6rUKOwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur Luxe" },
        { url:"https://tse4.mm.bing.net/th/id/OIP.MF1PgXe1wnluRXAJZqd-QgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Détails" }
      ]
    },
    {
      name:"Opel Mokka", price:13000, brand:"Opel", year:"2023", fuel:"Essence", seats:5, color:"Vert Pistache", trunk:380,
      img:"https://img.itautomotive.fr/image/?apikey=e0510064ccc8c67347072c7ad88097c9&url=cdn.bymycar.eu/fr-bo/assets/images/vehicles/vo/1015094/68c7df6340e35.jpg&w=400&h=350&bg=FFFFFF&output=webp&q=75",
      gallery:[
        { url:"https://img.itautomotive.fr/image/?apikey=e0510064ccc8c67347072c7ad88097c9&url=cdn.bymycar.eu/fr-bo/assets/images/vehicles/vo/1015094/68c7df6340e35.jpg&w=400&h=350&bg=FFFFFF&output=webp&q=75", label:"Extérieur" },
        { url:"https://tse4.mm.bing.net/th/id/OIP.4tS02I8lpaC304qZO84a_QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://tse3.mm.bing.net/th/id/OIP.u9kNQbGI1L1ukaYGkXVF3QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Détails" }
      ]
    },
    {
      name:"Suzuki Ignis", price:9000, brand:"Suzuki", year:"2024", fuel:"Électrique", seats:5, color:"Blanc", trunk:594,
      img:"https://tse3.mm.bing.net/th/id/OIP.u5hmigMrpC1tN3MdGtSfHQHaEc?w=750&h=450&rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse3.mm.bing.net/th/id/OIP.u5hmigMrpC1tN3MdGtSfHQHaEc?w=750&h=450&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://tse1.mm.bing.net/th/id/OIP.wqGlYlAcYfEUpyZgmgYQ2QAAAA?w=300&h=200&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://tse4.mm.bing.net/th/id/OIP.RQVMs5s2LZFNc3ygYu7OBAHaFp?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Détails" }
      ]
    },
    {
      name:"Fiat 500", price:8000, brand:"Fiat", year:"2021", fuel:"Essence", seats:4, color:"Blanc", trunk:370,
      img:"https://tse2.mm.bing.net/th/id/OIP.804JMCOy2am15PTt4bPubAHaD8?pid=ImgDet&w=474&h=252&rs=1&o=7&rm=3",
      gallery:[
        { url:"https://tse3.mm.bing.net/th/id/OIP.Qc38NbfWQT_HrBswJ4FBAQHaE8?pid=ImgDet&w=474&h=316&rs=1&o=7&rm=3", label:"Extérieur" },
        { url:"https://th.bing.com/th/id/R.b61246e16c9834f0971e484b859b84a5?rik=IemS1rY2xlE43g&riu=http%3a%2f%2fmedias.autonews.fr%2fwp-content%2fuploads%2f2015%2f07%2f09101039%2ffiat-500-2015-essai-14.jpg&ehk=wHEX%2by1WEbauCMmiSoti7xG7SkT7vTR0ri2tvZ5vjrQ%3d&risl=&pid=ImgRaw&r=0", label:"Intérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.tAV5syYSOvqDZA-miIbmdAHaE8?pid=ImgDet&w=474&h=316&rs=1&o=7&rm=3", label:"Details" }
      ]
    },
    {
      name:"Hyundai Tucson", price:17000, brand:"Hyundai", year:"2024", fuel:"Hybride", seats:5, color:"Marron", trunk:620,
      img:"https://www.specialistvehicles.com/images/listing_photos//medium_1737_hyundai_tucson_atuo_hybrid_21_bronze_2.jpg",
      gallery:[
        { url:"https://www.specialistvehicles.com/images/listing_photos//medium_1737_hyundai_tucson_atuo_hybrid_21_bronze_6.jpg", label:"Extérieur" },
        { url:"https://www.specialistvehicles.com/images/listing_photos//medium_1737_hyundai_tucson_atuo_hybrid_21_bronze_9.jpg", label:"Intérieur" },
        { url:"https://www.specialistvehicles.com/images/listing_photos//medium_1737_hyundai_tucson_atuo_hybrid_21_bronze_10.jpg", label:"Détails" }
      ]
    },
    {
      name:"Kia Sportage", price:16400, brand:"Kia", year:"2023", fuel:"Essence", seats:5, color:"Vert kaki", trunk:587,
      img:"https://tse3.mm.bing.net/th/id/OIP.pl_IUJkCAO9cA6u7eDZtPwHaEP?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://cdn.syarah.com/photos-thumbs/online-v1/0x426/online/posts/219068/orignal-1729537596-231.jpg", label:"Extérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.3zYTzamGaqAcTWc6nM10ZAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://www.kia.com/content/dam/kwcms/kme/global/en/assets/vehicles/kia-sportage-nq5-my22/discover/kia-sportage-phev-gtl-my22-carousel-spaciousness-backseat.jpg", label:"Détails" }
      ]
    },
    {
      name:"Cupra Formentor", price:19600, brand:"Cupra", year:"2024", fuel:"Essence", seats:5, color:"Gris", trunk:420,
      img:"https://tse1.mm.bing.net/th/id/OIP.eio6peNArzjzLbixgoP4NwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse4.mm.bing.net/th/id/OIP.19TLM5yh644p7HNBqf7j4QHaEx?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://tse4.mm.bing.net/th/id/OIP.JHtgAtn93zIb2dsWQHKU_QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://tse4.mm.bing.net/th/id/OIP.NYm-HIbu7gbkoZ5LyH2bGwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Détails" }
      ]
    },
    {
      name:"Ford Puma", price:12000, brand:"Ford", year:"2023", fuel:"Diesel", seats:5, color:"Gris", trunk:456,
      img:"https://tse1.mm.bing.net/th/id/OIP.beBN5sMUMmwBUkrH7sHqFgAAAA?w=400&h=267&rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse1.mm.bing.net/th/id/OIP.beBN5sMUMmwBUkrH7sHqFgAAAA?w=400&h=267&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.kC0mvmbF3S0Zv7Akblu7NAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Détails" },
        { url:"https://tse1.mm.bing.net/th/id/OIP.IPNhR9JXkYEHi0UlibMEogHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" }
      ]
    },
    {
      name:"Ibiza", price:12000, brand:"Ibiza", year:"2025", fuel:"Hybride", seats:5, color:"Blanc", trunk:504,
      img:"https://tse4.mm.bing.net/th/id/OIP.lmDJqAism_2725tRbdTJHgHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse4.mm.bing.net/th/id/OIP.lmDJqAism_2725tRbdTJHgHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://th.bing.com/th?id=OIF.NFw%2fdKvFP7VrJGMbS%2bIjUw&r=0&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.-3VE6OPlDMuHaT99E040UAHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Profil" }
      ]
    },
    {
      name:"Ford Edge", price:24000, brand:"Ford", year:"2024", fuel:"Hybride", seats:7, color:"Noir", trunk:515,
      img:"https://www.rocar.es/wp-content/uploads/7-ano-ford-edge-2017.jpg",
      gallery:[
        { url:"https://www.rocar.es/wp-content/uploads/7-ano-ford-edge-2017.jpg", label:"Extérieur" },
        { url:"https://tse1.mm.bing.net/th/id/OIP.T7-74a0awMGtn8-DGVCtDgHaFU?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur 2" },
        { url:"https://www.jonathanmotorcars.com/imagetag/174/23/l/Used-2012-Ford-Focus-Titanium-1509220880.jpg", label:"Intérieur" }
      ]
    },
    {
      name:"Volvo XC40", price:23000, brand:"Volvo", year:"2025", fuel:"Électrique", seats:5, color:"Bleu", trunk:452,
      img:"https://tse2.mm.bing.net/th/id/OIP.I_Ihlr1chmCTVXEWDOQnWgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://smartcdn.gprod.postmedia.digital/driving/wp-content/uploads/2022/10/IMG_5311-scaled.jpg", label:"Extérieur" },
        { url:"https://hips.hearstapps.com/hmg-prod/images/265601-xc40-recharge-plug-in-hybrid-r-design-leather-charcoal-in-charcoal-1591085266.jpg?resize=980:*", label:"Intérieur" },
        { url:"https://www.volvocars.com/images/cs/v3/assets/blt0feaa88e629251fc/blt257319f9e964c261/679a2633ba0e651cca58ac4a/my26-xc40-overview-interior-4x3.jpg?branch=prod_alias&quality=85&format=auto&iar=0&w=1200&imdensity=1", label:"Détails" }
      ]
    },
    {
      name:"Skoda Superb", price:19500, brand:"Skoda", year:"2024", fuel:"Essence", seats:5, color:"Gris foncé", trunk:500,
      img:"https://tse3.mm.bing.net/th/id/OIP.E7gOSl6x_zHAzo8DKUuwfAHaEI?w=2329&h=1301&rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse3.mm.bing.net/th/id/OIP.ExrsuPHz2xcN1B1PVzIYIwHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3", label:"Extérieur" },
        { url:"https://cdn.skoda-storyboard.com/2025/03/OCT_FL_080_1124_low_115313af-768x576.jpg", label:"Intérieur" },
        { url:"https://static1.caroom.fr/guide/wp-content/uploads/2024/06/banquette-arriere-skoda-superb-combi-540x540.jpg", label:"Détails" }
      ]
    },
    {
      name:"Renault Captur", price:9000, brand:"Renault", year:"2024", fuel:"Hybride", seats:5, color:"Rouge", trunk:612,
      img:"https://tse2.mm.bing.net/th/id/OIP.TejgAA6UclJZ9theRPPO9QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse1.mm.bing.net/th/id/OIP.gnxYLcgbOUJpebiezvXGBgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.EkG-uEgcGMaaVjw8xe3HCAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur Premium" },
        { url:"https://www.largus.fr/images/images/renault-captur-hybride-145-22.jpeg", label:"Détail" }
      ]
    },
    {
      name:"Mercedes GLC", price:30000, brand:"Mercedes", year:"2024", fuel:"Diesel", seats:5, color:"Blanc", trunk:620,
      img:"https://tse1.mm.bing.net/th/id/OIP.u0sjKSvx4IOtaJZ3fi4oxQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse1.mm.bing.net/th/id/OIP.u0sjKSvx4IOtaJZ3fi4oxQHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://tse3.mm.bing.net/th/id/OIP.6FfhPerio2zxubkca0Hp3QHaE-?w=900&h=604&rs=1&pid=ImgDetMain&o=7&rm=3", label:"Intérieur" },
        { url:"https://immagini.alvolante.it/sites/default/files/styles/image_gallery_big/public/primo_contatto_galleria/2019/06/mercedes-glc-300d-2019_19.jpg?itok=LJfRjImY", label:"Détails" }
      ]
    }
  ],
  manual: [
    {
      name:"Volkswagen Golf", price:17000, brand:"Volkswagen", year:"2022", fuel:"Essence", seats:5, color:"Gris", trunk:391,
      img:"https://images.carexpert.com.au/resize/3000/-/app/uploads/2021/09/2022-volkswagen-golf-r-line-12.jpg",
      gallery:[
        { url:"https://images.holley.com/03-2022-volkswagen-gti.jpg", label:"Extérieur" },
        { url:"https://www.largus.fr/images/images/volkswagen-golf-8-essai-2020-12.jpg", label:"Intérieur" },
        { url:"https://www.topgear-magazine.fr/wp-content/uploads/2019/12/volkswagen_golf_8-essai_9.jpg", label:"Détails" }
      ]
    },
    {
      name:"Volkswagen Tiguan", price:18500, brand:"Volkswagen", year:"2025", fuel:"Essence", seats:5, color:"Rouge", trunk:391,
      img:"https://tflcar.com/wp-content/uploads/2023/09/2025-Volkswagen-Tiguan-1.jpg",
      gallery:[
        { url:"https://images0.autocasion.com/unsafe/820x461/unoauto/02/2047/0ab642fbf82184db76939323d7109863553c6fb7.jpeg", label:"Extérieur" },
        { url:"https://www.larevueautomobile.com/images/articles/Volkswagen/Tiguan-Allspace-TDI/Interieur/Volkswagen_Tiguan_Allspace_TDI_501.jpg", label:"Intérieur" },
        { url:"https://www.largus.fr/images/styles/max_1300x1300/public/images/vw-tiguan-vs-bmw-x1-2016-16.jpg", label:"Détails" }
      ]
    },
    {
      name:"Audi A3", price:19000, brand:"Audi", year:"2023", fuel:"Essence", seats:5, color:"Noir", trunk:355,
      img:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900",
      gallery:[
        { url:"https://img-ik.cars.co.za/ik-seo/carsimages/8714662/2023-Audi-A3-Sportback-14-TFSI-S-Line-Auto-35tfsi.jpg", label:"Extérieur" },
        { url:"https://www.largus.fr/images/styles/max_1300x1300/public/images/audi-a3-tfsi-33.jpg", label:"Intérieur FR" },
        { url:"https://www.dubicars.com/images/f0cf6a/w_1300x760/kavak/ad6a972f-8125-4e79-b7a0-7af6e449cdfb.jpg", label:"Détails" }
      ]
    },
    {
      name:"BMW Série 1", price:25000, brand:"BMW", year:"2024", fuel:"Essence", seats:5, color:"Blanc", trunk:311,
      img:"https://cdn.motor1.com/images/mgl/pbYnyY/s1/bmw-1er-m135-xdrive-2024.jpg",
      gallery:[
        { url:"https://photos.auto-moto.com/32/2024/06/photos/356250/zoom-nouvelle-bmw-s%C3%A9rie-1-vs-ancienne-s%C3%A9rie-1.webp", label:"Extérieur" },
        { url:"https://www.motorbiscuit.com/wp-content/uploads/2020/04/2020-BMW-2-Series-Gran-Coupe-interior.jpg", label:"i-Cockpit" },
        { url:"https://www.largus.fr/images/2023-07/BMW-Serie-1-2020-bd-2_0.jpg", label:"Détail" }
      ]
    },
    {
      name:"Ford Focus", price:15000, brand:"Ford Focus", year:"2023", fuel:"Hybride", seats:5, color:"Rouge", trunk:286,
      img:"https://assets-eu-01.kc-usercontent.com/3b3d460e-c5ae-0195-6b86-3ac7fb9d52db/3ec69383-0e3f-43f5-9a65-100e06cb7c3f/Ford%20Focus%20(4).jpg",
      gallery:[
        { url:"https://m.atcdn.co.uk/vms/media/{resize}/47130751075f480c932eeff9edcd50ea.jpg", label:"Extérieur" },
        { url:"https://www.ford.at/content/dam/guxeu/rhd/central/cars/2022-focus-st/launch/gallery/interior/ford-focus-mca-c519-eu-ST_08_C519_Focus_Int_Side_View_Cockpit_3-16x9-2160x1215_gt.jpg.renditions.original.png", label:"Intérieur" },
        { url:"https://www.wyborkierowcow.pl/wp-content/uploads/2021/06/ford-focus-cennik-2023-bagaznik3.jpg", label:"Détails" }
      ]
    },
    {
      name:"Volvo XC60", price:18500, brand:"Volvo", year:"2017", fuel:"Essence", seats:5, color:"Noir", trunk:391,
      img:"https://tse4.mm.bing.net/th/id/OIP.TkzvrOxukWzsfZ6uF2A-XwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      gallery:[
        { url:"https://tse4.mm.bing.net/th/id/OIP.mnc-KhQhmIAh8GcEElFd8AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", label:"Extérieur" },
        { url:"https://galerie.automobile.tn/min/2023/05/volvo-xc60-2.0-l-ultimate-dark-interior-74628.jpg", label:"Intérieur" },
        { url:"https://images.carexpert.com.au/resize/3000/-/app/uploads/2024/05/Volvo-XC60-Black-Edition-MY24-Stills-9.jpg", label:"Détails" }
      ]
    },
    {
      name:"Seat Ibiza", price:10000, brand:"Seat", year:"2024", fuel:"Essence", seats:5, color:"Bleu", trunk:328,
      img:"https://www.largus.fr/images/styles/max_1300x1300/public/2022-09/seat-ibiza-copa-2022-bleu-avd-mk-bd.jpg",
      gallery:[
        { url:"https://images.motorpoint.co.uk/vehicles/2022-07/20/1297893/3/1024.jpg", label:"Extérieur" },
        { url:"https://static1.caroom.fr/guide/wp-content/uploads/2023/01/poste-conduite-seat-ibiza-1536x1024.jpg", label:"Intérieur" },
        { url:"https://www.gtopcars.com/wp-content/uploads/2023/06/Seat-Ibiza-FR-2024.jpg", label:"Détails" }
      ]
    },
    {
      name:"Renault Captur ", price:12000, brand:"Renault", year:"2023", fuel:"Essence", seats:5, color:"Gris", trunk:303,
      img:"https://tse3.mm.bing.net/th/id/OIP.-jdsaI7hYSz8pT0Lrb46pAHaE8", gallery:[
        { url:"https://tse3.mm.bing.net/th/id/OIP.-jdsaI7hYSz8pT0Lrb46pAHaE8", label:"Extérieur" },
        { url:"https://www.automobile-magazine.fr/asset/cms/800x449/224310/config/171441/interieur-du-renault-captur-restyle-2024-vendu-en-trois-niveaux-dequipement.jpg", label:"Intérieur" },
        { url:"https://motorandauto.nl/wp-content/uploads/2024/10/2025-Renault-Captur-E-Tech-Hybride-two-tone-gris-rafale-gris-highland-Kleur-1024x683.webp", label:"Détails" }
      ]
    },
    {
      name:"Citroën C3", price:11000, brand:"Citroen", year:"2023", fuel:"Essence", seats:5, color:"Bleu", trunk:300,
      img:"https://cdn.motor1.com/images/mgl/mMxxyj/s3/citroen-c3.jpg",
      gallery:[
        { url:"https://www.largus.fr/images/2024-02/citroen-c3-2017-44_1.jpg", label:"Extérieur" },
        { url:"https://www.planetcarsz.com/img/carros/galeria/2022/10/citroen-c3-elle-2023-04-20221004130906-1600x900.jpg", label:"Intérieur" },
        { url:"https://assets.autoweek.nl/m/9jryg9ybjd52_1200.jpg", label:"Détails" }
      ]
    },
    {
      name:"PEUGOT 208", price:9800, brand:"PEUGOT", year:"2023", fuel:"Essence", seats:5, color:"Jaune", trunk:265,
      img:"http://autoenaccion.com.ar/wp-content/uploads/2022/11/peugeot-208-2023-restyling-recreacion-delantera-1.jpg",
      gallery:[
        { url:"https://ymimg1.b8cdn.com/uploads/car_model/8169/pictures/8673111/02.jpg", label:"Extérieur" },
        { url:"https://car-images.bauersecure.com/pagefiles/88957/peugeot_208_152.jpg", label:"Intérieur" },
        { url:"https://hiramnoriega.com/wp-content/uploads/2022/09/Peugeot-208-2023-9-1024x577.jpg", label:"Détails" }
      ]
    },
    {
      name:"Fiat 500", price:9400, brand:"Fiat", year:"2022", fuel:"Essence", seats:2, color:"Blanc", trunk:309,
      img:"https://images.drive.com.au/driveau/image/upload/c_fill,f_auto,g_auto,h_1080,q_auto:eco,w_1920/v1/cms/uploads/tch0dnpskvz3awvtihck",
      gallery:[
        { url:"https://images.drive.com.au/driveau/image/upload/c_fill,f_auto,g_auto,h_674,q_auto:eco,w_1200/cms/uploads/golqoomypb9mo0avqs7m", label:"Extérieur" },
        { url:"https://tse2.mm.bing.net/th/id/OIP.tU7Goxa3QFkPPqMOvKHFigHaEK", label:"Intérieur" },
        { url:"https://www.largus.fr/images/styles/max_1300x1300/public/images/0nc8169.jpg", label:"Détail" }
      ]
    },
    {
      name:"Hyundai i20", price:9200, brand:"Hyundai", year:"2023", fuel:"Essence", seats:5, color:"Gris", trunk:352,
      img:"https://images.netdirector.co.uk/gforces-auto/image/upload/q_auto,c_fill,f_auto,fl_lossy,w_1200/auto-client/c7603236043bab7dd8a1de1376d130f5/i20_se_connect_studio_aurora_grey.png",
      gallery:[
        { url:"https://tse3.mm.bing.net/th/id/OIP.OWoAbFWC_wl0ll4un-40kQHaE8", label:"Extérieur" },
        { url:"https://images.caradisiac.com/images/6/4/9/8/206498/S0-retrouvez-nous-demain-pour-decouvrir-en-live-la-nouvelle-hyundai-i20-785696.jpg", label:"Intérieur" },
        { url:"https://www.medidasdecoches.com/fotos/extra/hyundai-i20-2021-extra1.jpg", label:"Détails" }
      ]
    },
    {
      name:"Audi Q3", price:28900, brand:"Audi", year:"2021", fuel:"Essence", seats:5, color:"Blanc", trunk:325,
      img:"https://images.caricos.com/a/audi/2021_audi_q3_sportback_tfsi_e/images/2560x1440/2021_audi_q3_sportback_tfsi_e_1_2560x1440.jpg",
      gallery:[
        { url:"https://images.caricos.com/a/audi/2021_audi_q3_sportback_tfsi_e/images/2560x1440/2021_audi_q3_sportback_tfsi_e_16_2560x1440.jpg", label:"Extérieur" },
        { url:"https://pictures.dealer.com/p/prestigeaudiflaoa/1754/1adc5d55ce78681a1d92a4427c6b371cx.jpg", label:"Intérieur" },
        { url:"https://www.coches.com/fotos_historicas/audi/Q3-Sportback/59280150b8672b4a74dd277894a4c99e.jpg", label:"Détails" }
      ]
    },
    {
      name:"Skoda Fabia", price:9800, brand:"Skoda", year:"2019", fuel:"Essence", seats:5, color:"Noir", trunk:380,
      img:"https://car-automobiles.fr/medias/photos-vn/generique/fabia-noir.jpg",
      gallery:[
        { url:"https://keplersoft.s3-eu-west-1.amazonaws.com/0037/02/e2b70b92215027cee5dfbb70e966b08d86bdbd90.jpeg", label:"Extérieur" },
        { url:"https://www.frenchdriver.fr/media/upload/2018/11/essai-skoda-fabia-facelift-2018-frenchdriver-1-017.jpg", label:"Intérieur" },
        { url:"https://gcars.pt/wp-content/uploads/2021/02/FB_IMG_1607635227479-1024x683.jpg", label:"Détails" }
      ]
    },
    {
      name:"Renault Megane", price:10800, brand:"Renault", year:"2023", fuel:"Essence", seats:5, color:"Bleu", trunk:351,
      img:"https://images.businessonline.it/news/original/nuova-renault-megane-2023-molto-pi-che-una-city-car-auto-evoluta-completa-e-dai-bassi-consumi-4048541.jpg",
      gallery:[
        { url:"https://www.topgear.com/sites/default/files/cars-car/carousel/2020/12/18392-mganesport.jpg", label:"Extérieur" },
        { url:"https://www.autopediame.com/storage/images/Renault/Megane%20Sedan%202023/Megane.jpg", label:"Intérieur" },
        { url:"https://tse1.mm.bing.net/th/id/OIP.xVxxihJ2g50hJYkE25cL5AHaE8", label:"Détails" }
      ]
    },
    {
      name:"Mercedes-Benz Classe C", price:32000, brand:"Mercedes", year:"2023", fuel:"Essence", seats:5, color:"Blanc", trunk:450,
      img:"https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600",
      gallery:[
        { url:"https://images.unsplash.com/photo-1590362891991-f776e747a588?w=900", label:"Extérieur" },
        { url:"https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=900", label:"Intérieur" },
        { url:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900", label:"Détail" }
      ]
    },
    {
      name:"Hyundai i10", price:7000, brand:"Hyundai", year:"2019", fuel:"Essence", seats:4, color:"Noir", trunk:211,
      img:"https://i.ytimg.com/vi/LNL2FeBHGsU/maxresdefault.jpg",
      gallery:[
        { url:"https://cdn8.ouedkniss.com/1600/medias/announcements/images/kGQN5/BIfCEUJsvcvuiJmHeZnEMdbzUBSHGVV76qjPLwQf.jpg", label:"Extérieur" },
        { url:"https://www.automobile-magazine.fr/asset/cms/800x449/211784/config/159215/la-hyundai-i10-restylee-a-linterieur.jpg", label:"Intérieur Rétro" },
        { url:"https://tse3.mm.bing.net/th/id/OIP.cACGSsFA9ScOxlZ7S8vAbwHaEK", label:"Détails" }
      ]
    },
    {
      name:"Porsche Cayenne", price:29500, brand:"Porsche", year:"2020", fuel:"hybride", seats:5, color:"Noir", trunk:500,
      img:"https://africars24.com/wp-content/uploads/2023/02/Porsche-Cayenne-Turbo-GT-Coupe-2023-5-scaled.jpeg",
      gallery:[
        { url:"https://www.motortrend.com/uploads/2023/10/013-2024-porsche-cayenne-s-e-hybrid-turbo-e-hybrid-front-view.jpg", label:"Extérieur" },
        { url:"https://www.largus.fr/images/styles/max_1300x1300/public/images/porsche-cayenne-coupe-2019-22.jpg", label:"Intérieur Sport" },
        { url:"https://images.caricos.com/p/porsche/2022_porsche_cayenne_turbo_gt/images/2560x1440/2022_porsche_cayenne_turbo_gt_136_2560x1440.jpg", label:"Détails" }
      ]
    },
    {
      name:"Mercedes-Benz Classe A", price:30000, brand:"Mercedes", year:"2020", fuel:"Essence", seats:2, color:"Rouge", trunk:285,
      img:"https://get.wallhere.com/photo/car-red-vehicle-Mercedes-Benz-side-view-sports-car-AMG-wheel-mercedes-land-vehicle-automotive-design-automobile-make-family-car-compact-car-mercedes-benz-a-class-hatchback-a-class-w176-562332.jpg",
      gallery:[
        { url:"https://www.venteauto.ch/sites/default/files/2_128.jpg", label:"Extérieur" },
        { url:"https://i.ytimg.com/vi/xS0id6_Zxf8/maxresdefault.jpg", label:"Baquet Sport" },
        { url:"https://imagenes.km77.com/fotos/bbtcontent/clippingnew/KM7KPH20150627_0026/full.jpg", label:"Détails" }
      ]
    }
  ]
};

const SAMPLE_HISTORY = [
  { id:"CAR102", car:"VW Golf 8 R-Line", brand:"VW", img:"https://images.unsplash.com/photo-1724620962847-adff7bdcb237?w=400", start:"12/05/2024", end:"15/05/2024", price:42000, fuel:"Essence", user:"@user_dz", lieu_prise:"Béjaïa Centre", lieu_retour:"Béjaïa Centre", statut:"terminée", rating:5, comment:"Super expérience !" },
  { id:"CAR101", car:"Renault Clio 5", brand:"Renault", img:"https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400", start:"01/05/2024", end:"04/05/2024", price:25200, fuel:"Essence", user:"@user_dz", lieu_prise:"Aéroport Béjaïa", lieu_retour:"Béjaïa Centre", statut:"terminée", rating:4, comment:"Bonne voiture, je recommande." },
  { id:"CAR103", car:"BMW Série 3 M", brand:"BMW", img:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=400", start:"20/06/2024", end:"22/06/2024", price:36000, fuel:"Essence", user:"@user_dz", lieu_prise:"Béjaïa Centre", lieu_retour:"Béjaïa Centre", statut:"confirmée", rating:0, comment:"" },
  { id:"CAR104", car:"Tesla Model 3", brand:"Tesla", img:"https://images.unsplash.com/photo-1617704548623-340376564e68?w=400", start:"18/06/2024", end:"19/06/2024", price:30000, fuel:"Électrique", user:"@user_dz", lieu_prise:"Béjaïa Centre", lieu_retour:"Aéroport Béjaïa", statut:"en cours", rating:0, comment:"" }
];

const CONDITIONS = [
  ["1. Âge minimum","Le conducteur doit avoir au moins 21 ans et posséder un permis valide depuis 2 ans minimum."],
  ["2. Caution","Une caution est bloquée sur carte bancaire à la remise du véhicule."],
  ["3. Carburant","Le véhicule est remis avec le plein et doit être rendu avec le plein. Frais de 3 000 DA sinon."],
  ["4. Kilométrage","200 km/jour inclus. Supplément de 20 DA/km au-delà."],
  ["5. Assurance","Assurance tous risques incluse. Franchise de 50 000 DA."],
  ["6. Annulation","Gratuite jusqu'à 24h avant. Après ce délai, 1 journée facturée."],
  ["7. Retard","Retard > 1h = journée supplémentaire facturée."],
  ["8. Animaux","Animaux non autorisés."],
  ["9. Tabac","Interdit à bord. Frais de 5 000 DA applicables."],
  ["10. Dommages","Tout dommage non couvert sera facturé selon barème."]
];

const STATUT_COLOR = { confirmée:"#22c55e", "en cours":"#3b82f6", terminée:"#888", annulée:"#ef4444" };
const STATUT_BG    = { confirmée:"rgba(34,197,94,0.12)", "en cours":"rgba(59,130,246,0.12)", terminée:"rgba(136,136,136,0.12)", annulée:"rgba(239,68,68,0.12)" };
const initials     = n => n.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
const avatarColors = ["#ff7e20","#e05c00","#c94f00","#b84600","#ff9a50"];
const getColor     = n => avatarColors[n.charCodeAt(0)%avatarColors.length];

/* ============================================================
   CUSTOM CALENDAR
   ============================================================ */
function CustomCalendar({ startDate, endDate, onStartChange, onEndChange, onClose, onConfirm }) {
  const today = new Date();
  const [viewYear, setViewYear]   = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selecting, setSelecting] = useState("start");

  const MONTHS_FR = ["JANVIER","FÉVRIER","MARS","AVRIL","MAI","JUIN","JUILLET","AOÛT","SEPTEMBRE","OCTOBRE","NOVEMBRE","DÉCEMBRE"];
  const DAYS_FR   = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

  const getDaysInMonth = (y,m) => new Date(y,m+1,0).getDate();
  const getFirstDay    = (y,m) => { let d=new Date(y,m,1).getDay(); return d===0?6:d-1; };
  const parseDate      = str  => { if(!str)return null; const[d,m,y]=str.split("/"); return new Date(y,m-1,d); };
  const formatDate     = date => `${String(date.getDate()).padStart(2,"0")}/${String(date.getMonth()+1).padStart(2,"0")}/${date.getFullYear()}`;
  const formatDisplay  = str  => { if(!str)return null; const[d,m,y]=str.split("/"); const mn=["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Aoû","Sep","Oct","Nov","Déc"]; return `${d} ${mn[parseInt(m)-1]} ${y}`; };

  const handleDayClick = day => {
    const clicked = new Date(viewYear,viewMonth,day);
    if(clicked<new Date(today.getFullYear(),today.getMonth(),today.getDate()))return;
    const formatted=formatDate(clicked);
    if(selecting==="start"){onStartChange(formatted);setSelecting("end");}
    else{if(parseDate(startDate)&&clicked<=parseDate(startDate)){onStartChange(formatted);setSelecting("end");}
         else{onEndChange(formatted);setSelecting("start");}}
  };

  const isStart   = d => startDate===formatDate(new Date(viewYear,viewMonth,d));
  const isEnd     = d => endDate===formatDate(new Date(viewYear,viewMonth,d));
  const isInRange = d => { const s=parseDate(startDate),e=parseDate(endDate),cur=new Date(viewYear,viewMonth,d); return s&&e&&cur>s&&cur<e; };
  const isPast    = d => new Date(viewYear,viewMonth,d)<new Date(today.getFullYear(),today.getMonth(),today.getDate());
  const prevMonth = () => { if(viewMonth===0){setViewMonth(11);setViewYear(y=>y-1);}else setViewMonth(m=>m-1); };
  const nextMonth = () => { if(viewMonth===11){setViewMonth(0);setViewYear(y=>y+1);}else setViewMonth(m=>m+1); };

  const daysCount=getDaysInMonth(viewYear,viewMonth);
  const firstDay=getFirstDay(viewYear,viewMonth);
  const cells=[...Array(firstDay).fill(null),...Array.from({length:daysCount},(_,i)=>i+1)];
  while(cells.length%7!==0)cells.push(null);

  return (
    <div className="cal-overlay" onClick={e=>{if(e.target.className==="cal-overlay")onClose();}}>
      <div className="cal-modal">
        <div className="cal-header-bar"><span>SÉLECTIONNER DATES DE LOCATION</span><button className="cal-close" onClick={onClose}>✕</button></div>
        <div className="cal-date-pills">
          <div className={`cal-pill${selecting==="start"?" cal-pill-active":""}`} onClick={()=>setSelecting("start")}>
            <span className="cal-pill-icon">📅</span>
            <div><span className="cal-pill-label">DATE DÉBUT</span><span className="cal-pill-val">{startDate?formatDisplay(startDate):"Choisir…"}</span></div>
          </div>
          <div className={`cal-pill${selecting==="end"?" cal-pill-active":""}`} onClick={()=>setSelecting("end")}>
            <span className="cal-pill-icon">📅</span>
            <div><span className="cal-pill-label">DATE FIN</span><span className="cal-pill-val">{endDate?formatDisplay(endDate):"Choisir…"}</span></div>
          </div>
        </div>
        <div className="cal-nav">
          <button onClick={prevMonth}>‹</button><span>{MONTHS_FR[viewMonth]} {viewYear}</span><button onClick={nextMonth}>›</button>
        </div>
        <div className="cal-grid">
          {DAYS_FR.map(d=><div key={d} className="cal-day-name">{d}</div>)}
          {cells.map((d,i)=>(
            <div key={i} className={`cal-day${!d?" cal-empty":""}${d&&isPast(d)?" cal-past":""}${d&&isStart(d)?" cal-start":""}${d&&isEnd(d)?" cal-end":""}${d&&isInRange(d)?" cal-range":""}${d&&!isPast(d)?" cal-clickable":""}`}
              onClick={()=>d&&!isPast(d)&&handleDayClick(d)}>{d||""}</div>
          ))}
        </div>
        <div className="cal-actions">
          <button className="cal-btn-cancel" onClick={onClose}>ANNULER</button>
          <button className="cal-btn-confirm" onClick={()=>{if(startDate&&endDate)onConfirm();}}>CONFIRMER LES DATES</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   HISTORIQUE MODAL
   ============================================================ */
function HistoriqueModal({ onClose }) {
  const [visible, setVisible] = useState(false);
  const [filter,  setFilter]  = useState("toutes");
  useEffect(()=>{ setTimeout(()=>setVisible(true),10); },[]);
  const close=()=>{ setVisible(false); setTimeout(onClose,380); };
  const filtered=filter==="toutes"?SAMPLE_HISTORY:SAMPLE_HISTORY.filter(r=>r.statut===filter);
  const formatDateFrench=dateStr=>{ if(!dateStr)return""; const[day,month,year]=dateStr.split("/"); const months=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"]; return`${parseInt(day)} ${months[parseInt(month)-1]} ${year}`; };
  const getDaysCount=(start,end)=>{ const parseD=str=>{const[d,m,y]=str.split("/");return new Date(y,m-1,d);}; const diff=Math.round((parseD(end)-parseD(start))/86400000); return diff>0?diff:0; };

  return (
    <div className={`hist-overlay${visible?" hist-overlay-visible":""}`} onClick={close}>
      <div className={`hist-modal${visible?" hist-modal-visible":""}`} onClick={e=>e.stopPropagation()}>
        <div className="hist-header">
          <div className="hist-header-left">
            <span className="hist-header-icon">📅</span>
            <div><h2>Historique des réservations</h2><span>{SAMPLE_HISTORY.length} réservation{SAMPLE_HISTORY.length>1?"s":""}</span></div>
          </div>
          <button className="hist-close" onClick={close}>✕</button>
        </div>
        <div className="hist-filters">
          {["toutes","confirmée","en cours","terminée","annulée"].map(f=>(
            <button key={f} className={`hf-btn${filter===f?" hf-active":""}`} onClick={()=>setFilter(f)}
              style={filter===f&&f!=="toutes"?{background:STATUT_COLOR[f],borderColor:STATUT_COLOR[f],color:"#fff"}:{}}>
              {f==="toutes"?"Toutes":f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>
        <div className="hist-list">
          {filtered.length===0&&<div className="hist-empty"><span>🚗</span><p>Aucune réservation trouvée</p></div>}
          {filtered.map((r,i)=>{
            const daysCount=getDaysCount(r.start,r.end);
            const dailyPrice=Math.round(r.price/daysCount);
            return(
              <div className="hist-card" key={r.id} style={{animationDelay:`${i*0.05}s`}}>
                <div className="hc-image">
                  <img src={r.img} alt={r.car} loading="lazy"/>
                  <div className="hc-statut" style={{background:STATUT_BG[r.statut],color:STATUT_COLOR[r.statut],border:`1px solid ${STATUT_COLOR[r.statut]}`}}>
                    {r.statut.charAt(0).toUpperCase()+r.statut.slice(1)}
                  </div>
                </div>
                <div className="hc-content">
                  <div className="hc-header">
                    <div className="hc-title"><span className="hc-brand">{r.brand}</span><h3 className="hc-name">{r.car}</h3></div>
                    <div className="hc-id">#{r.id}</div>
                  </div>
                  <div className="hc-dates">
                    <div className="hc-date-range">
                      <div className="hc-date-item"><span className="date-icon">📅</span><div><span className="date-label">Début</span><strong className="date-value">{formatDateFrench(r.start)}</strong></div></div>
                      <span className="date-arrow">→</span>
                      <div className="hc-date-item"><span className="date-icon">🏁</span><div><span className="date-label">Fin</span><strong className="date-value">{formatDateFrench(r.end)}</strong></div></div>
                    </div>
                    <div className="hc-duration"><span className="duration-badge">📆 {daysCount} jour{daysCount>1?"s":""}</span></div>
                  </div>
                  <div className="hc-details">
                    <div className="hc-detail-item"><span>⛽</span><span>{r.fuel}</span></div>
                    <div className="hc-detail-item"><span>💰</span><span>{dailyPrice.toLocaleString()} DA/jour</span></div>
                    <div className="hc-detail-item"><span>💵</span><span><strong>{r.price.toLocaleString()} DA</strong> total</span></div>
                    <div className="hc-detail-item"><span>📍</span><span>{r.lieu_prise}</span></div>
                  </div>
                  {r.rating>0&&r.comment&&(
                    <div className="hc-review">
                      <div className="hc-stars">{"★".repeat(r.rating)}<span style={{opacity:0.3}}>{"★".repeat(5-r.rating)}</span></div>
                      <p className="hc-comment">"{r.comment}"</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="hist-footer"><button className="hist-close-btn" onClick={close}>Fermer</button></div>
      </div>
    </div>
  );
}

/* ============================================================
   METTRE A JOUR MODAL
   ============================================================ */
function MettreAJourModal({ onClose, onBack, currentUser, setCurrentUser }) {
  const [visible,  setVisible]  = useState(false);
  const [username, setUsername] = useState(currentUser?.nom    || "");
  const [nom,      setNom]      = useState(currentUser?.nom    || "");
  const [photo,    setPhoto]    = useState(null);
  const fileInputRef   = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(()=>{ setTimeout(()=>setVisible(true),10); },[]);
  const close = ()=>{ setVisible(false); setTimeout(onClose,380); };
  const back  = ()=>{ setVisible(false); setTimeout(onBack, 380); };

  const handleSave = () => {
    setCurrentUser(prev=>({...prev, nom: username}));
    localStorage.setItem("currentUser", JSON.stringify({...currentUser, nom: username}));
    back();
  };

  const handleFileChange = e => {
    const file=e.target.files[0];
    if(file) setPhoto(URL.createObjectURL(file));
  };

  return (
    <div className={`hist-overlay${visible?" hist-overlay-visible":""}`} onClick={back}>
      <div className={`hist-modal compte-modal${visible?" hist-modal-visible":""}`} onClick={e=>e.stopPropagation()}>
        <div className="hist-header">
          <div className="hist-header-left">
            <div><h2>Mettre à jour mon profil</h2></div>
          </div>
          <button className="hist-close" onClick={close}>✕</button>
        </div>
        <div className="update-avatar-wrap">
          <div className="compte-avatar" style={photo?{backgroundImage:`url(${photo})`,backgroundSize:"cover",backgroundPosition:"center"}:{}}>
            {!photo&&(currentUser?currentUser.nom.slice(0,2).toUpperCase():"?")}
          </div>
          <div className="update-photo-btns">
            <button className="cb-photo" onClick={()=>fileInputRef.current.click()}>Choisir une photo</button>
            <button className="cb-photo" onClick={()=>cameraInputRef.current.click()}>Prendre une photo</button>
          </div>
          <input ref={fileInputRef}   type="file" accept="image/*"                   style={{display:"none"}} onChange={handleFileChange}/>
          <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={handleFileChange}/>
        </div>
        <div className="update-fields">
          <div className="update-field">
            <label>Nom d'utilisateur</label>
            <input type="text" value={username} onChange={e=>setUsername(e.target.value)} placeholder="@username"/>
          </div>
          <div className="update-field">
            <label>Nom complet</label>
            <input type="text" value={nom} onChange={e=>setNom(e.target.value)} placeholder="Votre nom"/>
          </div>
        </div>
        <div className="compte-btns">
          <button className="cb-deco"   onClick={back}>Annuler</button>
          <button className="cb-update" onClick={handleSave}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MON COMPTE MODAL
   ============================================================ */
function MonCompteModal({ onClose, favorites, onOpenCar, currentUser, setCurrentUser }) {
  const navigate = useNavigate();
  const [visible,    setVisible]    = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);

  useEffect(()=>{ setTimeout(()=>setVisible(true),10); },[]);
  const close = ()=>{ setVisible(false); setTimeout(onClose,380); };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if(showUpdate){
    return(
      <MettreAJourModal
        onClose={onClose}
        onBack={()=>setShowUpdate(false)}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />
    );
  }

  return (
    <div className={`hist-overlay${visible?" hist-overlay-visible":""}`} onClick={close}>
      <div className={`hist-modal compte-modal${visible?" hist-modal-visible":""}`} onClick={e=>e.stopPropagation()}>
        <div className="hist-header">
          <div className="hist-header-left">
            <span className="hist-header-icon">👤</span>
            <div><h2>Mon Compte</h2><span>@{currentUser?.nom||"invité"}</span></div>
          </div>
          <button className="hist-close" onClick={close}>✕</button>
        </div>
        <div className="compte-user">
          <div className="compte-avatar">
            {currentUser?currentUser.nom.slice(0,2).toUpperCase():"?"}
          </div>
          <div className="compte-info-grid">
            <div className="compte-field"><label>Utilisateur</label><span>@{currentUser?.nom||"-"}</span></div>
            <div className="compte-field"><label>Nom</label><span>{currentUser?.nom||"-"}</span></div>
            <div className="compte-field"><label>Email</label><span>{currentUser?.email||"-"}</span></div>
            <div className="compte-field"><label>Permis</label><span style={{color:"#22c55e"}}>✅ Validé</span></div>
            
          </div>
        </div>
        <div className="compte-btns">
          <button className="cb-deco"   onClick={handleLogout}>Déconnexion</button>
          <button className="cb-update" onClick={()=>setShowUpdate(true)}>Mettre à jour mon profil</button>
        </div>
        {favorites.length>0&&(
          <div className="compte-section">
            <div className="cs-title"><span>❤️</span> Favoris <span className="cs-badge">{favorites.length}</span></div>
            {favorites.map((fav,i)=>(
              <div className="cs-row" key={i} onClick={()=>{onOpenCar(fav);close();}} style={{cursor:"pointer"}}>
                <img src={fav.img} alt={fav.name}/>
                <div><strong>{fav.name}</strong><span>{fav.price.toLocaleString()} DA/j</span></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   HOME
   ============================================================ */
export default function Home() {
  const navigate = useNavigate();
  const [search,         setSearch]         = useState("");
  const [selectedCar,    setSelectedCar]    = useState(null);
  const [activeGalIdx,   setActiveGalIdx]   = useState(0);
  const [heroImg,        setHeroImg]        = useState("");
  const [showMenu,       setShowMenu]       = useState(false);
  const [maxPrice,       setMaxPrice]       = useState(30000);
  const [type,           setType]           = useState("all");
  const [favorites,      setFavorites]      = useState([]);
  const [showConditions, setShowConditions] = useState(false);
  const [showHistorique, setShowHistorique] = useState(false);
  const [showCompte,     setShowCompte]     = useState(false);
  const [showCalendar,   setShowCalendar]   = useState(false);
  const [startDate,      setStartDate]      = useState("");
  const [endDate,        setEndDate]        = useState("");
  const [openFaq,        setOpenFaq]        = useState(null);
  const [modalVisible,   setModalVisible]   = useState(false);
  const [toast,          setToast]          = useState("");
  const [darkMode,       setDarkMode]       = useState(true);

  // ✅ currentUser récupéré depuis localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });

  const [userRating,   setUserRating]   = useState(0);
  const [hoverRating,  setHoverRating]  = useState(0);
  const [commentText,  setCommentText]  = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx,  setLightboxIdx]  = useState(0);
  const [comments,     setComments]     = useState([
    { name:"Marie Dupont",  date:"02/05/2024", rating:5, text:"Super voiture, très confortable et propre. Je recommande !" },
    { name:"Lucas Martin",  date:"30/04/2024", rating:5, text:"Bonne voiture, conduite agréable, parfait pour un week-end." }
  ]);

  const autoRef    = useRef(null);
  const manualRef  = useRef(null);
  const contentRef = useRef(null);
  const [scrollY,  setScrollY] = useState(0);

  useEffect(()=>{ const fn=()=>setScrollY(window.scrollY); window.addEventListener("scroll",fn,{passive:true}); return()=>window.removeEventListener("scroll",fn); },[]);
  useEffect(()=>{ document.documentElement.setAttribute("data-theme",darkMode?"dark":"light"); localStorage.setItem("theme",darkMode?"dark":"light"); },[darkMode]);
  useEffect(()=>{
    const handler=e=>{ if(!lightboxOpen)return; if(e.key==="Escape")setLightboxOpen(false); if(e.key==="ArrowLeft")setLightboxIdx(i=>(i-1+3)%3); if(e.key==="ArrowRight")setLightboxIdx(i=>(i+1)%3); };
    window.addEventListener("keydown",handler); return()=>window.removeEventListener("keydown",handler);
  },[lightboxOpen]);

  const showToast  = msg=>{ setToast(msg); setTimeout(()=>setToast(""),3000); };
  const scrollTo   = ref=>{ setShowMenu(false); ref?.current?.scrollIntoView({behavior:"smooth"}); };
  const scrollCards= (ref,dir)=>ref.current?.scrollBy({left:dir==="left"?-320:320,behavior:"smooth"});

  const toggleFav=(e,car)=>{ e.stopPropagation(); const has=favorites.find(c=>c.name===car.name); setFavorites(p=>has?p.filter(c=>c.name!==car.name):[...p,car]); showToast(has?"Retiré des favoris":"Ajouté aux favoris ❤️"); };

  const openModal=car=>{ setSelectedCar(car); setHeroImg(car.gallery[0].url); setActiveGalIdx(0); setShowConditions(false); setCommentText(""); setUserRating(0); setHoverRating(0); setTimeout(()=>setModalVisible(true),10); };
  const closeModal=()=>{ setModalVisible(false); setTimeout(()=>setSelectedCar(null),380); };
  const selectGalleryImg=idx=>{ setActiveGalIdx(idx); setHeroImg(selectedCar.gallery[idx].url); };
  const openLightbox=idx=>{ setLightboxIdx(idx); setLightboxOpen(true); };

  const getDays=()=>{ if(!startDate||!endDate)return null; const parseD=s=>{const[d,m,y]=s.split("/");return new Date(y,m-1,d);}; const diff=Math.round((parseD(endDate)-parseD(startDate))/86400000); return diff>0?diff:null; };
  const days=getDays();
  const total=days&&selectedCar?days*selectedCar.price:null;

  const submitComment=()=>{ if(!commentText.trim()||userRating===0){showToast("⚠️ Écrivez un avis et donnez une note");return;} const today=new Date().toLocaleDateString("fr-FR"); setComments(p=>[{name:"Vous",date:today,rating:userRating,text:commentText},...p]); setCommentText("");setUserRating(0);showToast("✅ Avis publié !"); };
  const filterCars=list=>list.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())&&c.price>=8000&&c.price<=maxPrice);

  const faqData=[
    {q:"Comment réserver une voiture sur CARLOC ?",a:"Choisissez le véhicule, sélectionnez vos dates via le calendrier, puis cliquez sur Réserver maintenant."},
    {q:"Quels documents sont nécessaires ?",a:"Permis de conduire valide + carte d'identité + carte bancaire pour la caution."},
    {q:"Puis-je annuler ma réservation ?",a:"Oui, gratuitement jusqu'à 24h avant le début de la location."},
    {q:"L'assurance est-elle incluse ?",a:"Oui, assurance tous risques incluse dans toutes les locations."},
    {q:"Y a-t-il une limite de kilomètres ?",a:"Oui, 200 km/jour inclus. Au-delà, frais supplémentaires de 20 DA/km."},
    {q:"Comment fonctionne le paiement ?",a:"Paiement en ligne sécurisé par carte bancaire lors de la réservation."},
    {q:"Puis-je ajouter un conducteur ?",a:"Oui, avec un supplément tarifaire."},
    {q:"Y a-t-il une caution ?",a:"Oui, elle est restituée après vérification du véhicule sous 5 jours ouvrés."},
    {q:"Où récupérer la voiture ?",a:"Dans nos agences à Béjaïa centre et à l'aéroport Abane Ramdane."}
  ];

  const galLabels=["Vue extérieure","Intérieur","Détail / Finition"];
  const currentLogo=darkMode?logoDark:logoLight;

  const handleReserveClick=()=>{ if(!startDate||!endDate){showToast("⚠️ Veuillez choisir vos dates via le calendrier");return;} if(!selectedCar){showToast("⚠️ Veuillez sélectionner un véhicule");return;} localStorage.setItem("selectedCar",JSON.stringify(selectedCar)); localStorage.setItem("rentalDates",JSON.stringify({start:startDate,end:endDate})); navigate("/reservation"); };

  return (
    <div className="container">
      {toast&&<div className="toast">{toast}</div>}

      {showHistorique&&<HistoriqueModal onClose={()=>setShowHistorique(false)}/>}

      {/* ✅ currentUser et setCurrentUser passés correctement */}
      {showCompte&&(
        <MonCompteModal
          onClose={()=>setShowCompte(false)}
          favorites={favorites}
          onOpenCar={openModal}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
        />
      )}

      {showCalendar&&(
        <CustomCalendar
          startDate={startDate} endDate={endDate}
          onStartChange={setStartDate} onEndChange={setEndDate}
          onClose={()=>setShowCalendar(false)}
          onConfirm={()=>setShowCalendar(false)}
        />
      )}

      {lightboxOpen&&selectedCar&&(
        <div className="lightbox-overlay" onClick={()=>setLightboxOpen(false)}>
          <div className="lightbox-inner" onClick={e=>e.stopPropagation()}>
            <button className="lb-close" onClick={()=>setLightboxOpen(false)}>✕</button>
            <button className="lb-arrow lb-left" onClick={()=>setLightboxIdx(i=>(i-1+3)%3)}>‹</button>
            <img className="lb-img" src={selectedCar.gallery[lightboxIdx].url} alt={selectedCar.gallery[lightboxIdx].label}/>
            <button className="lb-arrow lb-right" onClick={()=>setLightboxIdx(i=>(i+1)%3)}>›</button>
            <div className="lb-caption">{selectedCar.name} — {selectedCar.gallery[lightboxIdx].label}</div>
            <div className="lb-dots">
              {selectedCar.gallery.map((_,i)=>(
                <span key={i} className={`lb-dot${i===lightboxIdx?" lb-dot-active":""}`} onClick={()=>setLightboxIdx(i)}/>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="navbar" style={{background:scrollY>50?"var(--nav-bg-solid)":"rgba(0,0,0,0.25)"}}>
        <div className="logo" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
          <img src={currentLogo} alt="CARLOC" style={{height:"65px",width:"auto",cursor:"pointer",transition:"transform 0.3s ease"}}
            onMouseOver={e=>(e.currentTarget.style.transform="scale(1.05)")} onMouseOut={e=>(e.currentTarget.style.transform="scale(1)")}/>
        </div>
        <div className="nav-links">
          <span onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Accueil</span>
          <span onClick={()=>navigate("/login")}>Login</span>
          <span onClick={()=>document.querySelector(".faq-section")?.scrollIntoView({behavior:"smooth"})}>Contact</span>
        </div>
        <div className="nav-actions">
          <div className="nav-search">
            <span className="si">⌕</span>
            <input type="text" placeholder="Modèle, marque…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <div className="menu-icon" onClick={()=>setShowMenu(true)}><span/><span/><span/></div>
        </div>
      </nav>

      {/* SIDE MENU */}
      {showMenu&&(
        <div className="menu-overlay" onClick={()=>setShowMenu(false)}>
          <div className="side-menu menu-open" onClick={e=>e.stopPropagation()}>
            <div className="menu-header">
              <div className="menu-logo" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
                <img src={currentLogo} alt="CARLOC" style={{height:"65px",width:"auto",cursor:"pointer",transition:"transform 0.3s ease"}}
                  onMouseOver={e=>(e.currentTarget.style.transform="scale(1.08)")} onMouseOut={e=>(e.currentTarget.style.transform="scale(1)")}/>
              </div>
              <button className="close-btn" onClick={()=>setShowMenu(false)}>✕</button>
            </div>
            <div className="ms">
              <div className="mbc" onClick={()=>{setShowCompte(true);setShowMenu(false);}}>
                <span>👤</span><span>Mon Compte</span><span className="chev">›</span>
              </div>
            </div>
            <div className="ms">
              <div className="mbc" onClick={()=>{setShowHistorique(true);setShowMenu(false);}}>
                <span>📅</span><span>Historique</span>
                <span className="hist-count-badge">{SAMPLE_HISTORY.length}</span>
              </div>
            </div>
            <div className="ms">
              <div className="mbc"><span>❤️</span><span>Favoris</span><span className="fav-badge">{favorites.length}</span></div>
              {favorites.length>0&&(
                <div className="fav-list">
                  {favorites.map((fav,i)=>(
                    <div key={i} className="fav-item" onClick={()=>{openModal(fav);setShowMenu(false);}}>
                      <img src={fav.img} alt={fav.name}/>
                      <div><strong>{fav.name}</strong><span>{fav.price.toLocaleString()} DA/j</span></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <hr className="mdiv"/>
            <div className="ms">
              <label className="flabel">Prix maximum / jour</label>
              <div className="pdisplay">{maxPrice.toLocaleString()} <span>DA</span></div>
              <input type="range" min="8000" max="30000" step="500" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.7rem",color:"var(--text-3)",marginTop:4}}>
                <span>8 000 DA</span><span>30 000 DA</span>
              </div>
            </div>
            <div className="ms">
              <label className="flabel">Type de boîte</label>
              <div className="type-btns">
                {["all","auto","manual"].map(t=>(
                  <button key={t} className={type===t?"type-btn active":"type-btn"} onClick={()=>setType(t)}>
                    {t==="all"?"Toutes":t==="auto"?"Auto":"Manuelle"}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-catalogue" onClick={()=>scrollTo(contentRef)}>Voir le Catalogue</button>
            <div className="dark-mode-toggle">
              <div className="dmt-label"><span>☀️</span><span>MODE</span><span>🌙</span></div>
              <div className="dmt-row">
                <span className={!darkMode?"dmt-active-label":""}>Clair</span>
                <div className={`dmt-switch${darkMode?" dmt-dark":""}`} onClick={()=>setDarkMode(!darkMode)}>
                  <div className="dmt-thumb"/>
                </div>
                <span className={darkMode?"dmt-active-label":""}>Sombre</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <header className="hero">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="https://cdn.pixabay.com/video/2023/09/21/181537-866999852.mp4" type="video/mp4"/>
        </video>
        <div className="hero-overlay"/>
        <div className="hero-content">
          <div className="hero-badge">📍 Béjaïa · Algérie</div>
          <h1 className="hero-title"><span>CAR</span><span className="accent">LOC</span></h1>
          <p className="hero-tagline">Votre route commence ici</p>
          <p className="hero-sub">Location de voitures premium · 40 véhicules disponibles</p>
          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={()=>scrollTo(contentRef)}>Découvrir le catalogue</button>
            <button className="btn-hero-secondary" onClick={()=>setShowCompte(true)}>Mon espace</button>
          </div>
          <div className="hero-stats">
            <div><strong>40+</strong><span>Véhicules</span></div>
            <div className="ssep"/>
            <div><strong>200km</strong><span>Inclus/jour</span></div>
            <div className="ssep"/>
            <div><strong>24h/7</strong><span>Support</span></div>
          </div>
        </div>
        <div className="hero-scroll-hint" onClick={()=>scrollTo(contentRef)}>
          <span>Défiler</span><div className="scroll-wheel"/>
        </div>
      </header>

      <div ref={contentRef}/>

      <div className="stats-band">
        {[["🚗","40 Véhicules","tourisme & SUV"],["⚡","Réservation","en 2 minutes"],["🛡️","Assurance","tous risques"],["📍","Béjaïa","& environs"]].map(([icon,title,sub],i)=>(
          <div className="stat-item" key={i}><span className="stat-icon">{icon}</span><div><strong>{title}</strong><span>{sub}</span></div></div>
        ))}
      </div>

      {/* CAR SECTIONS */}
      {["auto","manual"].map(cat=>(type==="all"||type===cat)&&(
        <section className="section" key={cat}>
          <div className="section-header">
            <div className="stg">
              <h3 className="section-title">{cat==="auto"?" Automatiques":" Manuelles"}</h3>
              <span className="section-count">{filterCars(cars[cat]).length} véhicules</span>
            </div>
          </div>
          <div className="scroll-wrapper">
            <div className="cards-grid" ref={cat==="auto"?autoRef:manualRef}>
              {filterCars(cars[cat]).length===0
                ?<div className="no-results">Aucun véhicule dans cette gamme de prix.</div>
                :filterCars(cars[cat]).map((car,i)=>(
                  <div className="car-card" key={i} onClick={()=>openModal(car)} style={{animationDelay:`${i*0.04}s`}}>
                    <div className="img-wrapper">
                      <img src={car.img} alt={car.name} loading="lazy"/>
                      <div className="card-overlay"/>
                      <button className={`fav-icon${favorites.find(c=>c.name===car.name)?" fav-active":""}`} onClick={e=>toggleFav(e,car)}>
                        {favorites.find(c=>c.name===car.name)?"❤️":"🤍"}
                      </button>
                      <div className="card-year-badge">{car.year}</div>
                    </div>
                    <div className="card-body">
                      <div className="card-brand">{car.brand}</div>
                      <h4 className="card-name">{car.name}</h4>
                      <div className="card-specs"><span>⛽ {car.fuel}</span><span>👤 {car.seats} places</span></div>
                      <div className="card-footer">
                        <span className="price">{car.price.toLocaleString()} <small>DA/j</small></span>
                        <button className="details-btn" onClick={e=>{e.stopPropagation();openModal(car);}}>Détails →</button>
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
            <div className="bottom-arrows">
              <button className="b-arrow" onClick={()=>scrollCards(cat==="auto"?autoRef:manualRef,"left")}>‹</button>
              <button className="b-arrow" onClick={()=>scrollCards(cat==="auto"?autoRef:manualRef,"right")}>›</button>
            </div>
          </div>
        </section>
      ))}

      {/* MODAL VOITURE */}
      {selectedCar&&(
        <div className={`details-overlay${modalVisible?" overlay-visible":""}`} onClick={closeModal}>
          <div className={`details-modal${modalVisible?" modal-visible":""}`} onClick={e=>e.stopPropagation()}>
            <div className="modal-top">
              <div className="modal-top-left"><span className="modal-info-label">Informations</span></div>
              <button className="close-x" onClick={closeModal}>✕</button>
            </div>
            <div className="modal-banner">
              <h3 className="mb-title">{selectedCar.name}</h3>
              <div className="banner-specs"><span>🚗 {selectedCar.seats} places</span><span>🎨 {selectedCar.color}</span><span>💼 {selectedCar.trunk}L</span></div>
            </div>
            <div className="modal-info-list">
              <div className="info-row"><span className="ir-icon">🚗</span><span>{cars.auto.find(c=>c.name===selectedCar.name)?"Automatique":"Manuelle"}</span></div>
              <div className="info-row"><span className="ir-icon">🏢</span><span>{selectedCar.brand}</span></div>
              <div className="info-row"><span className="ir-icon">⛽</span><span>{selectedCar.fuel}</span></div>
              <div className="info-row"><span className="ir-icon">📅</span><span>{selectedCar.year}</span></div>
            </div>
            <div className="modal-pricing">
              <div className="price-col"><span className="pc-label">Coût / jour :</span><span className="pc-val orange">{selectedCar.price.toLocaleString()} DA/jour</span></div>
              <div className="price-col"><span className="pc-label">Km inclus :</span><span className="pc-val">200 km</span></div>
              <div className="price-col"><span className="pc-label">Frais supp. :</span><span className="pc-val">20 DA/km</span></div>
            </div>
            <div className="modal-gallery-section">
              <div className="gal-hero-wrap" onClick={()=>openLightbox(activeGalIdx)}>
                <img key={heroImg} src={heroImg} alt={selectedCar.name} className="gal-hero-img"/>
                <div className="gal-hero-gradient"/>
                <div className="gal-hero-badge">{selectedCar.gallery[activeGalIdx].label}</div>
                <div className="gal-hero-zoom">🔍 Agrandir</div>
                <div className="gal-photo-count"><span>{activeGalIdx+1}</span><span className="gal-sep">/</span><span>3</span></div>
              </div>
              <div className="gal-thumbs-row">
                {selectedCar.gallery.map((img,idx)=>(
                  <div key={idx} className={`gal-thumb${activeGalIdx===idx?" gal-thumb-active":""}`} onClick={()=>selectGalleryImg(idx)}>
                    <img src={img.url} alt={img.label} loading="lazy"/>
                    <div className="gal-thumb-overlay"/>
                    <div className="gal-thumb-label">{galLabels[idx]}</div>
                    {activeGalIdx===idx&&<div className="gal-thumb-bar"/>}
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-dates">
              <div className="dates-row">
                <div className="date-field" onClick={()=>setShowCalendar(true)}><label>📅 Date début</label><div className="date-display">{startDate||"Choisir…"}</div></div>
                <div className="date-arrow">→</div>
                <div className="date-field" onClick={()=>setShowCalendar(true)}><label>📅 Date fin</label><div className="date-display">{endDate||"Choisir…"}</div></div>
              </div>
              <button className="cal-open-btn" onClick={()=>setShowCalendar(true)}>📅 Ouvrir le calendrier</button>
              {days&&(
                <div className="date-summary">
                  <span>🗓️ {days} jour{days>1?"s":""} de location</span>
                  <span className="total-price">Total : <strong>{total?.toLocaleString()} DA</strong></span>
                </div>
              )}
            </div>
            <div className="modal-reviews">
              <h4>Avis des clients</h4>
              {comments.map((c,i)=>(
                <div className="rev" key={i}>
                  <div className="rev-avatar" style={{background:getColor(c.name)}}>{initials(c.name)}</div>
                  <div className="rev-txt">
                    <div className="rev-header">
                      <strong>{c.name}</strong><span className="rev-date">- {c.date}</span>
                      <span className="rev-stars-display">{"★".repeat(c.rating)}<span style={{color:"#333"}}>{"★".repeat(5-c.rating)}</span></span>
                    </div>
                    <p>{c.text}</p>
                  </div>
                </div>
              ))}
              <div className="add-comment">
                <p className="act">Laisser un avis</p>
                <div className="rating-stars">
                  {[1,2,3,4,5].map(s=>(
                    <span key={s} className={(hoverRating||userRating)>=s?"star-on":"star-off"}
                      onMouseEnter={()=>setHoverRating(s)} onMouseLeave={()=>setHoverRating(0)} onClick={()=>setUserRating(s)}>★</span>
                  ))}
                  {userRating>0&&<span className="rating-label">{userRating}/5</span>}
                </div>
                <textarea placeholder="Partagez votre expérience…" value={commentText} onChange={e=>setCommentText(e.target.value)} rows={3}/>
                <button className="send-comment-btn" onClick={submitComment}>Envoyer</button>
              </div>
            </div>
            <div className="modal-conditions">
              <p>* Assurance tous risques incluse. Franchise 50 000 DA. Le véhicule doit être rendu avec le plein.</p>
              <button className="conditions-link" onClick={()=>setShowConditions(!showConditions)}>
                {showConditions?"Masquer les conditions ▲":"Voir toutes les conditions générales ▼"}
              </button>
              {showConditions&&(
                <div className="conditions-full">
                  <h4>Conditions Générales de Location</h4>
                  {CONDITIONS.map(([t,v],i)=><p key={i}><strong>{t} :</strong> {v}</p>)}
                </div>
              )}
            </div>
            <div className="modal-cta">
              <button className="btn-reserver" onClick={handleReserveClick}>
                {total?`Réserver · ${total.toLocaleString()} DA`:"Réserver maintenant"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ */}
      <section className="faq-section">
        <div className="faq-header">
          <div className="faq-tag">FAQ</div>
          <h2 className="faq-title">Questions fréquentes</h2>
          <p className="faq-sub">Tout ce que vous devez savoir avant de louer</p>
        </div>
        <div className="faq-grid">
          {faqData.map((item,i)=>(
            <div key={i} className={`faq-item${openFaq===i?" faq-open":""}`}>
              <div className="faq-question" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                <span>{item.q}</span><span className="faq-chevron">{openFaq===i?"−":"+"}</span>
              </div>
              <div className="faq-answer">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section">
        <div className="contact-card">
          <div className="contact-info">
            
            <h3>Contact & Support</h3>
            <div className="contact-items">
              {[["📍","Béjaïa, Bougie, Algérie"],["📞","+213 7 94 63 61 56"],["📧","contact@carloc.dz"],["🕐","Lun–Sam · 8h–20h"]].map(([ic,txt],i)=>(
                <div className="contact-item" key={i}><span>{ic}</span><span>{txt}</span></div>
              ))}
            </div>
            <div className="faq-socials">
              <span>📱 Suivez-nous :</span>
              <div className="social-links"><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">TikTok</a></div>
            </div>
            <div className="map-container">
              <iframe src="https://www.google.com/maps?q=Bejaia,Algeria&output=embed" title="CARLOC Béjaïa" loading="lazy"/>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="logo" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{display:"flex",alignItems:"center",gap:"8px",cursor:"pointer"}}>
          <img src={currentLogo} alt="CARLOC" style={{height:"65px",width:"auto",transition:"transform 0.3s ease"}}
            onMouseOver={e=>(e.currentTarget.style.transform="scale(1.08)")} onMouseOut={e=>(e.currentTarget.style.transform="scale(1)")}/>
        </div>
        <div className="footer-bottom">© 2024 CARLOC · Tous droits réservés · Béjaïa, Algérie</div>
      </footer>
    </div>
  );
}