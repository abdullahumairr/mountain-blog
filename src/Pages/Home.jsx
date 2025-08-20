import React, { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import Search from "../components/Search.jsx";
import IntroPost from "../components/IntroPost.jsx";
import Blogs from "../components/Blogs.jsx";
import Footer from "../components/Footer.jsx";
// import GlobalApi from "../services/GlobalApi";

// Import gambar lokal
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

// Mock data dengan gambar lokal
const mockBlogPosts = [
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

function Home() {
  const [posts, setPosts] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts();
  }, []);

  const getPosts = () => {
    setLoading(true);

    // Simulate loading time
    setTimeout(() => {
      setPosts(mockBlogPosts);
      setLoading(false);
    }, 1000);

    // Uncomment this when your API is ready:
    /*
    GlobalApi.getPost
      .then((resp) => {
        const result = resp.data.data.map((item) => ({
          id: item.id,
          title: item.attributes.title,
          desc: item.attributes.description,
          tag: item.attributes.tag,
          coverImage: item.attributes.coverImage.data.attributes.url,
        }));
        setPosts(result);
        setLoading(false);
      })
      .catch(() => {
        // Fallback to mock data if API fails
        setPosts(mockBlogPosts);
        setLoading(false);
      });
    */
  };

  const handleTagSelect = (tag) => {
    setSelectedTag(tag);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Memuat artikel gunung...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="px-6 md:px-80 py-4">
          <Header />
        </div>
      </div>

      <Search selectedTag={handleTagSelect} />

      {posts.length > 0 ? (
        <IntroPost post={posts[0]} />
      ) : (
        <div className="px-6 md:px-80 py-20 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Belum Ada Artikel
          </h2>
          <p className="text-gray-600">
            Artikel petualangan gunung akan segera hadir!
          </p>
        </div>
      )}

      <Blogs posts={posts} selectedTag={selectedTag} />
      <Footer />
    </div>
  );
}

export default Home;
