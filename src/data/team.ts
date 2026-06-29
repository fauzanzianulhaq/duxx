export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  specialization: string;
  photoSeed: string;
  bio: string;
};

export const team: TeamMember[] = [
  {
    slug: "pandu-dharmawan",
    name: "Pandu Dharmawan, S.H., LL.M.",
    role: "Managing Partner",
    specialization: "Spesialis Hukum Korporasi",
    photoSeed: "pandu-dharmawan",
    bio:
      "Memimpin praktik hukum korporasi dan transaksi bisnis dengan pengalaman menangani restrukturisasi, merger & akuisisi, serta penyusunan tata kelola perusahaan bagi klien domestik dan multinasional.",
  },
  {
    slug: "husni-mubarok",
    name: "Husni Mubarok, S.H., M.H.",
    role: "Partner",
    specialization: "Spesialis Litigasi & Hukum Perdata",
    photoSeed: "husni-mubarok",
    bio:
      "Mengawal proses litigasi dan penyelesaian sengketa perdata dengan pendekatan strategis, mewakili klien dalam negosiasi, mediasi, hingga persidangan di berbagai tingkat pengadilan.",
  },
];
