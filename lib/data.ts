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
    "id": "3",
    "title": "[Peaceful low-density residential environment surrounded by greenery] Condominium [6 min to MesaMall]",
    "address": "Unit No. C-15-14, Block C, Residensi Lili, Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 148803,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "721 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "4",
    "title": "Condominium",
    "address": "Unit No. A-01-01, Residensi Lili @ Taman Bucida Hijauan, Jalan Bucida Hijauan 1/1, Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 233280,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "893 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "5",
    "title": "Apartment",
    "address": "Unit No. P2-22-21, Menara Premium 2, Pusat Perniagaan & Residensi Mesa, Persiaran Ilmu, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 138000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "380 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pYsZ59lDLlJ1QGkS3V3P_ZrlhrhUeK5O&sz=w800"
    ]
  },
  {
    "id": "6",
    "title": "Condominium",
    "address": "Unit No. A-08-08, Block A, Residensi Lili, Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 190269,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "775 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "7",
    "title": "Condominium",
    "address": "Unit No. A-01-01, Building A, Residensi Lili @ Taman Bucida Hijauan, Jalan Bucida Hijauan 1/1, Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 233280,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "893 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "8",
    "title": "Commercial Retail Lot - Kiosk",
    "address": "Unit No. L1K-036, Pusat Komersial Unicity, Seksyen 3, Seremban 3, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 12600,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "95 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1mZgBpCG1XuvzJyxdoVRJGfoYQsASKrBL&sz=w800"
    ]
  },
  {
    "id": "9",
    "title": "Service Apartment",
    "address": "Unit No. A-L35-18, Menara A (Akasia) @ Bandar Belia, Jalan Bandar Belia 1/1, Bandar Wawasan, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 270000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "732 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1l1kgmHppfdCLBHB_XMF8SfVfs8m2EF0p&sz=w800"
    ]
  },
  {
    "id": "10",
    "title": "Town House",
    "address": "No. 3, Jalan Nilai Perdana 2, Taman Nilai Perdana, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 288000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "1,033 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1c-tAh2LrPaf2jiNCDH-6rApHqhyPKnmy&sz=w800"
    ]
  },
  {
    "id": "11",
    "title": "Flat",
    "address": "Unit No. A-2-13, Lorong Sri Amber 1/2, Taman Sri Amber, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 70000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "700 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1LRz6ypGSuhNsa1pohvU-V5aSZX9qCJ4V&sz=w800"
    ]
  },
  {
    "id": "12",
    "title": "2 Storey Terrace House",
    "address": "No. 49, Jalan Jerneh 1/7, Presin Selasih, Taman Eka Matahari, 71950 Labu, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 280000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "1,170 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1zTfdFicnyV2m28AAEzdOKyEZzAi1Pwik&sz=w800"
    ]
  },
  {
    "id": "13",
    "title": "Chalet",
    "address": "Unit No. A22, Executive Pool Villa, Lexis Hibiscus, Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 386000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "807 sq.ft",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1D58FVcOeShg8Dvw3ILdzfqcxWsXIP0no&sz=w800"
    ]
  },
  {
    "id": "14",
    "title": "Condominium",
    "address": "Unit No. L8-11, Sky Pool Villa, Lexis Hibiscus, Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 500000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,087 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1D58FVcOeShg8Dvw3ILdzfqcxWsXIP0no&sz=w800"
    ]
  },
  {
    "id": "15",
    "title": "Apartment",
    "address": "Unit No. A-10-03, Pangsapuri Safira, Persiaran S2 E1, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 250000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "872 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1-W9WPsEpzAreWZfbEln0hZief0bh-lZ8&sz=w800"
    ]
  },
  {
    "id": "16",
    "title": "Apartment",
    "address": "Unit No. A-1-10, Pangsapuri Kalista 2, Jalan S2 G3, Seksyen G, Seremban 2, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 211000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "925 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1jys-xVzfHL04UrXAVWHaWdCnnutx2edh&sz=w800"
    ]
  },
  {
    "id": "17",
    "title": "2.5 Storey Detached House",
    "address": "No. 6, Jalan Laman Puteri 1, Taman Laman Puteri, 71770 Seremban, Negeri Sembilan",
    "postcode": "71770",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 720000,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "2,826 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1GJ4UCl92oLJQIX2NJRJPsu-RcWEYUkBa&sz=w800"
    ]
  },
  {
    "id": "18",
    "title": "Service Apartment",
    "address": "Unit No. C-L19-15, Menara C (Camelia) @ Bandar Belia, Jalan Bandar Belia 1/2, Bandar Wawasan, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 247900,
    "auctionDate": "22nd Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "753 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1l1kgmHppfdCLBHB_XMF8SfVfs8m2EF0p&sz=w800"
    ]
  },
  {
    "id": "19",
    "title": "1 Storey Terrace House",
    "address": "No. 927, Jalan Teratai 11, Taman Marida, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 234000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "1,755 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1l4rgjEYGN-BuAgxps6RAeu6eWCswnBBH&sz=w800"
    ]
  },
  {
    "id": "20",
    "title": "[Located in the heart of the Nilai 3 Wholesale Centre] Retail Stall [Major commercial hub in Negeri Sembilan]",
    "address": "Unit No. D-42, Block D, Pasar Rakyat Nilai 3, Jalan Nilai 3/4, Nilai 3, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 14000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "151 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1qLKmLrbTjnptppxoasR4ujz4FdW1RQjG&sz=w800"
    ]
  },
  {
    "id": "21",
    "title": "2.5 Storey Detached House",
    "address": "No. 18, Jalan Laman Puteri 1, Taman Laman Puteri, 71770 Seremban, Negeri Sembilan",
    "postcode": "71770",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 518000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "4,002 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1GJ4UCl92oLJQIX2NJRJPsu-RcWEYUkBa&sz=w800"
    ]
  },
  {
    "id": "22",
    "title": "Apartment",
    "address": "Unit No. B-5-10, Block B, Laman Villa, Taman Bandar Senawang, 70450 Taman Bandar Senawang, Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 216000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "1,012 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1K2yLOU-a64_5JYgqD0aurcbPi00Bu3Il&sz=w800"
    ]
  },
  {
    "id": "23",
    "title": "Service Apartment",
    "address": "Unit No. D-3-1, Blok Delphinium, Pusat Perniagaan & Residensi Mesa, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 300000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "1,085 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pYsZ59lDLlJ1QGkS3V3P_ZrlhrhUeK5O&sz=w800"
    ]
  },
  {
    "id": "24",
    "title": "2 Storey Terrace House",
    "address": "No. 2159, Jalan BSS 3/3E, Bandar Seremban Selatan, 71450 Sungai Gadut, Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 208000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "1,351 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "25",
    "title": "Apartment",
    "address": "Unit No. SJ6-0G-06, Block 6, Sri Jasmin, Universiti Teknologi Lagenda, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 65000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "—",
    "builtUp": "1,020 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1CRPBP4QgvZPQELTOtjT6vFN0_mSOuGz_&sz=w800"
    ]
  },
  {
    "id": "26",
    "title": "2 Storey Terrace House",
    "address": "No. 166, Jalan Arowana Indah 5, Taman Arowana Indah, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 468000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "1,862 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=191ATr-2ldhPAeOxcxF2uv8u43tkAD-k-&sz=w800"
    ]
  },
  {
    "id": "27",
    "title": "1 Storey Terrace House",
    "address": "No. 1124, Jalan Teratai 4, Taman Marida, Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 207000,
    "auctionDate": "23rd Dec 2026 (Wed)",
    "landArea": "1,755 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1l4rgjEYGN-BuAgxps6RAeu6eWCswnBBH&sz=w800"
    ]
  },
  {
    "id": "28",
    "title": "Condominium",
    "address": "Unit No. B-GF-06, Block B, Residensi Lili @ Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 313200,
    "auctionDate": "24th Dec 2026 (Thu)",
    "landArea": "—",
    "builtUp": "1,485 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "29",
    "title": "Freehold 3 Bedroom Town House [Good for homestay investment]",
    "address": "Unit No. 073-1, Block G, Persiaran Palm Springs, Palm Springs Resorts, Batu 13, Jalan Pantai, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 40000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "1,367 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1d2kG6y60jzq770JsozJA7zf-WZYL517S&sz=w800"
    ]
  },
  {
    "id": "30",
    "title": "Freehold 3 + 1 Room & 4 Bathroom Town House (Duplex Unit) [Good for homestay investment]",
    "address": "Unit No. 074-3, Block G, Persiaran Palm Springs, Palm Springs Resort, Batu 13, Jalan Pantai, 71250, Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 60000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "2,271 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1d2kG6y60jzq770JsozJA7zf-WZYL517S&sz=w800"
    ]
  },
  {
    "id": "31",
    "title": "1 Storey Terrace House",
    "address": "Jalan Desa Puteri 13 (Jalan Puteri 13), Taman Desa Puteri, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 211410,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tcOtChOQOvyWJeHh3BdebnbKjH7DKDun&sz=w800",
      "https://drive.google.com/thumbnail?id=1VBG8stbNv-BIiUKyX137dZVc7fIgMYc-&sz=w800"
    ]
  },
  {
    "id": "32",
    "title": "1 Storey Terrace House",
    "address": "Taman KSNS, 71300 Rembau, Negeri Sembilan",
    "postcode": "71300",
    "state": "Negeri Sembilan",
    "area": "Rembau",
    "reservePrice": 120000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lvh_4N69hM6Ih0JYBW1Bdoxk9mrMbmFu&sz=w800"
    ]
  },
  {
    "id": "33",
    "title": "1 Storey Terrace House",
    "address": "Jalan Kasih Putera 6, Taman Kasih Putera, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 280000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1qM7aEqH7FnWav23RB8X3ZYzeTK4o92ks&sz=w800",
      "https://drive.google.com/thumbnail?id=1WExxMHylkIy5G0WgNtU5hAMW4GZefzzB&sz=w800"
    ]
  },
  {
    "id": "34",
    "title": "1 Storey Terrace House",
    "address": "No. 533, Jalan BIL 17, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 275000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,080 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "35",
    "title": "2 Storey Terrace House",
    "address": "No. 62, Jalan Seremban Tiga 2, Seremban 3, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 430000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1HsgDbBmGQ2u1F-aNdiHHYpXDUrEIIuBA&sz=w800"
    ]
  },
  {
    "id": "36",
    "title": "2 Storey Terrace House",
    "address": "No. 66, Jalan Tembaga 1/5, Taman Bukit Desa, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 342000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=16P0ohZO5WycUagq6kq7_LwyFuLt260DQ&sz=w800"
    ]
  },
  {
    "id": "37",
    "title": "1 Storey Terrace House",
    "address": "No. 907, Jalan BIL 18, Taman Bayu Indera, Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 261000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "730 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "38",
    "title": "2 Storey Detached House",
    "address": "No. 61, Sri Carcosa, Jalan S2 J3, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 1530000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "7,190 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Yh8oThkWdBNBB65Dkt1zrqb685aHOnmY&sz=w800",
      "https://drive.google.com/thumbnail?id=1pAHfR0zQxPVBf5ulVGtF0dY5rMDWoMK9&sz=w800"
    ]
  },
  {
    "id": "39",
    "title": "2 Storey Terrace House",
    "address": "No. 41, Jalan Bukit Sarimban 1, Taman Bukit Sarimban, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 567000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "2,960 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=11pdzFefWMXrZaPyQFsPxvpT6zueWDTXp&sz=w800",
      "https://drive.google.com/thumbnail?id=1UV7JM2Hcs_RA8cRO1GnYMeeXhMbuGdZn&sz=w800",
      "https://drive.google.com/thumbnail?id=1CZrJwYExveVzGdXB1a20WuNomptOe-pj&sz=w800",
      "https://drive.google.com/thumbnail?id=1MdqhqLFkpDQw_FZFDS6LjJ-6hT8sgmU5&sz=w800"
    ]
  },
  {
    "id": "40",
    "title": "2 Storey Terrace House",
    "address": "No. 1277, Jalan Nusa Intan 1/11, Taman Nusa Intan, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 396900,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "3,020 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1FZov8d-C9GHUfbntXJm4mVM7WC2zBV58&sz=w800",
      "https://drive.google.com/thumbnail?id=1J9PP_Q05m0jz4teAqLmJGr1GkAoi5RLc&sz=w800"
    ]
  },
  {
    "id": "41",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tiara Sendayan 4/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 480000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "2,080 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "42",
    "title": "2 Storey Terrace House",
    "address": "No. 563, Lorongan Iringan Bayu 41/8, Precint 8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 400000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "43",
    "title": "1 Storey Terrace House",
    "address": "No. 282, Jalan Matahari 11, Taman Matahari Heights Senawang, 70450, Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 252000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,485 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1K8jFEqwkLDG5g9lBo2BhEJg_ZlzHdVOz&sz=w800"
    ]
  },
  {
    "id": "44",
    "title": "2 Storey Terrace House",
    "address": "No. 83, Jalan Sengkang 5, Taman Sengkang, 71250 Pasir Panjang, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Pasir Panjang",
    "reservePrice": 306000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,119 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=18epZmpkxe20fhVw7Q2ilhaIJkZTrk-t4&sz=w800",
      "https://drive.google.com/thumbnail?id=1s1pEbzwnRVhOcMLNJt3-FyMdRFWEuelA&sz=w800",
      "https://drive.google.com/thumbnail?id=1C87tHEIzNy3TWqZYGKLmm7ZKEpVWFct5&sz=w800"
    ]
  },
  {
    "id": "45",
    "title": "2 Storey Terrace House",
    "address": "No.168, Jalan Laman Kenanga 3, Laman Kenanga, Nilai Impian, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 450000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1h5LMwaqTK4h8OQDI-K2Mp6qoB6aNTs6I&sz=w800"
    ]
  },
  {
    "id": "46",
    "title": "2 Storey Terrace House",
    "address": "No. 107, Jalan BSS 1/3C, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 225000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "958 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "47",
    "title": "1 Storey Semi Detached House",
    "address": "No. 169, Lorong Iringan Bayu 38/6, Precint 8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "2,809 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "48",
    "title": "2 Storey Semi Detached House",
    "address": "No. 20, Jalan D'Palma 1, D'Palma @ Taman Pinang Gading, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 451980,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "3,767 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1aHZe5ZTUUEeP0eUxZf5sBnuTJ-9Q-ZZ2&sz=w800"
    ]
  },
  {
    "id": "49",
    "title": "2 Storey Terrace House",
    "address": "No. 456, Jalan RPPD 6, Residensi Prima Port Dickson, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 350000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17rA9JiTrY6XpT0LieJh6QlXznY0-U0MW&sz=w800"
    ]
  },
  {
    "id": "50",
    "title": "1 Storey Terrace House",
    "address": "PT. 5274, Jalan Desa Puteri 13 (Jalan Puteri 13), Taman Desa Puteri, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 211410,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tcOtChOQOvyWJeHh3BdebnbKjH7DKDun&sz=w800",
      "https://drive.google.com/thumbnail?id=1VBG8stbNv-BIiUKyX137dZVc7fIgMYc-&sz=w800"
    ]
  },
  {
    "id": "51",
    "title": "1 Storey Terrace House",
    "address": "No. PT 2413, Taman KSNS, 71300 Rembau, Negeri Sembilan",
    "postcode": "71300",
    "state": "Negeri Sembilan",
    "area": "Rembau",
    "reservePrice": 120000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lvh_4N69hM6Ih0JYBW1Bdoxk9mrMbmFu&sz=w800"
    ]
  },
  {
    "id": "52",
    "title": "1 Storey Terrace House",
    "address": "No. 199, Jalan Kasih Putera 6, Taman Kasih Putera, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 280000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1qM7aEqH7FnWav23RB8X3ZYzeTK4o92ks&sz=w800",
      "https://drive.google.com/thumbnail?id=1WExxMHylkIy5G0WgNtU5hAMW4GZefzzB&sz=w800"
    ]
  },
  {
    "id": "53",
    "title": "2 Storey Terrace House",
    "address": "No. 1443, Jalan Tiara Sendayan 4/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 480000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "2,080 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "54",
    "title": "1 Storey Terrace House",
    "address": "No. 149 (PT 2673), Jalan Musytari 10, Taman Musytari, 72200 Batu Kikir, Negeri Sembilan",
    "postcode": "72200",
    "state": "Negeri Sembilan",
    "area": "Batu Kikir",
    "reservePrice": 146000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=14q3SPpH7bPDc4SBhHAT1KLIb6HVUZhpZ&sz=w800",
      "https://drive.google.com/thumbnail?id=1wTFc4_wrnMkP5iF5G1zp9DBz7kVcRopg&sz=w800",
      "https://drive.google.com/thumbnail?id=1LAawNF63WUamkHgG6rDz6NrlPRSuLc2h&sz=w800"
    ]
  },
  {
    "id": "55",
    "title": "2 Storey Semi Detached House",
    "address": "No. 20, Jalan Palma 1, D'Palma @ Taman Pinang Gading, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 451980,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "3,767 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1aHZe5ZTUUEeP0eUxZf5sBnuTJ-9Q-ZZ2&sz=w800"
    ]
  },
  {
    "id": "56",
    "title": "2 Storey Terrace House",
    "address": "No. 1277, Jalan Nusa Intan 1/11, Taman Nusa Intan, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 396900,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "3,020 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1FZov8d-C9GHUfbntXJm4mVM7WC2zBV58&sz=w800",
      "https://drive.google.com/thumbnail?id=1J9PP_Q05m0jz4teAqLmJGr1GkAoi5RLc&sz=w800"
    ]
  },
  {
    "id": "57",
    "title": "1 Storey Terrace House",
    "address": "No. 282, Jalan Matahari 11, Taman Matahari Heights Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 252000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,485 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1K8jFEqwkLDG5g9lBo2BhEJg_ZlzHdVOz&sz=w800"
    ]
  },
  {
    "id": "58",
    "title": "2 Storey Detached House",
    "address": "No. 61, Jalan S2 J3, Sri Carcosa, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 1530000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "7,190 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1Yh8oThkWdBNBB65Dkt1zrqb685aHOnmY&sz=w800",
      "https://drive.google.com/thumbnail?id=1pAHfR0zQxPVBf5ulVGtF0dY5rMDWoMK9&sz=w800"
    ]
  },
  {
    "id": "59",
    "title": "1 Storey Terrace House",
    "address": "PT 15392, Jalan Cempaka 25, Desa Cempaka 2, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "15392",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 340000,
    "auctionDate": "4th Jan 2027 (Mon)",
    "landArea": "1,690 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nDp77_y5oLMPP99tuotzyhzkWmanbIw7&sz=w800"
    ]
  },
  {
    "id": "60",
    "title": "2 Storey Terrace House",
    "address": "Jalan Ainsdale 7/9, Bandar Ainsdale, 70200 Labu, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 500000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,303 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1mXM_nzvbKOsMyQMOWD6kNB6R6TVTQ-Sn&sz=w800",
      "https://drive.google.com/thumbnail?id=1Pi71FDkrCrweWrumc3m2qY9oFJ6swyv-&sz=w800"
    ]
  },
  {
    "id": "61",
    "title": "2 Storey Terrace House with Extra Land",
    "address": "No. 315, Jalan Suriaman 2/6, Suriaman 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 630000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "2,713 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1yk8-nBkuW2Yzmp2OmhJmbQVWQlYURH1w&sz=w800",
      "https://drive.google.com/thumbnail?id=1sc6hXTW_VBGGiVfp7u4RiJpHdop3Sg7i&sz=w800",
      "https://drive.google.com/thumbnail?id=1VamGpec3-jLfUtz9BaIPoo4IgSIaw606&sz=w800"
    ]
  },
  {
    "id": "62",
    "title": "2 Storey Terrace House",
    "address": "No. 20, Jalan Suriaman 1/1, Suriaman 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 656100,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "3,146 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1N445avg5Xaw7Aw5nchtrpLgbUBu1nI9b&sz=w800",
      "https://drive.google.com/thumbnail?id=1FeyWTl2pOdVwzmpLNhYn-Po9ojEyDwYi&sz=w800"
    ]
  },
  {
    "id": "63",
    "title": "1 Storey Terrace House",
    "address": "No. 8, Jalan TRP 4, Taman Rembau Permata, 71300 Rembau, Negeri Sembilan",
    "postcode": "71300",
    "state": "Negeri Sembilan",
    "area": "Rembau",
    "reservePrice": 180000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "870 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Z41OHCRDJDZhQbugSB5xRBz07Hs7weCG&sz=w800"
    ]
  },
  {
    "id": "64",
    "title": "2 Storey Terrace House",
    "address": "No. 1067, Jalan Bukit Eka 3/9, Taman Bukit Eka, 71760 Seremban, Negeri Sembilan",
    "postcode": "71760",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1RG1UshzAeG1mdcq4vvDy9nhBHaRc1FHn&sz=w800"
    ]
  },
  {
    "id": "65",
    "title": "2.5 Storey Semi Detached House",
    "address": "Premises No. 1520, Jalan TBK 7/10, Kepayang Heights, Taman Bukit Kepayang, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 675000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "2,799 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1sOR4EDqXMtQzVz7EeBOxOmiu3h5EjIey&sz=w800",
      "https://drive.google.com/thumbnail?id=1R7TfEVn0i7yrfBXNuotCNlIRrLltLLkA&sz=w800"
    ]
  },
  {
    "id": "66",
    "title": "2 Storey Terrace House",
    "address": "No. 53, Jalan Nusari Bayu 6/1E, Nusari Bayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 360000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1WRHCuC8xa714ZeP7uXHZE28F9ej2FucL&sz=w800"
    ]
  },
  {
    "id": "67",
    "title": "2 Storey Terrace House",
    "address": "No 1763, Jalan Tiara Sendayan 5/6, Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 469800,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "2,626 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "68",
    "title": "2.5 Storey Semi Detached House",
    "address": "No. 119, Jalan TTJS 3/10, Taman Tuanku Jaafar, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 469800,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "3,295 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1gYPM59kK9_sx4ISuC21TNodle7HfoKby&sz=w800"
    ]
  },
  {
    "id": "69",
    "title": "2 Storey Terrace House",
    "address": "Jalan Nada Alam 3/1, Taman Nada Alam, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 314928,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "70",
    "title": "Residential Land designated for a Detached House",
    "address": "PT 12983, Lorong Makmal 5, College Heights, Garden Resort, 71700 Mantin, Negeri Sembilan",
    "postcode": "12983",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 140000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "6,778 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1YD17FyF6GGVZ8CmuMM6ex38bYOdnrqSI&sz=w800"
    ]
  },
  {
    "id": "71",
    "title": "2 Storey Terrace House",
    "address": "No. 1970, Jalan Tiara Sendayan 6/5, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 324000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "72",
    "title": "2 Storey Terrace House",
    "address": "No. 160, Jalan Ainsdale 7/9, Bandar Ainsdale, 70200 Labu, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 500000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,303 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1mXM_nzvbKOsMyQMOWD6kNB6R6TVTQ-Sn&sz=w800",
      "https://drive.google.com/thumbnail?id=1Pi71FDkrCrweWrumc3m2qY9oFJ6swyv-&sz=w800"
    ]
  },
  {
    "id": "73",
    "title": "2 Storey Terrace House",
    "address": "No. 24, Jalan Indah 1/2, Taman Desa Indah, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 720000,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "3,823 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNFEkSSPzKMu7moYdrbnkeOEY45Kau1L&sz=w800"
    ]
  },
  {
    "id": "74",
    "title": "2 Storey Terrace House",
    "address": "No. 238, Jalan Nada Alam 3/1, Taman Nada Alam, Batang Benar, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 314928,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "75",
    "title": "2 Storey Terrace House",
    "address": "No. 1763, Jalan Tiara Sendayan 5/6, Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 469800,
    "auctionDate": "5th Jan 2027 (Tue)",
    "landArea": "2,626 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "76",
    "title": "1 Storey Terrace House",
    "address": "No. 255, Jalan Desa Beringin 6, Taman Desa Beringin, Sikamat, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 290000,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=16yrLseVStkFvpPOqSsg-nex800h6iVfD&sz=w800"
    ]
  },
  {
    "id": "77",
    "title": "Condominium",
    "address": "PD Perdana, Batu 5, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 85500,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "—",
    "builtUp": "829 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZyvyDEIXOeZGf86JkhgoJ2Sm6VKP0KfL&sz=w800"
    ]
  },
  {
    "id": "78",
    "title": "2 Storey Semi Detached House",
    "address": "No. 57, Jalan Desa Saga 3, Taman Desa Saga, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 467000,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "2,813 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=18FdAKTXdYYoRsqbKqTsEydoIgj4btA3o&sz=w800"
    ]
  },
  {
    "id": "79",
    "title": "Condominium",
    "address": "Unit No. N-503, PD Perdana, Batu 5, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 85500,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "—",
    "builtUp": "829 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZyvyDEIXOeZGf86JkhgoJ2Sm6VKP0KfL&sz=w800"
    ]
  },
  {
    "id": "80",
    "title": "Condominium",
    "address": "Unit No. N-503, Blok N, PD Perdana Condo Resort, Batu 5 1/2, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 85500,
    "auctionDate": "11th Jan 2027 (Mon)",
    "landArea": "—",
    "builtUp": "829 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZyvyDEIXOeZGf86JkhgoJ2Sm6VKP0KfL&sz=w800"
    ]
  },
  {
    "id": "81",
    "title": "1 Storey Detached House",
    "address": "Jalan Tasik Senangin 8/2, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 364500,
    "auctionDate": "12th Jan 2027 (Tue)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "82",
    "title": "1 Storey Detached House",
    "address": "No. 90, Jalan Tasik Senangin 8/2, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 364500,
    "auctionDate": "12th Jan 2027 (Tue)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "83",
    "title": "2 Storey Terrace House",
    "address": "No. 585, Jalan Bayu Sutera 2/5, Taman Bayu Sutera, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 405000,
    "auctionDate": "12th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "84",
    "title": "2 Storey Terrace House",
    "address": "No. 62, Jalan Suriaman 1/4, Suriaman 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 349920,
    "auctionDate": "12th Jan 2027 (Tue)",
    "landArea": "2,366 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1N445avg5Xaw7Aw5nchtrpLgbUBu1nI9b&sz=w800",
      "https://drive.google.com/thumbnail?id=1FeyWTl2pOdVwzmpLNhYn-Po9ojEyDwYi&sz=w800"
    ]
  },
  {
    "id": "85",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tiara Sendayan 14/11, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 432000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "86",
    "title": "Flat",
    "address": "Unit No. B4-3, Tingkat 4, Blok B, Rumah Pangsa Casurina, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 70000,
    "auctionDate": "15th Jan 2027 (Fri)",
    "landArea": "—",
    "builtUp": "592 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1JjwVcRSUbMp9fHeCq_Ry_NswNexEFRUt&sz=w800"
    ]
  },
  {
    "id": "87",
    "title": "2 Storey Terrace House",
    "address": "No. 991, Jalan Hijayu 2/62, Resort Residence, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 502200,
    "auctionDate": "18th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "88",
    "title": "2 Storey Terrace House",
    "address": "No. 482, Jalan Hijayu 1/17, Hijayu 1, Bandar Sri Sendayan, 71950 Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 600000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "3,649 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DtxiHPjHw9-Gi87fBkpl_lVfgLWL4Eyl&sz=w800",
      "https://drive.google.com/thumbnail?id=1-Mkp_uz6aNHKQ73WGRDMbgB2MXxfEmu3&sz=w800",
      "https://drive.google.com/thumbnail?id=1sPowbW900Nar5MRcSD9tNOh4tjU2Uj6D&sz=w800"
    ]
  },
  {
    "id": "89",
    "title": "2 Storey Semi Detached House",
    "address": "No. 78, Jalan Laman Bakawali E/2, Laman Bakawali, Kota Seriemas, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 527000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1ArWjVwEhxeLZmWj7TDUapJRQMNh3KrfX&sz=w800"
    ]
  },
  {
    "id": "90",
    "title": "1 Storey Terrace House",
    "address": "No. 2201, Lorong Awana Indah 8, Taman Awana Indah, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 162000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,098 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Vt4NuWJm52micSRCFEqqcr8Nh5sILZYW&sz=w800"
    ]
  },
  {
    "id": "91",
    "title": "2 Storey Terrace House",
    "address": "No. 44, Jalan Seri Rahang 2, Taman Seri Rahang, 70100 Seremban, Negeri Sembilan",
    "postcode": "70100",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 360000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wLNCHPIqSnJvrevmtZGcwOf2Lb0rGxFo&sz=w800"
    ]
  },
  {
    "id": "92",
    "title": "1 Storey Terrace House",
    "address": "Jalan Bukit Sendayan 3, Taman Bukit Sendayan, 71950 Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 250000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1L4b944V8tDups2DuoiIGCXpgOFIspIWP&sz=w800"
    ]
  },
  {
    "id": "93",
    "title": "1 Storey Terrace House",
    "address": "Jalan Bukit Citra 2/4, Taman Bukit Citra, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 250000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwizljoS-YXIUpqAQIHP029Ju_DtxZtb&sz=w800"
    ]
  },
  {
    "id": "94",
    "title": "Detached House Plot",
    "address": "Lot No. 12047, Jalan Utama Emville, Emville Golf Resort (Taman Emville), 71800 Nilai, Negeri Sembilan",
    "postcode": "12047",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 130410,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "13,088 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=12HubnDjIDw3ePuAFJDACxsiuicK4HuN9&sz=w800"
    ]
  },
  {
    "id": "95",
    "title": "1 Storey Terrace House",
    "address": "No. 83, Jalan Bukit Citra 2/4, Taman Bukit Citra, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 250000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwizljoS-YXIUpqAQIHP029Ju_DtxZtb&sz=w800"
    ]
  },
  {
    "id": "96",
    "title": "1 Storey Semi Detached House",
    "address": "No. 34, Lorong Iringan Bayu 38/1, Precint 8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 387000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "2,809 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "97",
    "title": "2 Storey Terrace House",
    "address": "No. 882, Jalan Tiara Sendayan 14/16, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 500000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "98",
    "title": "Terrace House",
    "address": "Jalan Bukit Belian 3, Taman Bukit Belian, 71700, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Negeri Sembilan",
    "reservePrice": 800000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "6,760 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1gNa2qr1HI4Kw3usqswAfvJ_x5WawhTha&sz=w800"
    ]
  },
  {
    "id": "99",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tasik Senangin 16/5, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 328050,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "100",
    "title": "Service Apartment",
    "address": "Unit No. F-L1-1, Block F, Corus Paradise Resort, Lot 290, KM 3.5, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 95400,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "700 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=11LiPZbetbZkHg58XL3f8ES81qtIf4k4A&sz=w800"
    ]
  },
  {
    "id": "101",
    "title": "1 Storey Terrace House",
    "address": "Lorong Zamrud 1/1, Taman Bukit Zamrud (Taman Temiang), 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 220000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17AR3F4R4x07rSr2292IEdZ2plChExvvX&sz=w800"
    ]
  },
  {
    "id": "102",
    "title": "Apartment",
    "address": "Blok D, Taman Semarak 2, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 105300,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "721 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pwy_t-wqVncP8oO3d63boqBDgH52jaMn&sz=w800",
      "https://drive.google.com/thumbnail?id=1ZMVpTUQnbtbHafXwaVVz_p47y3Aeo7-l&sz=w800",
      "https://drive.google.com/thumbnail?id=19L2QFOlYwihDglXGqKHMb9XU4NHHOsw3&sz=w800"
    ]
  },
  {
    "id": "103",
    "title": "1 Storey Terrace House",
    "address": "Jalan BIL 41, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 225000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "104",
    "title": "1 Storey Terrace House",
    "address": "No. 268, Jalan Ekar 1/6, Taman Bandar Ekar, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 131220,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,206 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "105",
    "title": "2 Storey Terrace House",
    "address": "No. 58, Jalan Tasik Senangin 16/7, Persiaran Tasik Senangin 1, 71750 Bandar Tasik Senangin, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Bandar Tasik Senangin",
    "reservePrice": 470000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "106",
    "title": "1 Storey Terrace House",
    "address": "No. 1245, Jalan BIL 41, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 225000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "107",
    "title": "1 Storey Terrace House",
    "address": "No. 719, Jalan Gunung Angsi 11, Taman Kelab Tuanku, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 234000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "2,164 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1TcPuDV0Rz-rQRgahFnTO4IeL9rZkoVnv&sz=w800"
    ]
  },
  {
    "id": "108",
    "title": "2.5 Storey Shop Office",
    "address": "No. 277, Jalan Pusat Dagangan Sendayan 3/5, Pusat Dagangan Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 3000000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "5,005 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=14-aO5yUjr--bFzVID0Psh-wgx1ipn1Zj&sz=w800"
    ]
  },
  {
    "id": "109",
    "title": "1 Storey Terrace House",
    "address": "No. 561, Jalan Nusa Intan 5/3, Taman Nusa Intan, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 320000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1FZov8d-C9GHUfbntXJm4mVM7WC2zBV58&sz=w800",
      "https://drive.google.com/thumbnail?id=1J9PP_Q05m0jz4teAqLmJGr1GkAoi5RLc&sz=w800"
    ]
  },
  {
    "id": "110",
    "title": "1 Storey Semi Detached House",
    "address": "No. 191, Jalan Kasturi 6, Taman Kasturi, 73200 Gemencheh, Negeri Sembilan",
    "postcode": "73200",
    "state": "Negeri Sembilan",
    "area": "Gemencheh",
    "reservePrice": 350000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "2,998 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1_xU8NYwoM4Xc7VLrG_9AXGT4DWH2VExU&sz=w800"
    ]
  },
  {
    "id": "111",
    "title": "2 Storey Terrace House",
    "address": "No. 876, Jalan Suriaman 2/37, Suriaman 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 680000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "3,251 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1yk8-nBkuW2Yzmp2OmhJmbQVWQlYURH1w&sz=w800",
      "https://drive.google.com/thumbnail?id=1sc6hXTW_VBGGiVfp7u4RiJpHdop3Sg7i&sz=w800",
      "https://drive.google.com/thumbnail?id=1VamGpec3-jLfUtz9BaIPoo4IgSIaw606&sz=w800"
    ]
  },
  {
    "id": "112",
    "title": "1 Storey Terrace House",
    "address": "Premises No. 6, Jalan Bagan Kurnia 6, Taman Bagan Kurnia Chuah, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 283500,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "3,122 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1krHWz0QBf4LPwJsZGARu_K06LaGkLjoE&sz=w800"
    ]
  },
  {
    "id": "113",
    "title": "2 Storey Terrace House",
    "address": "Premises No. 376, Lorong Iringan Bayu 41/2, Precint 8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 307800,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "114",
    "title": "1 Storey Terrace House",
    "address": "No. 1334, Jalan Politeknik 25, Taman Politeknik, 71050 Port Dickson, Negeri Sembilan",
    "postcode": "71050",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 198000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ayIrqFMEx_0L830SyXJg8p45CCJu86GN&sz=w800"
    ]
  },
  {
    "id": "115",
    "title": "2 Storey Terrace House",
    "address": "No. 409, Lorong Iringan Bayu 35/4, Precint 3, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 405000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "116",
    "title": "1 Storey Terrace House",
    "address": "No. 6, Jalan Cempaka 6, Taman Cempaka, Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 270000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,076 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Y4zCvk_lqPjxlOW_R51AcNdPyPoSriaI&sz=w800"
    ]
  },
  {
    "id": "117",
    "title": "1 Storey Terrace House",
    "address": "No. 12, Lorong Zamrud 1/1, Taman Bukit Zamrud (Taman Temiang), 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 220000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17AR3F4R4x07rSr2292IEdZ2plChExvvX&sz=w800"
    ]
  },
  {
    "id": "118",
    "title": "Apartment",
    "address": "Unit No. D-1-13, Blok D, Taman Semarak 2, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 105300,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "721 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pwy_t-wqVncP8oO3d63boqBDgH52jaMn&sz=w800",
      "https://drive.google.com/thumbnail?id=1ZMVpTUQnbtbHafXwaVVz_p47y3Aeo7-l&sz=w800",
      "https://drive.google.com/thumbnail?id=19L2QFOlYwihDglXGqKHMb9XU4NHHOsw3&sz=w800"
    ]
  },
  {
    "id": "119",
    "title": "2 Storey Terrace House",
    "address": "No. 1355, Jalan Hijayu 2/72, Resort Residence 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 486000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "120",
    "title": "1 Storey Terrace House",
    "address": "No. 176, Jalan Zamrud 12, Taman Zamrud, 72200 Batu Kikir, Negeri Sembilan",
    "postcode": "72200",
    "state": "Negeri Sembilan",
    "area": "Batu Kikir",
    "reservePrice": 178200,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dxBG-GAllJ9WPE5N33TB011vHa5pjkvb&sz=w800",
      "https://drive.google.com/thumbnail?id=1iRiC797din_sWG9ahsfThxHF3IXR6o-J&sz=w800"
    ]
  },
  {
    "id": "121",
    "title": "Residential Land",
    "address": "Lot No. 11573, Jalan Tasik Senangin 1/6A, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "11573",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 121500,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "122",
    "title": "2 Storey Terrace House",
    "address": "No. 1145, Jalan Bukit Galena 20, Taman Bukit Galena, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 324000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1YvbcQ1XBMo1V6uKgXdJSboFfBJsT_5GS&sz=w800",
      "https://drive.google.com/thumbnail?id=1zmMHjhtkQDd4OHkotRhrltEHTJfIC5OY&sz=w800"
    ]
  },
  {
    "id": "123",
    "title": "2 Storey Semi Detached House",
    "address": "No. 43, Jalan Bukit Kemayan 2, Taman Bukit Kemayan, 70300, Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 855000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "3,389 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=11bBXiOB8WAe15kF1BCRXQSV6J-rb8xPR&sz=w800",
      "https://drive.google.com/thumbnail?id=1xA8GOTDiSOtM-vsR3LpVCrOVZbpssnqn&sz=w800",
      "https://drive.google.com/thumbnail?id=1JfUY3PfTiURg3qMuhDPJi0dj70id9Mz1&sz=w800"
    ]
  },
  {
    "id": "124",
    "title": "2 Storey Terrace House",
    "address": "No. 58, Jalan Tasik Senangin 16/7, Persiaran Tasik Senangin 1, Bandar Tasik Senangin, 71750, Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 470000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "125",
    "title": "Apartment",
    "address": "Unit No. G-1-20, Tiara Beach Resort, Batu 13, Jalan Pantai, Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 48000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "409 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "126",
    "title": "1 Storey Terrace House",
    "address": "No. PT 7618, Jalan BBN 4/1, Desa Jasmin, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 320000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1EU1ntcrGf08thhBfP5mvatra_PlKUYly&sz=w800"
    ]
  },
  {
    "id": "127",
    "title": "2 Storey Terrace House",
    "address": "No. 236, Jalan Springhill 9/8, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 190000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "796 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Hdpwgw3kd08q5i02dPq5vtniC7pTHXo-&sz=w800",
      "https://drive.google.com/thumbnail?id=1iX33VkUNNWAgg2Ctl3xhhMEQwWB11bFS&sz=w800"
    ]
  },
  {
    "id": "128",
    "title": "2 Storey Terrace House",
    "address": "Lot 14260, Jalan Shell Gate, Taman Megah Baru (Kampung Gelam), 71000 Port Dickson, Negeri Sembilan",
    "postcode": "14260",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 45000,
    "auctionDate": "21st Jan 2027 (Thu)",
    "landArea": "1,238 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17GyeMV3WOQQSlk9nRAYJaX8eP1MgGHV_&sz=w800"
    ]
  },
  {
    "id": "129",
    "title": "2 Storey Terrace House",
    "address": "No. 1951, Persiaran Bayu Sutera 4, Taman Bayu Sutera (Fasa 4A1), 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 504000,
    "auctionDate": "21st Jan 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "130",
    "title": "2 Storey Terrace House",
    "address": "Jalan Suriaman 2/14, Suriaman 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 597780,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "4,327 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1yk8-nBkuW2Yzmp2OmhJmbQVWQlYURH1w&sz=w800",
      "https://drive.google.com/thumbnail?id=1sc6hXTW_VBGGiVfp7u4RiJpHdop3Sg7i&sz=w800",
      "https://drive.google.com/thumbnail?id=1VamGpec3-jLfUtz9BaIPoo4IgSIaw606&sz=w800"
    ]
  },
  {
    "id": "131",
    "title": "2 Storey Terrace House",
    "address": "Jalan Ekar 4/7, Residensi Prima Bandar Ekar, Bandar Ekar, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 360000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,520 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "132",
    "title": "1 Storey Terrace House",
    "address": "Jalan BM 3, Taman Bukit Mahogani, 71600 Kuala Klawang, Negeri Sembilan",
    "postcode": "71600",
    "state": "Negeri Sembilan",
    "area": "Kuala Klawang",
    "reservePrice": 320000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=14RUFsdFqjnpkIMjcGcwJt8V-s2b8X2ER&sz=w800"
    ]
  },
  {
    "id": "133",
    "title": "1 Storey Terrace House",
    "address": "PT. 4510 (Lot 13272), Taman Sri Intan, 73200 Gemencheh, Negeri Sembilan",
    "postcode": "13272",
    "state": "Negeri Sembilan",
    "area": "Gemencheh",
    "reservePrice": 180000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,194 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=161hBacXYSiVgFJB40-FxQbvZurCBbScT&sz=w800"
    ]
  },
  {
    "id": "134",
    "title": "2 Storey Terrace House",
    "address": "No. 585, Jalan Bayu Sutera 2/5, Taman Bayu Sutera, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 405000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "135",
    "title": "1 Storey Terrace House",
    "address": "No. 144, Jalan Kirby 8, Taman Kirby, Batu 9, Jalan Labu, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 280000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,200 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1TgfpFhdB1WimLHQUMdieTQ8Si2f7iid5&sz=w800"
    ]
  },
  {
    "id": "136",
    "title": "2 Storey Terrace House",
    "address": "No. PT 2832, Jalan Indah 4/4, Taman Indah Baru, 73000 Tampin, Negeri Sembilan",
    "postcode": "73000",
    "state": "Negeri Sembilan",
    "area": "Tampin",
    "reservePrice": 190000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,416 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AN0jexWfnpXJrqFw7kpiYCE-RcZLgxdt&sz=w800"
    ]
  },
  {
    "id": "137",
    "title": "1 Storey Terrace House",
    "address": "No. 261, Lorong Iringan Bayu 34/10, Precint 3, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 340000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "138",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tasik Senangin 16/5, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 328050,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "139",
    "title": "2 Storey Terrace House",
    "address": "No. 487, Jalan Suriaman 2/14, Suriaman 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 597780,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "4,327 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1yk8-nBkuW2Yzmp2OmhJmbQVWQlYURH1w&sz=w800",
      "https://drive.google.com/thumbnail?id=1sc6hXTW_VBGGiVfp7u4RiJpHdop3Sg7i&sz=w800",
      "https://drive.google.com/thumbnail?id=1VamGpec3-jLfUtz9BaIPoo4IgSIaw606&sz=w800"
    ]
  },
  {
    "id": "140",
    "title": "2 Storey Terrace House",
    "address": "No. 66, Jalan Tasik Senangin 16/5, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 328050,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "141",
    "title": "2 Storey Terrace House",
    "address": "Jalan Indah 4/4, Taman Indah Baru, 73000 Tampin, Negeri Sembilan",
    "postcode": "73000",
    "state": "Negeri Sembilan",
    "area": "Tampin",
    "reservePrice": 190000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,416 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AN0jexWfnpXJrqFw7kpiYCE-RcZLgxdt&sz=w800"
    ]
  },
  {
    "id": "142",
    "title": "1 Storey Terrace House",
    "address": "No. 2141, Jalan Ekar 4/23, Bandar Ekar Rantau, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 207000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,301 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "143",
    "title": "1 Storey Terrace House",
    "address": "No. 112, Jalan Rasa Sayang 5, Taman Rasa Sayang, 72000 Kuala Pilah, Negeri Sembilan",
    "postcode": "72000",
    "state": "Negeri Sembilan",
    "area": "Kuala Pilah",
    "reservePrice": 110000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,194 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17nTPS3fu19OJiElHGLTO64FjaLvBmLUZ&sz=w800",
      "https://drive.google.com/thumbnail?id=1-LnxnlW_SQvzqC2B3CMAaCo-aPjmMCjO&sz=w800",
      "https://drive.google.com/thumbnail?id=1qjJPmA7Q5S5KyDMRcvhx_ZWddYDBwVLn&sz=w800",
      "https://drive.google.com/thumbnail?id=1hYADJkNyleGOtgrA8VcbHhxHQtvgR4Uw&sz=w800"
    ]
  },
  {
    "id": "144",
    "title": "1 Storey Terrace House",
    "address": "No. 218, Jalan BM 3, Taman Bukit Mahogani, 71600 Kuala Klawang, Negeri Sembilan",
    "postcode": "71600",
    "state": "Negeri Sembilan",
    "area": "Kuala Klawang",
    "reservePrice": 320000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=14RUFsdFqjnpkIMjcGcwJt8V-s2b8X2ER&sz=w800"
    ]
  },
  {
    "id": "145",
    "title": "2 Storey Terrace House",
    "address": "No. 324, Jalan Ekar 4/7, Residensi Prima Bandar Ekar, Bandar Ekar, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 360000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "1,520 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "146",
    "title": "Apartment",
    "address": "Unit No. D-5-2/S9, PD Tiara Bay Apartment, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 18000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "—",
    "builtUp": "409 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "147",
    "title": "2 Storey Terrace House",
    "address": "Jalan Suriaman 3/4, Suriaman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 500000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tLpQnqQjR0AX-lgYHl8F-rhv_E7DyVFt&sz=w800",
      "https://drive.google.com/thumbnail?id=1-a2q43KaD5drsWu587ZhonHMmPlqS2Rz&sz=w800"
    ]
  },
  {
    "id": "148",
    "title": "1 Storey Terrace House",
    "address": "No. 25, Jalan Ros Merah 5, Taman Kobena, Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 148500,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,200 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JwRgcRCMKhjxgyzTie6kfUYhwu7sKX60&sz=w800",
      "https://drive.google.com/thumbnail?id=1fK7EE8OPJG4fFn59sV53XC48bIZOKKRZ&sz=w800"
    ]
  },
  {
    "id": "149",
    "title": "2 Storey Terrace House",
    "address": "Jalan Laman Sendayan 4/4, Laman Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 344300,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uVO2yvswetVDr-gTjSnqrvXPazX4Za5A&sz=w800",
      "https://drive.google.com/thumbnail?id=1khMGYJroUxQUe8q1n_rzrs37RIMoXs8A&sz=w800",
      "https://drive.google.com/thumbnail?id=1gzLFHXLzHSzuvRqdsGZYa51c8fzI_2yS&sz=w800",
      "https://drive.google.com/thumbnail?id=1zp1StLmpLuGE4noKGTTUQsQjucvsvOkt&sz=w800",
      "https://drive.google.com/thumbnail?id=1a0hHZhTTqBvz2RtxNFSW1DNhrhSWqS4r&sz=w800"
    ]
  },
  {
    "id": "150",
    "title": "2 Storey Terrace House",
    "address": "No. 936, Jalan Suriaman 3/4, Suriaman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 500000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tLpQnqQjR0AX-lgYHl8F-rhv_E7DyVFt&sz=w800",
      "https://drive.google.com/thumbnail?id=1-a2q43KaD5drsWu587ZhonHMmPlqS2Rz&sz=w800"
    ]
  },
  {
    "id": "151",
    "title": "1 Storey Terrace House",
    "address": "No. 1355, Jalan BIL 46, Taman Indera Bayu Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 300000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,227 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "152",
    "title": "2 Storey Terrace House",
    "address": "No. 404, Jalan Forest Heights 3/14, Precinct 3A, Forest Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 600000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "2,032 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wEkJGISHjuGxEuDK8uvWrD0uXjQRURRy&sz=w800",
      "https://drive.google.com/thumbnail?id=11zdgOHLTu5n9CZkjLDFX2f5-vqv8T4q7&sz=w800"
    ]
  },
  {
    "id": "153",
    "title": "2 Storey Terrace House",
    "address": "No. 474, Jalan Forest Heights 3/19, Precinct 3A, Forest Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 650000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "2,304 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wEkJGISHjuGxEuDK8uvWrD0uXjQRURRy&sz=w800",
      "https://drive.google.com/thumbnail?id=11zdgOHLTu5n9CZkjLDFX2f5-vqv8T4q7&sz=w800"
    ]
  },
  {
    "id": "154",
    "title": "1 Storey Detached House with a Lower Ground Floor",
    "address": "No. 854, Taman Nee Yan, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 510300,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "5,403 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1xZ06K3jgahAbNwRMGdvEJnWn85NLHwBx&sz=w800",
      "https://drive.google.com/thumbnail?id=1U8lvw3brFJnVv38bzb5IF3aYXGLIpfBb&sz=w800"
    ]
  },
  {
    "id": "155",
    "title": "1 Storey Terrace House",
    "address": "No. 278, Jalan BSS 2/1, Taman Bukit Sri Senawang, 71450 Sungai Gadut, Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 180000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,152 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rlOeTVH4N5yCtZldCvB0qG4YK_hyRuIx&sz=w800"
    ]
  },
  {
    "id": "156",
    "title": "1 Storey Terrace House",
    "address": "No. 262, Lorong Iringan Bayu 34/10, Precint 3, Taman Iringan Bayu, Mambau, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 233000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "157",
    "title": "1 Storey Terrace House",
    "address": "No. 44, Jalan Indah 22, Desa Indah, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 310000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNFEkSSPzKMu7moYdrbnkeOEY45Kau1L&sz=w800"
    ]
  },
  {
    "id": "158",
    "title": "2 Storey Terrace House",
    "address": "No. 1142, Jalan Laman Sendayan 4/4, Laman Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 344250,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uVO2yvswetVDr-gTjSnqrvXPazX4Za5A&sz=w800",
      "https://drive.google.com/thumbnail?id=1khMGYJroUxQUe8q1n_rzrs37RIMoXs8A&sz=w800",
      "https://drive.google.com/thumbnail?id=1gzLFHXLzHSzuvRqdsGZYa51c8fzI_2yS&sz=w800",
      "https://drive.google.com/thumbnail?id=1zp1StLmpLuGE4noKGTTUQsQjucvsvOkt&sz=w800",
      "https://drive.google.com/thumbnail?id=1a0hHZhTTqBvz2RtxNFSW1DNhrhSWqS4r&sz=w800"
    ]
  },
  {
    "id": "159",
    "title": "1 Storey Terrace House",
    "address": "No. 626, Jalan Desa PD 14, Taman Desa PD, 71200 Port Dickson, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 97200,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Dc93rKtf4cUtlxOVvgQtMNIK0I1tK_L&sz=w800",
      "https://drive.google.com/thumbnail?id=1_VgjMs_3X9aXEwqqsYe1aWqT3tvzEVHp&sz=w800"
    ]
  },
  {
    "id": "160",
    "title": "1 Storey Terrace House",
    "address": "No. 295, Jalan Desa PO 2/5, Taman Desa PO, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 200000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Dc93rKtf4cUtlxOVvgQtMNIK0I1tK_L&sz=w800",
      "https://drive.google.com/thumbnail?id=1_VgjMs_3X9aXEwqqsYe1aWqT3tvzEVHp&sz=w800"
    ]
  },
  {
    "id": "161",
    "title": "2 Storey Terrace House",
    "address": "Jalan Forest Heights 3/14, Precinct 3A, Forest Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 600000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "2,032 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wEkJGISHjuGxEuDK8uvWrD0uXjQRURRy&sz=w800",
      "https://drive.google.com/thumbnail?id=11zdgOHLTu5n9CZkjLDFX2f5-vqv8T4q7&sz=w800"
    ]
  },
  {
    "id": "162",
    "title": "1 Storey Terrace House",
    "address": "No. 295, Jalan Desa PD 2/5, Taman Desa PD, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 200000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Dc93rKtf4cUtlxOVvgQtMNIK0I1tK_L&sz=w800",
      "https://drive.google.com/thumbnail?id=1_VgjMs_3X9aXEwqqsYe1aWqT3tvzEVHp&sz=w800"
    ]
  },
  {
    "id": "163",
    "title": "2 Storey Terrace Shop Office",
    "address": "No. 1723, Jalan SJ 10/11, Taman Seremban Jaya, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 405000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1x5qa4tzadNrbPLYnuJqAQEvFsK_-kiB6&sz=w800",
      "https://drive.google.com/thumbnail?id=1kkx413dPRxjPpbzMsTOPGBu8s2Fq743R&sz=w800"
    ]
  },
  {
    "id": "164",
    "title": "2 Storey Terrace House",
    "address": "No. 1793, Jalan TBK 8/9, Taman Bukit Kepayang, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 360000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1sOR4EDqXMtQzVz7EeBOxOmiu3h5EjIey&sz=w800",
      "https://drive.google.com/thumbnail?id=1R7TfEVn0i7yrfBXNuotCNlIRrLltLLkA&sz=w800"
    ]
  },
  {
    "id": "165",
    "title": "1 Storey Terrace House",
    "address": "No. 422, Jalan Nada Alam 3/6, Taman Nada Alam, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 275400,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "166",
    "title": "1 Storey Terrace House",
    "address": "No. 39, Jalan Ara Bayu 2, Taman Ara Bayu, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 300000,
    "auctionDate": "26th Jan 2027 (Tue)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=101hcGhLialbSq5FGIFtvJmG9tdF_uuE3&sz=w800"
    ]
  },
  {
    "id": "167",
    "title": "Terrace House",
    "address": "Jalan PCH 11/1, Perdana College Heights, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 580000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ORzys4Uc_lrOzLOgGLfSFmv-IVSvtgOt&sz=w800",
      "https://drive.google.com/thumbnail?id=1GFR977foOKPSmXLs7lxPXgKbNLvLf30J&sz=w800",
      "https://drive.google.com/thumbnail?id=1o8rpi40tcUwJ2Lcn2AnLaJA752UcraLd&sz=w800"
    ]
  },
  {
    "id": "168",
    "title": "2 Storey Terrace House",
    "address": "No. 1536, Jalan Tiara Sendayan 4/6, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 470000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,518 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "169",
    "title": "1 Storey Terrace House",
    "address": "No. 226, Jalan Mantau Indah 2/7, Taman Mantau Indah 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 420000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "2,497 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1zIIV5NCM5YN3iLI4E0nCLsV5Ikq8hjFg&sz=w800",
      "https://drive.google.com/thumbnail?id=1k5lPhggOtCtxWBYcP5kb-xPIwPXlyZxq&sz=w800"
    ]
  },
  {
    "id": "170",
    "title": "2 Storey Terrace House",
    "address": "Lot 14258, Jalan Shell Gate, Taman Megah Baru, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "14258",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 45000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,238 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17GyeMV3WOQQSlk9nRAYJaX8eP1MgGHV_&sz=w800"
    ]
  },
  {
    "id": "171",
    "title": "2 Storey Terrace House",
    "address": "No. 648, Jalan BSS 1/3P, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 320000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "172",
    "title": "Apartment",
    "address": "Unit No. 3-3-3A, Block Cempaka C, Jalan S2 G5, Garden Avenue, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 130000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "—",
    "builtUp": "624 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1CMhTo3uaK5p-XeGp_CUAMsjCE5czl1NZ&sz=w800"
    ]
  },
  {
    "id": "173",
    "title": "2 Storey Terrace House",
    "address": "No. 20, Jalan Taman Sri Bandar, Taman PD Sutera, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 400000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,996 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Sgabshb4vCGonh4JXctXNwiAbvwWFCVs&sz=w800"
    ]
  },
  {
    "id": "174",
    "title": "2 Storey Semi Detached House",
    "address": "No. 22, Park Residences, Jalan Springhill 3/2, Bandar Springhill, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 234000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,604 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=16kyFvYDbQv2yDrDZe4xlTBNbZ47TgLTL&sz=w800"
    ]
  },
  {
    "id": "175",
    "title": "1 Storey Terrace House",
    "address": "No. 268, Jalan Indah 5, Taman Serting Indah, 72120 Bandar Seri Jempol, Negeri Sembilan",
    "postcode": "72120",
    "state": "Negeri Sembilan",
    "area": "Bandar Seri Jempol",
    "reservePrice": 240000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1iHCoIEww1xQNOPZnOvswg8NI_62W5XBs&sz=w800"
    ]
  },
  {
    "id": "176",
    "title": "2 Storey Terrace House",
    "address": "No. 352, Jalan Laman Bakawali B/5, Kota Seriemas, Labu, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 450000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,845 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ArWjVwEhxeLZmWj7TDUapJRQMNh3KrfX&sz=w800"
    ]
  },
  {
    "id": "177",
    "title": "Terrace House",
    "address": "No. 5212, Jalan Orkid 10, Taman Rasa Sayang, Tampin 73000, Negeri Sembilan",
    "postcode": "73000",
    "state": "Negeri Sembilan",
    "area": "Tampin",
    "reservePrice": 150000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17nTPS3fu19OJiElHGLTO64FjaLvBmLUZ&sz=w800",
      "https://drive.google.com/thumbnail?id=1-LnxnlW_SQvzqC2B3CMAaCo-aPjmMCjO&sz=w800",
      "https://drive.google.com/thumbnail?id=1qjJPmA7Q5S5KyDMRcvhx_ZWddYDBwVLn&sz=w800",
      "https://drive.google.com/thumbnail?id=1hYADJkNyleGOtgrA8VcbHhxHQtvgR4Uw&sz=w800"
    ]
  },
  {
    "id": "178",
    "title": "2 Storey Terrace House",
    "address": "No. 26, Jalan Desa Saga 2, Taman Desa Saga, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 450000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=18FdAKTXdYYoRsqbKqTsEydoIgj4btA3o&sz=w800"
    ]
  },
  {
    "id": "179",
    "title": "1 Storey Detached House",
    "address": "No. 22, Jalan Tasik Senangin 11/2, Seksyen 11, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 387000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "180",
    "title": "2 Storey Terrace House",
    "address": "No. 358, Jalan PCH 11/1, Perdana College Heights, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 580000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "3,453 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ORzys4Uc_lrOzLOgGLfSFmv-IVSvtgOt&sz=w800",
      "https://drive.google.com/thumbnail?id=1GFR977foOKPSmXLs7lxPXgKbNLvLf30J&sz=w800",
      "https://drive.google.com/thumbnail?id=1o8rpi40tcUwJ2Lcn2AnLaJA752UcraLd&sz=w800"
    ]
  },
  {
    "id": "181",
    "title": "1 Storey Terrace House",
    "address": "No. 527, Jalan Taman Bahau (Previously Known as TB), Taman Bahau, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 126000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,001 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=18jSFxmdMKRwc31fa0qRlKjvfOrob3xhS&sz=w800"
    ]
  },
  {
    "id": "182",
    "title": "1 Storey Terrace House",
    "address": "No. 83, Jalan Desa PD 2/2, Taman Desa PD 2, 71200 Port Dickson, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 117000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Dc93rKtf4cUtlxOVvgQtMNIK0I1tK_L&sz=w800",
      "https://drive.google.com/thumbnail?id=1_VgjMs_3X9aXEwqqsYe1aWqT3tvzEVHp&sz=w800"
    ]
  },
  {
    "id": "183",
    "title": "2 Storey Terrace House",
    "address": "Jalan Ara Sendayan 2/2, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 500000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "184",
    "title": "2 Storey Terrace House",
    "address": "No. 351, Jalan Desa Mayang Sari 2/5, Taman Desa Mayang Sari, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 320760,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,200 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1SAByADtCFlNBc9AT3BLnqi7yb_Snx8cB&sz=w800"
    ]
  },
  {
    "id": "185",
    "title": "1 Storey Semi Detached House",
    "address": "No. 5, Jalan Bukit Pari 1, Taman Bukit Pari, Mambau, 70300, Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "5,919 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1fzjznSMY1cKNcQDSV7FHJXOBzFCm_8T2&sz=w800"
    ]
  },
  {
    "id": "186",
    "title": "2 Storey Semi Detached House",
    "address": "No. 22, Jalan Springhill 3/2, Park Residences, Bandar Springhill, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 234000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,604 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=16kyFvYDbQv2yDrDZe4xlTBNbZ47TgLTL&sz=w800"
    ]
  },
  {
    "id": "187",
    "title": "Terrace House",
    "address": "No. 928, Jalan Bil 26, Taman Bayu Indera Lukut (Bayu 2), 71010, Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 360000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "188",
    "title": "1 Storey Terrace House",
    "address": "No. 5212, Jalan Orkid 10, Taman Rasa Sayang, 73000 Tampin, Negeri Sembilan",
    "postcode": "73000",
    "state": "Negeri Sembilan",
    "area": "Tampin",
    "reservePrice": 150000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17nTPS3fu19OJiElHGLTO64FjaLvBmLUZ&sz=w800",
      "https://drive.google.com/thumbnail?id=1-LnxnlW_SQvzqC2B3CMAaCo-aPjmMCjO&sz=w800",
      "https://drive.google.com/thumbnail?id=1qjJPmA7Q5S5KyDMRcvhx_ZWddYDBwVLn&sz=w800",
      "https://drive.google.com/thumbnail?id=1hYADJkNyleGOtgrA8VcbHhxHQtvgR4Uw&sz=w800"
    ]
  },
  {
    "id": "189",
    "title": "2 Storey Semi Detached House",
    "address": "No. 191, Jalan Bukit Sarimban 2, Taman Bukit Sarimban, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 631800,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "3,197 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=11pdzFefWMXrZaPyQFsPxvpT6zueWDTXp&sz=w800",
      "https://drive.google.com/thumbnail?id=1UV7JM2Hcs_RA8cRO1GnYMeeXhMbuGdZn&sz=w800",
      "https://drive.google.com/thumbnail?id=1CZrJwYExveVzGdXB1a20WuNomptOe-pj&sz=w800",
      "https://drive.google.com/thumbnail?id=1MdqhqLFkpDQw_FZFDS6LjJ-6hT8sgmU5&sz=w800"
    ]
  },
  {
    "id": "190",
    "title": "2 Storey Terrace House",
    "address": "Jalan Sena 1/8, Taman Sena, Sungai Gadut, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 405000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,982 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nXuwn_C-I0lvxOSuiHmfzzKkaIK4cswS&sz=w800"
    ]
  },
  {
    "id": "191",
    "title": "1 Storey Terrace House",
    "address": "No. 427, Jalan Timur 5/10, Timur @ Enstek, 71760 Bandar Enstek, Negeri Sembilan",
    "postcode": "71760",
    "state": "Negeri Sembilan",
    "area": "Bandar Enstek",
    "reservePrice": 351000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,507 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wDxDtIsPl8sO0EiqkKTzqwTubHokSSV-&sz=w800"
    ]
  },
  {
    "id": "192",
    "title": "2 Storey Detached House",
    "address": "PT. 4926, Jalan NSV 3, Nilai Spring Villas, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 1600000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "16,060 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=10XCijZ9OxiFJOdqkH_Y_1YaZ_ArGZQ9_&sz=w800"
    ]
  },
  {
    "id": "193",
    "title": "1 Storey Terrace House",
    "address": "No. 271, Jalan Indah 5, Taman Serting Indah, Bandar Seri Jempol, 72120, Negeri Sembilan",
    "postcode": "72120",
    "state": "Negeri Sembilan",
    "area": "Negeri Sembilan",
    "reservePrice": 240000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,318 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1iHCoIEww1xQNOPZnOvswg8NI_62W5XBs&sz=w800"
    ]
  },
  {
    "id": "194",
    "title": "2 Storey Terrace House",
    "address": "Jalan Orkid 2/2, Taman Orkid 2, 73200 Gemencheh, Negeri Sembilan",
    "postcode": "73200",
    "state": "Negeri Sembilan",
    "area": "Gemencheh",
    "reservePrice": 198830,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "2,832 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Crmo647AwGv11vjvCpfjSofU_BlRQplu&sz=w800"
    ]
  },
  {
    "id": "195",
    "title": "2 Storey Terrace House",
    "address": "No. 606, Jalan Ara Sendayan 3/6, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 437400,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "196",
    "title": "2 Storey Terrace House",
    "address": "No. 25, Jalan Orkid 2/2, Taman Orkid 2, 73200 Gemencheh, Negeri Sembilan",
    "postcode": "73200",
    "state": "Negeri Sembilan",
    "area": "Gemencheh",
    "reservePrice": 198830,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "2,832 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Crmo647AwGv11vjvCpfjSofU_BlRQplu&sz=w800"
    ]
  },
  {
    "id": "197",
    "title": "2 Storey Terrace House",
    "address": "No. 60, Jalan Sena 1/8, Taman Sena, Sungai Gadut, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 405000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,982 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nXuwn_C-I0lvxOSuiHmfzzKkaIK4cswS&sz=w800"
    ]
  },
  {
    "id": "198",
    "title": "1 Storey Terrace House",
    "address": "No. 4905, Jalan Desa Puteri 32, Taman Desa Puteri, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 243000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,431 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tcOtChOQOvyWJeHh3BdebnbKjH7DKDun&sz=w800",
      "https://drive.google.com/thumbnail?id=1VBG8stbNv-BIiUKyX137dZVc7fIgMYc-&sz=w800"
    ]
  },
  {
    "id": "199",
    "title": "1 Storey Terrace House",
    "address": "No. 271, Jalan Indah 5, Taman Serting Indah, 72120 Bandar Seri Jempol, Negeri Sembilan",
    "postcode": "72120",
    "state": "Negeri Sembilan",
    "area": "Bandar Seri Jempol",
    "reservePrice": 240000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,318 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1iHCoIEww1xQNOPZnOvswg8NI_62W5XBs&sz=w800"
    ]
  },
  {
    "id": "200",
    "title": "2 Storey Bungalow",
    "address": "No. 11, Jalan Senawang Perdana 3, Taman Senawang Perdana, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 837000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "7,502 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1owzwKvwzLNvAEFNSHril1YcvaCsuz6ml&sz=w800"
    ]
  },
  {
    "id": "201",
    "title": "2 Storey Terrace Shop Office",
    "address": "Jalan BBN 6/3A, Desa Cempaka, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 1600000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "3,480 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1nDp77_y5oLMPP99tuotzyhzkWmanbIw7&sz=w800"
    ]
  },
  {
    "id": "202",
    "title": "1 Storey Terrace House",
    "address": "No. 3200, Jalan RJ 5/17, Taman Rasah Jaya, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 300000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "1,004 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1kZv29DthQRe4BUjXdxzICN1lMGumEs0E&sz=w800",
      "https://drive.google.com/thumbnail?id=1yYW_v03nncFf9JgzSwZkWbYANWmuckgo&sz=w800",
      "https://drive.google.com/thumbnail?id=1aGaxR4gvFRn2O_-qqMdaFnbZmU96v3kp&sz=w800"
    ]
  },
  {
    "id": "203",
    "title": "2 Storey Terrace House",
    "address": "No. 330, Jalan T.M 12, Taman Mulia, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 387000,
    "auctionDate": "2nd Feb 2027 (Tue)",
    "landArea": "2,265 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tVxsSROaGoD1w2hoEpPalUWQTxG7E5XJ&sz=w800",
      "https://drive.google.com/thumbnail?id=116_1c3IqVParaNPNIdbFi0rgLRrqNA60&sz=w800"
    ]
  },
  {
    "id": "204",
    "title": "2 Storey Terrace House",
    "address": "No. 356, Jalan Lazuli 14, Taman Lazuli 2, Off Jalan Labu, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,357 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1SqWO3gH0s75f1l9imlQyXXCrwm_T5dy4&sz=w800"
    ]
  },
  {
    "id": "205",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tiara Sendayan 2/13, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 400000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "206",
    "title": "2 Storey Terrace House",
    "address": "No. 701, Jalan Tiara Sendayan 2/9, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 340200,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,453 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "207",
    "title": "2 Storey Terrace House",
    "address": "Jalan Anggerik 3, Laman Anggerik, Nilai Impian, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 353565,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,813 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JBWU8VbEi1VTS-TTCKO2JmPCvpU6ScmZ&sz=w800"
    ]
  },
  {
    "id": "208",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tiara Sendayan 6/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 372600,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,086 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "209",
    "title": "2 Storey Terrace House",
    "address": "Jalan Ara Sendayan 5/11, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 380700,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,650 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "210",
    "title": "2 Storey Terrace House",
    "address": "Jalan Suriaman 3/2, Suriaman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 465750,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,714 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tLpQnqQjR0AX-lgYHl8F-rhv_E7DyVFt&sz=w800",
      "https://drive.google.com/thumbnail?id=1-a2q43KaD5drsWu587ZhonHMmPlqS2Rz&sz=w800"
    ]
  },
  {
    "id": "211",
    "title": "2 Storey Terrace House",
    "address": "Jalan Ekar 4/6, Residensi Prima Bandar Ekar, Bandar Ekar, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 270000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,824 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "212",
    "title": "2 Storey Semi Detached House",
    "address": "No. 237, Jalan Hijayu 2/30, Resort Homes, Hijayu 2, Bandar Sri Sendayan, 71950, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Negeri Sembilan",
    "reservePrice": 1400000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "5,005 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "213",
    "title": "Terrace House",
    "address": "Jalan Belian 1, Taman Belian, Batu 9, Jalan Pantai, 71050 Port Dickson, Negeri Sembilan",
    "postcode": "71050",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 490000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1y_10Gzw2vfCoBTZAanQj8NldOVFIh6nG&sz=w800"
    ]
  },
  {
    "id": "214",
    "title": "2 Storey Terrace House",
    "address": "No. 2089, Jalan Tiara Sendayan 6/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 372600,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,086 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "215",
    "title": "2 Storey Terrace House",
    "address": "No. 1251, Jalan Ara Sendayan 5/11, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 380700,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,650 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "216",
    "title": "1 Storey Semi Detached House",
    "address": "No. 18, Jalan Belian 1, Taman Belian, Batu 9, Jalan Pantai, 71050 Port Dickson, Negeri Sembilan",
    "postcode": "71050",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 490000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,016 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1y_10Gzw2vfCoBTZAanQj8NldOVFIh6nG&sz=w800"
    ]
  },
  {
    "id": "217",
    "title": "2 Storey Semi Detached House",
    "address": "No. 237, Jalan Hijayu 2/30, Resort Homes, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 1400000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "5,005 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "218",
    "title": "2 Storey Terrace House",
    "address": "No. 65, Jalan Anggerik 3, Laman Anggerik, Nilai Impian, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 353565,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,813 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JBWU8VbEi1VTS-TTCKO2JmPCvpU6ScmZ&sz=w800"
    ]
  },
  {
    "id": "219",
    "title": "2 Storey Terrace House",
    "address": "No. 914, Jalan Suriaman 3/2, Suriaman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 465750,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,714 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tLpQnqQjR0AX-lgYHl8F-rhv_E7DyVFt&sz=w800",
      "https://drive.google.com/thumbnail?id=1-a2q43KaD5drsWu587ZhonHMmPlqS2Rz&sz=w800"
    ]
  },
  {
    "id": "220",
    "title": "2 Storey Terrace House",
    "address": "No. 296, Jalan Ekar 4/6, Residensi Prima Bandar Ekar, Bandar Ekar, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 270000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,824 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "221",
    "title": "2 Storey Terrace House",
    "address": "No. 687, Jalan Tiara Sendayan 2/13, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 400000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "222",
    "title": "2 Storey Terrace House",
    "address": "No. 99, Laman Azalea 2/1, Laman Azalea, 71800, Seremban, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 670000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,636 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1c8r6fYYFKyULZNYsroeuGLZhFg6oDr08&sz=w800"
    ]
  },
  {
    "id": "223",
    "title": "Industrial Land",
    "address": "Lot 10, Batu 6, Jalan Seremban, Kawasan Industri Depo Lori, 71010, Lukut, Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 2000000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1Fmu1N71bzSxs0hhxTvTX-R2swmhGOFwO&sz=w800"
    ]
  },
  {
    "id": "224",
    "title": "1 Storey Terrace House",
    "address": "Taman Jaya Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 198000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,808 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NeLtckicgczFnoUcVzhGaarnF1HMVuJY&sz=w800"
    ]
  },
  {
    "id": "225",
    "title": "2 Storey Terrace House",
    "address": "Jalan Laman Sendayan 1A/4, Laman Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 342630,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uVO2yvswetVDr-gTjSnqrvXPazX4Za5A&sz=w800",
      "https://drive.google.com/thumbnail?id=1khMGYJroUxQUe8q1n_rzrs37RIMoXs8A&sz=w800",
      "https://drive.google.com/thumbnail?id=1gzLFHXLzHSzuvRqdsGZYa51c8fzI_2yS&sz=w800",
      "https://drive.google.com/thumbnail?id=1zp1StLmpLuGE4noKGTTUQsQjucvsvOkt&sz=w800",
      "https://drive.google.com/thumbnail?id=1a0hHZhTTqBvz2RtxNFSW1DNhrhSWqS4r&sz=w800"
    ]
  },
  {
    "id": "226",
    "title": "1 Storey Terrace House",
    "address": "Taman Tiong Seng Block, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 72900,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dO-euSV_SO91VrkP_UIiRDwI5G1JT4ig&sz=w800"
    ]
  },
  {
    "id": "227",
    "title": "2 Storey Terrace House",
    "address": "No. 279, Jalan Duyung 11, Taman Duyung, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 324000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,900 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=129EVnmRQAHwHwpCVR5p3SKRNScR1rVhr&sz=w800"
    ]
  },
  {
    "id": "228",
    "title": "2 Storey Terrace House",
    "address": "Jalan Cempaka 21, Taman Cempaka Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 320760,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,500 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1O1AWFu_HmS2EfRSyeZlCA70Qsrml3yHl&sz=w800"
    ]
  },
  {
    "id": "229",
    "title": "1 Storey Terrace House",
    "address": "No. 120, Jalan Musytari 9, Taman Musytari, 72200 Batu Kikir, Negeri Sembilan",
    "postcode": "72200",
    "state": "Negeri Sembilan",
    "area": "Batu Kikir",
    "reservePrice": 180000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,937 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=14q3SPpH7bPDc4SBhHAT1KLIb6HVUZhpZ&sz=w800",
      "https://drive.google.com/thumbnail?id=1wTFc4_wrnMkP5iF5G1zp9DBz7kVcRopg&sz=w800",
      "https://drive.google.com/thumbnail?id=1LAawNF63WUamkHgG6rDz6NrlPRSuLc2h&sz=w800"
    ]
  },
  {
    "id": "230",
    "title": "2 Storey Terrace House",
    "address": "No. 81, Jalan Laman Sendayan 1A/4, Laman Sendayan, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 342630,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uVO2yvswetVDr-gTjSnqrvXPazX4Za5A&sz=w800",
      "https://drive.google.com/thumbnail?id=1khMGYJroUxQUe8q1n_rzrs37RIMoXs8A&sz=w800",
      "https://drive.google.com/thumbnail?id=1gzLFHXLzHSzuvRqdsGZYa51c8fzI_2yS&sz=w800",
      "https://drive.google.com/thumbnail?id=1zp1StLmpLuGE4noKGTTUQsQjucvsvOkt&sz=w800",
      "https://drive.google.com/thumbnail?id=1a0hHZhTTqBvz2RtxNFSW1DNhrhSWqS4r&sz=w800"
    ]
  },
  {
    "id": "231",
    "title": "1 Storey Terrace House",
    "address": "No. 23, Taman Tiong Seng Block, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 72900,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dO-euSV_SO91VrkP_UIiRDwI5G1JT4ig&sz=w800"
    ]
  },
  {
    "id": "232",
    "title": "2 Storey Terrace House",
    "address": "No. 48, Jalan Cempaka 21, Taman Cempaka Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 320760,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,500 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1O1AWFu_HmS2EfRSyeZlCA70Qsrml3yHl&sz=w800"
    ]
  },
  {
    "id": "233",
    "title": "1 Storey Terrace House",
    "address": "No. 8579, Taman Jaya Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 198000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "1,808 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NeLtckicgczFnoUcVzhGaarnF1HMVuJY&sz=w800"
    ]
  },
  {
    "id": "234",
    "title": "2 Storey Terrace House",
    "address": "Jalan Desa Kiara 5, Taman Desa Kiara, Sikamat, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 230000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Qm02Cq9UxpfAG9QU_wEP7DpdqlYYe8_t&sz=w800"
    ]
  },
  {
    "id": "235",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bayu Sutera 2/10, Bayu Sutera, Bandar Sri Sendayan, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 520000,
    "auctionDate": "4th Feb 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "236",
    "title": "1 Storey Terrace House",
    "address": "No. 250, Jalan BIL 1, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 233280,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "237",
    "title": "2 Storey Terrace House",
    "address": "Jalan Iringan Bayu 19, Precint 2, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 269100,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,920 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "238",
    "title": "2 Storey Terrace House",
    "address": "Jalan Warisan Puteri A69, Precint 6, Taman Warisan Puteri, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 344250,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1CcPviM-p60YXX58r0Ad00eZscpzHhD-3&sz=w800",
      "https://drive.google.com/thumbnail?id=1xR0L_ZE6L585mRz_yi6tskteVFZS23-G&sz=w800",
      "https://drive.google.com/thumbnail?id=1IAV3EAmcpEtXLuA6REFkC3uSw4brHWbb&sz=w800",
      "https://drive.google.com/thumbnail?id=1x1Rz-khCAa22mWgaKlFL2zDr_1JMmbhb&sz=w800",
      "https://drive.google.com/thumbnail?id=1A6QK4xT9Ov6ppUHlRqbu9w3ErlTuEW7W&sz=w800"
    ]
  },
  {
    "id": "239",
    "title": "1 Storey Semi Detached House",
    "address": "Jalan Bukit Senawang Perdana 41, Taman Bukit Senawang Perdana, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 421200,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "4,155 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1xtVyA6ukYJTTJBRoj35RH5RiN9VUa9r-&sz=w800"
    ]
  },
  {
    "id": "240",
    "title": "Apartment",
    "address": "Pangsapuri Kalista 1, Persiaran S2 G1, Seksyen G, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 261000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "914 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1vpFX0UrTK_TPf5zyutpBO_Qxjj3HEs1z&sz=w800"
    ]
  },
  {
    "id": "241",
    "title": "2 Storey Terrace House",
    "address": "No. 623, Jalan Nada Alam 4/4, Taman Nada Alam, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 450000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "2,808 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "242",
    "title": "1 Storey Terrace House",
    "address": "No. 305, Jalan Bil 1, Taman Bayu Indera Lukut (Bayu 1), 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 243000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "243",
    "title": "2 Storey Terrace House",
    "address": "No. 142, Jalan Hijayu Aman 1/4, Hijayu Aman, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 328050,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1I2M-t17r1dJrFrkAO0Mar_AIGEWigflm&sz=w800"
    ]
  },
  {
    "id": "244",
    "title": "Terrace House",
    "address": "No. 1009, Jalan Tiara Sendayan 3/1, Taman Tiara Sendayan, Labu 71900, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 460000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "245",
    "title": "Terrace House",
    "address": "No. 520, Lorong Anggerik 23, Bandar Sunggala, Port Dickson 71050, Negeri Sembilan",
    "postcode": "71050",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 140000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1BiE3DsOq_5DsgDpxuYmRCubBMzIBoJiu&sz=w800"
    ]
  },
  {
    "id": "246",
    "title": "Vacant Land",
    "address": "Lot 23790, Jalan Palma Jaya 9, Taman Palma Jaya, 70400 Seremban, Negeri Sembilan",
    "postcode": "23790",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 104976,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "3,197 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1_-bujcEFmspPni31Nhm9CDD9NdiNF0a6&sz=w800"
    ]
  },
  {
    "id": "247",
    "title": "1 Storey Semi Detached House",
    "address": "No. 248, Jalan Palma 8 (Jalan Palma Jaya 8), Taman PJ Perdana, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 307800,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "3,200 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1_-bujcEFmspPni31Nhm9CDD9NdiNF0a6&sz=w800"
    ]
  },
  {
    "id": "248",
    "title": "2 Storey Terrace House",
    "address": "No. 23, Jalan GV 17, Taman Green View, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 167670,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,688 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1-BFj-cVbWipUGpFNTsNRTW6u1xp5F4UA&sz=w800"
    ]
  },
  {
    "id": "249",
    "title": "Terrace House",
    "address": "Jalan BSS 3/1B, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 200000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "250",
    "title": "2 Storey Terrace House",
    "address": "No. 22, Jalan Iringan Bayu 19, Precint 2, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 269100,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,920 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "251",
    "title": "1 Storey Semi Detached House",
    "address": "No. 232, Jalan Bukit Senawang Perdana 41, Taman Bukit Senawang Perdana, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 421200,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "4,155 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1xtVyA6ukYJTTJBRoj35RH5RiN9VUa9r-&sz=w800"
    ]
  },
  {
    "id": "252",
    "title": "Apartment",
    "address": "Unit No. 1-13-06, Pangsapuri Kalista 1, Persiaran S2 G1, Seksyen G, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 261000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "914 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1vpFX0UrTK_TPf5zyutpBO_Qxjj3HEs1z&sz=w800"
    ]
  },
  {
    "id": "253",
    "title": "2 Storey Terrace House",
    "address": "No. 2661, Jalan BSS 3/1B, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 200000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "916 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "254",
    "title": "Terrace House",
    "address": "Jalan Jasper Jaya 7, Taman Jasper Jaya, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 320000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=11QVhMAYUsPaIWfuVSs6DpYWGhVX5s8Um&sz=w800"
    ]
  },
  {
    "id": "255",
    "title": "Terrace House",
    "address": "Lorong Molek 1, Taman Rashidah Indah, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 350000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1r7XeWkJJYxqU-_eM30W8NZY0aznIyjFT&sz=w800"
    ]
  },
  {
    "id": "256",
    "title": "Terrace House",
    "address": "Jalan Rimbun Aman 2, Taman Rimbun Aman, Seremban 2 Heights, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 350000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AEHCIPk9c9r7aVgKYJkyWcLAF5HOFuEZ&sz=w800"
    ]
  },
  {
    "id": "257",
    "title": "Terrace House",
    "address": "Jalan NSC 2/4, Taman Nusa Seri Cengal, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 290000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1aENyYWxoCI24z0B_2aqqVnBPsuEuVlUV&sz=w800"
    ]
  },
  {
    "id": "258",
    "title": "2 Storey Terrace Shop Office",
    "address": "No. 39, Jalan Seruling Jaya 2, Taman Seruling Jaya, Off Jalan Labu, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 700000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "2,897 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1WZAiQSwCR6sDEXDXwrxAEzp2njYwEBpR&sz=w800"
    ]
  },
  {
    "id": "259",
    "title": "1 Storey Terrace House",
    "address": "No. 292, Jalan Permai Impian 8, Taman Permai Impian, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 250000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "882 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1L53Ga6fFAskdHpnWsEK_fFu6zdNblHx3&sz=w800"
    ]
  },
  {
    "id": "260",
    "title": "1 Storey Terrace House",
    "address": "No. 112, Jalan Kemuning 3, Taman Kemuning, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 210600,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1osneQPRuGo9AqYlstHf16fS78Jffc4r2&sz=w800"
    ]
  },
  {
    "id": "261",
    "title": "1 Storey Terrace House",
    "address": "Jalan BIL 24, Taman Bayu Indera, Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 350000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "262",
    "title": "1 Storey Terrace House",
    "address": "Premises No. 841, Jalan BIL 24, Taman Bayu Indera, Lukut, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 350000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "263",
    "title": "A single storey detached factory with a double storey office annexed",
    "address": "No. 247, Jalan Industri Galla 13, Galla Industrial Park, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 1700000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "13,250 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1SQfeN_vldnEhmkKJ9FjXL-mz9j5X5apt&sz=w800"
    ]
  },
  {
    "id": "264",
    "title": "2 Storey Terrace House",
    "address": "No. 22, Jalan Iringan Bayu 19, Precint 2, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 269001,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,920 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "265",
    "title": "2 Storey Terrace House",
    "address": "No. 648, Jalan BSS 1/3P, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 320000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "266",
    "title": "Apartment",
    "address": "Unit No. LP3-12-21, Block LP3, Laman Komersil Areca, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 137700,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "398 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1RyWuyfsSj0LeQmlTXhH5D4GIXEn8Jzql&sz=w800"
    ]
  },
  {
    "id": "267",
    "title": "2 Storey Terrace House",
    "address": "No. 283, Jalan Azalea 4/4, Nilai Utama, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 810000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "2,807 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1c8r6fYYFKyULZNYsroeuGLZhFg6oDr08&sz=w800"
    ]
  },
  {
    "id": "268",
    "title": "2 Storey Semi Detached House",
    "address": "No. 491, Jalan Margosa 16/1, Taman Bukit Margosa, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 750000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "5,619 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1lrDAFr4wpYGYOZti7AazC4RdxcVntqjG&sz=w800"
    ]
  },
  {
    "id": "269",
    "title": "2 Storey Terrace House",
    "address": "No. 1130, Jalan Hijayu 3/43, Hijayu 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 336000,
    "auctionDate": "8th Feb 2027 (Mon)",
    "landArea": "1,604 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_zvrt7sE25a11pxxY_uxzKX4eGCsoH5v&sz=w800",
      "https://drive.google.com/thumbnail?id=1KIWlLy3LqkWDgTQNB23PyT1GQSo2rDaF&sz=w800",
      "https://drive.google.com/thumbnail?id=1w3w8PJe7gzK0dFbDYy8XHBwB5jpFeK84&sz=w800",
      "https://drive.google.com/thumbnail?id=1K8US_DAU4EBYwsH9tJUYs89QB4ymDpI0&sz=w800",
      "https://drive.google.com/thumbnail?id=1d5jk0p9sWEn0HQB6O2TzEW2NiBFP4ado&sz=w800"
    ]
  },
  {
    "id": "270",
    "title": "2 Storey Terrace House",
    "address": "No. 399, Jalan Springhill 7/9, Residence 7, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 360000,
    "auctionDate": "9th Feb 2027 (Tue)",
    "landArea": "2,578 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1vgeMy-PI1sEcOcjTBCDu9G10lPFxGbBZ&sz=w800"
    ]
  },
  {
    "id": "271",
    "title": "Terrace House",
    "address": "Jalan Meranti Lestari Utama 5, Taman Meranti Lestari, Kota, 71350, Negeri Sembilan",
    "postcode": "71350",
    "state": "Negeri Sembilan",
    "area": "Negeri Sembilan",
    "reservePrice": 250000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,199 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1MotS3LoW2qIYs__bfZgPBdadJLnBlgvv&sz=w800"
    ]
  },
  {
    "id": "272",
    "title": "1 Storey Terrace House",
    "address": "Jalan Desa PD 7, Taman Desa PD, 71200 Port Dickson, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 145800,
    "auctionDate": "11th Feb 2027 (Thu)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Dc93rKtf4cUtlxOVvgQtMNIK0I1tK_L&sz=w800",
      "https://drive.google.com/thumbnail?id=1_VgjMs_3X9aXEwqqsYe1aWqT3tvzEVHp&sz=w800"
    ]
  },
  {
    "id": "273",
    "title": "2 Storey Detached House",
    "address": "Lorong Laman Kemboja 1/2, Kota Seriemas, Labu, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 567000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=15cJO6uSWR-lrIA06NtCO6tlNF1Qz_gKi&sz=w800"
    ]
  },
  {
    "id": "274",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bukit Citra 8/2, Taman Bukit Citra, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 380700,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwizljoS-YXIUpqAQIHP029Ju_DtxZtb&sz=w800"
    ]
  },
  {
    "id": "275",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bukit Senawang Perdana 48, Taman Bukit Senawang Perdana, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 348300,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1xtVyA6ukYJTTJBRoj35RH5RiN9VUa9r-&sz=w800"
    ]
  },
  {
    "id": "276",
    "title": "Condominium",
    "address": "Block N, PD Perdana Condo Resort, Batu 5 1/2, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 50250,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "753 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZyvyDEIXOeZGf86JkhgoJ2Sm6VKP0KfL&sz=w800"
    ]
  },
  {
    "id": "277",
    "title": "2 Storey Detached House",
    "address": "Jalan RK 3/3, Rasah Kemayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 1530000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "8,938 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1tF5qr0lfBePPAIwqzKX-l6u23D6HCDa9&sz=w800"
    ]
  },
  {
    "id": "278",
    "title": "2 Storey Terrace House",
    "address": "Jalan SJ 2/3A, Taman Seremban Jaya, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 202500,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "2,917 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1x5qa4tzadNrbPLYnuJqAQEvFsK_-kiB6&sz=w800",
      "https://drive.google.com/thumbnail?id=1kkx413dPRxjPpbzMsTOPGBu8s2Fq743R&sz=w800"
    ]
  },
  {
    "id": "279",
    "title": "2 Storey Terrace House",
    "address": "No. 551, Jalan Hijayu 1/19, Hijayu 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 519000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "2,561 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DtxiHPjHw9-Gi87fBkpl_lVfgLWL4Eyl&sz=w800",
      "https://drive.google.com/thumbnail?id=1-Mkp_uz6aNHKQ73WGRDMbgB2MXxfEmu3&sz=w800",
      "https://drive.google.com/thumbnail?id=1sPowbW900Nar5MRcSD9tNOh4tjU2Uj6D&sz=w800"
    ]
  },
  {
    "id": "280",
    "title": "2 Storey Terrace House",
    "address": "No. 83, Jalan Bukit Senawang Perdana 48, Taman Bukit Senawang Perdana, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 348300,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "2,178 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1xtVyA6ukYJTTJBRoj35RH5RiN9VUa9r-&sz=w800"
    ]
  },
  {
    "id": "281",
    "title": "2 Storey Terrace House",
    "address": "Jalan RJ 2/18, Taman Rasah Jaya, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 145800,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,396 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1kZv29DthQRe4BUjXdxzICN1lMGumEs0E&sz=w800",
      "https://drive.google.com/thumbnail?id=1yYW_v03nncFf9JgzSwZkWbYANWmuckgo&sz=w800",
      "https://drive.google.com/thumbnail?id=1aGaxR4gvFRn2O_-qqMdaFnbZmU96v3kp&sz=w800"
    ]
  },
  {
    "id": "282",
    "title": "Apartment",
    "address": "Block D, PD Tiara Bay Apartment, Batu 13, Jalan Pantai, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 40000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "355 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "283",
    "title": "2 Storey Terrace House",
    "address": "Jalan Suriaman 2/35, Suriaman 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 520000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1yk8-nBkuW2Yzmp2OmhJmbQVWQlYURH1w&sz=w800",
      "https://drive.google.com/thumbnail?id=1sc6hXTW_VBGGiVfp7u4RiJpHdop3Sg7i&sz=w800",
      "https://drive.google.com/thumbnail?id=1VamGpec3-jLfUtz9BaIPoo4IgSIaw606&sz=w800"
    ]
  },
  {
    "id": "284",
    "title": "Terrace House",
    "address": "Jalan Miel 27/S1, Taman Pedas Perdana, 71400 Pedas, Negeri Sembilan",
    "postcode": "71400",
    "state": "Negeri Sembilan",
    "area": "Pedas",
    "reservePrice": 260000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dK8edbJUhT4FDGRJymAA1JlQDi4zagot&sz=w800"
    ]
  },
  {
    "id": "285",
    "title": "1 Storey Terrace House",
    "address": "No. 246, Jalan Merak 8, Taman Thivy Jaya, 70100 Seremban, Negeri Sembilan",
    "postcode": "70100",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 220000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1gKP_WyR-haRq748rwJMVlSPetR1yIQ7l&sz=w800"
    ]
  },
  {
    "id": "286",
    "title": "2 Storey Terrace House",
    "address": "Jalan Nusari Aman 8/4, Nusari Aman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 360000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1S1LGIKQlHmZWhpUuoia6O98e-q0sX-zw&sz=w800",
      "https://drive.google.com/thumbnail?id=1xRp5EtHoOBkZcU9YmJu8kjYVos-b5lRB&sz=w800",
      "https://drive.google.com/thumbnail?id=1S1LvJLEvz0W0DQmfiG7UKxn-CjhBEamr&sz=w800"
    ]
  },
  {
    "id": "287",
    "title": "2 Storey Terrace House",
    "address": "No. 8, Jalan Bukit Citra 8/2, Taman Bukit Citra, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 380700,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwizljoS-YXIUpqAQIHP029Ju_DtxZtb&sz=w800"
    ]
  },
  {
    "id": "288",
    "title": "1 Storey Terrace House",
    "address": "No. 505, Jalan Miel 27/S1, Taman Pedas Perdana, 71400 Pedas, Negeri Sembilan",
    "postcode": "71400",
    "state": "Negeri Sembilan",
    "area": "Pedas",
    "reservePrice": 260000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dK8edbJUhT4FDGRJymAA1JlQDi4zagot&sz=w800"
    ]
  },
  {
    "id": "289",
    "title": "2 Storey Terrace House",
    "address": "No. 22, Jalan Springhill 10/1, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 174960,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,076 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Hdpwgw3kd08q5i02dPq5vtniC7pTHXo-&sz=w800",
      "https://drive.google.com/thumbnail?id=1iX33VkUNNWAgg2Ctl3xhhMEQwWB11bFS&sz=w800"
    ]
  },
  {
    "id": "290",
    "title": "1 Storey Terrace House",
    "address": "No. 4751, Jalan Desa Puteri 30, Taman Desa Puteri, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 198000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,431 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tcOtChOQOvyWJeHh3BdebnbKjH7DKDun&sz=w800",
      "https://drive.google.com/thumbnail?id=1VBG8stbNv-BIiUKyX137dZVc7fIgMYc-&sz=w800"
    ]
  },
  {
    "id": "291",
    "title": "Commercial Land",
    "address": "Lot No. 12832, Taman Seremban Jaya, 70450 Seremban, Negeri Sembilan",
    "postcode": "12832",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 1166400,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "26,673 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1x5qa4tzadNrbPLYnuJqAQEvFsK_-kiB6&sz=w800",
      "https://drive.google.com/thumbnail?id=1kkx413dPRxjPpbzMsTOPGBu8s2Fq743R&sz=w800"
    ]
  },
  {
    "id": "292",
    "title": "1 Storey Terrace House",
    "address": "No. 209, Lorong TSR 5/3, Taman Dato' Sedia Raja, 71300 Rembau, Negeri Sembilan",
    "postcode": "71300",
    "state": "Negeri Sembilan",
    "area": "Rembau",
    "reservePrice": 200000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,280 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tK24r2sZ4_HjrJ5btNK1An1HaXGeOSpE&sz=w800"
    ]
  },
  {
    "id": "293",
    "title": "Condominium",
    "address": "Unit No. N910, Block N, PD Perdana Condo Resort, Batu 5 1/2, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 50520,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "753 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZyvyDEIXOeZGf86JkhgoJ2Sm6VKP0KfL&sz=w800"
    ]
  },
  {
    "id": "294",
    "title": "2 Storey Terrace House",
    "address": "No. 1457, Jalan RJ 2/18, Taman Rasah Jaya, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 145800,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,396 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1kZv29DthQRe4BUjXdxzICN1lMGumEs0E&sz=w800",
      "https://drive.google.com/thumbnail?id=1yYW_v03nncFf9JgzSwZkWbYANWmuckgo&sz=w800",
      "https://drive.google.com/thumbnail?id=1aGaxR4gvFRn2O_-qqMdaFnbZmU96v3kp&sz=w800"
    ]
  },
  {
    "id": "295",
    "title": "Apartment",
    "address": "Unit No. D-5-31, Block D, PD Tiara Bay Apartment, Batu 13, Jalan Pantai, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 40000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "355 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "296",
    "title": "2 Storey Terrace House",
    "address": "No. 2393, Jalan SJ 2/3A, Taman Seremban Jaya, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 202500,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "2,917 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1x5qa4tzadNrbPLYnuJqAQEvFsK_-kiB6&sz=w800",
      "https://drive.google.com/thumbnail?id=1kkx413dPRxjPpbzMsTOPGBu8s2Fq743R&sz=w800"
    ]
  },
  {
    "id": "297",
    "title": "2 Storey Detached House",
    "address": "No. 141, Lorong Laman Kemboja 1/2, Kota Seriemas, Labu, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 567000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "4,004 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=15cJO6uSWR-lrIA06NtCO6tlNF1Qz_gKi&sz=w800"
    ]
  },
  {
    "id": "298",
    "title": "2 Storey Terrace House",
    "address": "No. 101, Jalan Nusari Aman 8/4, Nusari Aman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 360000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1S1LGIKQlHmZWhpUuoia6O98e-q0sX-zw&sz=w800",
      "https://drive.google.com/thumbnail?id=1xRp5EtHoOBkZcU9YmJu8kjYVos-b5lRB&sz=w800",
      "https://drive.google.com/thumbnail?id=1S1LvJLEvz0W0DQmfiG7UKxn-CjhBEamr&sz=w800"
    ]
  },
  {
    "id": "299",
    "title": "1 Storey Terrace House",
    "address": "No. 50, Jalan Iringan Bayu 2, Taman Iringan Bayu Precint 1, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 180000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,200 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "300",
    "title": "1 Storey Terrace House",
    "address": "No. 672, Jalan Nusari Bayu 2/7, Nusari Bayu 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 198000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rQeJvRhC0kp-Iry4PlvbqwNoedZLnS0V&sz=w800"
    ]
  },
  {
    "id": "301",
    "title": "1 Storey Semi Detached House",
    "address": "No. 233, Lorong Wawasan 11, Taman Wawasan, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 275000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "2,099 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1qgas9ZCxAt9sz65vkJNZSKExHQt-RFd9&sz=w800"
    ]
  },
  {
    "id": "302",
    "title": "2 Storey Terrace House",
    "address": "No. 337, Lorong Iringan Bayu 35/2, Precint 3, Taman Iringan Bayu, Mambau, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 520000,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "1,566 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "303",
    "title": "Apartment",
    "address": "Unit No. D-7-8, Glory Beach Resort, Batu 2, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 218700,
    "auctionDate": "15th Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "872 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1QvBNJo2yqxYGQuDZntn-2eorPaNuYZz7&sz=w800"
    ]
  },
  {
    "id": "304",
    "title": "2 Storey Terrace House",
    "address": "Jalan TAN 5/10, Taman Tuanku Ampuan Najihah, Sungai Gadut, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 133650,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "880 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=10JdKOGoFIGYoPUfRU6VsDYwIUlG_Pkem&sz=w800"
    ]
  },
  {
    "id": "305",
    "title": "2 Storey Terrace House",
    "address": "No. 1088, Resort Residence, Jalan Hijayu 2/65, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 540000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "306",
    "title": "2 Storey Terrace House",
    "address": "Taman Mok Sum, Jalan Rasah, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 229635,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,600 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1c10sjz3p-zdM8YrBhPR_veuqNW4JWczV&sz=w800"
    ]
  },
  {
    "id": "307",
    "title": "2 Storey Terrace House",
    "address": "No.1414, Jalan Hijayu 2/75, Resort Residence 2, Hijayu 2, 71950 Bandar Sri Sendayan, Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 620000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "2,838 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "308",
    "title": "1 Storey Terrace House",
    "address": "No. 218, Jalan Cengal 5, Taman Ampangan, Jalan Kuala Pilah, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 290000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,195 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1fnyr5Mzi2BHdY5qWEeREPVGvUzlRPfnx&sz=w800"
    ]
  },
  {
    "id": "309",
    "title": "Terrace House",
    "address": "Jalan Nusa Intan 1/11, Taman Nusa Intan, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 500000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1FZov8d-C9GHUfbntXJm4mVM7WC2zBV58&sz=w800",
      "https://drive.google.com/thumbnail?id=1J9PP_Q05m0jz4teAqLmJGr1GkAoi5RLc&sz=w800"
    ]
  },
  {
    "id": "310",
    "title": "2 Storey Terrace House",
    "address": "No. 662, Lorong Iringan Bayu 42/2, Precint 8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "311",
    "title": "2 Storey Terrace House",
    "address": "No. 202, Jalan Melati 5, Taman Dusun Setia, 70100 Seremban, Negeri Sembilan",
    "postcode": "70100",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 145800,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "840 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1mZt8PYjSJh11wIGwe3DG_n-6bKDbPh0B&sz=w800"
    ]
  },
  {
    "id": "312",
    "title": "2 Storey Terrace House",
    "address": "No. 57, Jalan Pulai Impian 2, Taman Pulai Impian, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 292000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Lvm_Rva_c5Q3mFirlj53M5WE3nJfZegO&sz=w800"
    ]
  },
  {
    "id": "313",
    "title": "1 Storey Terrace House",
    "address": "No. 26, Jalan Dahlia Kampung Jelawai, Blok 3, Rumah Rakyat Gemencheh 2, 73200 Gemencheh, Negeri Sembilan",
    "postcode": "73200",
    "state": "Negeri Sembilan",
    "area": "Gemencheh",
    "reservePrice": 100000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,200 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_wZcaqzLhIwYBA4e01KXd6ZbTZBMchtd&sz=w800"
    ]
  },
  {
    "id": "314",
    "title": "2 Storey Cluster House",
    "address": "No. 35, Lorong Jujur Kanan 10, Taman Jujur, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 150000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "880 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=127snSll6Sug50hALbt6GndpVgTTQtL8T&sz=w800"
    ]
  },
  {
    "id": "315",
    "title": "1 Storey Semi Detached House",
    "address": "No. 205, Jalan Bukit Jed 7/2, Taman Seri Bukit Jed, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 460000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "3,423 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1exzRKIsYcnaADRGSwN62JHso9lQaNxiR&sz=w800"
    ]
  },
  {
    "id": "316",
    "title": "2 Storey Terrace House",
    "address": "No. 160, Jalan Residensi SIGC 6, Residensi SIGC, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 400950,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "2,924 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1HSrU_3HJhijRDjwEVm_fLwXHSpXlb4_C&sz=w800",
      "https://drive.google.com/thumbnail?id=1tlVQQnwXocFjdj9mGzJqBKXNAxT6Z98r&sz=w800"
    ]
  },
  {
    "id": "317",
    "title": "1 Storey Semi Detached House",
    "address": "Lorong Rahmat 2, Taman Temiang Jaya, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 583200,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "7,341 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1WaLjGM5SQgoqnbx4JIRoQ6IzNce36YCh&sz=w800"
    ]
  },
  {
    "id": "318",
    "title": "2 Storey Terrace House",
    "address": "No. 2087, Jalan Tiara Sendayan 6/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 389000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "319",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tiara Sendayan 8/10, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 405000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,995 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "320",
    "title": "1 Storey Terrace House",
    "address": "Jalan BIL 44, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 297000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "321",
    "title": "Apartment",
    "address": "Arowana Apartment, Taman Arowana Impian, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 117000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "646 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1Ao_9k4I_IMHZl6LzLMDOjBLWNgMDrIhU&sz=w800"
    ]
  },
  {
    "id": "322",
    "title": "2 Storey Terrace House",
    "address": "No. 1043, Jalan Ara Sendayan 5/6, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 352000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "323",
    "title": "2 Storey Terrace House",
    "address": "No. 312, Jalan Bayu Sutera 1/8, Taman Bayu Sutera, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 490000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "324",
    "title": "1 Storey Semi Detached House",
    "address": "No. 283, Lorong Rahmat 2, Taman Temiang Jaya, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 583200,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "7,341 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1WaLjGM5SQgoqnbx4JIRoQ6IzNce36YCh&sz=w800"
    ]
  },
  {
    "id": "325",
    "title": "2 Storey Terrace House",
    "address": "Jalan Kayangan 6, Taman Kayangan, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 350000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,722 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZS41vc3sjHeCDtJTthddYRDnayRRrt3s&sz=w800"
    ]
  },
  {
    "id": "326",
    "title": "2 Storey Terrace House",
    "address": "No. 49, Jalan TAN 5/10, Taman Tuanku Ampuan Najihah, Sungai Gadut, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 133650,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "880 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=10JdKOGoFIGYoPUfRU6VsDYwIUlG_Pkem&sz=w800"
    ]
  },
  {
    "id": "327",
    "title": "2 Storey Terrace House",
    "address": "No. 2803, Jalan Tiara Sendayan 8/10, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 405000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,995 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "328",
    "title": "1 Storey Terrace House",
    "address": "No. 1308, Jalan BIL 44, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 297000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1NzpokR03hf6GtJzT9qg1JXRIIEsGfG-Y&sz=w800",
      "https://drive.google.com/thumbnail?id=1TtdFr94rJc4mdli1Wt7YH_5IzeMu3_0g&sz=w800",
      "https://drive.google.com/thumbnail?id=1gkZdKabziqlIzawraO6beVPwcUJa_d3f&sz=w800"
    ]
  },
  {
    "id": "329",
    "title": "2 Storey Terrace House",
    "address": "No. 826, Taman Mok Sum, Jalan Rasah, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 229635,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,600 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1c10sjz3p-zdM8YrBhPR_veuqNW4JWczV&sz=w800"
    ]
  },
  {
    "id": "330",
    "title": "2 Storey Terrace House",
    "address": "No. 310, Jalan Forest Heights 2/14, Precint 2, Forest Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 400000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wEkJGISHjuGxEuDK8uvWrD0uXjQRURRy&sz=w800",
      "https://drive.google.com/thumbnail?id=11zdgOHLTu5n9CZkjLDFX2f5-vqv8T4q7&sz=w800"
    ]
  },
  {
    "id": "331",
    "title": "Office Lot (First Floor)",
    "address": "Unit No. 85-1, Jalan Taman Komersial Senawang 4, Taman Komersial Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 225000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "1,388 sq.ft",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1ca1nvaJQpvJTPS2FB_lEZoBUDALpYbao&sz=w800"
    ]
  },
  {
    "id": "332",
    "title": "1 Storey Terrace House",
    "address": "Jalan Ekar 4/25, Taman Bandar Ekar, 71200 Rantau, Negeri Sembilan",
    "postcode": "71200",
    "state": "Negeri Sembilan",
    "area": "Rantau",
    "reservePrice": 250000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,301 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZdVhvCUiOQ83VngigICZpwGsg30uuIwk&sz=w800"
    ]
  },
  {
    "id": "333",
    "title": "Terrace House",
    "address": "No. 101, Jalan GV 8, Taman Greenview Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 140000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1-BFj-cVbWipUGpFNTsNRTW6u1xp5F4UA&sz=w800"
    ]
  },
  {
    "id": "334",
    "title": "2 Storey Terrace House",
    "address": "No. 2080, Jalan Tiara Sendayan 6/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 480000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "335",
    "title": "2 Storey Terrace House",
    "address": "Jalan Kayangan 6, Taman Kayangan, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 243000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "1,578 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZS41vc3sjHeCDtJTthddYRDnayRRrt3s&sz=w800"
    ]
  },
  {
    "id": "336",
    "title": "Apartment",
    "address": "Unit No. C-3-34, Block C, PD Tiara Bay Apartments (Tiara Beach Resort), Batu 13, Jalan Pantai, Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 47790,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "505 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "337",
    "title": "2 Storey Terrace House",
    "address": "No. 537, Lorong Iringan Bayu 35/8, Mekary, Precint 3, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 340200,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "1,920 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "338",
    "title": "2 Storey Terrace House",
    "address": "Jalan Nada Alam 6/2, Taman Nada Alam, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 380700,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "2,027 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "339",
    "title": "2 Storey Semi Detached House",
    "address": "No. 208, Jalan Hijayu 2/29, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 1093500,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "5,005 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "340",
    "title": "Terrace House",
    "address": "Jalan Hijayu 2/49, Hijayu 2, Bandar Sri Sendayan, 71950, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Negeri Sembilan",
    "reservePrice": 630000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "552 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "341",
    "title": "2 Storey Terrace House",
    "address": "No. 146, Jalan Kayangan 6, Taman Kayangan, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 243000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "1,578 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZS41vc3sjHeCDtJTthddYRDnayRRrt3s&sz=w800"
    ]
  },
  {
    "id": "342",
    "title": "2 Storey Terrace House",
    "address": "No. 754, Jalan Nada Alam 6/2, Taman Nada Alam, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 380700,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "2,027 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "343",
    "title": "1 Storey Terrace House",
    "address": "No. 47, Jalan Sri Inai 1, Taman Sri Inai, Sikamat, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 252000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "1,507 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Av1s3wJT2aUuG8FKNPggoO3Q8fJ5IvOx&sz=w800"
    ]
  },
  {
    "id": "344",
    "title": "2 Storey Terrace House",
    "address": "Jalan Springhill 7/8, Residence 7, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 450000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "1,798 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1vgeMy-PI1sEcOcjTBCDu9G10lPFxGbBZ&sz=w800"
    ]
  },
  {
    "id": "345",
    "title": "1 Storey Semi Detached House",
    "address": "No. 342, Jalan D'Latania 8, D'Latania, Taman Bandar Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 690000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "4,790 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZ1yNKG3yPGqpNKWe2lZzKvDQBcplbv9&sz=w800"
    ]
  },
  {
    "id": "346",
    "title": "1 Storey Terrace House",
    "address": "No. 215, Jalan Springhill 1/26, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 154000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Hdpwgw3kd08q5i02dPq5vtniC7pTHXo-&sz=w800",
      "https://drive.google.com/thumbnail?id=1iX33VkUNNWAgg2Ctl3xhhMEQwWB11bFS&sz=w800"
    ]
  },
  {
    "id": "347",
    "title": "2 Storey Terrace House",
    "address": "No. 231, Jalan Springhill 7/8, Residence 7, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 450000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "1,798 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1vgeMy-PI1sEcOcjTBCDu9G10lPFxGbBZ&sz=w800"
    ]
  },
  {
    "id": "348",
    "title": "2 Storey Terrace House",
    "address": "No. 1536, Jalan Hijayu 3/58, Hijayu 3, Bandar Sri Sendayan, 71950 Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 495000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_zvrt7sE25a11pxxY_uxzKX4eGCsoH5v&sz=w800",
      "https://drive.google.com/thumbnail?id=1KIWlLy3LqkWDgTQNB23PyT1GQSo2rDaF&sz=w800",
      "https://drive.google.com/thumbnail?id=1w3w8PJe7gzK0dFbDYy8XHBwB5jpFeK84&sz=w800",
      "https://drive.google.com/thumbnail?id=1K8US_DAU4EBYwsH9tJUYs89QB4ymDpI0&sz=w800",
      "https://drive.google.com/thumbnail?id=1d5jk0p9sWEn0HQB6O2TzEW2NiBFP4ado&sz=w800"
    ]
  },
  {
    "id": "349",
    "title": "2 Storey Terrace House",
    "address": "No. 801, Jalan Hijayu 2/56, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 700000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "2,991 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "350",
    "title": "2 Storey Terrace House",
    "address": "No. 408, Jalan Bayu Sutera 2/1, Taman Bayu Sutera, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 405000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "351",
    "title": "2 Storey Terrace House",
    "address": "Lorong BSS 2/2A, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 350000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "352",
    "title": "Apartment",
    "address": "PD Tiara Bay Apartments (Formerly Tiara Beach Resort), 71250 Pasir Panjang, Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 45000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "355 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "353",
    "title": "2 Storey Terrace House",
    "address": "No. 1815, Lorong BSS 2/2A, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 350000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "2,207 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1VHEketmllxMqadBCasUBK2muf245MLcj&sz=w800"
    ]
  },
  {
    "id": "354",
    "title": "2 Storey Terrace House",
    "address": "No. 621, Jalan Tiara Sendayan 2/15, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 400000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "355",
    "title": "Apartment",
    "address": "Unit No. B7-G-8, Block 7, Cemapakapuri Apartment, Jalan BBN 6/2, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 170000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "807 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1hvGxuZc3BU9cEmNpH-YoMRpApxh-gPHW&sz=w800",
      "https://drive.google.com/thumbnail?id=1h3Yq-cFXvhyotpLZk2P1NTz5TXmQhf_F&sz=w800"
    ]
  },
  {
    "id": "356",
    "title": "2 Storey Terrace House",
    "address": "No. 1189, Jalan Ara Sendayan 5/10, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 522000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,647 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "357",
    "title": "2 Storey Terrace House",
    "address": "No. 346, Lorong Alamanda 2/4, Taman Alamanda, 70450, Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 288000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Z_0nSxILEIqVATy66NHqFOuOM3ikpyQW&sz=w800"
    ]
  },
  {
    "id": "358",
    "title": "1 Storey Terrace House",
    "address": "No. 1060, Jalan Gadong Jaya 21, Taman Gadong Jaya, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 252000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,528 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=181-59r33y1BjXlo-BXkhONlxiV6LrAU_&sz=w800",
      "https://drive.google.com/thumbnail?id=1HzM5dU8z-MHhtYn8N9I5pxQysstHu7VN&sz=w800"
    ]
  },
  {
    "id": "359",
    "title": "2 Storey Terrace House",
    "address": "No. 16, Jalan Suriaman 1/1, Suriaman 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 388800,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1N445avg5Xaw7Aw5nchtrpLgbUBu1nI9b&sz=w800",
      "https://drive.google.com/thumbnail?id=1FeyWTl2pOdVwzmpLNhYn-Po9ojEyDwYi&sz=w800"
    ]
  },
  {
    "id": "360",
    "title": "2 Storey Terrace House",
    "address": "No. 403, Jalan Nilam 13, Taman Jayamas, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 252000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,194 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Eqz40Q99CDj13ydj-e7DVOHAOI9o_U16&sz=w800"
    ]
  },
  {
    "id": "361",
    "title": "1 Storey Terrace House",
    "address": "No. 61, Jalan Sengkang 4, Taman Sengkang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 220000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "851 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=18epZmpkxe20fhVw7Q2ilhaIJkZTrk-t4&sz=w800",
      "https://drive.google.com/thumbnail?id=1s1pEbzwnRVhOcMLNJt3-FyMdRFWEuelA&sz=w800",
      "https://drive.google.com/thumbnail?id=1C87tHEIzNy3TWqZYGKLmm7ZKEpVWFct5&sz=w800"
    ]
  },
  {
    "id": "362",
    "title": "Terrace House",
    "address": "Persiaran Desa Temiang, Taman Desa Temiang, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 290000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OsejTK9JdfOj7STz-FHF6Ln6qwDAuIHf&sz=w800"
    ]
  },
  {
    "id": "363",
    "title": "2 Storey Terrace House",
    "address": "Jalan Hijayu 3/57, Hijayu 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 390015,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,760 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_zvrt7sE25a11pxxY_uxzKX4eGCsoH5v&sz=w800",
      "https://drive.google.com/thumbnail?id=1KIWlLy3LqkWDgTQNB23PyT1GQSo2rDaF&sz=w800",
      "https://drive.google.com/thumbnail?id=1w3w8PJe7gzK0dFbDYy8XHBwB5jpFeK84&sz=w800",
      "https://drive.google.com/thumbnail?id=1K8US_DAU4EBYwsH9tJUYs89QB4ymDpI0&sz=w800",
      "https://drive.google.com/thumbnail?id=1d5jk0p9sWEn0HQB6O2TzEW2NiBFP4ado&sz=w800"
    ]
  },
  {
    "id": "364",
    "title": "1 Storey Terrace House",
    "address": "No. 1680, Off Jalan Rasah, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 202500,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1a4O_ocT0BV8TKlWNGOFFDflkETc8eWH1&sz=w800"
    ]
  },
  {
    "id": "365",
    "title": "2 Storey Terrace House",
    "address": "Jalan Springhill 9/1, Bandar Springhill, 71100 Port Dickson, Negeri Sembilan",
    "postcode": "71100",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 178200,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "960 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Hdpwgw3kd08q5i02dPq5vtniC7pTHXo-&sz=w800",
      "https://drive.google.com/thumbnail?id=1iX33VkUNNWAgg2Ctl3xhhMEQwWB11bFS&sz=w800"
    ]
  },
  {
    "id": "366",
    "title": "2 Storey Terrace House",
    "address": "Jalan PS 5/9, Taman Pinggiran Senawang, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 288000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,348 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=165SU-yOWbOlW6eylOmhnAZWcrJSRCne3&sz=w800"
    ]
  },
  {
    "id": "367",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tiara Sendayan 7/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 396000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,995 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "368",
    "title": "2 Storey Terrace House",
    "address": "Jalan Hijayu 1/6, Hijayu 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 441000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DtxiHPjHw9-Gi87fBkpl_lVfgLWL4Eyl&sz=w800",
      "https://drive.google.com/thumbnail?id=1-Mkp_uz6aNHKQ73WGRDMbgB2MXxfEmu3&sz=w800",
      "https://drive.google.com/thumbnail?id=1sPowbW900Nar5MRcSD9tNOh4tjU2Uj6D&sz=w800"
    ]
  },
  {
    "id": "369",
    "title": "Terrace House",
    "address": "Jalan Lama Orkid 4/4, Nilai Impian, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 610000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ft88L6dbrzJtOp0ZOOWMdEww7-nYQHEy&sz=w800"
    ]
  },
  {
    "id": "370",
    "title": "Terrace House",
    "address": "Jalan Nada Embun 24, Taman Nada Embun, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 330000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rnraRrYdhOoqmU8GKCC2vnvKPxM4oeYB&sz=w800"
    ]
  },
  {
    "id": "371",
    "title": "Terrace House",
    "address": "Jalan Desa Rhu 10, Taman Desa Rhu, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 180000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=19lPzMUpzHhp2NG4OyiqYRNdj2WddpjRf&sz=w800"
    ]
  },
  {
    "id": "372",
    "title": "Terrace House",
    "address": "Jalan Iringan Bayu 19, Precint 2, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lRoULqyYarb3GJyy8RKPs_Z6L5kBgqj6&sz=w800"
    ]
  },
  {
    "id": "373",
    "title": "1 Storey Terrace House",
    "address": "No. 617, Jalan Nada Embun 24, Taman Nada Embun, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 330000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,063 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rnraRrYdhOoqmU8GKCC2vnvKPxM4oeYB&sz=w800"
    ]
  },
  {
    "id": "374",
    "title": "1 Storey Terrace House",
    "address": "No. 31, Jalan Desa Rhu 10, Taman Desa Rhu, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 180000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,200 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1I67GlC34DZMy3nJxS77ahjg7Ek7n4SIb&sz=w800"
    ]
  },
  {
    "id": "375",
    "title": "2 Storey Terrace House",
    "address": "No. 57, Jalan Iringan Bayu 19, Precint 2, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,920 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "376",
    "title": "Town House",
    "address": "No. 31B, Cempaka Seri 1, Town Villas, Jalan Laman Cempaka 2, Laman Cempaka, Kota Seriemas, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 450000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,550 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Hdi9eW8aaJprPsKX1s9iIngYlgzSqt8&sz=w800"
    ]
  },
  {
    "id": "377",
    "title": "2 Storey Terrace House",
    "address": "No. 1176, Jalan Hijayu 2/65 , Resort Residence Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 650000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "378",
    "title": "2 Storey Terrace House",
    "address": "No. 620, Lorong Iringan Bayu 35/9, Precint 3, Taman Iringan Bayu, Mambau, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,604 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "379",
    "title": "2 Storey Terrace House",
    "address": "No. 204, Jalan Kayangan 8, Taman Kayangan, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 430000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,960 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZS41vc3sjHeCDtJTthddYRDnayRRrt3s&sz=w800"
    ]
  },
  {
    "id": "380",
    "title": "2 Storey Terrace House",
    "address": "No. 270, Jalan Hijayu 1/9, Hijayu 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 468000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DtxiHPjHw9-Gi87fBkpl_lVfgLWL4Eyl&sz=w800",
      "https://drive.google.com/thumbnail?id=1-Mkp_uz6aNHKQ73WGRDMbgB2MXxfEmu3&sz=w800",
      "https://drive.google.com/thumbnail?id=1sPowbW900Nar5MRcSD9tNOh4tjU2Uj6D&sz=w800"
    ]
  },
  {
    "id": "381",
    "title": "Apartment",
    "address": "Unit No. D-1-3, Tiara Beach Resort, Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 72000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "527 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "382",
    "title": "Terrace House",
    "address": "No. 414, Jalan Hijayu 2/47, Resort Homes @ Hijayu 2, Bandar Sri Sendayan, 71950, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Negeri Sembilan",
    "reservePrice": 690000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "383",
    "title": "2 Storey Terrace House",
    "address": "Jalan Seri Rahang 4, Taman Seri Rahang, 70100 Seremban, Negeri Sembilan",
    "postcode": "70100",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 415000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1wLNCHPIqSnJvrevmtZGcwOf2Lb0rGxFo&sz=w800"
    ]
  },
  {
    "id": "384",
    "title": "2 Storey Terrace House",
    "address": "No. 1299, Jalan Nusa Intan 1/11, Taman Nusa Intan, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 650000,
    "auctionDate": "23rd Feb 2027 (Tue)",
    "landArea": "3,065 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1FZov8d-C9GHUfbntXJm4mVM7WC2zBV58&sz=w800",
      "https://drive.google.com/thumbnail?id=1J9PP_Q05m0jz4teAqLmJGr1GkAoi5RLc&sz=w800"
    ]
  },
  {
    "id": "385",
    "title": "2 Storey Terrace House",
    "address": "No. 120, Jalan Laman Orkid 4/4, Nilai Impian, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 610000,
    "auctionDate": "24th Feb 2027 (Wed)",
    "landArea": "1,998 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1QQtnzV08WM40vMcGlabMi30LNBM37Jcd&sz=w800"
    ]
  },
  {
    "id": "386",
    "title": "2 Storey Terrace House",
    "address": "No. 439, Jalan Hijayu 2/46, Resort Homes, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 427000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,873 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1cHhxddEgKVbkOtmAOBBJ6XuxtBG5ktl4&sz=w800",
      "https://drive.google.com/thumbnail?id=1dxAoaW9t-UGvzLPoMTTnxFeYgUuZsHme&sz=w800",
      "https://drive.google.com/thumbnail?id=1AS-fvrbSl6eV2ov6BR9lFgo4X6WygOzD&sz=w800"
    ]
  },
  {
    "id": "387",
    "title": "2 Storey Bungalow",
    "address": "No. 57, Jalan Cempaka C/4, Laman Cempaka, Kota Seriemas, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 990000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "5,167 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1bE1HcIwCL-pU3hwdjIEmyP8ZTb9iVOaV&sz=w800"
    ]
  },
  {
    "id": "388",
    "title": "2 Storey Terrace House",
    "address": "Jalan Suriaman 3/14, Suriaman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 688500,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "3,228 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tLpQnqQjR0AX-lgYHl8F-rhv_E7DyVFt&sz=w800",
      "https://drive.google.com/thumbnail?id=1-a2q43KaD5drsWu587ZhonHMmPlqS2Rz&sz=w800"
    ]
  },
  {
    "id": "389",
    "title": "2 Storey Terrace House",
    "address": "No. 1195, Jalan Suriaman 3/14, Suriaman 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 688500,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "3,228 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1tLpQnqQjR0AX-lgYHl8F-rhv_E7DyVFt&sz=w800",
      "https://drive.google.com/thumbnail?id=1-a2q43KaD5drsWu587ZhonHMmPlqS2Rz&sz=w800"
    ]
  },
  {
    "id": "390",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bayu Sutera 1/7, Taman Bayu Sutera, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 600000,
    "auctionDate": "4th Mar 2027 (Thu)",
    "landArea": "2,168 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "391",
    "title": "2 Storey Terrace House",
    "address": "Jalan Hijayu Aman 2/3, Hijayu Aman P2, Amelia, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 500000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1I2M-t17r1dJrFrkAO0Mar_AIGEWigflm&sz=w800"
    ]
  },
  {
    "id": "392",
    "title": "2 Storey Terrace House",
    "address": "No. 2422, Jalan Tiara Sendayan 7/4, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 335340,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "393",
    "title": "2 Storey Terrace House",
    "address": "No. 336, Jalan Hijayu Aman 2/3, Hijayu Aman P2, Amelia, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 500000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,496 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1I2M-t17r1dJrFrkAO0Mar_AIGEWigflm&sz=w800"
    ]
  },
  {
    "id": "394",
    "title": "2 Storey Terrace House",
    "address": "No. 192, Jalan Tiara Sendayan 2/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 820000,
    "auctionDate": "18th Mar 2027 (Thu)",
    "landArea": "2,418 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1dWvAsqXzRvOX2zKHvWmLszrByHvTgHuP&sz=w800",
      "https://drive.google.com/thumbnail?id=1lVEv20L3kzoeM4jMZURlWzs8cLIue4WV&sz=w800",
      "https://drive.google.com/thumbnail?id=1d6GT_sfmTSyzP2XRqrJ5QQYpdF7CJK3Y&sz=w800",
      "https://drive.google.com/thumbnail?id=119gdkLu5-aEz7kIoFelNL9q0A0KTJy6C&sz=w800"
    ]
  },
  {
    "id": "395",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bayu Sutera 2/4, Taman Bayu Sutera, 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 450000,
    "auctionDate": "29th Mar 2027 (Mon)",
    "landArea": "2,227 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "396",
    "title": "1 Storey Terrace House",
    "address": "No. 15, Jalan Greenview 19 (on-site Jalan GV 19), Taman Green View, 71250 Pasir Panjang (Port Dickson), Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Pasir Panjang (Port Dickson)",
    "reservePrice": 138000,
    "auctionDate": "1st Apr 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1-BFj-cVbWipUGpFNTsNRTW6u1xp5F4UA&sz=w800"
    ]
  },
  {
    "id": "397",
    "title": "Vacant Land for Residential Use",
    "address": "Bandar Seremban, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 360000,
    "auctionDate": "21st Apr 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1-2I8KqdIg4hLzDOH6P9YPXfdPEBA7bPd&sz=w800"
    ]
  },
  {
    "id": "398",
    "title": "Apartment",
    "address": "Unit No. C-8-13, Blok C, Tunas Residensi, Taman Nada Bidara, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 270000,
    "auctionDate": "12th May 2027 (Wed)",
    "landArea": "—",
    "builtUp": "936 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1esBhw4wgp77vAD4dqlxPB78LUenPJots&sz=w800"
    ]
  },
  {
    "id": "399",
    "title": "Apartment",
    "address": "Blok B, Tunas Residensi, Taman Nada Bidara, 71950 Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 220000,
    "auctionDate": "12th May 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1esBhw4wgp77vAD4dqlxPB78LUenPJots&sz=w800"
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
