import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { blogPosts } from "../../data/blog-posts";
import pondusLogo from "../../imports/PONDUS_SOBRE.svg";

const setMetaTag = (attr: "name" | "property", value: string, content: string) => {
  let element = document.querySelector(`meta[${attr}='${value}']`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, value);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const formatDate = (dateString: string) => {
  return new Date(dateString)
    .toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
};

export function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Blog Pondus`;
      setMetaTag("name", "description", post.excerpt);
      setMetaTag("property", "og:title", post.title);
      setMetaTag("property", "og:description", post.excerpt);
      setMetaTag("property", "og:type", "article");
      setMetaTag("property", "og:url", `${window.location.origin}/blog/${post.slug}`);
      setMetaTag("property", "og:image", `${window.location.origin}${pondusLogo}`);
    } else {
      document.title = "Post não encontrado | Blog Pondus";
      setMetaTag("name", "description", "O artigo solicitado não foi encontrado.");
    }
  }, [post]);

  if (!post) {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#f5a623] mb-4">Blog</p>
          <h1 className="text-4xl md:text-5xl text-[#1a3a5c] font-bold mb-6">Artigo não encontrado</h1>
          <p className="text-lg text-gray-600 mb-10">
            O artigo que você está procurando não existe ou foi removido.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#1a3a5c] text-[#1a3a5c] rounded-xl hover:bg-[#1a3a5c] hover:text-white transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar ao blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#f5a623] mb-4">Blog</p>
          <h1 className="text-4xl md:text-5xl text-[#1a3a5c] font-bold leading-tight">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-col items-center gap-4 text-sm text-gray-500 sm:flex-row sm:justify-center">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {formatDate(post.publishDate)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4" /> {post.readTime}
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl shadow-2xl mb-12 bg-white flex items-center justify-center">
          <img src={pondusLogo} alt="Pondus logo" className="max-h-[420px] w-auto object-contain p-8" />
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index} className="text-base md:text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#1a3a5c] text-[#1a3a5c] rounded-xl hover:bg-[#1a3a5c] hover:text-white transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar ao blog
          </Link>
        </div>
      </div>
    </section>
  );
}
