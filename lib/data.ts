export type PropertyType =
  | "Terrace"
  | "Condo/Apartment"
  | "Semi-D/Bungalow"
  | "Commercial"
  | "Land";

export interface Property {
  id: string;
  title: string;
  address: string;
  postcode: string;
  state: string;
  area: string;
  reservePrice: number;
  auctionDate: string;
  landArea: string;
  builtUp: string;
  tenure: "Freehold" | "Leasehold" | "—";
  type: PropertyType;
  images: string[]; // 【修改点】：在类型定义里将 image: string 改为了 images: string[]
}

export const PROPERTIES: Property[] = [
  {
    "id": "7",
    "title": "2 Storey Shop Office",
    "address": "No. 20, Lorong TJI/1, Taman Jengka Indah, 26400 Bandar Pusat Jengka, Maran, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Maran",
    "reservePrice": 495000,
    "auctionDate": "21st Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "1,399 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1bYFK8RxO9unFf-p9DMHqTNpKBIsSuHas&sz=w800"
    ]
  },
  {
    "id": "8",
    "title": "Service Apartment",
    "address": "Unit No. M3-36-19 (Formerly known as M3-36-02) (33604), Grand ION Majestic, Jalan Grand ION Majestic, 69000 Genting Highlands, Pahang",
    "postcode": "33604",
    "state": "Pahang",
    "area": "Genting Highlands",
    "reservePrice": 275400,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "360 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1p9Lwg8mJfaHjQbq7gcfyZPqqgwyosE87&sz=w800"
    ]
  },
  {
    "id": "9",
    "title": "Commercial Shop Lot",
    "address": "Lot No. F-65, First Floor, Kuantan Parade, Jalan Haji Abdul Rahman, 25000 Kuantan, Pahang",
    "postcode": "25000",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 58055,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "436 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1oR-4EQNOKVOgPOeCw_ypnpPuoZ-CQY11&sz=w800"
    ]
  },
  {
    "id": "10",
    "title": "Shop Lot",
    "address": "Unit No. F66, First Floor, Kuantan Parade, Jalan Haji Abdul Rahman, 25000 Kuantan, Pahang",
    "postcode": "25000",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 62762,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "388 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1oR-4EQNOKVOgPOeCw_ypnpPuoZ-CQY11&sz=w800"
    ]
  },
  {
    "id": "11",
    "title": "Office Unit",
    "address": "Unit No. 18-D, Menara Zenith, Jalan Putra Square 6, Putra Square, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 177147,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,190 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=181AlKyx-YoUlpBT6IjGHSMgK36QhUCBQ&sz=w800"
    ]
  },
  {
    "id": "12",
    "title": "Shop Unit",
    "address": "Unit No. F-05, The Square, Jalan Aranda Nova, Green Cow, The Square Aranda Nova, 39100 Cameron Highlands, Pahang",
    "postcode": "39100",
    "state": "Pahang",
    "area": "Cameron Highlands",
    "reservePrice": 215300,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "517 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=16bzq-S6pNUSQLZalxmnQddRoedz6mDNr&sz=w800"
    ]
  },
  {
    "id": "13",
    "title": "1 Storey Terrace House",
    "address": "No. 15, Lorong Ibol Jaya 2, Taman Ibol Jaya, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 55800,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "1,378 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_OdVeLJyWgdnfZocs0mmQ_aLva1WoYor&sz=w800"
    ]
  },
  {
    "id": "14",
    "title": "Office Unit",
    "address": "Unit No. 18-F, Menara Zenith, Jalan Putra Square 6, Putra Square, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 153090,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "769 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=181AlKyx-YoUlpBT6IjGHSMgK36QhUCBQ&sz=w800"
    ]
  },
  {
    "id": "15",
    "title": "Service Apartment",
    "address": "No. TA-5-23, Timur Bay @ Balok, Jalan Kuantan - Kemaman, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 259200,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "536 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1hPGUCnkrPtZyCoD4DTVKslhUOhml6iBh&sz=w800"
    ]
  },
  {
    "id": "16",
    "title": "2 Storey Shop Office",
    "address": "No. 24, Lorong TJI/1, Taman Jengka Indah, 26400 Bandar Pusat Jengka, Maran, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Maran",
    "reservePrice": 495000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,399 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1bYFK8RxO9unFf-p9DMHqTNpKBIsSuHas&sz=w800"
    ]
  },
  {
    "id": "17",
    "title": "2 Storey Shop Office",
    "address": "No. 23, Lorong TJI/1, Taman Jengka Indah, 26400 Bandar Pusat Jengka, Maran, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Maran",
    "reservePrice": 495000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,399 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1bYFK8RxO9unFf-p9DMHqTNpKBIsSuHas&sz=w800"
    ]
  },
  {
    "id": "18",
    "title": "2 Storey Shop Office",
    "address": "No. 22, Lorong TJI/1, Taman Jengka Indah, 26400 Bandar Pusat Jengka, Maran, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Maran",
    "reservePrice": 495000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,399 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1bYFK8RxO9unFf-p9DMHqTNpKBIsSuHas&sz=w800"
    ]
  },
  {
    "id": "19",
    "title": "2 Storey Shop Office",
    "address": "No. 21, Lorong TJI/1, Taman Jengka Indah, 26400 Bandar Pusat Jengka, Maran, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Maran",
    "reservePrice": 495000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,399 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1bYFK8RxO9unFf-p9DMHqTNpKBIsSuHas&sz=w800"
    ]
  },
  {
    "id": "20",
    "title": "Service Apartment",
    "address": "Unit No. WB-23-07, Windmill Upon Hills, Jalan Permai 2, 69000 Genting Highlands, Pahang",
    "postcode": "69000",
    "state": "Pahang",
    "area": "Genting Highlands",
    "reservePrice": 460000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "689 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1rUnHlNAFIO7nhn6h0cSb2otHayNCHAPR&sz=w800"
    ]
  },
  {
    "id": "21",
    "title": "Apartment",
    "address": "Unit No. N2-01-08, Caribbean Bay Resort, Jalan BGRC, Bukit Gambang Resort City, 26300 Kuantan, Pahang",
    "postcode": "26300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 35400,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "810 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1gkxZaMCwezfsmWjGZ9UZnGrRfiO9moZk&sz=w800"
    ]
  },
  {
    "id": "22",
    "title": "Service Apartment",
    "address": "Unit No. T2-05-06, Geo 38 Residence, Jalan Taman Gohtong Jaya - Genting Sempah, 69000 Genting Highland, Pahang",
    "postcode": "69000",
    "state": "Pahang",
    "area": "Genting Highland",
    "reservePrice": 730000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "923 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1yZD5kOjxGpAWSpwzmUJ7XoH5cKN0nddX&sz=w800"
    ]
  },
  {
    "id": "23",
    "title": "Apartment",
    "address": "Parcel No. S2-01-13A, Jalan Gambang, Bukit Gambang Resort City, 26300 Kuantan, Pahang",
    "postcode": "26300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 74600,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "810 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1gkxZaMCwezfsmWjGZ9UZnGrRfiO9moZk&sz=w800"
    ]
  },
  {
    "id": "24",
    "title": "[7 min to Darul Makmur Medical Centre] 2 Storey Terrace House [Close to TMG Mall Tanjung Lumpur]",
    "address": "No. 2, Lorong Pinggiran Putra 3/123, Pinggiran Putra 3, 26060 Kuantan, Pahang",
    "postcode": "26060",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 328050,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "3,057 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1GTkndk7TGg7Q-iY2WyTLu1VD2Cmqealk&sz=w800"
    ]
  },
  {
    "id": "25",
    "title": "1 Storey Semi Detached House",
    "address": "No. 7, Jalan Netas Maju 5, Taman Netas Maju, Batu 3, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 280000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "4,929 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZcvECrubDr1WUWX7T51xc28uOzxrDO1w&sz=w800"
    ]
  },
  {
    "id": "26",
    "title": "Office Unit",
    "address": "Unit No. 32A (Premises No. 32), Jalan BDS 2, Bukit Desa Semantan, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 108000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "1,760 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1viMlRtowE6nxzPBsWP-TVjT4Mhql0LEy&sz=w800"
    ]
  },
  {
    "id": "27",
    "title": "Office Unit",
    "address": "Unit No. 32B (Premises No. 32), Jalan BDS 2, Bukit Desa Semantan, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 64800,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "1,760 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1viMlRtowE6nxzPBsWP-TVjT4Mhql0LEy&sz=w800"
    ]
  },
  {
    "id": "28",
    "title": "Service Apartment",
    "address": "Developer's Parcel No. S3-05-12, Caribbean Bay Resort, Bukit Gambang Resort City, 26300 Kuantan, Pahang",
    "postcode": "26300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 74600,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "810 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1gkxZaMCwezfsmWjGZ9UZnGrRfiO9moZk&sz=w800"
    ]
  },
  {
    "id": "29",
    "title": "1 Storey Semi Detached House",
    "address": "Jalan Sentral Jaya 3, Perumahan Makmur Sentral Jaya, 28300 Triang, Pahang",
    "postcode": "28300",
    "state": "Pahang",
    "area": "Triang",
    "reservePrice": 180000,
    "auctionDate": "24th Dec 2026 (Thu)",
    "landArea": "2,798 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Bg30fjIHgnqWVBpftLVUS8Cd3Zwy0ooh&sz=w800"
    ]
  },
  {
    "id": "30",
    "title": "1 Storey Semi Detached House",
    "address": "No. 39, Jalan Sentral Jaya 3, Perumahan Makmur Sentral Jaya, 28300 Triang, Pahang",
    "postcode": "28300",
    "state": "Pahang",
    "area": "Triang",
    "reservePrice": 180000,
    "auctionDate": "24th Dec 2026 (Thu)",
    "landArea": "2,798 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Bg30fjIHgnqWVBpftLVUS8Cd3Zwy0ooh&sz=w800"
    ]
  },
  {
    "id": "31",
    "title": "Semi Detached House",
    "address": "No. 27, Jalan Pinggiran Tasik 1, Taman Pinggiran Tasik, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 576000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "3,832 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1tXD6NKru3Bg9cerJxVlhZ1URm0O5VLJB&sz=w800"
    ]
  },
  {
    "id": "32",
    "title": "Office Unit",
    "address": "Unit No. 18-C, Menara Zenith, Jalan Putra Square 6, Putra Square, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 137300,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "1,197 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=181AlKyx-YoUlpBT6IjGHSMgK36QhUCBQ&sz=w800"
    ]
  },
  {
    "id": "33",
    "title": "1 Storey Terrace House",
    "address": "No. 32, Lorong Pinggiran Putra 3/109, Pinggiran Putra 3, 26060 Kuantan, Pahang",
    "postcode": "26060",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 300000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1GTkndk7TGg7Q-iY2WyTLu1VD2Cmqealk&sz=w800"
    ]
  },
  {
    "id": "34",
    "title": "Apartment",
    "address": "Unit No. 212, 2nd Floor, Block A, Medan Warisan, Lorong Seri Teruntum 1, 25100 Kuantan, Pahang",
    "postcode": "25100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 80000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "1,130 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=12Xp3CZYZ55n7DFFOCnHnxJi1giQXB8JC&sz=w800"
    ]
  },
  {
    "id": "35",
    "title": "1 Storey Terrace House",
    "address": "No. T-476, Jalan Inderapura 15, Taman Inderapura Fasa 5B, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 230000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=11fy0oqTMmR9vBLBcyauJbu5bA9vJjXJa&sz=w800"
    ]
  },
  {
    "id": "36",
    "title": "Shop Unit",
    "address": "Unit No. F80, First Floor, Kuantan Parade, Jalan Haji Abdul Rahman, 25000 Kuantan, Pahang",
    "postcode": "25000",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 77700,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "242 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1oR-4EQNOKVOgPOeCw_ypnpPuoZ-CQY11&sz=w800"
    ]
  },
  {
    "id": "37",
    "title": "Service Apartment",
    "address": "Unit No. E2-06-09 (Hotel Room No. 20602), Jalan ION D'Elemen 1, ION D'elemen, 69000 Genting Highlands, Pahang",
    "postcode": "20602",
    "state": "Pahang",
    "area": "Genting Highlands",
    "reservePrice": 640400,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "690 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=10Q28Hs0nDZKhKSqdm4Byr0J69rZ7NVT2&sz=w800"
    ]
  },
  {
    "id": "38",
    "title": "1 Storey Terrace House",
    "address": "No. 39, Lorong Gambang Jaya 2, Taman Rakyat Gambang, 26300 Kuantan, Pahang",
    "postcode": "26300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 131300,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1c_w-T0bOpQY1DM075M2iYxf2e8kPMUv1&sz=w800"
    ]
  },
  {
    "id": "39",
    "title": "Service Apartment",
    "address": "Unit No. M3-49-01, Grand Ion Majestic, Jalan Grand Ion Majestic, 69000 Genting Highlands, Pahang",
    "postcode": "69000",
    "state": "Pahang",
    "area": "Genting Highlands",
    "reservePrice": 288000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "340 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1p9Lwg8mJfaHjQbq7gcfyZPqqgwyosE87&sz=w800"
    ]
  },
  {
    "id": "40",
    "title": "1 Storey Semi Detached House",
    "address": "No. 7, Lorong IM 12/5, Taman Astana Permai, Bandar Indera Mahkota, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 400000,
    "auctionDate": "31st Dec 2026 (Thu)",
    "landArea": "2,799 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1iEFe-DQj73KpHAqg_Fl9hkFBofWNghfE&sz=w800"
    ]
  },
  {
    "id": "41",
    "title": "1 Storey Terrace House",
    "address": "No. 4, Lorong TJI/8, Taman Jengka Indah, 26400 Bandar Tun Abdul Razak Jengka, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Bandar Tun Abdul Razak Jengka",
    "reservePrice": 182250,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bYFK8RxO9unFf-p9DMHqTNpKBIsSuHas&sz=w800"
    ]
  },
  {
    "id": "42",
    "title": "1 Storey Semi Detached House",
    "address": "No. 154, Lorong Permai 5, Taman Awah Permai, 28030 Temerloh, Pahang",
    "postcode": "28030",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 259200,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "3,046 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdbWmqO3Z-wHvI0uxoGe_bBH3Q8iOW3r&sz=w800"
    ]
  },
  {
    "id": "43",
    "title": "2 Storey Terrace House",
    "address": "No. 18, Jalan TJ 9/7, Taman Temerloh Jaya, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 121500,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "840 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1b70PQFjqNwV56lzlJGSwZUSqJFSs6Bta&sz=w800"
    ]
  },
  {
    "id": "44",
    "title": "1 Storey Terrace House",
    "address": "No. 16, Jalan Mentakab Indah 9, Taman Mentakab Indah, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 180000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,432 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1gZoCgE47Yf2j0T_UlIeZg8iPnIYRohJb&sz=w800"
    ]
  },
  {
    "id": "45",
    "title": "1 Storey Terrace House",
    "address": "No. 20, Lorong SDS 4, Perumahan Seri Damai Sejahtera, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 143705.25,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=12tqDTem4VGe_Bt8jbXZiFQpI7GZri5S5&sz=w800"
    ]
  },
  {
    "id": "46",
    "title": "2 Storey Shop Office",
    "address": "Unit No. B-24, Lorong Sungai Isap Jaya 1, Perkampungan Sungai Isap Jaya, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 281664,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "—",
    "builtUp": "2,653 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1iEvwzB18bHy2KVQqKlM5DMHkFQR5zWR8&sz=w800"
    ]
  },
  {
    "id": "47",
    "title": "1 Storey Terrace House",
    "address": "No S-56(83), Taman Bukit Damai Jaya, 27200, Kuala Lipis, Pahang",
    "postcode": "27200",
    "state": "Pahang",
    "area": "Kuala Lipis",
    "reservePrice": 108000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=173omgOPxoZlfbPQ-HI-eaxjQPMbGMbOD&sz=w800"
    ]
  },
  {
    "id": "48",
    "title": "1.5 Storey Terrace House",
    "address": "No. 12, Lorong Sungai Karang Damai 29, Perkampungan Sungai Karang Damai, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 261000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1RAvCRk6wsxYi6BlOGxVXmayPBgMwsVGG&sz=w800"
    ]
  },
  {
    "id": "49",
    "title": "1 Storey Terrace House",
    "address": "No. 248, Jalan Tas 1, Perumahan Tas, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 108000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,080 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DF28RYXLghkh5y18wb8EXhjrPsog1eWO&sz=w800"
    ]
  },
  {
    "id": "50",
    "title": "1 Storey Semi Detached House",
    "address": "No 2, Lorong Chendor Perdana 1/12, Perumahan Chendor Utama, 26080, Kuantan, Pahang",
    "postcode": "26080",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 340000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "2,799 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=17_M-5PrnD0LtNoI-HW4_bxUwd1KfFLr3&sz=w800"
    ]
  },
  {
    "id": "51",
    "title": "1 Storey Terrace House",
    "address": "No. 19, Lorong Dato' Abdul Rashid Salleh 1, Taman Dato' Rashid, Lebuhraya Kuantan-Kemaman, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 180000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,493 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1y5Y7vIMhINGcR-iY-VTxF4ZzQcRUYHeC&sz=w800"
    ]
  },
  {
    "id": "52",
    "title": "1 Storey Terrace House",
    "address": "No. 12, Lorong Rendang Permai 1, Taman Rendang Permai, 26600 Pekan, Pahang",
    "postcode": "26600",
    "state": "Pahang",
    "area": "Pekan",
    "reservePrice": 234000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,615 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1IHG1spRvyeR1hIQvgR8dMZTkefbhAz5l&sz=w800"
    ]
  },
  {
    "id": "53",
    "title": "1 Storey Terrace House",
    "address": "No. 12, Lorong Seri Damai Aman 54, Perumahan Seri Damai Aman, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 225000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XHoCElEPRAtxA1jxwmSHnNp3s7YLptbN&sz=w800"
    ]
  },
  {
    "id": "54",
    "title": "1 Storey Terrace House",
    "address": "No. 7, Lorong Seri Damai Baru 5, Perumahan Seri Damai Baru, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 260000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1A1qgwTpsgRH5kRb9v2ybfS_C5B4tcIdd&sz=w800"
    ]
  },
  {
    "id": "55",
    "title": "1 Storey Semi Detached House",
    "address": "No. 17, Jalan Pamah Kasih Indah 1, Taman Pamah Kasih Indah, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 252000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "3,079 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=15-LQa4yJitPeClB12bOVIdpvrRZjNvZK&sz=w800"
    ]
  },
  {
    "id": "56",
    "title": "1 Storey Terrace House",
    "address": "No. 18, Jalan Seri Lebak 1, Taman Seri Lebak, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 135000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,453 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1QoMTsdrqGURfLUZrdMYX4vXPtZcQM-bL&sz=w800"
    ]
  },
  {
    "id": "57",
    "title": "2 Storey Terrace House",
    "address": "Jalan Pine 3, Taman Pine, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 206671.5,
    "auctionDate": "7th Jan 2027 (Thu)",
    "landArea": "2,224 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1IiGnrHvhC4izBhssnkysvyDsk237ogJS&sz=w800"
    ]
  },
  {
    "id": "58",
    "title": "1 Storey Terrace House",
    "address": "No. 17, Lorong Nusa Puteri 13, Taman Nusa Puteri, 26800 Rompin, Pahang",
    "postcode": "26800",
    "state": "Pahang",
    "area": "Rompin",
    "reservePrice": 80000,
    "auctionDate": "7th Jan 2027 (Thu)",
    "landArea": "1,098 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1sKMpKf_l0OTvePruVXHxpBptYi9Sloeu&sz=w800"
    ]
  },
  {
    "id": "59",
    "title": "2 Storey Terrace House",
    "address": "No. 45, Jalan Pine 3, Taman Pine, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 206671.5,
    "auctionDate": "7th Jan 2027 (Thu)",
    "landArea": "2,224 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1IiGnrHvhC4izBhssnkysvyDsk237ogJS&sz=w800"
    ]
  },
  {
    "id": "60",
    "title": "1 Storey Terrace House",
    "address": "Lorong Muhibbah 4, Taman Muhibbah, 27000 Jerantuit, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantuit",
    "reservePrice": 180000,
    "auctionDate": "7th Jan 2027 (Thu)",
    "landArea": "1,001 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=16oTIGWy0S2RSQ60p0z7bkWuVcdbD7Pj9&sz=w800"
    ]
  },
  {
    "id": "61",
    "title": "1 Storey Terrace House",
    "address": "Lorong DI 3, Taman Desa Indah, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 170100,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "1,573 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1qml5bmiiNwWbPZ0F-Ho1SzFl-r-JI4T1&sz=w800"
    ]
  },
  {
    "id": "62",
    "title": "1 Storey Terrace House",
    "address": "No. 33, Lorong DI 3, Taman Desa Indah, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 170100,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "1,573 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1qml5bmiiNwWbPZ0F-Ho1SzFl-r-JI4T1&sz=w800"
    ]
  },
  {
    "id": "63",
    "title": "2 Storey Semi Detached House",
    "address": "No. 10, Jalan Jasmin Indah 1, Taman Jasmin Indah, 28300 Triang, Pahang",
    "postcode": "28300",
    "state": "Pahang",
    "area": "Triang",
    "reservePrice": 530000,
    "auctionDate": "12th Jan 2027 (Tue)",
    "landArea": "3,281 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1NG1vxxF74XvL_fxK6cSuL07RpnsL8SVG&sz=w800"
    ]
  },
  {
    "id": "64",
    "title": "1 Storey Terrace House",
    "address": "No. 51, Lorong Seri Inderapura 36, Taman Seri Inderapura, KM 15, Off Jalan Kuantan-Pekan, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 162000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "960 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1BQimORWrOmLp9L0T2j3k-Lwr_PGl7VDz&sz=w800"
    ]
  },
  {
    "id": "65",
    "title": "2.5 Storey Semi Detached House",
    "address": "Lorong Pelindung 77, Jalan Tengku Muhammad, Taman Pelindung, 25050 Kuantan, Pahang",
    "postcode": "25050",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 944784,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "6,952 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1BkiCCDFeSgmnlOPFPezM5nJBcIES_hpA&sz=w800"
    ]
  },
  {
    "id": "66",
    "title": "Studio Apartment",
    "address": "Jalan IM 9/2, Indera Mahkota 9, Valley Suite Apartment, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 183708,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "—",
    "builtUp": "465 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=14jSYVxy5CpzQrzey9RaiO-kvrf-9MFJq&sz=w800"
    ]
  },
  {
    "id": "67",
    "title": "Studio Apartment",
    "address": "Unit No. B-L5-18, Valley Suite Apartment, Jalan IM 9/2, Bandar Indera Mahkota, 25200, Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 265500,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "—",
    "builtUp": "463 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=14jSYVxy5CpzQrzey9RaiO-kvrf-9MFJq&sz=w800"
    ]
  },
  {
    "id": "68",
    "title": "1 Storey Terrace House",
    "address": "Lorong Shahzan IM 14, Taman Shahzan, Indera Mahkota, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 300000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uWjZ1PfLimF3OeJK1cGrNHpWFqobSgMP&sz=w800"
    ]
  },
  {
    "id": "69",
    "title": "1 Storey Semi Detached House",
    "address": "No. 16, Lorong Pelindung Jaya 9, Perumahan Pelindung Jaya, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 380000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,588 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=17TAA8VaAD8s30MbK6vvFpGsNz8c9ojGm&sz=w800"
    ]
  },
  {
    "id": "70",
    "title": "1 Storey Semi Detached House",
    "address": "Lorong Cherating Perdana 8, Perumahan Cherating Perdana, 26080 Kuantan, Pahang",
    "postcode": "26080",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 207000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,429 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1QggiZc4xGKqz9yOm_caK1ciCcO34fd6h&sz=w800"
    ]
  },
  {
    "id": "71",
    "title": "2.5 Storey Detached House",
    "address": "Lorong Pelindung 101, Off Jalan Beserah, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 717445.35,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "6,243 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Ft49HosjK6EdYaPyGqaL9NKrm3mXeQCW&sz=w800"
    ]
  },
  {
    "id": "72",
    "title": "1 Storey Terrace House",
    "address": "No. 17, Lorong S.D.S 15, Perumahan Seri Damai Sejahtera, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 189540,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=12tqDTem4VGe_Bt8jbXZiFQpI7GZri5S5&sz=w800"
    ]
  },
  {
    "id": "73",
    "title": "1 Storey Terrace House",
    "address": "No. 16, Lorong Kampung Padang Jaya 17, Perumahan Kampung Padang Jaya, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 216000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,194 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1SQdZmO_UGUw_Z9G5wZPXd9GD2smjFboo&sz=w800"
    ]
  },
  {
    "id": "74",
    "title": "2.5 Storey Detached House",
    "address": "No. 40, Lorong Pelindung 101, Off Jalan Beserah, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 717445.35,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "6,243 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Ft49HosjK6EdYaPyGqaL9NKrm3mXeQCW&sz=w800"
    ]
  },
  {
    "id": "75",
    "title": "1 Storey Semi Detached House",
    "address": "No. 30, Lorong Cherating Perdana 8, Perumahan Cherating Perdana, 26080 Kuantan, Pahang",
    "postcode": "26080",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 207000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,429 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1QggiZc4xGKqz9yOm_caK1ciCcO34fd6h&sz=w800"
    ]
  },
  {
    "id": "76",
    "title": "1 Storey Terrace House",
    "address": "No. 12, Lorong Shahzan IM 14, Taman Shahzan, Indera Mahkota, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 300000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uWjZ1PfLimF3OeJK1cGrNHpWFqobSgMP&sz=w800"
    ]
  },
  {
    "id": "77",
    "title": "4 Storey Terrace Shop Office",
    "address": "Lot No. 46, Seksyen 22, Off Jalan Teluk Sisek, 25050 Kuantan, Pahang",
    "postcode": "25050",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 288000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,600 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=14uvP9pJfnCMUziK1iRJdVsR_dtSwBZNd&sz=w800"
    ]
  },
  {
    "id": "78",
    "title": "2 Storey Semi Detached House",
    "address": "Jalan TJ 6/14, Taman Temerloh Jaya, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 405000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "2,042 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1b70PQFjqNwV56lzlJGSwZUSqJFSs6Bta&sz=w800"
    ]
  },
  {
    "id": "79",
    "title": "2 Storey Semi Detached House",
    "address": "Jalan Bahagia 34, Bahagia Residence, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 522000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "2,911 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=199Hpt59Sbq0hczVQQrQpnHbPWMbN-rsC&sz=w800"
    ]
  },
  {
    "id": "80",
    "title": "2 Storey Semi Detached House",
    "address": "No. 10, Jalan TJ 6/14, Taman Temerloh Jaya, 28000 Temerloh, Pahang",
    "postcode": "28000",
    "state": "Pahang",
    "area": "Temerloh",
    "reservePrice": 405000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "2,042 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1b70PQFjqNwV56lzlJGSwZUSqJFSs6Bta&sz=w800"
    ]
  },
  {
    "id": "81",
    "title": "1 Storey Terrace House",
    "address": "Jalan Wijaya 2, Taman Wijaya, 28600 Karak, Pahang",
    "postcode": "28600",
    "state": "Pahang",
    "area": "Karak",
    "reservePrice": 234000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,140 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rABvh0mqeDl6gjzg5ba4Dl_PJbDjWCs5&sz=w800"
    ]
  },
  {
    "id": "82",
    "title": "1 Storey Terrace House",
    "address": "No. 32, Jalan Wijaya 2, Taman Wijaya, 28600 Karak, Pahang",
    "postcode": "28600",
    "state": "Pahang",
    "area": "Karak",
    "reservePrice": 234000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,246 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rABvh0mqeDl6gjzg5ba4Dl_PJbDjWCs5&sz=w800"
    ]
  },
  {
    "id": "83",
    "title": "2 Storey Semi Detached House",
    "address": "No. 1, Lorong Saga Indah 2, Taman Saga Indah, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 712800,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "6,867 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1XEJDE4GQaPZXxh1SCS8oRdzew6Mk0MrG&sz=w800"
    ]
  },
  {
    "id": "84",
    "title": "2 Storey Shop House",
    "address": "No. 93, Jalan Jelutong, Taman Rimba, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 283500,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,194 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=16ncIPVbEjAo4H8o18lvRRjihJgKBiGVL&sz=w800"
    ]
  },
  {
    "id": "85",
    "title": "2 Storey Shop House",
    "address": "No. 95, Jalan Jelutong, Taman Rimba, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 283500,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,194 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=16ncIPVbEjAo4H8o18lvRRjihJgKBiGVL&sz=w800"
    ]
  },
  {
    "id": "86",
    "title": "1 Storey Detached House",
    "address": "Lorong Berjaya Permai 8, Sungai Soi, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 550000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "7,050 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1rgQfnDfZa02nOg0W1piVdSbdaSXyyQm5&sz=w800"
    ]
  },
  {
    "id": "87",
    "title": "1 Storey Terrace House",
    "address": "No. 10, Lorong Pelindung 98, Taman Seri Pelindung 1, Jalan Beserah, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 180000,
    "auctionDate": "27 Jan 2027 (Wed)",
    "landArea": "1,001 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bLTUvHVjBbg-wFQjiE6sNiVqk_lpy8kL&sz=w800"
    ]
  },
  {
    "id": "88",
    "title": "1 Storey Semi Detached House",
    "address": "No. 26, Lorong IS 12, Perumahan Indera Sempurna, Kuantan, Pahang",
    "postcode": "",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 402000,
    "auctionDate": "27 Jan 2027 (Wed)",
    "landArea": "1,534 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZ_rdmSUbiu22sL0Htf7I4ZPrnL3ZHc2&sz=w800"
    ]
  },
  {
    "id": "89",
    "title": "1 Storey Semi Detached House",
    "address": "No. 26, Lorong IS 12, Perkampungan Indera Sempurna, Jalan Kuantan-Pekan, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 402000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,534 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZ_rdmSUbiu22sL0Htf7I4ZPrnL3ZHc2&sz=w800"
    ]
  },
  {
    "id": "90",
    "title": "1 Storey Terrace House",
    "address": "Lorong Seri Setali 17, Taman Setali, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 300000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,959 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=125k2MOQCRsREJNtBPeGqFFNos2TN4Onn&sz=w800"
    ]
  },
  {
    "id": "91",
    "title": "1 Storey Terrace House",
    "address": "No. 10, Lorong Pelindung 98, Taman Pelindung 2, Jalan Beserah, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 180000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,000 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bLTUvHVjBbg-wFQjiE6sNiVqk_lpy8kL&sz=w800"
    ]
  },
  {
    "id": "92",
    "title": "Apartment",
    "address": "Pangsapuri Aster, Ringlet, 39200 Cameron Highlands, Pahang",
    "postcode": "39200",
    "state": "Pahang",
    "area": "Cameron Highlands",
    "reservePrice": 350000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,184 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1SxQiiHasBVsOZUDyZWC2R0Qx6B4iL9ah&sz=w800"
    ]
  },
  {
    "id": "93",
    "title": "1 Storey Terrace House",
    "address": "Jalan Melur Impian 6, Taman Melur Impian, 28300 Triang, Pahang",
    "postcode": "28300",
    "state": "Pahang",
    "area": "Triang",
    "reservePrice": 144342,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,100 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1KVrdaCSpveYlnvq0EqbyhhKlNxLTY65r&sz=w800"
    ]
  },
  {
    "id": "94",
    "title": "1 Storey Terrace House",
    "address": "No. 37, Jalan Melur Impian 6, Taman Melur Impian, 28300 Triang, Pahang",
    "postcode": "28300",
    "state": "Pahang",
    "area": "Triang",
    "reservePrice": 144342,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,100 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1KVrdaCSpveYlnvq0EqbyhhKlNxLTY65r&sz=w800"
    ]
  },
  {
    "id": "95",
    "title": "1 Storey Semi Detached House",
    "address": "Lorong Permatang Badak Maju 15, Perumahan Permatang Badak Maju, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 380000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1zWX1rPNEMByf0vlemxiE21Wcd8sJeYhp&sz=w800"
    ]
  },
  {
    "id": "96",
    "title": "3 Storey Shop Office",
    "address": "No. 62, Jalan Mok Hee Kiang, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 351000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "6,353 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=11-3BbHT9rz8oYKz_SAJgH5gNLzHfXhMH&sz=w800"
    ]
  },
  {
    "id": "97",
    "title": "3 Storey Shop Office",
    "address": "No. 66, Jalan Mok Hee Kiang, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 522000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "14,755 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=11-3BbHT9rz8oYKz_SAJgH5gNLzHfXhMH&sz=w800"
    ]
  },
  {
    "id": "98",
    "title": "3 Storey Shop Office",
    "address": "No. 64, Jalan Mok Hee Kiang, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 342000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "6,192 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=11-3BbHT9rz8oYKz_SAJgH5gNLzHfXhMH&sz=w800"
    ]
  },
  {
    "id": "99",
    "title": "Apartment",
    "address": "Unit No. D-1-1, Pangsapuri Aster, Ringlet, 39200 Cameron Highlands, Pahang",
    "postcode": "39200",
    "state": "Pahang",
    "area": "Cameron Highlands",
    "reservePrice": 350000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,184 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1SxQiiHasBVsOZUDyZWC2R0Qx6B4iL9ah&sz=w800"
    ]
  },
  {
    "id": "100",
    "title": "Apartment",
    "address": "Unit No. D-1-1, Block D, Pangsapuri Aster, Ringlet, 39200 Ringlet, Cameron Highlands, Pahang",
    "postcode": "39200",
    "state": "Pahang",
    "area": "Cameron Highlands",
    "reservePrice": 350000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,184 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1SxQiiHasBVsOZUDyZWC2R0Qx6B4iL9ah&sz=w800"
    ]
  },
  {
    "id": "101",
    "title": "2 Storey Semi Detached House",
    "address": "Jalan IM 10/7, Perumahan Bukit Istana, Indera Mahkota 10, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 720000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "3,159 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1V_IXq8Iu6S7uLUfc7mVjF4P0n0ZZG0z3&sz=w800"
    ]
  },
  {
    "id": "102",
    "title": "Terrace House",
    "address": "Lorong Permatang Badak Perdana 21, Perumahan Permatang Badak Perdana, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 300000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1sZt4j4CtazL_cw7eLYzSsSPn-mOTUnR2&sz=w800"
    ]
  },
  {
    "id": "103",
    "title": "Terrace House",
    "address": "Lorong IPJ 36, Perumahan Inderapura Jaya, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 220000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "979 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ShrAj0uu3yMuQNl5tknM2GiCc8AlZyoY&sz=w800"
    ]
  },
  {
    "id": "104",
    "title": "Terrace House",
    "address": "Lorong Seri Inderapura 24, KM 15, Jalan Kuantan-Pekan, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 144000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "778 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1BQimORWrOmLp9L0T2j3k-Lwr_PGl7VDz&sz=w800"
    ]
  },
  {
    "id": "105",
    "title": "1 Storey Terrace House",
    "address": "No. 4, Lorong IS 46, Indera Sempurna, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 200000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,080 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZ_rdmSUbiu22sL0Htf7I4ZPrnL3ZHc2&sz=w800"
    ]
  },
  {
    "id": "106",
    "title": "2 Storey Semi Detached House",
    "address": "No. 53, Lorong IM 10/15, Bukit Istana, Bandar Indera Mahkota, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 393660,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "2,437 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1V_IXq8Iu6S7uLUfc7mVjF4P0n0ZZG0z3&sz=w800"
    ]
  },
  {
    "id": "107",
    "title": "Semi Detached House",
    "address": "No. 8, Jalan Jerna Indah 3, Taman Jerna Indah, 28200 Bandar Bera, Pahang",
    "postcode": "28200",
    "state": "Pahang",
    "area": "Bandar Bera",
    "reservePrice": 306000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,858 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1VJ_pV3Mq59GandgDrdViXxl-BClhQGHZ&sz=w800"
    ]
  },
  {
    "id": "108",
    "title": "Service Apartment",
    "address": "Block A, Windmill Upon Hills, Jalan Permai 2, 69000 Genting Highlands, Pahang",
    "postcode": "69000",
    "state": "Pahang",
    "area": "Genting Highlands",
    "reservePrice": 546750,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "—",
    "builtUp": "818 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1rUnHlNAFIO7nhn6h0cSb2otHayNCHAPR&sz=w800"
    ]
  },
  {
    "id": "109",
    "title": "Terrace House",
    "address": "No. 45, Jalan KS 5, Kota SAS, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 350000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1kMLqBQQsDzapaQtQvUw1UxeuX6j4ryve&sz=w800"
    ]
  },
  {
    "id": "110",
    "title": "1 Storey Detached House",
    "address": "No. 40, Lorong Desa Aspa 9, Aspa Cottage, 26150 Kuantan, Pahang",
    "postcode": "26150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 220000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,301 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1CN547ss3_086hLZaJ4JAxktXPomlD_rK&sz=w800"
    ]
  },
  {
    "id": "111",
    "title": "1 Storey Semi Detached House",
    "address": "No. 373, Taman Sepekan Jaya, 26600 Pekan, Pahang",
    "postcode": "26600",
    "state": "Pahang",
    "area": "Pekan",
    "reservePrice": 170000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,164 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Zq31bkvikM5PiDiALYqZcGry-2XM0y6f&sz=w800"
    ]
  },
  {
    "id": "112",
    "title": "Shop Lot",
    "address": "Jalan SSP 3, Sang Setia Park, 28400, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Pahang",
    "reservePrice": 210000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "3,170 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1q6wsPfGPfRTw9IdOOv7AAA0nwnwe3qrk&sz=w800"
    ]
  },
  {
    "id": "113",
    "title": "Shop Lot",
    "address": "Jalan SSP 1/1, Sang Setia Park, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 220000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "3,169 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1q6wsPfGPfRTw9IdOOv7AAA0nwnwe3qrk&sz=w800"
    ]
  },
  {
    "id": "114",
    "title": "1 Storey Terrace House",
    "address": "No. 10, Lorong Baluk Perdana 4/3, Perumahan Baluk Perdana, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 250000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,089 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1LPMWmMDinX4ZKtimNqmUAtDRGqfClUeF&sz=w800"
    ]
  },
  {
    "id": "115",
    "title": "1 Storey Terrace House",
    "address": "No. 205, Jalan Sungai Karang Darat, Taman Aneka Jaya, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 186300,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rljHhCrP7vPiIW7gI2PHcA2fxgi_yKGB&sz=w800"
    ]
  },
  {
    "id": "116",
    "title": "2 Storey Bungalow House",
    "address": "Lorong TJM 7, Taman Jengka Mahkota, 26400 Bandar Tun Abdul Razak Jengka, Pahang",
    "postcode": "26400",
    "state": "Pahang",
    "area": "Bandar Tun Abdul Razak Jengka",
    "reservePrice": 343000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "4,854 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1a77su3ZcEal-oJtlxkbGQ-63FWA_uJE6&sz=w800"
    ]
  },
  {
    "id": "117",
    "title": "4 Storey Shop Office",
    "address": "Unit No. A-25, Jalan Seri Damai Perdana 2, Batu 6, Jalan Gambang, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 648000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "4,065 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1c6fBV60koLPB8cv1EnJMsc6tkWKBuQd0&sz=w800"
    ]
  },
  {
    "id": "118",
    "title": "2 Storey Shop Office",
    "address": "Jalan Star City 4, Star City, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 350000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "1,400 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=12s5fBsjES7lN7OOVQAO2OPWrflCVH3aI&sz=w800"
    ]
  },
  {
    "id": "119",
    "title": "1 Storey Terrace House",
    "address": "No. 12A, Lorong DU 3A, Taman Damak Utama, 27030 Jerantut, Pahang",
    "postcode": "27030",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 250000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,819 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1EGKKhc6xwUVvbeaq5w0CD9sI_G8tjUGm&sz=w800"
    ]
  },
  {
    "id": "120",
    "title": "2 Storey Terrace House",
    "address": "No. 3, Lorong IP 2, Taman Impian Permai, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 320000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Td0mIjcnhmNalR940cwvQm-DA-OhMOzK&sz=w800"
    ]
  },
  {
    "id": "121",
    "title": "1.5 Storey Terrace House",
    "address": "Lorong BKP 64, Perumahan Bandar Kuantan Putri, 26060 Kuantan, Pahang",
    "postcode": "26060",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 216000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Il_x-wLgcifeBOiHFgx-2KfBDtS_8nki&sz=w800"
    ]
  },
  {
    "id": "122",
    "title": "1 Storey Terrace House",
    "address": "No. 9, Lorong Bendera 3D, Taman Bukit Bendera, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 180000,
    "auctionDate": "9th Feb 2027 (Tue)",
    "landArea": "1,100 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nalFubiE3uTeGoRJOjxzN1FwzxLZmgnR&sz=w800"
    ]
  },
  {
    "id": "123",
    "title": "1 Storey Semi Detached House",
    "address": "No. 25, Lorong Sri Makmur 2, Taman Sri Makmur, 27000 Jerantut, Pahang",
    "postcode": "27000",
    "state": "Pahang",
    "area": "Jerantut",
    "reservePrice": 180000,
    "auctionDate": "9th Feb 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1ow3AGkXHItbcjEqlaXbUOk51DfmYRynT&sz=w800"
    ]
  },
  {
    "id": "124",
    "title": "4 Storey Terrace Shop Office",
    "address": "Lot No. 43, Seksyen 22, Off Jalan Teluk Sisek, 25050 Kuantan, Pahang",
    "postcode": "25050",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 540000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "3,894 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=14uvP9pJfnCMUziK1iRJdVsR_dtSwBZNd&sz=w800"
    ]
  },
  {
    "id": "125",
    "title": "4 Storey Terrace Shop Office",
    "address": "Lot No. 49, Seksyen 22, Off Jalan Teluk Sisek, 25050 Kuantan, Pahang",
    "postcode": "25050",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 288000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,600 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=14uvP9pJfnCMUziK1iRJdVsR_dtSwBZNd&sz=w800"
    ]
  },
  {
    "id": "126",
    "title": "Building Plot",
    "address": "PT 2229, Jalan Tras, 27600 Raub, Pahang",
    "postcode": "27600",
    "state": "Pahang",
    "area": "Raub",
    "reservePrice": 597000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1Lz-0eDwoGw7_HzDe8dElQGphvPRYEom-&sz=w800"
    ]
  },
  {
    "id": "127",
    "title": "Building Plot",
    "address": "PT 2228, Jalan Tras, 27600 Raub, Pahang",
    "postcode": "27600",
    "state": "Pahang",
    "area": "Raub",
    "reservePrice": 488000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1Lz-0eDwoGw7_HzDe8dElQGphvPRYEom-&sz=w800"
    ]
  },
  {
    "id": "128",
    "title": "1 Storey Terrace House",
    "address": "No. 14, Jalan Sri Layang 4/2, Taman Sri Layang, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 130000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "700 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Vi9E-hRCr18NsUc-56Mn3Ujnwdy51d4h&sz=w800"
    ]
  },
  {
    "id": "129",
    "title": "1 Storey Terrace House",
    "address": "No. 10, Jalan Tas 9, Perumahan Tas, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 111537,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,080 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DF28RYXLghkh5y18wb8EXhjrPsog1eWO&sz=w800"
    ]
  },
  {
    "id": "130",
    "title": "1 Storey Terrace House",
    "address": "Lorong BKP 4, Bandar Kuantan Putri, 26060 Kuantan, Pahang",
    "postcode": "26060",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 157464,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,180 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Il_x-wLgcifeBOiHFgx-2KfBDtS_8nki&sz=w800"
    ]
  },
  {
    "id": "131",
    "title": "Agricultural Land",
    "address": "Lorong Desa Aspa 9, Aspa Cottage, Jalan Jerangau-Jabor, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 299700,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "43,559 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1CN547ss3_086hLZaJ4JAxktXPomlD_rK&sz=w800"
    ]
  },
  {
    "id": "132",
    "title": "1 Storey Terrace House",
    "address": "No. 7, Lorong Air Putih 6, Taman Harapan, 25300 Kuantan, Pahang",
    "postcode": "25300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 270000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,701 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jlge7JYcfWUc2NHbw4OQAdbhB4wDzzrP&sz=w800"
    ]
  },
  {
    "id": "133",
    "title": "1 Storey Semi Detached House",
    "address": "Lorong GD 28, Perumahan Gambang Damai, 26300 Kuantan, Pahang",
    "postcode": "26300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 306000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,403 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Ef4BxeGWXK8lECEgF-vNIR4wAqrpdjuV&sz=w800"
    ]
  },
  {
    "id": "134",
    "title": "2 Storey Terrace House",
    "address": "Lorong Pandan Damai 2/206, Perumahan Pandan Damai, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 450000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jbMx0y_tPabrkW7XtoFJ-SZxQot_gBe6&sz=w800"
    ]
  },
  {
    "id": "135",
    "title": "Apartment",
    "address": "Unit No. 211, 2nd Floor, Block B, Palm Court Apartment, Jalan Dato' Lim Hoe Lek, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 202500,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "—",
    "builtUp": "1,345 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1CDECK9bzBDjs2qY1wZG5Gm3plEIjGLEF&sz=w800"
    ]
  },
  {
    "id": "136",
    "title": "1 Storey Terrace House",
    "address": "No. 13, Lorong Baluk Baru 1/14, Perumahan Baluk Baru, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 369000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,299 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1x1EaLKMe7ZvXTcFT4WvTozEdCa9TcDg_&sz=w800"
    ]
  },
  {
    "id": "137",
    "title": "1 Storey Terrace House",
    "address": "No. 35, Jalan Seri Layang Heights 2, Taman Seri Layang Heights, 28400 Mentakab, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Mentakab",
    "reservePrice": 364500,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,160 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1sI9zqT8TwZEeJpiC4APTsj5FtIrAzuKK&sz=w800"
    ]
  },
  {
    "id": "138",
    "title": "1 Storey Terrace House",
    "address": "Lorong Seri Mahkota Permai 36, Taman Tunas Mahkota, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 100383.3,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "900 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1CyaEFeq-ERuWtCy_pceYHgy5iFjLO75o&sz=w800"
    ]
  },
  {
    "id": "139",
    "title": "1 Storey Terrace House",
    "address": "Jalan KS 6/16, Kota Sultan Ahmad Shah, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 315000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,679 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1kMLqBQQsDzapaQtQvUw1UxeuX6j4ryve&sz=w800"
    ]
  },
  {
    "id": "140",
    "title": "2 Storey Terrace House",
    "address": "No. 58, Lorong Bukit Bay Route 20, Taman Bayroute Permai, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 350000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,734 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1TeHZXSu6EFQ5dJRvEXGgG0Nxj6cPhCkn&sz=w800"
    ]
  },
  {
    "id": "141",
    "title": "Semi Detached House",
    "address": "No. 21, Lorong Rompin Permai 2, Taman Rompin Permai, 26800 Kuala Rompin, Pahang",
    "postcode": "26800",
    "state": "Pahang",
    "area": "Kuala Rompin",
    "reservePrice": 164025,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "2,852 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1TfrHc26VNMC1OGRgIU8jcJcIqLOxmPRD&sz=w800"
    ]
  },
  {
    "id": "142",
    "title": "Apartment",
    "address": "IM 9/2, Indera Mahkota 9, Valley Suite Apartment, 25200, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Pahang",
    "reservePrice": 280000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "—",
    "builtUp": "465 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=14jSYVxy5CpzQrzey9RaiO-kvrf-9MFJq&sz=w800"
    ]
  },
  {
    "id": "143",
    "title": "2 Storey Terrace House",
    "address": "No. 40, Jalan IM 6, Indera Mahkota 6, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 333000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1RayUcdIJAMJzu0gpRl98FT1QA2RFAY1S&sz=w800"
    ]
  },
  {
    "id": "144",
    "title": "1 Storey Terrace House",
    "address": "No.13, Lorong IM 14/38, Perumahan Indera Mahkota 14, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 345000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=19SrWEjdBlProcBb-L9INnKQTkbMJpK5M&sz=w800"
    ]
  },
  {
    "id": "145",
    "title": "2 Storey Terrace House",
    "address": "Lorong Pandan Perdana 1/26, Perumahan Pandan Perdana 1, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 188956.8,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "2,195 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=12ArPZPTTWAMTqYTnfKSRrLpaHpujUeKy&sz=w800"
    ]
  },
  {
    "id": "146",
    "title": "1 Storey Semi Detached House",
    "address": "No. 25, Lorong Tas Ria 39, Taman Mega Tas, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 350000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "1,801 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1zP33JmVZ298r4rg1bP9mbKxTF9-nnflH&sz=w800"
    ]
  },
  {
    "id": "147",
    "title": "1 Storey Terrace House",
    "address": "No. 38, Lorong Gambang Damai 1/8, Perumahan Gambang Damai 1, 26300 Kuantan, Pahang",
    "postcode": "26300",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 124000,
    "auctionDate": "2nd Mar 2027 (Tue)",
    "landArea": "980 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Ef4BxeGWXK8lECEgF-vNIR4wAqrpdjuV&sz=w800"
    ]
  },
  {
    "id": "148",
    "title": "1 Storey Terrace House",
    "address": "No. 17, Lorong IS 53, Perkampungan Indera Sempurna, KM 14, Jalan Kuantan-Pekan, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 190000,
    "auctionDate": "2nd Mar 2027 (Tue)",
    "landArea": "1,098 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZ_rdmSUbiu22sL0Htf7I4ZPrnL3ZHc2&sz=w800"
    ]
  },
  {
    "id": "149",
    "title": "1 Storey Terrace House",
    "address": "Lorong Bukit Rangin Perdana 2/34, Perumahan Bukit Rangin Perdana 2, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 189000,
    "auctionDate": "2nd Mar 2027 (Tue)",
    "landArea": "962 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=14ED9LsOH4xcrUyfjsZIoN3bD7Hw4jCJG&sz=w800"
    ]
  },
  {
    "id": "150",
    "title": "3 Storey Shop Office",
    "address": "Jalan Bera Utama 3, Taman Bera Utama, 28300 Triang, Pahang",
    "postcode": "28300",
    "state": "Pahang",
    "area": "Triang",
    "reservePrice": 561400,
    "auctionDate": "3rd Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "5,730 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1fxz-llS_O2tHm39ZObMCwOcYTSdMzBov&sz=w800"
    ]
  },
  {
    "id": "151",
    "title": "1 Storey Terrace House",
    "address": "No. 9, Jalan DJP 4, Taman Desa Jaya Permai, 28400 Lanchang, Pahang",
    "postcode": "28400",
    "state": "Pahang",
    "area": "Lanchang",
    "reservePrice": 271800,
    "auctionDate": "3rd Mar 2027 (Wed)",
    "landArea": "1,060 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1N5bPWf9tPqW60NMvRaUti8Xe5n149pr1&sz=w800"
    ]
  },
  {
    "id": "152",
    "title": "2 Storey Semi Detached House",
    "address": "Lorong IM 10/23, Taman Bukit Istana, Bandar Indera Mahkota, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 504868.95,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "3,158 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1V_IXq8Iu6S7uLUfc7mVjF4P0n0ZZG0z3&sz=w800"
    ]
  },
  {
    "id": "153",
    "title": "1 Storey Terrace House",
    "address": "Lorong Baluk Baru 1/9, Perumahan Baluk Baru, 26100 Kuantan, Pahang",
    "postcode": "26100",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 226800,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "950 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1x1EaLKMe7ZvXTcFT4WvTozEdCa9TcDg_&sz=w800"
    ]
  },
  {
    "id": "154",
    "title": "Vacant Land",
    "address": "Lorong IM 5/14, Indera Mahkota 5, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 2700000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "20,871 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=10Z-lH1auFwbEPJsdsXYbNkrI6lQ67Uf5&sz=w800"
    ]
  },
  {
    "id": "155",
    "title": "Detached House",
    "address": "Lorong Kampung Peramu 14, Kampung Baru Peramu Tanjung Lumpur, 26060, Pahang",
    "postcode": "26060",
    "state": "Pahang",
    "area": "Pahang",
    "reservePrice": 730000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "3,700 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=18tPhJqkN-PQ9O5lL85N7YXtW28UYiDc5&sz=w800"
    ]
  },
  {
    "id": "156",
    "title": "Terrace House",
    "address": "Lorong Pandan Makmur 1/6, Perumahan Pandan Makmur 1, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 450000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "1,994 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DUQ0TQVw2eOvgH1vY6PjzXPpIL1OSfKM&sz=w800"
    ]
  },
  {
    "id": "157",
    "title": "Terrace House",
    "address": "Lorong Bandar Kuantan Putri 62, Perumahan Bandar Kuantan Putri, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 260000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Il_x-wLgcifeBOiHFgx-2KfBDtS_8nki&sz=w800"
    ]
  },
  {
    "id": "158",
    "title": "Terrace House",
    "address": "Jalan Sungai Baging, Taman Baging Jaya, 26080 Kuantan, Pahang",
    "postcode": "26080",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 240000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "1,681 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PzOxDniXbkVgzEOmclwH3TvuzY3UssqC&sz=w800"
    ]
  },
  {
    "id": "159",
    "title": "Semi Detached House",
    "address": "Lorong Seri Damai Indah 12/2, Perumahan Seri Damai Indah, 26070 Kuantan, Pahang",
    "postcode": "26070",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 360000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "1,576 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1net58mxmbtliKkEOfVRtrcBZZyD3ivnm&sz=w800"
    ]
  },
  {
    "id": "160",
    "title": "Terrace House",
    "address": "Lorong P.B.J 1/28, Perumahan Badak Jaya 1, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 252000,
    "auctionDate": "28th Apr 2027 (Wed)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JJMmUHfljaOqg0r_PycvhEoqnhZMKEvt&sz=w800"
    ]
  },
  {
    "id": "161",
    "title": "1 Storey Terrace House",
    "address": "Lorong Pandan Perdana 6/5, Perumahan Pandan Perdana, 25150 Kuantan, Pahang",
    "postcode": "25150",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 350000,
    "auctionDate": "30th Jun 2027 (Wed)",
    "landArea": "3,154 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1vu59m-j1Tky7cjwzgf3B4-RT3L_0KUQe&sz=w800"
    ]
  },
  {
    "id": "162",
    "title": "2 Storey Terrace House",
    "address": "No. 27, Lorong Seri Teruntum 108, Taman Sri Teruntum, Kuantan, Pahang",
    "postcode": "",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 620000,
    "auctionDate": "30th Jun 2027 (Wed)",
    "landArea": "2,600 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AIo2gGxnjLKoAorYrTzR4RAj1bFIS8tH&sz=w800"
    ]
  },
  {
    "id": "163",
    "title": "1 Storey Terrace House",
    "address": "No. 20, Lorong Sekilau 62, Taman Mahawangsa, Jalan Haji Ahmad, 25200 Kuantan, Pahang",
    "postcode": "25200",
    "state": "Pahang",
    "area": "Kuantan",
    "reservePrice": 280000,
    "auctionDate": "28th Jul 2027 (Wed)",
    "landArea": "1,529 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1WzKmWvg1_8oR98aTrZ07o7-5qlApcOxd&sz=w800"
    ]
  }
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function getPropertyById(id: string): Property | undefined {
  return PROPERTIES.find((property) => property.id === id);
}
