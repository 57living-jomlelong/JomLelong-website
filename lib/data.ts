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
    "id": "4",
    "title": "Freehold 3 + 1 Room & 4 Bathroom Town House (Penthouse) [Good for homestay investment]",
    "address": "Unit No. 074-3, Block G, Persiaran Palm Springs, Palm Springs Resort, Batu 13, Jalan Pantai, 71250, Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 60000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "2,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1d2kG6y60jzq770JsozJA7zf-WZYL517S&sz=w800"
    ]
  },
  {
    "id": "5",
    "title": "Town House",
    "address": "No. 72B, Cempaka Seri 1 Town Villas, Jalan Laman Cempaka 2 Kota Seriemas, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 127546,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "753 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17Hdi9eW8aaJprPsKX1s9iIngYlgzSqt8&sz=w800"
    ]
  },
  {
    "id": "6",
    "title": "Apartment",
    "address": "Unit No. A-7-1, Block A, Residensi Desa Saga, Taman Desa Saga, 71800, Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 288000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "1,097 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=18FdAKTXdYYoRsqbKqTsEydoIgj4btA3o&sz=w800"
    ]
  },
  {
    "id": "7",
    "title": "Apartment",
    "address": "Unit No. C-4-1, Tiara Beach Resort, Jalan Pantai, 71250 Pasir Panjang, Port Dickson, Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 23700,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "409 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=19ZebStGyOtSnnEZZMosy0sVEe3VJD4RX&sz=w800",
      "https://drive.google.com/thumbnail?id=18Ia_r1ryFB19mCz5DKzn3JEug3LuX00-&sz=w800",
      "https://drive.google.com/thumbnail?id=1ukGrTZoQIqpeSkMMRXdey2y1WC5IqCpo&sz=w800"
    ]
  },
  {
    "id": "8",
    "title": "Apartment",
    "address": "Unit No. C-9-11, Block C, Pangsapuri Bayu 2, Desa Melati, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 151000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,152 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pTrLj1I7YyYo8p_-I-bK8mHc8S-ANvWa&sz=w800"
    ]
  },
  {
    "id": "9",
    "title": "Apartment",
    "address": "Unit No. 1-07, Pangsapuri Tasik Villa, Jalan Taman Bandar Senawang 4, Taman Bandar Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 167000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,012 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1T-LRtf4umaKVnlSTkcbEzYtaeMGxQEZY&sz=w800"
    ]
  },
  {
    "id": "10",
    "title": "Condominium",
    "address": "Unit No. C-05-04, Block C, Residensi Lili @ Taman Bucida Hijauan, Persiaran Perdana, Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 205000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "735 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "11",
    "title": "Service Apartment",
    "address": "Unit No. C-L6-19, Menara C (Camelia) @ Bandar Belia, Jalan Bandar Belia 1/2, Bandar Wawasan, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 252000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "754 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1l1kgmHppfdCLBHB_XMF8SfVfs8m2EF0p&sz=w800"
    ]
  },
  {
    "id": "12",
    "title": "Condominium",
    "address": "Unit No. B-06-06, Block B, Residensi Lili @ Taman Bucida Hijauan, Persiaran Perdana, Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 195000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "721 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GACQEwSSkF_4cH0XRgPSqB5zkUEqd8yI&sz=w800",
      "https://drive.google.com/thumbnail?id=1hg-3Ysc61S1cCzGM56C_ep8nNeMzRRbC&sz=w800",
      "https://drive.google.com/thumbnail?id=116gi1N_lwdtvIAt4QdveNCOBtih-a0DM&sz=w800"
    ]
  },
  {
    "id": "13",
    "title": "Apartment",
    "address": "Unit No. C-05-05, Block C, Desajaya Villa, Jalan Desajaya 2, Taman Desajaya, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 210600,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "958 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1ybzjflGGUHpcOoDoSulGuAt1cGsEC8Q_&sz=w800"
    ]
  },
  {
    "id": "14",
    "title": "Service Apartment",
    "address": "Unit No. B-9-32, Residensi Begonia, Pusat Perniagaan & Residensi Mesa, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 170100,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "650 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pYsZ59lDLlJ1QGkS3V3P_ZrlhrhUeK5O&sz=w800"
    ]
  },
  {
    "id": "15",
    "title": "Service Apartment",
    "address": "Unit No. AR12-F303, Block AR12, Pangsapuri Ara Ria, Bandar Universiti Teknologi Lagenda, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 24800,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,000 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1v2xvS0GQ-7R0STIEhmZdnUU-GA3pMclJ&sz=w800"
    ]
  },
  {
    "id": "16",
    "title": "Service Apartment",
    "address": "Unit No. B-32-08, Block B, Youth City, Bandar Belia Bandar Wawasan, 71800, Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 350000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "732 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1TezQZ5_CLv9e4jkbt1o6KLxUuE6di3U8&sz=w800"
    ]
  },
  {
    "id": "17",
    "title": "Condominium",
    "address": "Unit No. B-21-01, Block B, Residensi Lili, Taman Bucida Hijauan, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 387000,
    "auctionDate": "29th Dec 2026 (Tue)",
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
    "id": "18",
    "title": "2 Storey Terrace House",
    "address": "No. 113, Jalan D'Latania 2, D'Latania, Taman Bandar Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 450000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "1,475 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZ1yNKG3yPGqpNKWe2lZzKvDQBcplbv9&sz=w800"
    ]
  },
  {
    "id": "19",
    "title": "Apartment",
    "address": "Unit No. M8-10-8, Prima Seremban Sentral, Jalan Prima 1, 70000 Seremban, Negeri Sembilan",
    "postcode": "70000",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 180000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "807 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1AkTL2I6l3SFwPnNVDN76nnzV5uWW3YRu&sz=w800",
      "https://drive.google.com/thumbnail?id=14XrNGTl1RyB9Pp26lX7TorfcOgenHV-W&sz=w800",
      "https://drive.google.com/thumbnail?id=1tpUgYarlb55NGb81lUiWyg1It-yiDrEW&sz=w800",
      "https://drive.google.com/thumbnail?id=1zjgp2aqFUQkx35nSD8dHU1kB3npgDSA8&sz=w800"
    ]
  },
  {
    "id": "20",
    "title": "Condominium",
    "address": "Unit No. C-20-06, Block C, Residensi Lili @ Taman Bucida Hijauan, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 267300,
    "auctionDate": "29th Dec 2026 (Tue)",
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
    "id": "21",
    "title": "Studio Service Apartment",
    "address": "Unit No. P1-42-9, Menara Premium 1, Pusat Perniagaan & Residensi Mesa, Persiaran Ilmu, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 162000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "380 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pYsZ59lDLlJ1QGkS3V3P_ZrlhrhUeK5O&sz=w800"
    ]
  },
  {
    "id": "22",
    "title": "Condominium",
    "address": "Unit No. V3B-03-02, Block 3, Sri Palma Villa, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 120000,
    "auctionDate": "29th Dec 2026 (Tue)",
    "landArea": "—",
    "builtUp": "1,020 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1LPK-utlXj0kgbRorQy_N7EEgLqrpcJg0&sz=w800",
      "https://drive.google.com/thumbnail?id=1qT7os76cr1NBsTfLyZDOmHikp-7HOYOY&sz=w800"
    ]
  },
  {
    "id": "23",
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
    "id": "24",
    "title": "1 Storey Terrace House",
    "address": "Taman KSNS, 71300 Rembau, Negeri Sembilan",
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
    "id": "25",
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
    "id": "26",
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
    "id": "27",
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
    "id": "28",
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
    "id": "29",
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
    "id": "30",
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
    "id": "31",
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
    "id": "32",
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
    "id": "33",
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
    "id": "34",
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
    "id": "35",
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
    "id": "36",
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
    "id": "37",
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
    "id": "38",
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
    "id": "39",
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
    "id": "40",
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
    "id": "41",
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
    "id": "42",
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
    "id": "43",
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
    "id": "44",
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
    "id": "45",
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
    "id": "46",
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
    "id": "47",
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
    "id": "48",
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
    "id": "49",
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
    "id": "50",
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
    "id": "51",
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
    "id": "52",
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
    "id": "53",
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
    "id": "54",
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
    "id": "55",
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
    "id": "56",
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
    "id": "57",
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
    "id": "58",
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
    "id": "59",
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
    "id": "60",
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
    "id": "61",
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
    "id": "62",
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
    "id": "63",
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
    "id": "64",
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
    "id": "65",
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
    "id": "66",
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
    "id": "67",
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
    "id": "68",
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
    "id": "69",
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
    "id": "70",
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
    "id": "71",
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
    "id": "72",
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
    "id": "73",
    "title": "Condominium",
    "address": "Unit No. N-503, Blok N, PD Perdana Condo Resort, Batu 5, Jalan Pantai, 71000 Port Dickson, Negeri Sembilan",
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
    "id": "74",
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
    "id": "75",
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
    "id": "76",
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
    "id": "77",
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
    "id": "78",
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
    "id": "79",
    "title": "2 Storey Terrace House",
    "address": "Jalan Irama Sendayan 2/1E, Taman Irama Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 585000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "2,337 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1EVoTilvWYkMuJB72XrKaqeuZ0ef0lZj3&sz=w800",
      "https://drive.google.com/thumbnail?id=1lUxVjS25wEKl4j0CHgrYMDQoSG-MeNlB&sz=w800",
      "https://drive.google.com/thumbnail?id=1igNO6UBpOIVw1ZoS69xeFsBwkVjUkSlz&sz=w800",
      "https://drive.google.com/thumbnail?id=1RgFhNnJfIFM5wDcWcpqFKvK6-IWYAqpC&sz=w800",
      "https://drive.google.com/thumbnail?id=1vQTymssqwriLFmG3OrqlcRh53lm1UI7h&sz=w800"
    ]
  },
  {
    "id": "80",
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
    "id": "81",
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
    "id": "82",
    "title": "2 Storey Terrace House",
    "address": "No. 482, Jalan Hijayu 1/17, Hijayu 1, Bandar Sri Sendayan, 71950 Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 600000,
    "auctionDate": "19th Jan 2027 (Tue)",
    "landArea": "3,649 sq.ft",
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
    "id": "83",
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
    "id": "84",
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
    "id": "85",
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
    "id": "86",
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
    "id": "87",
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
    "id": "88",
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
    "id": "89",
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
    "id": "90",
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
    "id": "91",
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
    "id": "92",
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
    "id": "93",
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
    "id": "94",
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
    "id": "95",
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
    "id": "96",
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
    "id": "97",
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
    "id": "98",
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
    "id": "99",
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
    "id": "100",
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
    "id": "101",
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
    "id": "102",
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
    "id": "103",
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
    "id": "104",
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
    "id": "105",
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
    "id": "106",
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
    "id": "107",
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
    "id": "108",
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
    "id": "109",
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
    "id": "110",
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
    "id": "111",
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
    "id": "112",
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
    "id": "113",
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
    "id": "114",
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
    "id": "115",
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
    "id": "116",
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
    "id": "117",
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
    "id": "118",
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
    "id": "119",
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
    "id": "120",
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
    "id": "121",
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
    "id": "122",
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
    "id": "123",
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
    "id": "124",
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
    "id": "125",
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
    "id": "126",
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
    "id": "127",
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
    "id": "128",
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
    "id": "129",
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
    "id": "130",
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
    "id": "131",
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
    "id": "132",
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
    "id": "133",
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
    "id": "134",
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
    "id": "135",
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
    "id": "136",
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
    "id": "137",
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
    "id": "138",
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
    "id": "139",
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
    "id": "140",
    "title": "1 Storey Terrace House",
    "address": "No. 42, Jalan Bukit Citra 2/2, Taman Bukit Citra, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 510000,
    "auctionDate": "25th Jan 2027 (Mon)",
    "landArea": "3,832 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwizljoS-YXIUpqAQIHP029Ju_DtxZtb&sz=w800"
    ]
  },
  {
    "id": "141",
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
    "id": "142",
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
    "id": "143",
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
    "id": "144",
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
    "id": "145",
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
    "id": "146",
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
    "id": "147",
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
    "id": "148",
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
    "id": "149",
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
    "id": "150",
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
    "id": "151",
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
    "id": "152",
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
    "id": "153",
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
    "id": "154",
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
    "id": "155",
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
    "id": "156",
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
    "id": "157",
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
    "id": "158",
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
    "id": "159",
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
    "id": "160",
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
    "id": "161",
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
    "id": "162",
    "title": "1 Storey Terrace House",
    "address": "Jalan Indah 22, Desa Indah, Putra Nilai, 71800 Nilai, Negeri Sembilan",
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
    "id": "163",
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
    "id": "164",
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
    "id": "165",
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
    "id": "166",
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
    "id": "167",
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
    "id": "168",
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
    "id": "169",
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
    "id": "170",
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
    "id": "171",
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
    "id": "172",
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
    "id": "173",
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
    "id": "174",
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
    "id": "175",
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
    "id": "176",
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
    "id": "177",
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
    "id": "178",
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
    "id": "179",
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
    "id": "180",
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
    "id": "181",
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
    "id": "182",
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
    "id": "183",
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
    "id": "184",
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
    "id": "185",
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
    "id": "186",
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
    "id": "187",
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
    "id": "188",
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
    "id": "189",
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
    "id": "190",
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
    "id": "191",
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
    "id": "192",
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
    "id": "193",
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
    "id": "194",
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
    "id": "195",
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
    "id": "196",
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
    "id": "197",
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
    "id": "198",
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
    "id": "199",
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
    "id": "200",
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
    "id": "201",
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
    "id": "202",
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
    "id": "203",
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
    "id": "204",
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
    "id": "205",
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
    "id": "206",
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
    "id": "207",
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
    "id": "208",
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
    "id": "209",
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
    "id": "210",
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
    "id": "211",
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
    "id": "212",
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
    "id": "213",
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
    "id": "214",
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
    "id": "215",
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
    "id": "216",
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
    "id": "217",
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
    "id": "218",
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
    "id": "219",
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
    "id": "220",
    "title": "1 Storey Terrace House",
    "address": "PT. 11016, Jalan BBN 6/1J, Desa Cempaka, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "11016",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 225990,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "764 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nDp77_y5oLMPP99tuotzyhzkWmanbIw7&sz=w800"
    ]
  },
  {
    "id": "221",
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
    "id": "222",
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
    "id": "223",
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
    "id": "224",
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
    "id": "225",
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
    "id": "226",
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
    "id": "227",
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
    "id": "228",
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
    "id": "229",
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
    "id": "230",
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
    "id": "231",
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
    "id": "232",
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
    "id": "233",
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
    "id": "234",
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
    "id": "235",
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
    "id": "236",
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
    "id": "237",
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
    "id": "238",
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
    "id": "239",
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
    "id": "240",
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
    "id": "241",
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
    "id": "242",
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
    "id": "243",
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
    "id": "244",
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
    "id": "245",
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
    "id": "246",
    "title": "2 Storey Terrace House",
    "address": "Jalan BSS 3/1B, Bandar Seremban Selatan, 71450 Seremban, Negeri Sembilan",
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
    "id": "247",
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
    "id": "248",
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
    "id": "249",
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
    "id": "250",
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
    "id": "251",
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
    "id": "252",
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
    "id": "253",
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
    "id": "254",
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
    "id": "255",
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
    "id": "256",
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
    "id": "257",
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
    "id": "258",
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
    "id": "259",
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
    "id": "260",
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
    "id": "261",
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
    "id": "262",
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
    "id": "263",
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
    "id": "264",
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
    "id": "265",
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
    "id": "266",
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
    "id": "267",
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
    "id": "268",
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
    "id": "269",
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
    "id": "270",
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
    "id": "271",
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
    "id": "272",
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
    "id": "273",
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
    "id": "274",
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
    "id": "275",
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
    "id": "276",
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
    "id": "277",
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
    "id": "278",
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
    "id": "279",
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
    "id": "280",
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
    "id": "281",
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
    "id": "282",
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
    "id": "283",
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
    "id": "284",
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
    "id": "285",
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
    "id": "286",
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
    "id": "287",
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
    "id": "288",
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
    "id": "289",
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
    "id": "290",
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
    "id": "291",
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
    "id": "292",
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
    "id": "293",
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
    "id": "294",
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
    "id": "295",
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
    "id": "296",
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
    "id": "297",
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
    "id": "298",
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
    "id": "299",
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
    "id": "300",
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
    "id": "301",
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
    "id": "302",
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
    "id": "303",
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
    "id": "304",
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
    "id": "305",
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
    "id": "306",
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
    "id": "307",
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
    "id": "308",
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
    "id": "309",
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
    "id": "310",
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
    "id": "311",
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
    "id": "312",
    "title": "1 Storey Semi Detached House",
    "address": "No. 205, Jalan Bukit Jed 7/2, Taman Seri Bukit Jed, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 460000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "3,423 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1exzRKIsYcnaADRGSwN62JHso9lQaNxiR&sz=w800"
    ]
  },
  {
    "id": "313",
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
    "id": "314",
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
    "id": "315",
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
    "id": "316",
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
    "id": "317",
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
    "id": "318",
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
    "id": "319",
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
    "id": "320",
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
    "id": "321",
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
    "id": "322",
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
    "id": "323",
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
    "id": "324",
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
    "id": "325",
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
    "id": "326",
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
    "id": "327",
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
    "id": "328",
    "title": "Office Lot (First Floor)",
    "address": "Unit No. 85-1, Jalan Taman Komersial Senawang 4, Taman Komersial Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 225000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "1,388 sq.ft",
    "tenure": "—",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1ca1nvaJQpvJTPS2FB_lEZoBUDALpYbao&sz=w800"
    ]
  },
  {
    "id": "329",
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
    "id": "330",
    "title": "2 Storey Terrace House",
    "address": "No. 141, Jalan Kayangan 6, Taman Kayangan, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 350000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "1,722 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZS41vc3sjHeCDtJTthddYRDnayRRrt3s&sz=w800"
    ]
  },
  {
    "id": "331",
    "title": "1 Storey Bungalow House",
    "address": "No. 328, Jalan Bukit Senawang Perdana 12, Taman Bukit Senawang Perdana, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 416000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "4,251 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1xtVyA6ukYJTTJBRoj35RH5RiN9VUa9r-&sz=w800"
    ]
  },
  {
    "id": "332",
    "title": "Apartment",
    "address": "Unit No. D-3-06, Arowana Apartment, Taman Arowana Impian, 70300 Seremban, Negeri Sembilan",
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
    "id": "333",
    "title": "1 Storey Terrace House",
    "address": "Jalan Cengal 5, Taman Ampangan, Jalan Kuala Pilah, 70400 Seremban, Negeri Sembilan",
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
    "id": "334",
    "title": "Apartment",
    "address": "Unit No. B-1-07, Pangsapuri Kalista 2, Jalan S2 G3, Seksyen G, Seremban 2, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 290000,
    "auctionDate": "16th Feb 2027 (Tue)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1jys-xVzfHL04UrXAVWHaWdCnnutx2edh&sz=w800"
    ]
  },
  {
    "id": "335",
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
    "id": "336",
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
    "id": "337",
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
    "id": "338",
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
    "id": "339",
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
    "id": "340",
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
    "id": "341",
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
    "id": "342",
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
    "id": "343",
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
    "id": "344",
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
    "id": "345",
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
    "id": "346",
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
    "id": "347",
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
    "id": "348",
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
    "id": "349",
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
    "id": "350",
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
    "id": "351",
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
    "id": "352",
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
    "id": "353",
    "title": "Agricultural Land",
    "address": "Lot 6937, Jalan Arawana 1, Taman Arawana, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 522000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=10jMTgy7pNe0uMdmz6Hbmg85n0ptfT-Zh&sz=w800"
    ]
  },
  {
    "id": "354",
    "title": "Agricultural Land",
    "address": "Lot 6939, Jalan Arawana 1, Taman Arawana, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 520200,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=10jMTgy7pNe0uMdmz6Hbmg85n0ptfT-Zh&sz=w800"
    ]
  },
  {
    "id": "355",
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
    "id": "356",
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
    "id": "357",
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
    "id": "358",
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
    "id": "359",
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
    "id": "360",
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
    "id": "361",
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
    "id": "362",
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
    "id": "363",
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
    "id": "364",
    "title": "2 Storey Terrace House",
    "address": "No. 403, Jalan Nilam 13, Taman Jayamas, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 252000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,800 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Eqz40Q99CDj13ydj-e7DVOHAOI9o_U16&sz=w800"
    ]
  },
  {
    "id": "365",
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
    "id": "366",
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
    "id": "367",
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
    "id": "368",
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
    "id": "369",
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
    "id": "370",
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
    "id": "371",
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
    "id": "372",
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
    "id": "373",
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
    "id": "374",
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
    "id": "375",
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
    "id": "376",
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
    "id": "377",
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
    "id": "378",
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
    "id": "379",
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
    "id": "380",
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
    "id": "381",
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
    "id": "382",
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
    "id": "383",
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
    "id": "384",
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
    "id": "385",
    "title": "2 Storey Terrace House",
    "address": "No. 1505, Jalan Hijayu 3/57, Hijayu 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 390015,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,760 sq.ft",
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
    "id": "386",
    "title": "2 Storey Terrace House",
    "address": "No. 2449, Jalan Tiara Sendayan 7/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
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
    "id": "387",
    "title": "1 Storey Terrace House",
    "address": "No. 146 (PT 2670), Jalan Musytari 10, Taman Musytari, 72200 Batu Kikir, Negeri Sembilan",
    "postcode": "72200",
    "state": "Negeri Sembilan",
    "area": "Batu Kikir",
    "reservePrice": 162000,
    "auctionDate": "22nd Feb 2027 (Mon)",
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
    "id": "388",
    "title": "Terrace House",
    "address": "No. 10/Z, Enclave Z, Perdana Murni Alam, Milenia @ Enstek, Bandar Baru Enstek 71760, Negeri Sembilan",
    "postcode": "71760",
    "state": "Negeri Sembilan",
    "area": "Bandar Baru Enstek",
    "reservePrice": 360000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1is9jHAnSnyXU39cnWSklPdj5Vn4zfNCJ&sz=w800"
    ]
  },
  {
    "id": "389",
    "title": "2 Storey Terrace House",
    "address": "No. 43, Jalan Laman Bakawali C/3, Laman Bakawali, Kota Seriemas, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 400000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,432 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ArWjVwEhxeLZmWj7TDUapJRQMNh3KrfX&sz=w800"
    ]
  },
  {
    "id": "390",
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
    "id": "391",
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
    "id": "392",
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
    "id": "393",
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
    "id": "394",
    "title": "Apartment",
    "address": "Unit No. D-1-3, Block D, PD Tiara Bay Apartments (Tiara Beach Resort), Batu 13, Jalan Pantai, Pasir Panjang, 71250 Port Dickson, Negeri Sembilan",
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
    "id": "395",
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
    "id": "396",
    "title": "2 Storey Terrace House",
    "address": "No. 439, Jalan Hijayu 2/46, Resort Homes, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 427000,
    "auctionDate": "25th Feb 2027 (Thu)",
    "landArea": "1,873 sq.ft",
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
    "id": "397",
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
    "id": "398",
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
    "id": "399",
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
    "id": "400",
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
    "id": "401",
    "title": "2 Storey Terrace House",
    "address": "No. 188, Jalan Springhill 6/3A, Residence 6, Bandar Springhill, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 460000,
    "auctionDate": "16th Mar 2027 (Tue)",
    "landArea": "3,410 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Hdpwgw3kd08q5i02dPq5vtniC7pTHXo-&sz=w800",
      "https://drive.google.com/thumbnail?id=1iX33VkUNNWAgg2Ctl3xhhMEQwWB11bFS&sz=w800"
    ]
  },
  {
    "id": "402",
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
    "id": "403",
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
    "id": "404",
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
    "id": "405",
    "title": "Terrace House",
    "address": "Jalan Tiara Sendayan 2/3, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 465000,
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
    "id": "406",
    "title": "Apartment",
    "address": "Unit No. 714, The Legend Water Chalet Resort, 71000 Port Dickson, Negeri Sembilan",
    "postcode": "71000",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 162000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "602 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1OWIcWu3diSHCv8dtygJTDnylBjYppoJD&sz=w800"
    ]
  },
  {
    "id": "407",
    "title": "2 Storey Terrace House",
    "address": "No. 1246, Jalan Ara Sendayan 5/11, Ara Sendayan, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 657000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "2,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Nom0Qy-H63zOkykopvsYilfaLhU1gEX9&sz=w800",
      "https://drive.google.com/thumbnail?id=1Hs0Vm8hq9vSIoKWOz4DWFTnPNZzO4hrV&sz=w800"
    ]
  },
  {
    "id": "408",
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
    "id": "409",
    "title": "1 Storey Terrace House",
    "address": "Lorong Nusari Bayu 1/1B, Nusari Bayu 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 504000,
    "auctionDate": "18th Mar 2027 (Thu)",
    "landArea": "1,710 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rQeJvRhC0kp-Iry4PlvbqwNoedZLnS0V&sz=w800"
    ]
  },
  {
    "id": "410",
    "title": "Terrace House",
    "address": "Lorong Iringan Bayu 42/9, Precint 8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 400000,
    "auctionDate": "18th Mar 2027 (Thu)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "411",
    "title": "2 Storey Terrace House",
    "address": "No. 1953, Persiaran Bayu Sutera 4, Taman Bayu Sutera (Fasa 4A1), 71960 Port Dickson, Negeri Sembilan",
    "postcode": "71960",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 550000,
    "auctionDate": "25th Mar 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PnWeRa4cMSRnRlyAz9urHCDUqt4ZSl1Y&sz=w800"
    ]
  },
  {
    "id": "412",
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
    "id": "413",
    "title": "2 Storey Terrace House",
    "address": "Jalan Residensi SIGC 5, Residensi SIGC, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 672300,
    "auctionDate": "29th Mar 2027 (Mon)",
    "landArea": "4,068 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1HSrU_3HJhijRDjwEVm_fLwXHSpXlb4_C&sz=w800",
      "https://drive.google.com/thumbnail?id=1tlVQQnwXocFjdj9mGzJqBKXNAxT6Z98r&sz=w800"
    ]
  },
  {
    "id": "414",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tasik Senangin 1C/3, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 369000,
    "auctionDate": "29th Mar 2027 (Mon)",
    "landArea": "1,756 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "415",
    "title": "Terrace House",
    "address": "Jalan Cempaka 22, Taman Cempaka Heights, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 410000,
    "auctionDate": "29th Mar 2027 (Mon)",
    "landArea": "2,115 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1O1AWFu_HmS2EfRSyeZlCA70Qsrml3yHl&sz=w800"
    ]
  },
  {
    "id": "416",
    "title": "2 Storey Terrace House",
    "address": "No. 287, Jalan Forest Heights 2/13, Precint 2, Forest Heights (Arden Hill), 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 400000,
    "auctionDate": "30th Mar 2027 (Tue)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwMz8R3TCLHeMmzPvheurLeolg3VDbyR&sz=w800"
    ]
  },
  {
    "id": "417",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bukit Citra 2/8, Taman Bukit Citra, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 319000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,765 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uwizljoS-YXIUpqAQIHP029Ju_DtxZtb&sz=w800"
    ]
  },
  {
    "id": "418",
    "title": "2 Storey Terrace House",
    "address": "Jalan Hijayu 1/17, Hijayu 1, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 737100,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "4,090 sq.ft",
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
    "id": "419",
    "title": "1 Storey Terrace House",
    "address": "Lorong Widuri Indah 6/4, Taman Widuri Indah, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 225000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,048 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1fLa6Q8WBCdrPA3Kw113aU_iir3F9NhTT&sz=w800"
    ]
  },
  {
    "id": "420",
    "title": "2 Storey Terrace House",
    "address": "No. 31, Jalan Sena 1/8, Taman Sena, Sungai Gadut, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 463500,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "2,208 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nXuwn_C-I0lvxOSuiHmfzzKkaIK4cswS&sz=w800"
    ]
  },
  {
    "id": "421",
    "title": "1 Storey Terrace House",
    "address": "No. 570, Jalan Bukit Mutiara 13, Taman Bukit Mutiara, 70200 Seremban, Negeri Sembilan",
    "postcode": "70200",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 306000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,058 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1e3lm0hjLQQNxKhcIeHFPeDoSLC1sgmzQ&sz=w800"
    ]
  },
  {
    "id": "422",
    "title": "2 Storey Terrace House",
    "address": "No. 276, Jalan Tiara Sendayan 2/4, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 360000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,910 sq.ft",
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
    "id": "423",
    "title": "1 Storey Terrace House",
    "address": "No. 198, Jalan Taman Sri Rompin, Taman Sri Rompin, 73500 Rompin, Negeri Sembilan",
    "postcode": "73500",
    "state": "Negeri Sembilan",
    "area": "Rompin",
    "reservePrice": 120000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,100 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1HkrUHYRE5qVGhTFCT1ORND1f2JD3zd19&sz=w800"
    ]
  },
  {
    "id": "424",
    "title": "2 Storey Terrace House",
    "address": "No. 506, Jalan Hijayu 2/48, Resort Homes, Hijayu 2, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 473850,
    "auctionDate": "31st Mar 2027 (Wed)",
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
    "id": "425",
    "title": "1 Storey Terrace House",
    "address": "PT 7854, Jalan BBN 5/2E, Taman Desa Jasmin, Bandar Baru Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 350000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1EU1ntcrGf08thhBfP5mvatra_PlKUYly&sz=w800"
    ]
  },
  {
    "id": "426",
    "title": "Terrace House",
    "address": "PT. 10603, Jalan BBN 7B/1, Taman Desa Cempaka, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "10603",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 170000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nDp77_y5oLMPP99tuotzyhzkWmanbIw7&sz=w800"
    ]
  },
  {
    "id": "427",
    "title": "1 Storey Terrace House",
    "address": "No. 691, Jalan Iringan Bayu 31, Precint 2, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 350000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1bNqnqXq_7mnG9qQeo1ZlyrXtz5hLCPFG&sz=w800",
      "https://drive.google.com/thumbnail?id=1YRQpJ-xxWr3y_uPDdpt7RH90NqQws_fo&sz=w800"
    ]
  },
  {
    "id": "428",
    "title": "2 Storey Terrace House",
    "address": "No. 47, Jalan Sri Aman 3, Taman Sri Aman, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 360000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,476 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Phd4LQx3WebFpmT1oOt5yprF7vsh02g6&sz=w800"
    ]
  },
  {
    "id": "429",
    "title": "Detached House",
    "address": "Jalan NSH 1, Nilai Spring Heights, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 1700000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "7,926 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1JZKuQCXJcdW2CNJ4WEdomWVSVfs5E4N2&sz=w800"
    ]
  },
  {
    "id": "430",
    "title": "2 Storey Terrace House",
    "address": "Jalan PS 5/4, Taman Pinggiran Senawang, 71450 Seremban, Negeri Sembilan",
    "postcode": "71450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 300000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,502 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=165SU-yOWbOlW6eylOmhnAZWcrJSRCne3&sz=w800"
    ]
  },
  {
    "id": "431",
    "title": "2 Storey Detached House",
    "address": "No. 8, Jalan Markisa 2 (Jalan Markisa 1), Taman Pinggiran Markisa, 71800 Labu, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 648000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "5,920 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=13-zihJhvauKpVjgk3yJ5ZF1r0mIyDche&sz=w800"
    ]
  },
  {
    "id": "432",
    "title": "2 Storey Terrace House",
    "address": "No. 1730, Jalan Tiara Sendayan 5/3, Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 328050,
    "auctionDate": "31st Mar 2027 (Wed)",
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
    "id": "433",
    "title": "2 Storey Terrace House",
    "address": "No. 28, Jalan Tasik Senangin 16/2, Albury 2, Bandar Tasik Senangin, 71750 Lenggeng, Negeri Sembilan",
    "postcode": "71750",
    "state": "Negeri Sembilan",
    "area": "Lenggeng",
    "reservePrice": 378000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,170 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OtMQNgbHvKsmcOcWxoEzErwWqOYE2da_&sz=w800",
      "https://drive.google.com/thumbnail?id=1nhM7zphX0EDYJFO8UzKHHxWvVT-1ie63&sz=w800"
    ]
  },
  {
    "id": "434",
    "title": "Semi Detached House",
    "address": "No. 1/B, Jalan Enclave B, Persada Aman, Bandar Enstek, 71760 Bandar Enstek, Negeri Sembilan",
    "postcode": "71760",
    "state": "Negeri Sembilan",
    "area": "Bandar Enstek",
    "reservePrice": 700000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1NGpqu6A4HW_lQGYXcNtL0L30ifxCmOUg&sz=w800"
    ]
  },
  {
    "id": "435",
    "title": "Apartment",
    "address": "Unit No. E-01-04, Block E, Jalan Sikamat, Taman Seremban Putra, 70400 Seremban, Negeri Sembilan",
    "postcode": "70400",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 170000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1A2uWtU9uZkkyI2OJdIqZsNgDXWJqd_od&sz=w800"
    ]
  },
  {
    "id": "436",
    "title": "Terrace House",
    "address": "No. 426, Jalan Tiara Sendayan 2/6, Taman Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 400000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17ZGHWpOUejCW1EyMRe5lWeuR4Z544bKI&sz=w800"
    ]
  },
  {
    "id": "437",
    "title": "Terrace House",
    "address": "No. 541, Lorong Iringan Bayu 35/8, Taman Iringan Bayu, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 400000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lRoULqyYarb3GJyy8RKPs_Z6L5kBgqj6&sz=w800"
    ]
  },
  {
    "id": "438",
    "title": "Terrace House",
    "address": "PT 8537 (No. 175), Jalan Kasturi 8, Taman Kasturi, 73200 Gemencheh, Negeri Sembilan",
    "postcode": "73200",
    "state": "Negeri Sembilan",
    "area": "Gemencheh",
    "reservePrice": 350000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_xU8NYwoM4Xc7VLrG_9AXGT4DWH2VExU&sz=w800"
    ]
  },
  {
    "id": "439",
    "title": "1 Storey Terrace House",
    "address": "No. 15, Jalan Greenview 19 (on-site Jalan GV 19), Taman Green View, 71250 Pasir Panjang (Port Dickson), Negeri Sembilan",
    "postcode": "71250",
    "state": "Negeri Sembilan",
    "area": "Pasir Panjang (Port Dickson)",
    "reservePrice": 138000,
    "auctionDate": "1st Apr 2027 (Thu)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1-BFj-cVbWipUGpFNTsNRTW6u1xp5F4UA&sz=w800"
    ]
  },
  {
    "id": "440",
    "title": "1 Storey Terrace House",
    "address": "Jalan BIL 1, Taman Bayu Indera Lukut, 71010 Port Dickson, Negeri Sembilan",
    "postcode": "71010",
    "state": "Negeri Sembilan",
    "area": "Port Dickson",
    "reservePrice": 233280,
    "auctionDate": "7th Apr 2027 (Wed)",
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
    "id": "441",
    "title": "2 Storey Terrace House",
    "address": "No. 2236, Jalan Tiara Sendayan 7/7, Tiara Sendayan, 71900 Labu, Negeri Sembilan",
    "postcode": "71900",
    "state": "Negeri Sembilan",
    "area": "Labu",
    "reservePrice": 373000,
    "auctionDate": "7th Apr 2027 (Wed)",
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
    "id": "442",
    "title": "2 Storey Detached House",
    "address": "Jalan Desa Melor Indah 1, Taman Desa Melor Indah, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 685000,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "2,295 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1IRHF3fOgfnPvFvzJvx5zDdrdqiP2aRWe&sz=w800"
    ]
  },
  {
    "id": "443",
    "title": "Terrace House",
    "address": "Jalan NSC 2/5, Taman Nusa Seri Cengal, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 430000,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1aENyYWxoCI24z0B_2aqqVnBPsuEuVlUV&sz=w800"
    ]
  },
  {
    "id": "444",
    "title": "Terrace House",
    "address": "Jalan Megah 12, Taman Megah, 72100 Bahau, Negeri Sembilan",
    "postcode": "72100",
    "state": "Negeri Sembilan",
    "area": "Bahau",
    "reservePrice": 250000,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jzm_zDtj2JiKa6xF1d-QBmZYEtldGVJs&sz=w800"
    ]
  },
  {
    "id": "445",
    "title": "1 Storey Terrace House",
    "address": "No. 219, Jalan Nada Alam 3/1, Taman Nada Alam, 71700 Mantin, Negeri Sembilan",
    "postcode": "71700",
    "state": "Negeri Sembilan",
    "area": "Mantin",
    "reservePrice": 283500,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1nwgiOw4LN5GbZrHtbQjzUNvdfcOFc48H&sz=w800"
    ]
  },
  {
    "id": "446",
    "title": "2 Storey Terrace House",
    "address": "No. 50, Jalan Bukit Senawang 3, Taman Bukit Senawang, 70450 Seremban, Negeri Sembilan",
    "postcode": "70450",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 360000,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "1,259 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ExlJ06NzlrGY48hDueWvBjci9IKTrBN1&sz=w800",
      "https://drive.google.com/thumbnail?id=12nXfbJXTPTE6JDAP_-nLDHnhiMhQJT8y&sz=w800",
      "https://drive.google.com/thumbnail?id=1hLHOMw7_nOzVsvSTRSb8kOPbAufpoGaq&sz=w800"
    ]
  },
  {
    "id": "447",
    "title": "2 Storey Terrace House",
    "address": "No. 139, Jalan Hijayu 3/7, Hijayu 3, 71950 Bandar Sri Sendayan, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Bandar Sri Sendayan",
    "reservePrice": 393660,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "1,765 sq.ft",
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
    "id": "448",
    "title": "2 Storey Terrace House",
    "address": "PT 5229, Jalan BBN 9/1A, Desa Anggerik, Putra Nilai, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 396000,
    "auctionDate": "7th Apr 2027 (Wed)",
    "landArea": "2,142 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ouRv_MO_Lo_kNhPfWEAXG1Dq7mC01WHJ&sz=w800"
    ]
  },
  {
    "id": "449",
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
    "id": "450",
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
    "id": "451",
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
  },
  {
    "id": "452",
    "title": "Apartment",
    "address": "Unit No. C-03A-03A, Jalan Puncak Rasah 1, Taman Puncak Rasah, 70300 Seremban, Negeri Sembilan",
    "postcode": "70300",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 220000,
    "auctionDate": "19th May 2027 (Wed)",
    "landArea": "—",
    "builtUp": "818 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1V8ohH170XOMPHlPWgGNbW_ppwtjjTvLW&sz=w800"
    ]
  },
  {
    "id": "453",
    "title": "Apartment",
    "address": "Unit No. B-1-4, Blok B, Tunas Residensi, Persiaran Nada Bidara 2, Taman Nada Bidara, 71950 Seremban, Negeri Sembilan",
    "postcode": "71950",
    "state": "Negeri Sembilan",
    "area": "Seremban",
    "reservePrice": 290000,
    "auctionDate": "19th May 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,001 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1esBhw4wgp77vAD4dqlxPB78LUenPJots&sz=w800"
    ]
  },
  {
    "id": "454",
    "title": "2 Storey Terrace House",
    "address": "No. 72, Lorong Warisan Villa 1/3, Taman Warisan Villa, 71800 Nilai, Negeri Sembilan",
    "postcode": "71800",
    "state": "Negeri Sembilan",
    "area": "Nilai",
    "reservePrice": 400000,
    "auctionDate": "16th Jun 2027 (Wed)",
    "landArea": "2,320 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PecHXJwxj7oDvtSlEF4DJhYKeHONlMuV&sz=w800"
    ]
  },
  {
    "id": "458",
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
    "id": "459",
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
    "id": "460",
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
    "id": "461",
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
    "id": "462",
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
    "id": "463",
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
    "id": "464",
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
    "id": "465",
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
    "id": "466",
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
    "id": "467",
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
    "id": "468",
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
    "id": "469",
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
    "id": "470",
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
    "id": "471",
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
    "id": "472",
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
    "id": "473",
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
    "id": "474",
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
    "id": "475",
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
    "id": "476",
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
    "id": "477",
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
    "id": "478",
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
    "id": "479",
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
    "id": "480",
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
    "id": "481",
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
    "id": "482",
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
    "id": "483",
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
    "id": "484",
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
    "id": "485",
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
    "id": "486",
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
    "id": "487",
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
    "id": "488",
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
    "id": "489",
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
    "id": "490",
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
    "id": "491",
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
    "id": "492",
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
    "id": "493",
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
    "id": "494",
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
    "id": "495",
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
    "id": "496",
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
    "id": "497",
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
    "id": "498",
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
    "id": "499",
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
    "id": "500",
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
    "id": "501",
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
    "id": "502",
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
    "id": "503",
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
    "id": "504",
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
    "id": "505",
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
    "id": "506",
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
    "id": "507",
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
    "id": "508",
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
    "id": "509",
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
    "id": "510",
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
    "id": "511",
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
    "id": "512",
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
    "id": "513",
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
    "id": "514",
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
    "id": "515",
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
    "id": "516",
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
    "id": "517",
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
    "id": "518",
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
    "id": "519",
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
    "id": "520",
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
    "id": "521",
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
    "id": "522",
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
    "id": "523",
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
    "id": "524",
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
    "id": "525",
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
    "id": "526",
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
    "id": "527",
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
    "id": "528",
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
    "id": "529",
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
    "id": "530",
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
    "id": "531",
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
    "id": "532",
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
    "id": "533",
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
    "id": "534",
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
    "id": "535",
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
    "id": "536",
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
    "id": "537",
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
    "id": "538",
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
    "id": "539",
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
    "id": "540",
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
    "id": "541",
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
    "id": "542",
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
    "id": "543",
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
    "id": "544",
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
    "id": "545",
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
    "id": "546",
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
    "id": "547",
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
    "id": "548",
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
    "id": "549",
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
    "id": "550",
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
    "id": "551",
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
    "id": "552",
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
    "id": "553",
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
    "id": "554",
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
    "id": "555",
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
    "id": "556",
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
    "id": "557",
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
    "id": "558",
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
    "id": "559",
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
    "id": "560",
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
    "id": "561",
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
    "id": "562",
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
    "id": "563",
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
    "id": "564",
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
    "id": "565",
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
    "id": "566",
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
    "id": "567",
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
    "id": "568",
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
    "id": "569",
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
    "id": "570",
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
    "id": "571",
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
    "id": "572",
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
    "id": "573",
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
    "id": "574",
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
    "id": "575",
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
    "id": "576",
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
    "id": "577",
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
    "id": "578",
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
    "id": "579",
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
    "id": "580",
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
    "id": "581",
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
    "id": "582",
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
    "id": "583",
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
    "id": "584",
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
    "id": "585",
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
    "id": "586",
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
    "id": "587",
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
    "id": "588",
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
    "id": "589",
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
    "id": "590",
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
  },
  {
    "id": "591",
    "title": "Service Apartment",
    "address": "Unit No. 23-15, Level 23, Pangsapuri Ambercove Impression City @ Kota Syahbandar, Jalan KSB-Impression 3, 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 247860,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "732 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=13r1pn2EVJG7At5v5QzDbsKH6g6eaRptZ&sz=w800"
    ]
  },
  {
    "id": "592",
    "title": "Town House (Upper Floor)",
    "address": "Unit No. 42A, Jalan LP 14, Taman Limbongan Permai, 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 140000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "742 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_Hk-891tY66zQ6nmtWAvznKXcgiROGbj&sz=w800"
    ]
  },
  {
    "id": "593",
    "title": "[Positioned at the epicentre of Melaka's] Service Apartment [9 min to Dataran Pahlawan Melaka Megamall]",
    "address": "Unit No. A-32-13, 32th Floor, Residensi Mutiara Bali, Kota Syahbandar, 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 200000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "678 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1BaBLxmtdX1vfZJ8t6loBUprlWZCQQmg7&sz=w800"
    ]
  },
  {
    "id": "594",
    "title": "[Positioned at the epicentre of Melaka's] Service Apartment [9 min to Dataran Pahlawan Melaka Megamall]",
    "address": "Unit No. 28-18, 28th Floor, Pangsapuri Ambercove, Impression City @ Kota Syahbandar, Jalan KSB-Impression 3, 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 200000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "710 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=13r1pn2EVJG7At5v5QzDbsKH6g6eaRptZ&sz=w800"
    ]
  },
  {
    "id": "595",
    "title": "2 Storey Terrace House",
    "address": "No. 10, Jalan PR1MA 1/6, Residensi PR1MA A'Famosa 1, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 243000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "1,725 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1CtLBYdG9cvftCLH7XYpDhTBlz_LpuZgp&sz=w800"
    ]
  },
  {
    "id": "596",
    "title": "Apartment",
    "address": "Unit No. JC 7552 (B-T3-21), Pangsapuri Jasin Bestari, Seksyen 3, 77200 Bemban, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Bemban",
    "reservePrice": 113400,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "1,042 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=17Q9nwlWYECbLg5xdD90Dtre8V-tCGCJH&sz=w800"
    ]
  },
  {
    "id": "597",
    "title": "[Positioned at the epicentre of Melaka's] Service Apartment [9 min to Dataran Pahlawan Melaka Megamall]",
    "address": "Unit No. 21-13, Level 21, Pangsapuri Amber Cove, Impression City @ Kota Syahbandar, Jalan KSB-Impression 3, 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 198000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "710 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=13r1pn2EVJG7At5v5QzDbsKH6g6eaRptZ&sz=w800"
    ]
  },
  {
    "id": "598",
    "title": "Service Apartment",
    "address": "Unit No. 11-01, 10th Floor, Laman Kenanga, Blok A, Pangsapuri Kenanga (also known as Kenanga Residences), 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 234000,
    "auctionDate": "28th Dec 2026 (Mon)",
    "landArea": "—",
    "builtUp": "936 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1yqOQjrogv4pz_vpGhDHZkwBbr8IC1x55&sz=w800"
    ]
  },
  {
    "id": "599",
    "title": "2 Storey Terrace House",
    "address": "No. 36, Jalan OZ 17, Taman Ozana Impian, 75450 Hang Tuah Jaya, Bukit Katil, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Bukit Katil",
    "reservePrice": 300000,
    "auctionDate": "7th Jan 2027 (Thu)",
    "landArea": "2,154 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rjXKFVJxtb8GmbBJbF2Rr6tWlAvo91ps&sz=w800"
    ]
  },
  {
    "id": "600",
    "title": "1 Storey Terrace House",
    "address": "No. 14, Jalan Jati 20C, Taman Jati, Batu Berendam, Hang Tuah Jaya, 75350 Melaka Tengah, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Melaka Tengah",
    "reservePrice": 250000,
    "auctionDate": "8th Jan 2027 (Fri)",
    "landArea": "1,432 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1RTXwJ6E3rt36jSBV1gI7GdEd-Y62M01v&sz=w800"
    ]
  },
  {
    "id": "601",
    "title": "2.5 Storey Terrace House",
    "address": "No. 35, Jalan OR 6, Taman Ozana Residen, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 630000,
    "auctionDate": "8th Jan 2027 (Fri)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_cu6I8viB2uSzXRhoA4lM-GtBy5e06cg&sz=w800"
    ]
  },
  {
    "id": "602",
    "title": "2.5 Storey Terrace House",
    "address": "Jalan OR 6, Taman Ozana Residen, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 630000,
    "auctionDate": "8th Jan 2027 (Fri)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_cu6I8viB2uSzXRhoA4lM-GtBy5e06cg&sz=w800"
    ]
  },
  {
    "id": "603",
    "title": "1 Storey Terrace House",
    "address": "No. 8, Jalan Bertam Indah 5, Taman Bertam Indah, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 280000,
    "auctionDate": "8th Jan 2027 (Fri)",
    "landArea": "1,335 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1BR0S51frfrBIF-497QP_wQ84Tg56uWwI&sz=w800"
    ]
  },
  {
    "id": "604",
    "title": "Terrace House",
    "address": "Jalan Manggis 2, Taman Gadong Indah, 75250, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 290000,
    "auctionDate": "8th Jan 2027 (Fri)",
    "landArea": "1,253 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Dj02B9AFHINPEmHGy45BV5NfYanXwhBg&sz=w800"
    ]
  },
  {
    "id": "605",
    "title": "2 Storey Terrace House",
    "address": "Jalan Tasik Permai Utama, Taman Tasik Permai, 77400 Sungai Rambai, Melaka",
    "postcode": "77400",
    "state": "Melaka",
    "area": "Sungai Rambai",
    "reservePrice": 216000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,079 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZySyEJpQmD9XEDvDUaeNHBfvmLanxdlu&sz=w800"
    ]
  },
  {
    "id": "606",
    "title": "Apartment",
    "address": "Block Mawar 3, Jalan Murni 2, Rumah Pangsa Taman Malim Jaya, 75250, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 90000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,054 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=153ft5js9gmz7LVWypouVUwu5kOkBTmiW&sz=w800"
    ]
  },
  {
    "id": "607",
    "title": "1 Storey Terrace House",
    "address": "No. 13, Jalan Anjung Tulip 9, Taman Anjung Gapam, 77200 Ayer Panas, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Ayer Panas",
    "reservePrice": 200000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "899 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uMHgpha0kKjmWJO9aj-NRR1dYEWJI1gV&sz=w800"
    ]
  },
  {
    "id": "608",
    "title": "1 Storey Terrace House",
    "address": "No. 12, Jalan Kompang 4, Taman Bertam Heights, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 220000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "900 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uSSKDcl0o3I057HOyan77UUj35cHO4PS&sz=w800"
    ]
  },
  {
    "id": "609",
    "title": "2 Storey Terrace Shop Office",
    "address": "Nos. GD 164 & 164-1, Jalan Seri Manggis Fasa 2 Utama, Taman Seri Manggis Fasa 2, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 324000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "2,239 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1Qn051wZkYAn4SNSXsHgiJh0-QV4KgMZV&sz=w800"
    ]
  },
  {
    "id": "610",
    "title": "1 Storey Terrace House",
    "address": "Taman Rim Baru, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 180000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,141 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1K-zSNcJYdWw2SrWqa3WknIWuWd_w8aeP&sz=w800"
    ]
  },
  {
    "id": "611",
    "title": "1 Storey Terrace House",
    "address": "Jalan Kompang 4, Taman Bertam Heights, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 220000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "900 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uSSKDcl0o3I057HOyan77UUj35cHO4PS&sz=w800"
    ]
  },
  {
    "id": "612",
    "title": "Terrace House",
    "address": "Jalan Bukit Tambun Perdana 41, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 280000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "613",
    "title": "2 Storey Terrace House",
    "address": "Jalan BB 1/10, Taman Bachang Baru (Riverville), Bachang, 75350 Hang Tuah Jaya, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 430000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1pKLI4o8UUDLfVHPsuKSzxfvseln1tbAe&sz=w800"
    ]
  },
  {
    "id": "614",
    "title": "1 Storey Terrace House",
    "address": "Jalan Anjung Tulip 9, Taman Anjung Gapam, 77200 Ayer Panas, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Ayer Panas",
    "reservePrice": 200000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "899 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uMHgpha0kKjmWJO9aj-NRR1dYEWJI1gV&sz=w800"
    ]
  },
  {
    "id": "615",
    "title": "2 Storey Terrace House",
    "address": "DT 1958, Jalan Bukit Tambun Perdana 41, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 280000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,159 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "616",
    "title": "Apartment",
    "address": "Unit No. B3-05-03, 4th Floor, Pangsapuri PR1MA @ Rumpun Bahagia, 75300, Melaka",
    "postcode": "75300",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 265000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,152 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1uVMUwdM1MM9dNF28aUImH7PRoxBFieL-&sz=w800"
    ]
  },
  {
    "id": "617",
    "title": "Flat",
    "address": "Unit No. A-4-03, Tingkat 4, Block A, Rumah Pangsa Taman Cheng Ria, 75250 Cheng, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Cheng",
    "reservePrice": 70000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "839 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=13Urh-Q_5xzoksUHZY6xoYyP6Cs5pCZA4&sz=w800"
    ]
  },
  {
    "id": "618",
    "title": "2 Storey Terrace House",
    "address": "Jalan MP 7, Taman Merdeka Permai, Batu Berendam 75350, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Batu Berendam",
    "reservePrice": 413400,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "2,480 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PJbv0xUiO8GMNL7osDADQgpqKRZaJFDW&sz=w800"
    ]
  },
  {
    "id": "619",
    "title": "1 Storey Terrace House",
    "address": "No. 142-R, Jalan Laksamana Cheng Ho, 75000, Melaka",
    "postcode": "75000",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 310000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "913 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OKlxnUwuw38X-ktvj5V_Vne5ElE0g-su&sz=w800"
    ]
  },
  {
    "id": "620",
    "title": "2 Storey Terrace House",
    "address": "JB 6127, Jalan Tasik Permai Utama, Taman Tasik Permai, 77400 Sungai Rambai, Melaka",
    "postcode": "77400",
    "state": "Melaka",
    "area": "Sungai Rambai",
    "reservePrice": 216000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,079 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ZySyEJpQmD9XEDvDUaeNHBfvmLanxdlu&sz=w800"
    ]
  },
  {
    "id": "621",
    "title": "1 Storey Terrace House",
    "address": "No. JC 418, Taman Rim Baru, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 180000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,141 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1K-zSNcJYdWw2SrWqa3WknIWuWd_w8aeP&sz=w800"
    ]
  },
  {
    "id": "622",
    "title": "2 Storey Terrace House",
    "address": "No. 44, Jalan BKD 32, Taman Bukit Katil Damai, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 387000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,915 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AZwZz_Ed8j2yG7EIKO7oKh3jeJElawct&sz=w800"
    ]
  },
  {
    "id": "623",
    "title": "2 Storey Terrace House",
    "address": "No. MP 1359, Jalan Melaka Perdana 12, Taman Melaka Perdana, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 180000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,028 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1LKWYcQuMFqStyhNTo4IfmXCK4nYeGvCh&sz=w800"
    ]
  },
  {
    "id": "624",
    "title": "2 Storey Terrace House",
    "address": "No. 53, Jalan PR1MA 16, Residensi PR1MA Pulau Sebang, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 320000,
    "auctionDate": "13th Jan 2027 (Wed)",
    "landArea": "1,432 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Ndd_G4htQI7uz1SpHH6bcJcqJtglCJtm&sz=w800"
    ]
  },
  {
    "id": "625",
    "title": "2 Storey Terrace House",
    "address": "No. 1, Jalan Pahlawan 6A, Taman Pahlawan, Sungai Udang, 76300, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 400000,
    "auctionDate": "15th Jan 2027 (Fri)",
    "landArea": "1,818 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=187pqlybAi1KQ0-IRw8LTE4zPD6ijNYv9&sz=w800"
    ]
  },
  {
    "id": "626",
    "title": "Flat",
    "address": "Unit No. D5-6, Rumah Pangsa Taman Anika, Lorong Pandan, Melaka",
    "postcode": "",
    "state": "Melaka",
    "area": "Lorong Pandan",
    "reservePrice": 75000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "527 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1rgZT3t7nePtje17RXT-Ed2ycVxLReMNm&sz=w800"
    ]
  },
  {
    "id": "627",
    "title": "Terrace House",
    "address": "Jalan Belimbing Harmoni 9, Taman Belimbing Harmoni, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 393000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jkYZrIScAnfSiJIb9b6FUEGqX9uJ0l5E&sz=w800"
    ]
  },
  {
    "id": "628",
    "title": "2 Storey Terrace House",
    "address": "Jalan Angkasa Nuri 23, Taman Angkasa Nuri, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 262400,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,000 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XeHqY0PPI2bI40kkZ2r3odjED9IZVa8S&sz=w800"
    ]
  },
  {
    "id": "629",
    "title": "1 Storey Terrace House",
    "address": "Jalan Tilapia 8, Taman Tiang Dua Bestari, 75460, Melaka",
    "postcode": "75460",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 207000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,199 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17XYBR99uiTgGFGwqjLwDllIek0wMrJz1&sz=w800"
    ]
  },
  {
    "id": "630",
    "title": "2 Storey Terrace House",
    "address": "Jalan KJ 19, Taman Krubong Jaya, 75200 Krubong, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Krubong",
    "reservePrice": 342000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "2,215 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jWamGwaXZ7lIgbW8UNpXb2DBLmRjNTHP&sz=w800"
    ]
  },
  {
    "id": "631",
    "title": "1 Storey Terrace House",
    "address": "Jalan Rembia Perkasa 6, Taman Rembia Perkasa, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 441000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,555 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1gv2HoJGtLjZAYvAI9MbhYgBIUJO8IxFH&sz=w800"
    ]
  },
  {
    "id": "632",
    "title": "2 Storey Terrace House",
    "address": "BB 326, Jalan Belimbing Harmoni 9, Taman Belimbing Harmoni, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 393000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,657 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jkYZrIScAnfSiJIb9b6FUEGqX9uJ0l5E&sz=w800"
    ]
  },
  {
    "id": "633",
    "title": "1 Storey Terrace House",
    "address": "Jalan Selasih, Taman Seri Bayu Fasa 1, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 220000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1-3xv1Xr0jd7001KpkNJ1hhMBXQIljJMJ&sz=w800"
    ]
  },
  {
    "id": "634",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bukit Tambun Perdana 34, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 360855,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "2,357 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "635",
    "title": "2 Storey Terrace House",
    "address": "Jalan SB 2, Taman Seri Bertam, 76450 Tanjong Minyak, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Tanjong Minyak",
    "reservePrice": 298900,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,668 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Gu474BemRsuD5lI8ivveGamnibyS13pf&sz=w800"
    ]
  },
  {
    "id": "636",
    "title": "2 Storey Terrace House",
    "address": "DT 2515, Jalan Bukit Tambun Perdana 34, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 360855,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "2,236 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "637",
    "title": "2 Storey Terrace House",
    "address": "DT 1996, Jalan Angkasa Nuri 23, Taman Angkasa Nuri, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 262400,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,000 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XeHqY0PPI2bI40kkZ2r3odjED9IZVa8S&sz=w800"
    ]
  },
  {
    "id": "638",
    "title": "1 Storey Terrace House",
    "address": "RM 1356, Jalan Rembia Perkasa 6, Taman Rembia Perkasa, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 441000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,555 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1gv2HoJGtLjZAYvAI9MbhYgBIUJO8IxFH&sz=w800"
    ]
  },
  {
    "id": "639",
    "title": "2 Storey Terrace House",
    "address": "No. 7, Jalan SB 2, Taman Seri Bertam, 76450 Tanjong Minyak, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Tanjong Minyak",
    "reservePrice": 298900,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,668 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Gu474BemRsuD5lI8ivveGamnibyS13pf&sz=w800"
    ]
  },
  {
    "id": "640",
    "title": "Flat",
    "address": "Rumah Pangsa Taman Anika, Lorong Pandan, Melaka",
    "postcode": "",
    "state": "Melaka",
    "area": "Lorong Pandan",
    "reservePrice": 75000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "527 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1rgZT3t7nePtje17RXT-Ed2ycVxLReMNm&sz=w800"
    ]
  },
  {
    "id": "641",
    "title": "1 Storey Terrace House",
    "address": "No. 10, Jalan M41, Taman Merdeka, 75350 Hang Tuah Jaya, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 267300,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "2,421 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1OH3PhdwyP14wS9qakLnoSizRrTX6hiiR&sz=w800"
    ]
  },
  {
    "id": "642",
    "title": "2 Storey Terrace House",
    "address": "No. JD 2531, Jalan SJM P2/3, Taman Scientex Jasin Mutiara Fasa 1A2, 77200 Jasin, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 229500,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,173 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1GSh-qEl7lVx-Jg7p4oHczXwrg0baUL_A&sz=w800"
    ]
  },
  {
    "id": "643",
    "title": "1 Storey Terrace House",
    "address": "No. SI 473, Jalan Seruling Jaya 16, Taman Seruling Jaya, 78300 Masjid Tanah, Melaka",
    "postcode": "78300",
    "state": "Melaka",
    "area": "Masjid Tanah",
    "reservePrice": 250000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1PPikL2t8hh93A9gd0tkINFMqUVDDbrDA&sz=w800"
    ]
  },
  {
    "id": "644",
    "title": "2 Storey Bungalow House",
    "address": "No. 161, Jalan Belia 11, Taman Belia Antarabangsa, 75450 Hang Tuah Jaya, Ayer Keroh, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Ayer Keroh",
    "reservePrice": 891000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "10,043 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1vJcIPbK_BzCQJmhVRYeAbRte4rKGZi2x&sz=w800"
    ]
  },
  {
    "id": "645",
    "title": "1 Storey Terrace House",
    "address": "No. 98, Jalan Tilapia 8, Taman Tiang Dua Bestari, 75460, Melaka",
    "postcode": "75460",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 207000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,199 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17XYBR99uiTgGFGwqjLwDllIek0wMrJz1&sz=w800"
    ]
  },
  {
    "id": "646",
    "title": "1 Storey Terrace House",
    "address": "KM 47, Jalan Selasih, Taman Seri Bayu Fasa 1, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 220000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1-3xv1Xr0jd7001KpkNJ1hhMBXQIljJMJ&sz=w800"
    ]
  },
  {
    "id": "647",
    "title": "Terrace House",
    "address": "No. 108, Jalan SB 7, Taman Seri Bertam, 76450, Melaka.",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka.",
    "reservePrice": 260000,
    "auctionDate": "20th Jan 2027 (Wed)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Gu474BemRsuD5lI8ivveGamnibyS13pf&sz=w800"
    ]
  },
  {
    "id": "648",
    "title": "2 Storey Cluster House",
    "address": "KM 97, Jalan Kasa Heights 21, Taman Kasa Heights, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 283500,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,755 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_esJMlbgQ9eimjEgHhjS8AqHIYH_yuUM&sz=w800"
    ]
  },
  {
    "id": "649",
    "title": "2 Storey Terrace House",
    "address": "Jalan BSJ P1/4, Bandar Scientex Jasin Presint 1 (Fasa 1A2), 77300 Merlimau, Melaka",
    "postcode": "77300",
    "state": "Melaka",
    "area": "Merlimau",
    "reservePrice": 279000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,380 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rkQlZ_G3IpPzaGSXnQ6ukkMSxc6ejCx-&sz=w800"
    ]
  },
  {
    "id": "650",
    "title": "1 Storey Semi Detached House",
    "address": "Jalan TP 17A, Taman Terendak Permai, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 337500,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "3,067 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1fEVK3HlCe5s6EbuQWfyMIHcmQmgVX4Jk&sz=w800"
    ]
  },
  {
    "id": "651",
    "title": "1 Storey Cluster House",
    "address": "Jalan Desa Bertam 29, Taman Desa Bertam, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 407700,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,206 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1eUXMVoLWkidcbhg-D4NL1I8bmEeQpmJP&sz=w800"
    ]
  },
  {
    "id": "652",
    "title": "2 Storey Terrace House",
    "address": "No. 9, Jalan Bayan 3A, Taman Bukit Katil, 75450, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 207000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,344 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1v33XS5B37FzxPzrWiYHyjgH5f6hntUn7&sz=w800"
    ]
  },
  {
    "id": "653",
    "title": "1 Storey Terrace House",
    "address": "No. 42, Jalan KJ 49, Taman Krubong Jaya, 75260, Krubong, Melaka",
    "postcode": "75260",
    "state": "Melaka",
    "area": "Krubong",
    "reservePrice": 280000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "790 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jWamGwaXZ7lIgbW8UNpXb2DBLmRjNTHP&sz=w800"
    ]
  },
  {
    "id": "654",
    "title": "2 Storey Terrace House",
    "address": "No. 50, Jalan BKD 51, Taman Bukit Katil Damai 2, Bukit Katil, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 550000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,880 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AZwZz_Ed8j2yG7EIKO7oKh3jeJElawct&sz=w800"
    ]
  },
  {
    "id": "655",
    "title": "1 Storey Terrace House",
    "address": "Jalan SM 3, Taman Seri Manggis, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 131300,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Qn051wZkYAn4SNSXsHgiJh0-QV4KgMZV&sz=w800"
    ]
  },
  {
    "id": "656",
    "title": "Service Apartment",
    "address": "Unit No. T1-36-03, Pinggiran @ Sungai Melaka, 75100, Melaka",
    "postcode": "75100",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 198000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "463 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1KfZ6QyvDreg5JICWgXueGzsf_g-MduAg&sz=w800"
    ]
  },
  {
    "id": "657",
    "title": "2 Storey Terrace House",
    "address": "Jalan Bukit Tambun Perdana 27, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 297000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,324 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "658",
    "title": "3 Storey Shop Office",
    "address": "Jalan Melaka Raya 29, Taman Melaka Raya, 75000, Melaka",
    "postcode": "75000",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 450000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "3,000 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1ylx1bixkdwux6IVSX-Qy4hkiNt1r-0pe&sz=w800"
    ]
  },
  {
    "id": "659",
    "title": "Terrace House",
    "address": "Lorong 1, Jalan TP 7B, Taman Terendak Permai, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 270000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,419 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1fEVK3HlCe5s6EbuQWfyMIHcmQmgVX4Jk&sz=w800"
    ]
  },
  {
    "id": "660",
    "title": "Studio Service Apartment",
    "address": "Unit No. T1-12-12 (Room No. 12.009), The Shore, No. 193, Pinggiran @ Sungai Melaka, Jalan Persisiran Bunga Raya, 75100, Melaka",
    "postcode": "75100",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 197000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "436 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1KfZ6QyvDreg5JICWgXueGzsf_g-MduAg&sz=w800"
    ]
  },
  {
    "id": "661",
    "title": "2 Storey Terrace House",
    "address": "JD 847, Jalan BSJ P1/4, Bandar Scientex Jasin Presint 1 (Fasa 1A2), 77300 Merlimau, Melaka",
    "postcode": "77300",
    "state": "Melaka",
    "area": "Merlimau",
    "reservePrice": 279000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,380 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1rkQlZ_G3IpPzaGSXnQ6ukkMSxc6ejCx-&sz=w800"
    ]
  },
  {
    "id": "662",
    "title": "1 Storey Semi Detached House",
    "address": "No. 54, Jalan TP 17A, Taman Terendak Permai, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 337500,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "3,067 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1fEVK3HlCe5s6EbuQWfyMIHcmQmgVX4Jk&sz=w800"
    ]
  },
  {
    "id": "663",
    "title": "1 Storey Cluster House",
    "address": "No. 51, Jalan Desa Bertam 29, Taman Desa Bertam, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 407700,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,206 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1eUXMVoLWkidcbhg-D4NL1I8bmEeQpmJP&sz=w800"
    ]
  },
  {
    "id": "664",
    "title": "1 Storey Terrace House",
    "address": "GD 78, Jalan SM 3, Taman Seri Manggis, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 131300,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Qn051wZkYAn4SNSXsHgiJh0-QV4KgMZV&sz=w800"
    ]
  },
  {
    "id": "665",
    "title": "1 Storey Terrace House",
    "address": "GD 78, Jalan SM 3, Taman Seri Manggis, Machap Umbo, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 131220,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,300 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Qn051wZkYAn4SNSXsHgiJh0-QV4KgMZV&sz=w800"
    ]
  },
  {
    "id": "666",
    "title": "2 Storey Terrace House",
    "address": "No. 22, Jalan Jasa Merdeka 7, Taman Dato Tamby Chik Karim, 75350 Hang Tuah Jaya, Batu Berendam, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Batu Berendam",
    "reservePrice": 225000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,408 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1zdrVX09-DTM1xWW1nAawTFA2ar-zRWoB&sz=w800"
    ]
  },
  {
    "id": "667",
    "title": "2 Storey Terrace House",
    "address": "DT 984, Jalan Bukit Tambun Perdana 27, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 297000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,324 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "668",
    "title": "3 Storey Shop Office",
    "address": "No. 77 & 77-1 & 77-2, Jalan Melaka Raya 29, Taman Melaka Raya, 75000, Melaka",
    "postcode": "75000",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 450000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "3,000 sq.ft",
    "tenure": "Leasehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1ylx1bixkdwux6IVSX-Qy4hkiNt1r-0pe&sz=w800"
    ]
  },
  {
    "id": "669",
    "title": "1 Storey Terrace House",
    "address": "No. 8, Lorong 1, Jalan TP 7B, Taman Terendak Permai, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 270000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,419 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1fEVK3HlCe5s6EbuQWfyMIHcmQmgVX4Jk&sz=w800"
    ]
  },
  {
    "id": "670",
    "title": "1 Storey Terrace House",
    "address": "No. 7, Jalan Lintang Jaya 1, Taman Bukit Lintang Jaya, 75460, Melaka",
    "postcode": "75460",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 230000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,463 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1iMJcgCekLiK041nBkdCbGpPliX5hmWfT&sz=w800"
    ]
  },
  {
    "id": "671",
    "title": "1 Storey Terrace House",
    "address": "No. JD 169, Jalan BBP 4, Presint 4, Bandar Botani Parkland Presint 4 (Fasa 2A), 77200 Bemban, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Bemban",
    "reservePrice": 198000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,302 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1mGKEdylqKumepyZKKUYQ8mcvNBmLlZCy&sz=w800"
    ]
  },
  {
    "id": "672",
    "title": "2 Storey Terrace House",
    "address": "No. 42, Jalan Harmoni 3, Taman Bukit Tambun Perdana 2, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 162000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "958 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "673",
    "title": "Terrace House",
    "address": "No. 34, Jalan SB 8, Taman Seri Bertam, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 250000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Gu474BemRsuD5lI8ivveGamnibyS13pf&sz=w800"
    ]
  },
  {
    "id": "674",
    "title": "1 Storey Terrace House",
    "address": "No. 24, Jalan TP 8, Taman Terendak Permai, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 330000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,666 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1fEVK3HlCe5s6EbuQWfyMIHcmQmgVX4Jk&sz=w800"
    ]
  },
  {
    "id": "675",
    "title": "Flat",
    "address": "Unit No. 4-16, 4th Floor, Rumah Pangsa Langkawi, Jalan Pantai Emas 8, Taman Pantai Emas, Pekan Klebang, 75200, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 110000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "—",
    "builtUp": "893 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=15q2AZPCrziOVmCbC96BS6xgstW8UH5Lt&sz=w800"
    ]
  },
  {
    "id": "676",
    "title": "1 Storey Detached House",
    "address": "No. 7, Lorong Perkasa 2/1, Taman Bukit Terendak, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 500000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "6,997 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1HlQfnpbpk5tw0Hgd6kICkdtN_RRfIsbb&sz=w800"
    ]
  },
  {
    "id": "677",
    "title": "Terrace House",
    "address": "No. 13, Jalan SB 9, Taman Seri Bertam, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 250000,
    "auctionDate": "27th Jan 2027 (Wed)",
    "landArea": "1,400 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1Gu474BemRsuD5lI8ivveGamnibyS13pf&sz=w800"
    ]
  },
  {
    "id": "678",
    "title": "1 Storey Terrace House",
    "address": "No. JA 1716, Jalan Panglima Pak 6, Taman Panglima Pak II, 77300 Merlimau, , Melaka",
    "postcode": "77300",
    "state": "Melaka",
    "area": "",
    "reservePrice": 150000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "800 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1a0_Bgu9yBJMvyOZnA5Mz4MT5JCzvHX-7&sz=w800"
    ]
  },
  {
    "id": "679",
    "title": "1 Storey Terrace House",
    "address": "Jalan Panglima Pak 6, Taman Panglima Pak II, 77300 Merlimau, , Melaka",
    "postcode": "77300",
    "state": "Melaka",
    "area": "",
    "reservePrice": 150000,
    "auctionDate": "28th Jan 2027 (Thu)",
    "landArea": "800 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1a0_Bgu9yBJMvyOZnA5Mz4MT5JCzvHX-7&sz=w800"
    ]
  },
  {
    "id": "680",
    "title": "1 Storey Terrace House",
    "address": "No. 25, Jalan Impiana Delima 3, Taman Impiana Kesang, Kesang Pajak, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 218700,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "1,680 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DOBb1aRGsOPk7tKFB_n_t5PC5mgr5W0e&sz=w800"
    ]
  },
  {
    "id": "681",
    "title": "2 Storey Bungalow House",
    "address": "No. 194, Jalan Belia 11, Taman Belia Antarabangsa, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 729000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "3,959 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1vJcIPbK_BzCQJmhVRYeAbRte4rKGZi2x&sz=w800"
    ]
  },
  {
    "id": "682",
    "title": "2 Storey Terrace House",
    "address": "No. 10, Jalan KJ 19, Taman Krubong Jaya, 75200 Krubong, Melaka",
    "postcode": "75200",
    "state": "Melaka",
    "area": "Krubong",
    "reservePrice": 342000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "2,215 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1jWamGwaXZ7lIgbW8UNpXb2DBLmRjNTHP&sz=w800"
    ]
  },
  {
    "id": "683",
    "title": "1.5 Storey Semi Detached House",
    "address": "Lot 2076 (PT 463), Lorong Ghafar Baba 2, Kampung Ghafar Baba, 76400 Tanjung Kling, Melaka",
    "postcode": "76400",
    "state": "Melaka",
    "area": "Tanjung Kling",
    "reservePrice": 405000,
    "auctionDate": "3rd Feb 2027 (Wed)",
    "landArea": "6,028 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1QE5WGw3aaHVZXV6knaAxh80U7Ihg9VMB&sz=w800"
    ]
  },
  {
    "id": "684",
    "title": "1 Storey Terrace House",
    "address": "Jalan Tilapia 8, Taman Tiang Dua Bestari, 75460, Melaka",
    "postcode": "75460",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 170100,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "898 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17XYBR99uiTgGFGwqjLwDllIek0wMrJz1&sz=w800"
    ]
  },
  {
    "id": "685",
    "title": "2 Storey Terrace House",
    "address": "Jalan Angkasa Nuri 20, Taman Angkasa Nuri, Durian Tunggal, 76100 Hang Tuah Jaya, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 299700,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XeHqY0PPI2bI40kkZ2r3odjED9IZVa8S&sz=w800"
    ]
  },
  {
    "id": "686",
    "title": "1 Storey Terrace House",
    "address": "Jalan AMJ 2, Taman Ayer Molek, Bukit Lintang, 75460, Melaka",
    "postcode": "75460",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 279000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "2,723 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1kMTKkyaUvPDWv3H7DOrEl_k-bu525vvc&sz=w800"
    ]
  },
  {
    "id": "687",
    "title": "Semi Detached House",
    "address": "Jalan Vista Belimbing 5, Taman Vista Belimbing, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 388000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=12BIAP05FyeTgMXFWP7-fNdVzBlPt1I7z&sz=w800"
    ]
  },
  {
    "id": "688",
    "title": "1.5 Storey Terrace House",
    "address": "No. 104A, Jalan Seri Duta 4, Taman Muzaffar Shah, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 312000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1vnriTywdVlNN3uOpuFDC0XeEJ0kedPf6&sz=w800"
    ]
  },
  {
    "id": "689",
    "title": "1 Storey Terrace House",
    "address": "No. 138, Jalan Tilapia 8, Taman Tiang Dua Bestari, 75460, Melaka",
    "postcode": "75460",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 170100,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "898 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=17XYBR99uiTgGFGwqjLwDllIek0wMrJz1&sz=w800"
    ]
  },
  {
    "id": "690",
    "title": "2 Storey Terrace House",
    "address": "No. 10, Jalan Angkasa Nuri 20, Taman Angkasa Nuri, Durian Tunggal, 76100 Hang Tuah Jaya, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 299700,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,540 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XeHqY0PPI2bI40kkZ2r3odjED9IZVa8S&sz=w800"
    ]
  },
  {
    "id": "691",
    "title": "1 Storey Terrace House",
    "address": "Jalan Seri Indah 2, Taman Seri Indah, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 225000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,429 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XXo7qlyApvSDC1ZqOuHFCJO6lM6gbr43&sz=w800"
    ]
  },
  {
    "id": "692",
    "title": "1 Storey Semi Detached House",
    "address": "No. BB 118, Jalan Vista Belimbing 5, Taman Vista Belimbing, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 388000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,209 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=12BIAP05FyeTgMXFWP7-fNdVzBlPt1I7z&sz=w800"
    ]
  },
  {
    "id": "693",
    "title": "Apartment",
    "address": "Aras 2, Pangsapuri Taman Bachang Baru, Jalan Bachang Baru 1/3, 75350, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 130000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,044 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1pKLI4o8UUDLfVHPsuKSzxfvseln1tbAe&sz=w800"
    ]
  },
  {
    "id": "694",
    "title": "Terrace House",
    "address": "Jalan TMP 2, Taman Melaka Perdana, Hang Tuah Jaya, 75450 Bukit Katil, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Bukit Katil",
    "reservePrice": 450000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,840 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1LKWYcQuMFqStyhNTo4IfmXCK4nYeGvCh&sz=w800"
    ]
  },
  {
    "id": "695",
    "title": "1 Storey Terrace House",
    "address": "Jalan Kemboja JH, Taman Jasin Height, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 198000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1qq7yEu280UAc-291e6enOqZekE66_vka&sz=w800"
    ]
  },
  {
    "id": "696",
    "title": "1 Storey Terrace House",
    "address": "No. 13, Jalan SJ 5 (Jalan Semabok Jaya 5), Taman Semabok Jaya, 75050, Melaka",
    "postcode": "75050",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 250000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,561 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1khh7q3hlGXN78B0K9bxW4ExyjDwVKh1V&sz=w800"
    ]
  },
  {
    "id": "697",
    "title": "Terrace House",
    "address": "Jalan CB 2, Taman Cheng Bestari, 75260, Melaka",
    "postcode": "75260",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 300000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,319 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1CmY38cFNMa_GXzErzTHi-9VLS5NVozsc&sz=w800"
    ]
  },
  {
    "id": "698",
    "title": "1 Storey Terrace House",
    "address": "No. JB 7208, Jalan Kemboja JH, Taman Jasin Height, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 198000,
    "auctionDate": "10th Feb 2027 (Wed)",
    "landArea": "1,399 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1qq7yEu280UAc-291e6enOqZekE66_vka&sz=w800"
    ]
  },
  {
    "id": "699",
    "title": "2 Storey Terrace House",
    "address": "Jalan Idaman 1/D, Taman Kelubi Idaman, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 270000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "1,080 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1HAbK7UOnTwMGIyW16ZjJBywv19VC2sh5&sz=w800"
    ]
  },
  {
    "id": "700",
    "title": "Service Apartment",
    "address": "Unit No. T1-12-15 (Hotel Room T1-12-03), The Shore, Pinggiran @ Sungai Melaka, 75100, Melaka",
    "postcode": "75100",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 229500,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "463 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1KfZ6QyvDreg5JICWgXueGzsf_g-MduAg&sz=w800"
    ]
  },
  {
    "id": "701",
    "title": "Terrace House",
    "address": "Jalan Seri Buana 3, Taman Tangga Batu Perdana, 76400, Melaka",
    "postcode": "76400",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 320000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XXKYA_rba_RfX1HclyxI8S4imRkq0Aax&sz=w800"
    ]
  },
  {
    "id": "702",
    "title": "Apartment",
    "address": "Unit No. A-04-02, Tingkat 4, Block A, Pangsapuri Bukit Beruang Permai, Seksyen 1, Bukit Beruang, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 134865,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "882 sq.ft",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1uyQzpZLt1OIrChkt_Y9m29YYNE-6V25n&sz=w800"
    ]
  },
  {
    "id": "703",
    "title": "1 Storey Shop House",
    "address": "No. 33, Jalan Ujong Pasir, 75050, Melaka",
    "postcode": "75050",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 798000,
    "auctionDate": "17th Feb 2027 (Wed)",
    "landArea": "2,860 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Commercial",
    "images": [
      "https://drive.google.com/thumbnail?id=1aCq97_rTNCjEbt0kmEQI4z0nfcWbnHhJ&sz=w800"
    ]
  },
  {
    "id": "704",
    "title": "1 Storey Semi Detached House",
    "address": "Jalan Seri Terendak 2, Taman Seri Terendak, 76300 Sungai Udang, Melaka",
    "postcode": "76300",
    "state": "Melaka",
    "area": "Sungai Udang",
    "reservePrice": 342000,
    "auctionDate": "18th Feb 2027 (Thu)",
    "landArea": "1,185 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1cxEhcUmOApQgR-8b7F-r0oXBLR5CrB4x&sz=w800"
    ]
  },
  {
    "id": "705",
    "title": "Apartment",
    "address": "Jalan PJ 19, Pangsapuri Pertam Jaya Idaman, 75050, Melaka",
    "postcode": "75050",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 180000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "—",
    "builtUp": "1,001 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1GYbsADDd4DD5ypVLRz7xWCr5hIZuxMU2&sz=w800"
    ]
  },
  {
    "id": "706",
    "title": "1 Storey Terrace House",
    "address": "Jalan Anjung Tulip 6, Taman Anjung Gapam, 77200 Ayer Panas, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Ayer Panas",
    "reservePrice": 180000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "899 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1uMHgpha0kKjmWJO9aj-NRR1dYEWJI1gV&sz=w800"
    ]
  },
  {
    "id": "707",
    "title": "1 Storey Terrace House",
    "address": "Jalan Lesung Batu Impian 5, Taman Lesung Batu Impian, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 240000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,000 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=14Uqft3Zv_5J3HKZ0HvJMXHJ9rDppOLHj&sz=w800"
    ]
  },
  {
    "id": "708",
    "title": "2 Storey Terrace House",
    "address": "No. JC 8815, Jalan Idaman 1, Taman Kelubi Idaman, 77000 Jasin, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Jasin",
    "reservePrice": 194000,
    "auctionDate": "22nd Feb 2027 (Mon)",
    "landArea": "1,776 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1HAbK7UOnTwMGIyW16ZjJBywv19VC2sh5&sz=w800"
    ]
  },
  {
    "id": "709",
    "title": "2 Storey Terrace House",
    "address": "Jalan Buit Tambun Perdana 22, Taman Bukit Tambun Perdana, 76100 Durian Tunggal, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Durian Tunggal",
    "reservePrice": 180000,
    "auctionDate": "24th Feb 2027 (Wed)",
    "landArea": "1,279 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1lIqYyviKugwZxokq9Y4_Ta1PpjKrwtMy&sz=w800"
    ]
  },
  {
    "id": "710",
    "title": "Service Apartment",
    "address": "Unit No. C-08-11, Tingkat 8, Pangsapuri Tun Perak @ Sungai Melaka, Jalan Tun Perak, 75300, Melaka",
    "postcode": "75300",
    "state": "Perak",
    "area": "Melaka",
    "reservePrice": 309100,
    "auctionDate": "24th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "1,087 sq.ft",
    "tenure": "Freehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1kV5TV_oQbJuEvNPnxBbXTwqWXW5iqUxI&sz=w800"
    ]
  },
  {
    "id": "711",
    "title": "Flat",
    "address": "3rd Floor, Block H, Rumah Pangsa Taman Cheng Ria, 75250 Cheng, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Cheng",
    "reservePrice": 73600,
    "auctionDate": "24th Feb 2027 (Wed)",
    "landArea": "—",
    "builtUp": "861 sq.ft",
    "tenure": "Leasehold",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=13Urh-Q_5xzoksUHZY6xoYyP6Cs5pCZA4&sz=w800"
    ]
  },
  {
    "id": "712",
    "title": "1 Storey Terrace House",
    "address": "No. 13, Jalan BKD 21, Taman Bukit Katil Damai 2, 75450 Air Keroh, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Air Keroh",
    "reservePrice": 320000,
    "auctionDate": "26th Feb 2027 (Fri)",
    "landArea": "1,679 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AZwZz_Ed8j2yG7EIKO7oKh3jeJElawct&sz=w800"
    ]
  },
  {
    "id": "713",
    "title": "1 Storey Terrace House",
    "address": "Jalan BR 4, Taman Bukit Rambai, Bukit Rambai, 75250, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 270000,
    "auctionDate": "26th Feb 2027 (Fri)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1b917eUEM_vzHUN1xASXkJisJWhHc_KjE&sz=w800"
    ]
  },
  {
    "id": "714",
    "title": "Terrace House",
    "address": "Jalan TMU 19E, Taman Tanjong Minyak Utama, 75260, Melaka",
    "postcode": "75260",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 300000,
    "auctionDate": "26th Feb 2027 (Fri)",
    "landArea": "1,495 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1xKvsUAKMiSiMs_-YgadKOPBdMXmadZnD&sz=w800"
    ]
  },
  {
    "id": "715",
    "title": "2 Storey Terrace House",
    "address": "No. J 9645, Jalan Megah 1, Taman Megah, 77200 Bemban, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Bemban",
    "reservePrice": 324000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "1,996 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1hjKFWBEpAL6VBEdqejskC00pYVXAA5Ri&sz=w800"
    ]
  },
  {
    "id": "716",
    "title": "Apartment",
    "address": "Jalan Angsa Mas 6, Taman Angsa Mas, Gangsa, Durian Tunggal, 76100 Hang Tuah Jaya, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 135000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "—",
    "builtUp": "—",
    "tenure": "—",
    "type": "Condo/Apartment",
    "images": [
      "https://drive.google.com/thumbnail?id=1LNF-LteDyj1RyIUY46OyKgVK4Km3q5as&sz=w800"
    ]
  },
  {
    "id": "717",
    "title": "2 Storey Terrace House",
    "address": "Jalan BB 18, Taman Bachang Baru, 75350, Melaka",
    "postcode": "75350",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 400000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "1,822 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1pKLI4o8UUDLfVHPsuKSzxfvseln1tbAe&sz=w800"
    ]
  },
  {
    "id": "718",
    "title": "2 Storey Terrace House",
    "address": "No. 31, Jalan TAKH 14, Taman Ayer Keroh Heights 1, Ayer Keroh, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 513000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "2,831 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1UjB0sgj0U1Er3ghd66YloNBXMg_aeD7r&sz=w800"
    ]
  },
  {
    "id": "719",
    "title": "2 Storey Semi Detached House",
    "address": "No. 41, Jalan Desa Bertam 20, Taman Desa Bertam, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 513000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "3,324 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1eUXMVoLWkidcbhg-D4NL1I8bmEeQpmJP&sz=w800"
    ]
  },
  {
    "id": "720",
    "title": "1 Storey Terrace House",
    "address": "Lorong 1, Jalan M2, Taman Merak, Bukit Baru, 75150 Hang Tuah Jaya, Melaka",
    "postcode": "75150",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 420000,
    "auctionDate": "1st Mar 2027 (Mon)",
    "landArea": "1,116 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1CVAmAqZ6_ys30ys8zfGmHDMo9XMyayyp&sz=w800"
    ]
  },
  {
    "id": "721",
    "title": "2 Storey Terrace House",
    "address": "No. 12, Jalan C.P 1/36, Taman Cheng Perdana, 75250, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 350000,
    "auctionDate": "2nd Mar 2027 (Tue)",
    "landArea": "1,378 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ekLfY1h1IVQxGy859i5wa9SnkjGjaLiV&sz=w800"
    ]
  },
  {
    "id": "722",
    "title": "2 Storey Cluster House",
    "address": "Jalan Kasa Heights 21, Taman Kasa Heights, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 378000,
    "auctionDate": "4th Mar 2027 (Thu)",
    "landArea": "1,371 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1_esJMlbgQ9eimjEgHhjS8AqHIYH_yuUM&sz=w800"
    ]
  },
  {
    "id": "723",
    "title": "1 Storey Terrace House",
    "address": "Jalan BKD 44, Taman Bukit Katil Damai, Bukit Katil, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 380000,
    "auctionDate": "16th Mar 2027 (Tue)",
    "landArea": "1,270 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AZwZz_Ed8j2yG7EIKO7oKh3jeJElawct&sz=w800"
    ]
  },
  {
    "id": "724",
    "title": "2 Storey Terrace House",
    "address": "Jalan BBP 8, Presint 1, Bandar Botani Parkland Presint 1 (Fasa 1B), 77200 Bemban, Melaka",
    "postcode": "77200",
    "state": "Melaka",
    "area": "Bemban",
    "reservePrice": 335400,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,950 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1mGKEdylqKumepyZKKUYQ8mcvNBmLlZCy&sz=w800"
    ]
  },
  {
    "id": "725",
    "title": "2 Storey Terrace House",
    "address": "Jalan BKD 47, Taman Bukit Katil Damai, Bukit Katil, 75450 Hang Tuah Jaya, Melaka",
    "postcode": "75450",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 568000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,987 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1AZwZz_Ed8j2yG7EIKO7oKh3jeJElawct&sz=w800"
    ]
  },
  {
    "id": "726",
    "title": "1 Storey Terrace House",
    "address": "Jalan PE 2, Taman Paya Emas, 76450, Melaka",
    "postcode": "76450",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 234000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,109 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1UI9KXNbXiLp4oeN1QrEh3q9ErBjbxnFd&sz=w800"
    ]
  },
  {
    "id": "727",
    "title": "2 Storey Terrace House",
    "address": "No. 15, Jalan Angkasa Nuri 20, Taman Angkasa Nuri, Durian Tunggal, 76100 Hang Tuah Jaya, Melaka",
    "postcode": "76100",
    "state": "Melaka",
    "area": "Hang Tuah Jaya",
    "reservePrice": 400000,
    "auctionDate": "17th Mar 2027 (Wed)",
    "landArea": "1,539 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1XeHqY0PPI2bI40kkZ2r3odjED9IZVa8S&sz=w800"
    ]
  },
  {
    "id": "728",
    "title": "Agricultural Land erected with 2 Storey Detached House",
    "address": "Premises No. JB 4850, Jalan Melaka-Muar, Kampung Sebatu, 77400 Sungai Rambai, Melaka",
    "postcode": "77400",
    "state": "Melaka",
    "area": "Sungai Rambai",
    "reservePrice": 1000000,
    "auctionDate": "18th Mar 2027 (Thu)",
    "landArea": "6,265 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Land",
    "images": [
      "https://drive.google.com/thumbnail?id=1z_Ff5hml4zEU4DygnZGKNPT991BrOe6A&sz=w800"
    ]
  },
  {
    "id": "729",
    "title": "1.5 Storey Cluster Semi Detached House",
    "address": "No. 44, Jalan RU 13, Taman Rambai Utama, 75250, Melaka",
    "postcode": "75250",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 236196,
    "auctionDate": "18th Mar 2027 (Thu)",
    "landArea": "1,931 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1UYmluA9RuLwbtluHbGEV0ZYh6VB_wRyY&sz=w800"
    ]
  },
  {
    "id": "730",
    "title": "Terrace House",
    "address": "Jalan Impiana Delima 4, Taman Impiana Kesang, Ayer Panas, Hang Tuah Jaya, 77000, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 270000,
    "auctionDate": "18th Mar 2027 (Thu)",
    "landArea": "1,560 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1DOBb1aRGsOPk7tKFB_n_t5PC5mgr5W0e&sz=w800"
    ]
  },
  {
    "id": "731",
    "title": "1 Storey Terrace House",
    "address": "Jalan Rembia Perkasa 16, Taman Rembia Perkasa, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 300000,
    "auctionDate": "23rd Mar 2027 (Tue)",
    "landArea": "1,560 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1gv2HoJGtLjZAYvAI9MbhYgBIUJO8IxFH&sz=w800"
    ]
  },
  {
    "id": "732",
    "title": "Terrace House",
    "address": "Jalan TMJ 2, Taman Mekar Jaya, Jasin, 77000, Melaka",
    "postcode": "77000",
    "state": "Melaka",
    "area": "Melaka",
    "reservePrice": 280000,
    "auctionDate": "23rd Mar 2027 (Tue)",
    "landArea": "1,227 sq.ft",
    "builtUp": "—",
    "tenure": "Freehold",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1oziixBlaDMaUyhZkM431luMEkILkgOwn&sz=w800"
    ]
  },
  {
    "id": "733",
    "title": "1 Storey Terrace House",
    "address": "KS 919, Jalan Kuala Permai 11, Taman Kuala Permai, 78200, Kuala Sungai Baru, Melaka",
    "postcode": "78200",
    "state": "Melaka",
    "area": "Kuala Sungai Baru",
    "reservePrice": 120000,
    "auctionDate": "26th Mar 2027 (Fri)",
    "landArea": "800 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=1ea2CmB4hmFxAsHcCdMXw8j5zQmPP6mej&sz=w800"
    ]
  },
  {
    "id": "734",
    "title": "1 Storey Detached House",
    "address": "Jalan Dang Anum 2, A'Famosa Golf Resort, Jalan Kemus, Simpang Empat, 78000 Alor Gajah, Melaka",
    "postcode": "78000",
    "state": "Melaka",
    "area": "Alor Gajah",
    "reservePrice": 324000,
    "auctionDate": "31st Mar 2027 (Wed)",
    "landArea": "1,591 sq.ft",
    "builtUp": "—",
    "tenure": "Leasehold",
    "type": "Semi-D/Bungalow",
    "images": [
      "https://drive.google.com/thumbnail?id=1qAJbc6MB17YSYs_61St6mO9y80vyVxIq&sz=w800"
    ]
  },
  {
    "id": "735",
    "title": "1 Storey Terrace House",
    "address": "JB 3088, Jalan MU 5, Taman Merlimau Utara, 77300, Merlimau, Melaka",
    "postcode": "77300",
    "state": "Melaka",
    "area": "Merlimau",
    "reservePrice": 150000,
    "auctionDate": "1st Apr 2027 (Thu)",
    "landArea": "706 sq.ft",
    "builtUp": "—",
    "tenure": "—",
    "type": "Terrace",
    "images": [
      "https://drive.google.com/thumbnail?id=18CLzrLQM_OZ1EHqP7ASgHGVQntQ4u5pq&sz=w800"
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
