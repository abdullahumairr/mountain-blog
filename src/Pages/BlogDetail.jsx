import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
// import GlobalApi from "../services/GlobalApi";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaTag,
  FaShare,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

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

function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    if (id) {
      getPostDetail();
    }
  }, [id]);

  const getPostDetail = () => {
    setLoading(true);

    // Simulate loading
    setTimeout(() => {
      const foundPost = mockBlogPosts.find((p) => p.id.toString() === id);
      setPost(foundPost);

      // Get related posts (exclude current post)
      const related = mockBlogPosts
        .filter((p) => p.id.toString() !== id)
        .slice(0, 3);
      setRelatedPosts(related);

      setLoading(false);
    }, 800);

    // Uncomment this when your API is ready:
    /*
    GlobalApi.getPost
      .then((resp) => {
        const posts = resp.data.data.map((item) => ({
          id: item.id,
          title: item.attributes.title,
          desc: item.attributes.description,
          tag: item.attributes.tag,
          coverImage: item.attributes.coverImage.data.attributes.url,
        }));
        
        const foundPost = posts.find(p => p.id.toString() === id);
        setPost(foundPost);
        
        const related = posts
          .filter(p => p.id.toString() !== id)
          .slice(0, 3);
        setRelatedPosts(related);
        
        setLoading(false);
      })
      .catch(() => {
        // Fallback to mock data
        const foundPost = mockBlogPosts.find(p => p.id.toString() === id);
        setPost(foundPost);
        
        const related = mockBlogPosts
          .filter(p => p.id.toString() !== id)
          .slice(0, 3);
        setRelatedPosts(related);
        
        setLoading(false);
      });
    */
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Memuat artikel...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm">
          <div className="px-6 md:px-80 py-4">
            <Header />
          </div>
        </div>
        <div className="px-6 md:px-80 py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Artikel Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-8">
            Artikel yang Anda cari tidak tersedia.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="px-6 md:px-80 py-4">
          <Header />
        </div>
      </div>

      {/* Back Button */}
      <div className="px-6 md:px-80 py-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-red-500 hover:text-red-600 font-medium transition-colors duration-200"
        >
          <FaArrowLeft className="mr-2" />
          Kembali ke Beranda
        </button>
      </div>

      {/* Main Content */}
      <article className="px-6 md:px-80">
        {/* Hero Image */}
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
            <div className="p-6 md:p-8 text-white">
              <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4 inline-block">
                {post.tag}
              </span>
              <h1 className="text-2xl md:text-4xl font-bold leading-tight">
                {post.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Post Meta */}
        <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600 bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center">
            <FaCalendarAlt className="mr-2 text-red-500" />
            <span>20 Agustus 2024</span>
          </div>
          <div className="flex items-center">
            <FaTag className="mr-2 text-red-500" />
            <span>{post.tag}</span>
          </div>
          <div className="flex items-center">
            <FaClock className="mr-2 text-red-500" />
            <span>5 menit baca</span>
          </div>
          <button className="flex items-center text-red-500 hover:text-red-600 transition-colors duration-200 ml-auto">
            <FaShare className="mr-2" />
            <span>Bagikan</span>
          </button>
        </div>

        {/* Post Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-12">
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
              {post.desc}
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4 mt-8">
              Persiapan Mendaki
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Mendaki gunung memerlukan persiapan yang matang, baik fisik maupun
              mental. Pastikan kondisi tubuh dalam keadaan prima dan bawa
              peralatan yang lengkap. Cuaca di pegunungan bisa berubah dengan
              cepat, jadi selalu siapkan pakaian hangat dan jas hujan.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Rute pendakian yang Anda pilih akan menentukan tingkat kesulitan
              dan durasi perjalanan. Setiap jalur memiliki karakteristik
              tersendiri dengan pemandangan yang berbeda-beda. Pastikan untuk
              mempelajari peta jalur dan titik-titik penting sebelum memulai
              pendakian.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4 mt-8">
              Tips Keselamatan
            </h3>
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
              <p className="text-red-800 font-medium">
                ⚠️ Penting untuk Diingat:
              </p>
              <ul className="text-red-700 mt-2 space-y-1">
                <li>
                  • Selalu beritahu rencana pendakian kepada keluarga atau teman
                </li>
                <li>• Bawa komunikasi darurat (radio/satelit phone)</li>
                <li>• Ikuti jalur yang sudah ditentukan</li>
                <li>• Jaga kebersihan alam dengan tidak meninggalkan sampah</li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Pengalaman mendaki gunung akan memberikan pelajaran berharga
              tentang kebersamaan, ketekunan, dan penghargaan terhadap alam.
              Setiap langkah menuju puncak adalah sebuah pencapaian yang patut
              dihargai.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4 mt-8">
              Waktu Terbaik Mendaki
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Musim kemarau (April-September) umumnya adalah waktu terbaik untuk
              mendaki karena cuaca lebih stabil dan jalur tidak licin. Namun,
              setiap gunung memiliki karakteristik cuaca yang berbeda, jadi
              pastikan untuk mengecek prakiraan cuaca sebelum berangkat.
            </p>

            <div className="bg-blue-50 rounded-lg p-6 mt-8">
              <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                <FaMapMarkerAlt className="mr-2" />
                Informasi Lokasi
              </h4>
              <p className="text-blue-700">
                Untuk informasi lebih lanjut tentang{" "}
                {post.tag.replace("MT.", "Gunung ")}, hubungi pos pendakian
                setempat atau guide lokal yang berpengalaman. Mereka dapat
                memberikan update kondisi terkini jalur dan cuaca.
              </p>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Artikel Terkait
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <div
                  key={relatedPost.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => navigate(`/blog-detail/${relatedPost.id}`)}
                >
                  <div className="relative h-48 overflow-hidden rounded-t-xl">
                    <img
                      src={relatedPost.coverImage}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-red-500 text-xs font-medium">
                      {relatedPost.tag}
                    </span>
                    <h3 className="font-bold text-gray-800 mt-2 mb-2 line-clamp-2 group-hover:text-red-500 transition-colors duration-200">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedPost.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
    </div>
  );
}

export default BlogDetail;
