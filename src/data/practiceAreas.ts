export type PracticeArea = {
  slug: string;
  icon: string;
  title: string;
  titleEn: string;
  description: string;
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "corporate-commercial",
    icon: "lucide:building-2",
    title: "Hukum Korporasi & Bisnis",
    titleEn: "Corporate & Commercial Law",
    description:
      "Pendampingan hukum menyeluruh untuk pendirian badan usaha, kontrak komersial, merger & akuisisi, hingga tata kelola perusahaan yang sesuai regulasi terkini.",
  },
  {
    slug: "dispute-litigation",
    icon: "lucide:scale",
    title: "Penyelesaian Sengketa & Litigasi",
    titleEn: "Dispute Resolution & Litigation",
    description:
      "Representasi strategis dalam sengketa perdata maupun pidana, negosiasi, mediasi, arbitrase, hingga proses litigasi di seluruh tingkat pengadilan.",
  },
  {
    slug: "intellectual-property",
    icon: "lucide:lightbulb",
    title: "Hak Kekayaan Intelektual",
    titleEn: "Intellectual Property",
    description:
      "Perlindungan dan penegakan hak atas merek, paten, hak cipta, serta rahasia dagang untuk menjaga nilai aset intelektual bisnis Anda.",
  },
  {
    slug: "employment-labor",
    icon: "lucide:briefcase",
    title: "Hukum Ketenagakerjaan",
    titleEn: "Employment & Labor Law",
    description:
      "Konsultasi dan pendampingan hubungan industrial, penyusunan perjanjian kerja, hingga penyelesaian perselisihan ketenagakerjaan secara adil dan strategis.",
  },
];
