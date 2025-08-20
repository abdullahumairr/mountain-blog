// src/data/blogData.js
import mtGede1 from "../assets/Images/mt-gede-1.png";
import mtGede from "../assets/Images/mt-gede.png";
import mtKerinci1 from "../assets/Images/mt-kerinci-1.png";
import mtKerinci from "../assets/Images/mt-kerinci.png";
import mtMerbabu1 from "../assets/Images/mt-merbabu-1.png";
import mtMerbabu from "../assets/Images/mt-merbabu.png";
import mtRinjani1 from "../assets/Images/mt-rinjani-1.png";
import mtRinjani from "../assets/Images/mt-rinjani.png";
import mtSlamet1 from "../assets/Images/mt-slamet-1.png";
import mtSlamet from "../assets/Images/mt-slamet.png";

export const blogPosts = [
  {
    id: 1,
    title: "Pendakian Menantang di Puncak Gunung Gede",
    desc: "Nikmati pengalaman mendaki Gunung Gede dengan jalur yang menantang dan pemandangan yang spektakuler. Persiapkan diri untuk petualangan yang tak terlupakan di salah satu gunung tertinggi di Jawa Barat.",
    tag: "MT.GEDE",
    coverImage: mtGede1,
  },
  {
    id: 2,
    title: "Sunrise Magical di Puncak Merbabu",
    desc: "Saksikan keajaiban matahari terbit dari ketinggian 3.145 mdpl di Gunung Merbabu. Pengalaman camping di savana yang luas akan memberikan kenangan indah yang tak terlupakan.",
    tag: "MT.MERBABU",
    coverImage: mtMerbabu1,
  },
  {
    id: 3,
    title: "Eksplorasi Danau Segara Anak Rinjani",
    desc: "Jelajahi keindahan Danau Segara Anak yang tersembunyi di kaldera Gunung Rinjani. Air biru jernih dan pemandangan spektakuler menanti para pendaki yang berani menantang ketinggian.",
    tag: "MT.RINJANI",
    coverImage: mtRinjani1,
  },
  {
    id: 4,
    title: "Gunung Kerinci: Atap Sumatera",
    desc: "Taklukkan puncak tertinggi di Sumatera dengan ketinggian 3.805 mdpl. Gunung Kerinci menawarkan tantangan yang sempurna bagi pendaki berpengalaman dengan flora dan fauna yang unik.",
    tag: "MT.KERINCI",
    coverImage: mtKerinci1,
  },
  {
    id: 5,
    title: "Petualangan Seru di Gunung Slamet",
    desc: "Rasakan sensasi mendaki gunung berapi aktif tertinggi di Jawa Tengah. Gunung Slamet dengan ketinggian 3.428 mdpl menawarkan pemandangan kawah yang menakjubkan dan jalur pendakian yang menantang.",
    tag: "MT.SLAMET",
    coverImage: mtSlamet1,
  },
  {
    id: 6,
    title: "Tips Mendaki Aman di Musim Hujan",
    desc: "Pelajari tips dan trik mendaki gunung dengan aman selama musim hujan. Persiapan yang tepat dan peralatan yang sesuai akan membuat petualangan Anda tetap menyenangkan dan aman.",
    tag: "MT.GEDE",
    coverImage: mtGede,
  },
  {
    id: 7,
    title: "Flora dan Fauna Unik Gunung Merbabu",
    desc: "Temukan keanekaragaman hayati yang luar biasa di Gunung Merbabu. Dari edelweis hingga berbagai spesies burung langka, gunung ini adalah surga bagi para pecinta alam.",
    tag: "MT.MERBABU",
    coverImage: mtMerbabu,
  },
  {
    id: 8,
    title: "Legenda Gunung Rinjani dalam Budaya Sasak",
    desc: "Jelajahi cerita dan legenda Gunung Rinjani dalam budaya masyarakat Sasak. Gunung suci ini memiliki nilai spiritual yang tinggi dan menjadi bagian penting dari tradisi lokal.",
    tag: "MT.RINJANI",
    coverImage: mtRinjani,
  },
  {
    id: 9,
    title: "Persiapan Fisik untuk Mendaki Kerinci",
    desc: "Panduan lengkap persiapan fisik dan mental untuk menaklukkan puncak tertinggi Sumatera. Latihan yang tepat akan membantu Anda menikmati pendakian dengan maksimal.",
    tag: "MT.KERINCI",
    coverImage: mtKerinci,
  },
  {
    id: 10,
    title: "Jalur Pendakian Terpopuler Gunung Slamet",
    desc: "Eksplorasi berbagai jalur pendakian Gunung Slamet mulai dari yang mudah hingga yang menantang. Setiap jalur menawarkan pengalaman dan pemandangan yang berbeda.",
    tag: "MT.SLAMET",
    coverImage: mtSlamet,
  },
];

// Mock API service untuk simulasi loading
export const mockApiService = {
  getPosts: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            data: blogPosts.map((post) => ({
              id: post.id,
              attributes: {
                title: post.title,
                description: post.desc,
                tag: post.tag,
                coverImage: {
                  data: {
                    attributes: {
                      url: post.coverImage,
                    },
                  },
                },
              },
            })),
          },
        });
      }, 1000);
    });
  },
};
