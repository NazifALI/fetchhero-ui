import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { BLOG_POSTS } from '../data/blogPosts';

/* ═══════════════════════════════════════════════════════════════════════════
   Blog Post Page — ChatGPT for Your Documents
   ═══════════════════════════════════════════════════════════════════════════ */

function LogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}logo.png`} alt="FetchHero — AI document assistant" className={`${className} object-contain`} />;
}

export default function BlogPostPage() {
  const post = BLOG_POSTS[0];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{post.title} — FetchHero Blog</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={`https://fetchhero.ai/blog/${post.slug}`} />
        <meta property="og:title" content={`${post.title} — FetchHero Blog`} />
        <meta property="og:description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://fetchhero.ai/blog/${post.slug}`} />
        <meta property="og:site_name" content="FetchHero" />
        <meta property="og:image" content="https://fetchhero.ai/favicon-512.png" />
        <meta property="article:author" content={post.author} />
        <meta property="article:published_time" content="2026-04-25T00:00:00Z" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} — FetchHero Blog`} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://fetchhero.ai/favicon-512.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "author": { "@type": "Person", "name": post.author },
          "publisher": { "@type": "Organization", "name": "FetchHero", "logo": { "@type": "ImageObject", "url": "https://fetchhero.ai/favicon-512.png" } },
          "datePublished": "2026-04-25",
          "dateModified": "2026-04-25",
          "mainEntityOfPage": { "@type": "WebPage", "@id": `https://fetchhero.ai/blog/${post.slug}` },
          "image": "https://fetchhero.ai/favicon-512.png",
          "url": `https://fetchhero.ai/blog/${post.slug}`,
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Is \"ChatGPT for documents\" a real product category?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. While the exact term is informal, \"ChatGPT for your documents\" describes a growing category of AI-powered tools that let you upload your own files and ask questions about them in natural language." } },
            { "@type": "Question", "name": "What is the best AI tool to search documents?", "acceptedAnswer": { "@type": "Answer", "text": "The best AI document search tool depends on your use case. For personal and professional use — freelancers, creators, families, small businesses, and VAs — look for conversational retrieval, multiple file type support, source citations, and strong privacy. FetchHero is built specifically for this broad range of users." } },
            { "@type": "Question", "name": "Can AI read and summarize my documents?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Modern AI document assistants read, index, and understand your uploaded documents — including PDFs, images, scanned papers, and Word documents. They can answer specific questions, retrieve exact clauses or figures, and provide summaries on demand." } },
            { "@type": "Question", "name": "Is there an AI that can answer questions about my files?", "acceptedAnswer": { "@type": "Answer", "text": "Yes — this is exactly what AI document assistants do. You ask a plain-English question and the AI retrieves the answer from the relevant document. FetchHero is built around this capability." } },
            { "@type": "Question", "name": "What is the difference between AI document search and regular document search?", "acceptedAnswer": { "@type": "Answer", "text": "Regular document search matches keywords to file names or content snippets. AI document search understands the meaning of your question and the content of your documents, then retrieves a direct answer — not just a list of files." } },
            { "@type": "Question", "name": "How is an AI document assistant different from Google Drive search?", "acceptedAnswer": { "@type": "Answer", "text": "Google Drive search matches keywords to file names and text inside documents. An AI document assistant understands context, meaning, and relationships across your documents, returning a direct answer cited from the source." } },
          ],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How AI Document Search Works",
          "description": "How to use an AI document assistant to find answers in your files.",
          "step": [
            { "@type": "HowToStep", "position": 1, "name": "Upload", "text": "Upload your documents — PDFs, contracts, medical records, tax forms, photos of documents, scanned papers, whatever format they're in." },
            { "@type": "HowToStep", "position": 2, "name": "Indexing", "text": "The AI reads and indexes every document, understanding not just the words but the meaning — what type of document it is, what information it contains, how different pieces relate to each other." },
            { "@type": "HowToStep", "position": 3, "name": "Ask", "text": "You ask a question in plain English. No special syntax, no folder navigation, no file naming conventions required." },
            { "@type": "HowToStep", "position": 4, "name": "Retrieve", "text": "The AI pulls the exact answer from the relevant document — citing which document it came from, so you can verify and access the original if needed." },
          ],
        })}</script>
      </Helmet>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <LogoMark className="w-10 h-10" />
              <span className="text-xl font-bold" style={{ color: '#1e2840', fontFamily: "'Albert Sans', sans-serif" }}>
                FetchHero
              </span>
            </Link>
            <Link
              to="/early-access"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-400/25 hover:shadow-orange-400/40 transition-all"
            >
              Get Early Access
            </Link>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700 mb-4">
            <span>✦</span> {post.tag}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight" style={{ color: '#1e2840' }}>
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-gray-400">
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>
        </div>

        {/* Body */}
        <div className="prose prose-gray max-w-none
          prose-headings:font-bold prose-headings:tracking-tight
          prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:scroll-mt-20
          prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-gray-600 prose-p:leading-relaxed
          prose-a:text-orange-500 prose-a:no-underline hover:prose-a:underline
          prose-strong:text-gray-900
          prose-li:text-gray-600
          prose-blockquote:border-l-orange-400 prose-blockquote:text-gray-500 prose-blockquote:italic
          prose-table:text-sm
          prose-th:text-left prose-th:text-gray-900 prose-th:font-semibold
          prose-td:text-gray-600
        " style={{ color: '#1e2840' }}>

          <p>
            You've used ChatGPT to answer questions. You've used it to summarize articles, draft emails, and explain complex topics in plain English. But here's the question most people haven't asked yet:
          </p>
          <p className="text-lg italic text-gray-500">
            What if you could do the same thing with your own documents?
          </p>
          <p>
            Not Google's documents. Not Wikipedia. <strong>Your</strong> lease agreement. <strong>Your</strong> insurance policy. <strong>Your</strong> brand deal contract. <strong>Your</strong> medical records.
          </p>
          <p>
            That's exactly what a new category of AI document assistants makes possible — and it's changing how freelancers, families, creators, small businesses, virtual assistants, and professionals manage the paperwork that runs their lives.
          </p>

          {/* Table of Contents */}
          <div className="my-8 rounded-xl bg-gray-50 p-6">
            <p className="text-sm font-semibold text-gray-900 mb-3">In this article:</p>
            <ol className="text-sm space-y-1">
              <li><a href="#what-does-chatgpt-mean">What Does "ChatGPT for Your Documents" Actually Mean?</a></li>
              <li><a href="#why-is-this-important">Why Is This So Important Right Now?</a></li>
              <li><a href="#how-ai-document-search-works">How AI Document Search Works</a></li>
              <li><a href="#who-benefits">Who Benefits From an AI Document Assistant?</a></li>
              <li><a href="#ai-vs-cloud-storage">AI Document Assistant vs. Cloud Storage</a></li>
              <li><a href="#ai-vs-family-vault-apps">AI Document Assistant vs. Family Vault Apps</a></li>
              <li><a href="#what-to-look-for">What to Look for in an AI Document Assistant</a></li>
              <li><a href="#most-useful-questions">The Most Useful Questions to Ask</a></li>
              <li><a href="#faq">Frequently Asked Questions</a></li>
              <li><a href="#bottom-line">The Bottom Line</a></li>
            </ol>
          </div>

          <h2 id="what-does-chatgpt-mean">What Does "ChatGPT for Your Documents" Actually Mean?</h2>
          <p>
            <strong>An AI document assistant is software that reads, indexes, and understands your uploaded documents — then lets you ask questions about them in plain language and get instant, accurate answers.</strong>
          </p>
          <p>
            Instead of searching for a file, opening it, scrolling through pages, and manually hunting for the clause or figure you need, you simply ask:
          </p>
          <ul>
            <li><em>"What does my lease say about subletting?"</em></li>
            <li><em>"When does my brand deal exclusivity expire?"</em></li>
            <li><em>"What's my insurance deductible for specialist visits?"</em></li>
            <li><em>"How many days notice does my contract require?"</em></li>
            <li><em>"What were my total 1099 earnings last year?"</em></li>
          </ul>
          <p>
            The AI reads your documents and pulls the answer directly — in seconds.
          </p>
          <p>
            This is fundamentally different from a search engine, which finds files by name or keyword. An AI document assistant actually <strong>understands</strong> the content inside your files and answers questions about it the way ChatGPT answers questions about the world.
          </p>

          <h2 id="why-is-this-important">Why Is This So Important Right Now?</h2>
          <p>
            The average person is managing more documents than ever before — scattered across email attachments, cloud folders, phone photos, and physical papers. The problem isn't storage. The problem is <strong>retrieval</strong>.
          </p>
          <p>Consider these figures:</p>
          <ul>
            <li><a href="https://www.quicken.com/"><strong>92% of people</strong></a> say they've had trouble finding essential information when they needed it (Quicken, 2025)</li>
            <li><a href="https://www.quicken.com/"><strong>75% of people</strong></a> admit their important documents are not well organized (Quicken, 2025)</li>
            <li><a href="https://www.fema.gov/"><strong>Only 30% of people</strong></a> have their documents ready in case of an emergency (FEMA National Household Survey, 2023)</li>
            <li>The personal document management market is valued at <a href="https://www.wiseguyreports.com/"><strong>$2.1 billion in 2024</strong></a> and growing to <strong>$4.5 billion by 2035</strong> (WiseGuy Research, 2025)</li>
          </ul>

          <h2 id="how-ai-document-search-works">How AI Document Search Works</h2>
          <p>
            Traditional document search works by matching keywords. AI document search works differently:
          </p>
          <h3>Step 1: Upload</h3>
          <p>You upload your documents — PDFs, contracts, medical records, tax forms, photos of documents, scanned papers, whatever format they're in.</p>
          <h3>Step 2: Indexing</h3>
          <p>The AI reads and indexes every document, understanding not just the words but the meaning — what type of document it is, what information it contains, how different pieces relate to each other.</p>
          <h3>Step 3: Ask</h3>
          <p>You ask a question in plain English. No special syntax, no folder navigation, no file naming conventions required.</p>
          <h3>Step 4: Retrieve</h3>
          <p>The AI pulls the exact answer from the relevant document — citing which document it came from, so you can verify and access the original if needed.</p>

          <h2 id="who-benefits">Who Benefits From an AI Document Assistant?</h2>

          <h3>Freelancers and Self-Employed Professionals</h3>
          <p>
            Freelancers accumulate client contracts, invoices, NDAs, 1099 forms, business licenses, tax records, and receipts — often scattered with no organized system. The ability to instantly retrieve contract and invoice information isn't just a convenience — it's a business protection tool.
          </p>

          <h3>Content Creators and Influencers</h3>
          <p>
            A mid-size creator managing 10-15 active brand partnerships could have 30-50 documents with varying terms, exclusivity windows, deliverable deadlines, and payment schedules. Missing a term or deadline can cost real money.
          </p>

          <h3>Virtual Assistants and Executive Assistants</h3>
          <p>
            VAs and EAs manage documents on behalf of multiple clients or executives. An AI document assistant that allows multi-client document management changes the job entirely — ask and get the answer regardless of which client's files it's in.
          </p>
          <p>
            For executive assistants supporting C-suite leaders, the stakes are even higher. An EA managing board documents, NDAs, executive contracts, and confidential vendor agreements needs to retrieve the right document instantly — often under pressure, often on the go. An AI document assistant that works across all document types and answers questions in plain English isn't a productivity tool for this audience. It's a professional requirement.
          </p>
          <p><strong>Common questions VAs and EAs ask:</strong></p>
          <ul>
            <li><em>"What are the payment terms in [client]'s standard vendor contract?"</em></li>
            <li><em>"When does [executive]'s non-disclosure agreement with [company] expire?"</em></li>
            <li><em>"Which of my clients has a renewal coming up this quarter?"</em></li>
            <li><em>"What does the board resolution say about signing authority limits?"</em></li>
          </ul>

          <h3>Chronic Illness Patients and Caregivers</h3>
          <p>
            A single chronic illness patient might have years of lab results, specialist reports, insurance EOBs, prior authorization records, and prescription histories. The ability to ask <em>"What did my rheumatologist say in my last appointment summary?"</em> is a genuine quality-of-life improvement.
          </p>

          <h3>Small Businesses</h3>
          <p>
            Small business owners face enterprise-level document complexity without enterprise-level resources. Enterprise systems start at $50-100+ per user per month. An AI document assistant at consumer pricing fills this gap directly.
          </p>
          <p>
            For small businesses specifically, the ability to instantly retrieve contract terms, compliance deadlines, and vendor agreement details without hiring an office manager or paying for enterprise software is a meaningful competitive advantage. A landlord managing 10 rental properties, a therapist in private practice, or a real estate agent managing dozens of active transaction documents all face the same challenge — and none of them are well-served by tools built for Fortune 500 IT departments.
          </p>
          <p><strong>Common questions small businesses ask:</strong></p>
          <ul>
            <li><em>"When does my commercial lease expire?"</em></li>
            <li><em>"What does my vendor contract say about price increases?"</em></li>
            <li><em>"Which employees haven't signed the updated NDA?"</em></li>
            <li><em>"When does my business license need to be renewed?"</em></li>
          </ul>

          <h3>Families</h3>
          <p>
            Families manage passports, birth certificates, insurance cards, tax returns, property deeds, medical records, school records, and estate documents. The challenge is finding the right document under pressure, when stakes are highest.
          </p>

          <h2 id="ai-vs-cloud-storage">AI Document Assistant vs. Cloud Storage</h2>
          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-900">Cloud Storage</th>
                  <th className="py-3 pl-4 text-left text-sm font-semibold text-gray-900">AI Document Assistant</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ['Store documents', '✅', '✅'],
                  ['Search by filename', '✅', '✅'],
                  ['Search inside documents', '⚠️ Limited', '✅'],
                  ['Ask questions in plain language', '❌', '✅'],
                  ['Get answers from content', '❌', '✅'],
                  ['Understand document meaning', '❌', '✅'],
                  ['Pull specific clauses or figures', '❌', '✅'],
                  ['Works across all document types', '⚠️ Partial', '✅'],
                ].map(([feature, cloud, ai]) => (
                  <tr key={feature} className="border-b border-gray-100">
                    <td className="py-2.5 pr-4 text-gray-700">{feature}</td>
                    <td className="py-2.5 px-4 text-gray-500">{cloud}</td>
                    <td className="py-2.5 pl-4 text-gray-700 font-medium">{ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Cloud storage solves the storage problem. AI document assistants solve the <strong>retrieval problem</strong> — and for most people, retrieval is where the actual pain is.
          </p>

          <h2 id="ai-vs-family-vault-apps">AI Document Assistant vs. Family Vault Apps</h2>
          <p>
            Family vault apps like Trustworthy, Everplans, and similar tools are designed for one use case: securely storing family documents and sharing them with household members. They're great at what they do — but they don't do much beyond storage and sharing.
          </p>
          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-4 text-left text-sm font-semibold text-gray-900">Feature</th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-900">Family Vault App</th>
                  <th className="py-3 pl-4 text-left text-sm font-semibold text-gray-900">AI Document Assistant</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ['Secure document storage', '✅', '✅'],
                  ['Shared family access', '✅', '✅'],
                  ['Ask questions in plain language', '❌', '✅'],
                  ['Get answers from document content', '❌', '✅'],
                  ['Works for freelancers & businesses', '❌', '✅'],
                  ['Supports all document types', '⚠️ Limited', '✅'],
                  ['AI-powered search', '❌', '✅'],
                  ['Works beyond family use cases', '❌', '✅'],
                ].map(([feature, vault, ai]) => (
                  <tr key={feature} className="border-b border-gray-100">
                    <td className="py-2.5 pr-4 text-gray-700">{feature}</td>
                    <td className="py-2.5 px-4 text-gray-500">{vault}</td>
                    <td className="py-2.5 pl-4 text-gray-700 font-medium">{ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            If you only need a secure place to store family documents and share them with a spouse or parent, a family vault app may work. But if you need to actually <strong>find information inside</strong> those documents — or if your document needs extend beyond family life — an AI document assistant is a fundamentally different tool.
          </p>

          <h2 id="what-to-look-for">What to Look for in an AI Document Assistant</h2>
          <p>
            <strong>Conversational retrieval</strong> — Can you ask a real question in plain English and get an accurate answer? Or does it just return a list of documents?
          </p>
          <p>
            <strong>Document type support</strong> — Does it handle PDFs, Word documents, images, scanned papers, and photos of documents?
          </p>
          <p>
            <strong>Security and encryption</strong> — Your documents contain sensitive information. End-to-end encryption and strong access controls are non-negotiable. Look for AES-256 encryption at minimum.
          </p>
          <p>
            <strong>Source attribution</strong> — When the AI gives you an answer, does it tell you which document it came from? Essential for verification and trust.
          </p>
          <p>
            <strong>Privacy</strong> — Who can see your documents? Is the provider using your data to train AI models? These questions matter.
          </p>

          <h2 id="most-useful-questions">The Most Useful Questions to Ask</h2>
          <p>
            One of the biggest shifts with AI document assistants is that you stop thinking in terms of file names and start thinking in terms of questions. Here are some of the most useful questions to ask, organized by use case:
          </p>
          <h3>Contracts & Legal</h3>
          <ul>
            <li><em>"What's the termination clause in my freelance contract with [client]?"</em></li>
            <li><em>"When does my non-compete expire?"</em></li>
            <li><em>"What does my lease say about early termination fees?"</em></li>
          </ul>
          <h3>Financial & Tax</h3>
          <ul>
            <li><em>"What were my total 1099 earnings last year?"</em></li>
            <li><em>"What's my insurance deductible for out-of-network providers?"</em></li>
            <li><em>"When is my next estimated tax payment due?"</em></li>
          </ul>
          <h3>Medical & Health</h3>
          <ul>
            <li><em>"What medication was I prescribed after my last cardiology visit?"</em></li>
            <li><em>"What were my A1C levels in my last three lab reports?"</em></li>
            <li><em>"Does my insurance cover physical therapy?"</em></li>
          </ul>
          <h3>Business Operations</h3>
          <ul>
            <li><em>"Which vendor contracts are up for renewal this quarter?"</em></li>
            <li><em>"What does our employee handbook say about remote work?"</em></li>
            <li><em>"What's the payment schedule in our agreement with [vendor]?"</em></li>
          </ul>
          <h3>Family & Personal</h3>
          <ul>
            <li><em>"When do the kids' passports expire?"</em></li>
            <li><em>"What does our homeowner's insurance cover for water damage?"</em></li>
            <li><em>"Where is the copy of mom's power of attorney?"</em></li>
          </ul>

          <h2 id="faq">Frequently Asked Questions</h2>

          <h3>Is "ChatGPT for documents" a real product category?</h3>
          <p>
            Yes. While the exact term is informal, "ChatGPT for your documents" describes a growing category of AI-powered tools that let you upload your own files and ask questions about them in natural language. Unlike general-purpose AI chatbots, these tools are designed to retrieve specific answers from your personal documents rather than generate responses from public internet data.
          </p>

          <h3>What is the best AI tool to search documents?</h3>
          <p>
            The best AI document search tool depends on your use case. For personal and professional use across multiple audiences — freelancers, creators, families, small businesses, and VAs — look for a tool that offers conversational retrieval, supports multiple file types, cites its sources, and has strong privacy and encryption standards. <a href="https://www.fetchhero.ai/">FetchHero</a> is built specifically for this broad range of users, unlike family-only vault apps or enterprise-only systems.
          </p>

          <h3>Can AI read and summarize my documents?</h3>
          <p>
            Yes. Modern AI document assistants read, index, and understand your uploaded documents — including PDFs, images, scanned papers, and Word documents. They can answer specific questions, retrieve exact clauses or figures, and provide summaries of document content on demand.
          </p>

          <h3>Is there an AI that can answer questions about my files?</h3>
          <p>
            Yes — this is exactly what AI document assistants do. Rather than searching for a file by name or keyword, you ask a plain-English question and the AI retrieves the answer from the relevant document. <a href="https://www.fetchhero.ai/">FetchHero</a> is built around this capability, allowing you to ask anything about your uploaded files and get cited, verifiable answers instantly.
          </p>

          <h3>What is the difference between AI document search and regular document search?</h3>
          <p>
            Regular document search matches keywords to file names or content snippets. AI document search understands the meaning of your question and the content of your documents, then retrieves a direct answer — not just a list of files that might contain the answer.
          </p>

          <h3>How is an AI document assistant different from Google Drive search?</h3>
          <p>
            Google Drive search matches keywords to file names and, in some cases, text inside documents. An AI document assistant goes further — it understands context, meaning, and relationships across your documents. Instead of returning a list of files that contain a keyword, it returns a direct answer to your question, pulled from the relevant document and cited so you can verify it.
          </p>

          <h2 id="bottom-line">The Bottom Line</h2>
          <p>
            The way we manage documents is changing. For decades, the solution to document chaos was better folders, better naming conventions, and better discipline. None of it worked — because the problem was never organization. The problem was <strong>retrieval</strong>.
          </p>
          <p>
            AI document assistants solve the retrieval problem by doing what no filing system ever could: actually reading and understanding your documents, then answering your questions about them in plain language.
          </p>
          <p>
            <a href="https://www.fetchhero.ai/">FetchHero</a> is built for all of these use cases. Upload your documents, ask your questions, and get answers pulled straight from your files — instantly. No more digging through folders. Just ask.
          </p>

          <p className="text-sm text-gray-500 italic mt-8">Explore FetchHero:</p>
          <ul>
            <li><a href="https://www.fetchhero.ai/#features">Features</a> — See how FetchHero retrieves answers from your documents</li>
            <li><a href="https://www.fetchhero.ai/#security">Security</a> — How FetchHero keeps your documents private and encrypted</li>
            <li><a href="https://www.fetchhero.ai/#faq">FAQ</a> — Common questions about FetchHero</li>
          </ul>

          <p className="text-sm text-gray-500 italic mt-8">Related reading:</p>
          <ul>
            <li><em>The Only Important Document Organizer System Your Family Will Actually Stick To</em></li>
            <li><em>How to Organize Client Contracts as a Freelancer (The Complete Guide)</em></li>
            <li><em>Brand Deal Contract Organizer: How Creators Are Managing Their Business Documents</em></li>
            <li><em>Chronic Illness Document Management: How to Organize Years of Medical Records</em></li>
            <li><em>Virtual Assistant Document Management: How to Manage Files for Multiple Clients</em></li>
          </ul>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">About the Author</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong>Nazif Ali</strong> is the co-founder and CTO of FetchHero, an AI-powered document assistant built for individuals, freelancers, creators, and small businesses. With a background in software engineering and AI product development, Nazif built FetchHero to solve a problem his family experienced firsthand — spending too much time hunting through folders for documents that should have been instantly accessible. He writes about AI, document management, and the future of personal productivity.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-gradient-to-br from-orange-50 via-amber-50 to-sky-50 p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-3">
            Ready to try it?
          </h3>
          <p className="text-gray-500 mb-6 max-w-lg mx-auto">
            Join thousands of freelancers, families, and professionals who are already using AI to manage their documents.
          </p>
          <Link
            to="/early-access"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-orange-400/25 hover:shadow-orange-400/40 hover:scale-[1.02] transition-all"
          >
            Get Early Access
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} FetchHero. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
