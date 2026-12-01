import { ArrowDown, ArrowUpRight, Instagram, Menu, ShoppingBag, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  colors: string[] | null;
  sizes: string[] | null;
};

const collections = [
  { number: "01", name: "THE ESSENTIALS", detail: "Everyday pieces. Elevated.", tone: "cream" },
  { number: "02", name: "MAKE IT YOURS", detail: "Your idea. Your hoodie.", tone: "wine" },
  { number: "03", name: "THE EGO EDIT", detail: "Limited drops. No repeats.", tone: "stone" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      if (!supabase) {
        setProductsError("Product connection is not configured yet.");
        setProductsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("products")
        .select("id, name, description, price, image_url, colors, sizes")
        .eq("active", true)
        .order("created_at", { ascending: false });

      if (cancelled) return;
      if (error) {
        setProductsError("We couldn't load products right now. Please try again soon.");
      } else {
        setProducts(data ?? []);
      }
      setProductsLoading(false);
    }

    loadProducts();
    return () => { cancelled = true; };
  }, []);

  return (
    <main>
      <div className="announcement">ALEXANDRIA, EGYPT <span>·</span> MADE TO EXPRESS YOU</div>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="EGO STORE home">EGO<span>.</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#collections" onClick={() => setMenuOpen(false)}>COLLECTIONS</a>
          <a href="#custom" onClick={() => setMenuOpen(false)}>CUSTOM STUDIO</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>OUR STORY</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Shopping bag"><ShoppingBag size={19} /></button>
          <button className="icon-button menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grain" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> THE NEW EGO UNIFORM</p>
          <h1>WEAR<br /><em>YOUR</em> IDENTITY.</h1>
          <p className="hero-description">Not made to fit in. Made to feel like you.<br />Discover the pieces that speak your language.</p>
          <a className="primary-link" href="#collections">EXPLORE THE COLLECTION <ArrowUpRight size={17} /></a>
        </div>
        <div className="hero-art" aria-label="Abstract fashion campaign artwork">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-slab"><span>EGO</span><small>YOUR STYLE. YOUR RULES.</small></div>
          <div className="art-stamp">EST.<br />2026</div>
          <div className="art-caption">FIG. 001 — THE EGO STATE OF MIND</div>
        </div>
        <div className="hero-bottom"><span>01 / 03</span><span>SCROLL TO DISCOVER <ArrowDown size={14} /></span></div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow dark">MORE THAN WHAT YOU WEAR</p>
        <p className="intro-statement">Style is personal.<br /><span>Make it unmistakably yours.</span></p>
        <p className="intro-note">EGO STORE is an independent streetwear label from Alexandria, built around self-expression, individuality, and the details that make a piece yours.</p>
      </section>

      <section className="collections" id="collections">
        <div className="section-heading">
          <div><p className="eyebrow dark">FIND YOUR FORM</p><h2>THE EGO<br /><em>UNIVERSE.</em></h2></div>
          <p>Three ways to express<br />what makes you, you.</p>
        </div>
        <div className="collection-grid">
          {collections.map((item) => (
            <a className={`collection-card ${item.tone}`} href="#products" key={item.number}>
              <span className="collection-number">{item.number}</span>
              <div className="card-mark">E<span>G</span>O</div>
              <div className="collection-info"><div><h3>{item.name}</h3><p>{item.detail}</p></div><ArrowUpRight size={21} /></div>
            </a>
          ))}
        </div>

        <div className="products-heading" id="products">
          <div><p className="eyebrow dark">THE CURRENT DROP</p><h2>SHOP THE <em>HOODIES.</em></h2></div>
          <span>SELECTED EGO PIECES</span>
        </div>
        {productsLoading ? (
          <p className="products-message">LOADING THE EGO COLLECTION…</p>
        ) : productsError ? (
          <p className="products-message">{productsError}</p>
        ) : products.length === 0 ? (
          <div className="products-empty">
            <span>THE FIRST DROP IS COMING.</span>
            <p>Our collection is being prepared. Check back soon.</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  {product.image_url ? <img src={product.image_url} alt={product.name} loading="lazy" /> : <div className="product-image-placeholder">EGO.</div>}
                </div>
                <div className="product-meta">
                  <div><h3>{product.name}</h3><p>{product.description || "EGO STORE — WEAR YOUR IDENTITY."}</p></div>
                  <strong>{Number(product.price).toLocaleString("en-EG")} EGP</strong>
                </div>
                {product.colors?.length ? <p className="product-options">COLORS: {product.colors.join(" · ")}</p> : null}
                {product.sizes?.length ? <p className="product-options">SIZES: {product.sizes.join(" · ")}</p> : null}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="custom-banner" id="custom">
        <div className="custom-symbol"><Sparkles size={25} /></div>
        <div><p className="eyebrow">YOUR IDEA, OUR CANVAS</p><h2>DON'T JUST PICK A STYLE.<br /><em>CREATE YOURS.</em></h2></div>
        <a href="https://www.instagram.com/egostore452/" target="_blank" rel="noreferrer" className="outline-link">DISCOVER THE CUSTOM STUDIO <ArrowUpRight size={17} /></a>
      </section>

      <footer className="footer">
        <a className="wordmark footer-logo" href="#">EGO<span>.</span></a>
        <p>WEAR YOUR IDENTITY.</p>
        <div className="footer-links"><a href="https://www.instagram.com/egostore452/" target="_blank" rel="noreferrer"><Instagram size={17} /> INSTAGRAM</a><a href="https://www.tiktok.com/@egostore10" target="_blank" rel="noreferrer">TIKTOK ↗</a></div>
        <small>© 2026 EGO STORE · ALEXANDRIA, EGYPT</small>
      </footer>
    </main>
  );
}
