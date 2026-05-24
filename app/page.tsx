export default function MSMEBlogLandingPage() {
  const blogs = [
    {
      id: 1,
      title: 'How MSMEs Can Build Strong Brands Online',
      category: 'Develepoment',
      author: 'Inba ',
      description:
        'Learn how small businesses can create a strong digital presence using modern branding strategies.',
      image:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      title: 'Top Ecommerce Strategies for Local MSMEs',
      category: 'Business',
      author: 'Ayesh ',
      description:
        'Discover practical ecommerce methods for scaling local MSME businesses online.',
      image:
        'https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'Why SEO Matters for MSME Growth',
      category: 'Architect',
      author: 'Kappal',
      description:
        'SEO can dramatically increase visibility for MSME brands. Here is how to start.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <HeroSection />
      <CategorySection />
      <BlogSection blogs={blogs} />
      <CreateBlogSection />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            MSME<span className="text-emerald-500">Blog</span>
          </h1>
        </div>

        <nav className="hidden gap-8 md:flex">
          <a className="text-sm font-medium hover:text-emerald-500" href="#">
            Home
          </a>
          <a className="text-sm font-medium hover:text-emerald-500" href="#blogs">
            Blogs
          </a>
          <a className="text-sm font-medium hover:text-emerald-500" href="#categories">
            Categories
          </a>
          <a className="text-sm font-medium hover:text-emerald-500" href="#create">
            Create Blog
          </a>
        </nav>

        <button className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-600">
          Dashboard
        </button>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-10 top-10 h-40 w-40 rounded-3xl bg-blue-100" />
        <div className="absolute right-20 top-24 h-52 w-52 rounded-3xl bg-emerald-100" />
        <div className="absolute bottom-10 left-1/3 h-32 w-32 rounded-3xl bg-purple-100" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-sm font-medium text-emerald-600">
            Headless CMS Platform for MSMEs
          </p>

          <h2 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight lg:text-6xl">
            Find the brands
            <span className="block text-emerald-500">that matter to you</span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Scroll through categories and discover verified MSME brands,
            insightful blogs, startup stories, and digital growth strategies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800">
              Explore Blogs
            </button>

            <button className="rounded-2xl border border-slate-300 bg-white px-6 py-3 font-semibold transition hover:bg-slate-100">
              Create Blog
            </button>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex gap-4">
              <button className="rounded-xl bg-orange-50 px-5 py-2 text-sm font-semibold text-orange-500">
                Categories
              </button>

              <button className="rounded-xl px-5 py-2 text-sm font-semibold text-slate-500">
                Trademarks
              </button>
            </div>

            <p className="text-sm text-slate-500">45 Brands</p>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <input
              className="w-full bg-transparent outline-none"
              placeholder="Search categories..."
            />
          </div>

          <div className="mt-8 space-y-4">
            <CategoryCard
              title="Beauty & Personal Care"
              description="Salons, spas & personal care"
            />

            <CategoryCard
              title="Education"
              description="Training, coaching & learning"
            />

            <CategoryCard
              title="Healthcare"
              description="Medical, pharma & wellness"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>

        <div className="rounded-full bg-emerald-50 p-3 text-emerald-500 transition group-hover:bg-emerald-500 group-hover:text-white">
          →
        </div>
      </div>
    </div>
  );
}

function CategorySection() {
  const categories = [
    'Beauty & Personal Care',
    'Education',
    'Healthcare',
    'Technology',
    'Retail',
    'Food & Beverage',
  ];

  return (
    <section id="categories" className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-semibold text-emerald-500">Categories</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight">
            Explore MSME Industries
          </h2>
        </div>

        <button className="rounded-2xl border border-slate-300 px-5 py-3 font-medium transition hover:bg-slate-100">
          View All
        </button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
              ✨
            </div>

            <h3 className="mt-6 text-xl font-bold">{category}</h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Discover brands, blogs, insights and digital growth strategies
              from the {category} sector.
            </p>

            <button className="mt-6 font-semibold text-emerald-500 transition hover:text-emerald-600">
              Explore Category →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function BlogSection({ blogs }: { blogs: any[] }) {
  return (
    <section id="blogs" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-semibold text-emerald-500">Latest Blogs</p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight">
              Trending MSME Stories
            </h2>
          </div>

          <button className="rounded-2xl border border-slate-300 px-5 py-3 font-medium transition hover:bg-slate-100">
            Browse All Blogs
          </button>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                className="h-60 w-full object-cover"
                src={blog.image}
                alt={blog.title}
              />

              <div className="p-6">
                <span className="rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold text-emerald-600">
                  {blog.category}
                </span>

                <h3 className="mt-4 text-2xl font-bold leading-snug">
                  {blog.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {blog.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-6">
                  <div>
                    <p className="text-sm font-semibold">{blog.author}</p>
                    <p className="text-xs text-slate-500">MSME Contributor</p>
                  </div>

                  <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
                    Read More
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CreateBlogSection() {
  return (
    <section id="create" className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-[40px] bg-slate-900 p-10 text-white shadow-2xl lg:p-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="font-semibold text-emerald-400">Create Blog</p>

            <h2 className="mt-4 text-4xl font-bold leading-tight">
              Share your MSME story with the world.
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Every verified business owner can publish blogs, success stories,
              product launches, and industry insights directly through the CMS.
            </p>
          </div>

          <form className="space-y-5 rounded-[32px] bg-white p-8 text-slate-900 shadow-xl">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Blog Title
              </label>
              <input
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-400"
                placeholder="Enter blog title"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Category
              </label>
              <select className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-400">
                <option>Beauty & Personal Care</option>
                <option>Education</option>
                <option>Technology</option>
                <option>Healthcare</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Blog Content
              </label>

              <textarea
                rows={5}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-400"
                placeholder="Write your blog content here..."
              />
            </div>

            <button className="w-full rounded-2xl bg-emerald-500 px-5 py-4 font-semibold text-white transition hover:bg-emerald-600">
              Publish Blog
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-2xl font-bold">
            MSME<span className="text-emerald-500">Blog</span>
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Headless CMS platform for Indian MSME brands.
          </p>
        </div>

        <div className="flex gap-6 text-sm font-medium text-slate-600">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
        </div>
      </div>
    </footer>
  );
}
