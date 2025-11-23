import React, { useState, useEffect } from 'react';
import {
  Brain,
  Globe,
  Rocket,
  Search,
  PenTool,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Play,
  Shield,
  MessageSquare,
  Zap,
  Smartphone,
  Layout,
  Code
} from 'lucide-react';

// Import images
import heroBg from './assets/images/hero_bg.png';
import conceptImg from './assets/images/concept_illustration.png';
import uspImg from './assets/images/usp_illustration.png';
import featureResearch from './assets/images/feature_research.png';
import featureEnglish from './assets/images/feature_english_v2.png';
import featureProgramming from './assets/images/feature_programming_v2.png';
import featureCreativity from './assets/images/feature_creation_v2.png';
import ctaBg from './assets/images/cta_bg_rich.png';
import roadmapStep1 from './assets/images/roadmap_step1.png';
import roadmapStep2 from './assets/images/roadmap_step2.png';
// Using existing feature images as fallbacks for now
import roadmapStep3 from './assets/images/feature_creation_v2.png';
import roadmapStep4 from './assets/images/feature_research.png';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const features = [
    {
      icon: <Globe className="w-6 h-6 text-white" />,
      bg: "bg-indigo-500",
      title: "英語力",
      desc: "最新のAIツールは英語ベース。自然な対話の中で「生きた英語」を習得します。",
      image: featureEnglish
    },
    {
      icon: <Code className="w-6 h-6 text-white" />,
      bg: "bg-emerald-500",
      title: "プログラミング",
      desc: "コードが書けなくても大丈夫。AIと協力して、自分だけのアプリやサービスを作り上げます。",
      image: featureProgramming
    },
    {
      icon: <Search className="w-6 h-6 text-white" />,
      bg: "bg-blue-500",
      title: "調べる力",
      desc: "疑問をAIに投げかけ、答えを導き出す「問いを立てる力」が身につきます。",
      image: featureResearch
    },
    {
      icon: <Rocket className="w-6 h-6 text-white" />,
      bg: "bg-pink-500",
      title: "生み出す力",
      desc: "自分のアイデアを形にする。Webサイトや作品制作を通じて、0から1を生み出す喜びを知ります。",
      image: featureCreativity
    }
  ];

  const curriculum = [
    {
      step: "01",
      title: "AIリテラシーと安全な使い方",
      desc: "まずはAIの仕組みと、嘘やリスクを見抜くための「正しい付き合い方」を学びます。"
    },
    {
      step: "02",
      title: "プロンプト×英語の基礎",
      desc: "AIへの命令文（プロンプト）を英語で作成。楽しみながら英語の構文を理解します。"
    },
    {
      step: "03",
      title: "クリエイティブ実践",
      desc: "物語作成、プログラミング、画像生成など、自分の「作りたい」をAIと共に実現します。"
    }
  ];

  const faqs = [
    {
      q: "パソコンに慣れていなくても大丈夫ですか？",
      a: "はい、全く問題ありません。マウスの持ち方やタイピングの基礎から、AIがサポートしながら楽しく学べます。"
    },
    {
      q: "AIを使うと自分で考えなくなるのではと心配です。",
      a: "当塾では「答えを教えてもらう」のではなく「AIを壁打ち相手にして思考を深める」使い方を指導します。むしろ思考力は鍛えられます。"
    },
    {
      q: "英語が全くできなくても参加できますか？",
      a: "はい。翻訳機能を使いながら、少しずつ英語のコマンドに触れていくので、英語への苦手意識があるお子様にこそおすすめです。"
    }
  ];

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen flex flex-col selection:bg-blue-500 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-slate-800' : 'text-slate-800 lg:text-white'}`}>
                AI Future Kids <span className="text-blue-600">Academy</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {['特徴', 'カリキュラム', 'Q&A'].map((item, i) => (
                <a
                  key={i}
                  href={`#${['features', 'curriculum', 'faq'][i]}`}
                  className={`text-sm font-bold transition-colors hover:text-blue-500 ${scrolled ? 'text-slate-600' : 'text-white/90 hover:text-white'}`}
                >
                  {item}
                </a>
              ))}
              <button className="bg-white text-blue-600 px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all transform hover:-translate-y-0.5 border border-blue-100">
                無料体験を予約する
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`${scrolled ? 'text-slate-800' : 'text-white'}`}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white absolute top-full left-0 w-full border-t border-gray-100 p-4 shadow-xl">
            <div className="flex flex-col space-y-4">
              {['特徴', 'カリキュラム', 'Q&A'].map((item, i) => (
                <a
                  key={i}
                  href={`#${['features', 'curriculum', 'faq'][i]}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-600 font-bold py-2 border-b border-slate-100"
                >
                  {item}
                </a>
              ))}
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold w-full shadow-lg shadow-blue-500/30">
                無料体験を予約する
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/30 z-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
                <span className="bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded">NEW</span>
                <span className="text-blue-100 text-sm font-medium">小学生・中学生向け 次世代型AI学習塾</span>
              </div>

              <h1 className="text-4xl lg:text-7xl font-black text-white leading-tight mb-8 tracking-tight drop-shadow-lg">
                AIが<br />
                使いこなせる子は、<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">すべてが伸びる。</span>
              </h1>

              <p className="text-lg lg:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl font-medium">
                小学生のうちにAIを正しく学ぶことで、<br className="hidden sm:block" />
                調べる力・まとめる力・英語力・発想力…<br className="hidden sm:block" />
                あらゆる <strong className="text-white border-b-2 border-blue-400">“未来の武器”</strong> が一気に手に入ります。
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-blue-500/40 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3">
                  <Rocket className="w-5 h-5 group-hover:animate-bounce" />
                  無料体験授業に参加する
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white/20 font-bold rounded-full transition-all flex items-center justify-center gap-2">
                  <Play className="w-5 h-5 fill-current" />
                  紹介動画を見る
                </button>
              </div>

              <div className="mt-8 flex items-center gap-4 text-sm text-slate-400">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900"></div>
                  ))}
                </div>
                <p>現在 <span className="text-white font-bold">120名</span> が体験待ちです</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent z-20"></div>
      </section>

      {/* Concept / The "WHY" */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 skew-x-12 transform origin-top translate-x-32"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition duration-500"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition duration-500">
                <img
                  src={conceptImg}
                  alt="AI Concept"
                  className="w-full object-cover h-[500px]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute bottom-0 left-0 w-full bg-white/90 backdrop-blur-md p-6 border-t border-white/50">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MessageCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">AIは「学ぶ対象」ではなく「相棒」です</h3>
                      <p className="text-slate-600 text-sm">使いこなすことで、君の世界は無限に広がります。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">Concept</span>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-tight">
                コンセプトは、<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">「未来を自分で切り拓く」</span>力。
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                AIをただの知識として学ぶのではありません。<br />
                AIを徹底的に活用して、英語を話し、アプリを作り、世界に発信する。<br />
                「消費する側」から「創造する側」へ。<br />
                テクノロジーを武器に、自分のアイデアを形にする力を育てます。
              </p>

              <ul className="space-y-4">
                {[
                  "AIを相手に英語で会話・学習する",
                  "プログラミングなしで自分だけのアプリを作る",
                  "自分のWebサイトを作って世界に公開する",
                  "AIで思考を整理し、頭の回転を速くする"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
                    <div className="bg-green-100 p-1 rounded-full">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    </div>
                    <span className="font-bold text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid - Human Centric Redesign */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">Features</span>
            <h2 className="text-4xl font-black text-slate-900 mb-6">4つの「未来の武器」が手に入る</h2>
            <p className="text-slate-600 text-lg">AI×英語学習で、これだけの力が同時に伸びます</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 h-[400px]">
                {/* Image Background */}
                <div className="absolute inset-0">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                  <div className={`${feature.bg} w-12 h-12 rounded-xl flex items-center justify-center shadow-lg mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-200 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* USP Focus: AI x English */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 z-0">
          <img
            src={uspImg}
            alt="USP Background"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-blue-900/90"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:flex items-center justify-between gap-16">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <span className="inline-block py-1 px-3 rounded bg-blue-600/20 text-blue-300 border border-blue-500/30 text-sm font-bold mb-6">最大の特長</span>
              <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
                なぜ、<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">AI</span> と <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">英語</span> を<br />
                一緒に学ぶのか？
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                世界最先端のAIモデルは英語で動いています。<br />
                AIに的確な指示（プロンプト）を出す過程で、<br />
                教科書英語ではない「使える英語」が必然的に必要になります。<br />
                <br />
                <strong className="text-white text-xl">「AIを動かしたいから、英語を使う」</strong><br />
                この強力な動機づけが、お子さまの英語力を飛躍させます。
              </p>
              <button className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-blue-50 transition shadow-lg shadow-white/10">
                カリキュラム詳細を見る
              </button>
            </div>
            <div className="lg:w-1/2">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold shadow-lg shadow-blue-600/40 shrink-0">Q</div>
                    <div className="bg-white/10 rounded-2xl rounded-tl-none p-5 text-base flex-1 border border-white/10">
                      <p className="font-medium text-white mb-2">"Make a story about a brave cat aimed for kids."</p>
                      <span className="text-blue-300 text-sm">（子供向けの勇敢な猫の物語を作って）</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 flex-row-reverse">
                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/40 shrink-0">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div className="bg-green-500/20 rounded-2xl rounded-tr-none p-5 text-base flex-1 border border-green-500/30">
                      <p className="font-medium text-green-100 mb-2">"Once upon a time, in a sunny village..."</p>
                      <span className="text-green-300 text-sm">（昔々、ある日当たりの良い村に...）</span>
                    </div>
                  </div>
                  <p className="text-center text-sm text-slate-400 mt-4 border-t border-white/10 pt-4">
                    ▲ 実際の授業イメージ：英語で指示を出し、AIの回答を読み解く
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum / Roadmap - Bright Design */}
      <section id="curriculum" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-20 right-10 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">Roadmap</span>
            <h2 className="text-4xl font-black text-slate-900 mb-6">「創造する側」に回る4つのステップ</h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
              これからの時代、AIを使えないことは最大のリスクです。<br className="hidden md:block" />
              逆に、AIさえ味方につければ、英語も、プログラミングも、デザインも、勉強も、発想も、すべてが自由自在。<br className="hidden md:block" />
              かつては考えられなかった「圧倒的な力」を、感受性豊かな今こそ手に入れましょう。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: <Globe className="w-6 h-6 text-blue-600" />,
                title: "AI × 英語学習",
                desc: "AIを相手に英会話やチャットを実践。恥ずかしがらずにどんどん英語を使えます。",
                image: roadmapStep1
              },
              {
                step: "02",
                icon: <Smartphone className="w-6 h-6 text-orange-600" />,
                title: "アプリ開発",
                desc: "コードが書けなくても大丈夫。AIに指示を出して、自分だけのスマホアプリを作ります。",
                image: roadmapStep2
              },
              {
                step: "03",
                icon: <Layout className="w-6 h-6 text-indigo-600" />,
                title: "Web制作",
                desc: "デザインもコーディングもAIと協力。自分の作品や考えを世界に発信するサイトを構築します。",
                image: roadmapStep3
              },
              {
                step: "04",
                icon: <Brain className="w-6 h-6 text-pink-600" />,
                title: "AI思考の獲得",
                desc: "複雑な問題をAIに分解させたり、アイデアを広げたり。一生使える「頭の使い方」を学びます。",
                image: roadmapStep4
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-lg font-black text-slate-900 shadow-sm">
                    {item.step}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">Q&A</span>
            <h2 className="text-4xl font-black text-slate-900">よくあるご質問</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "AI学習で本当に英語力が身につきますか？",
                a: "はい、身につきます。AIは24時間いつでも英会話の相手になり、発音や文法のミスを即座にフィードバックしてくれます。恥ずかしがらずに話せるため、発話量が圧倒的に増え、結果として上達が早まります。"
              },
              {
                q: "パソコン（PC）を購入する必要はありますか？",
                a: "いいえ、必須ではありません。教室には最新のPCを完備しております。ご自宅での学習用にはタブレットでも十分対応可能なカリキュラムをご用意しておりますので、まずは手持ちのデバイスで始めていただけます。"
              },
              {
                q: "オンラインでの受講は可能ですか？",
                a: "はい、完全オンライン対応です。Zoom等のツールを使用し、画面共有を行いながら講師が丁寧にサポートします。全国どこからでも、通学と同じクオリティの授業を受けていただけます。"
              },
              {
                q: "英語が全く話せなくても大丈夫ですか？",
                a: "もちろんです。AI翻訳ツールを使いながら、少しずつ英語のコマンドに触れていくので、英語への苦手意識があるお子様にこそおすすめです。"
              },
              {
                q: "プログラミング未経験ですが、ついていけますか？",
                a: "はい、大丈夫です。当塾では「コードを書かない（ノーコード）」開発や、AIにコードを書かせる手法を中心としています。論理的な考え方さえあれば、誰でもアプリを作ることができます。"
              },
              {
                q: "親が英語やITに詳しくなくてもサポートできますか？",
                a: "はい、保護者様の専門知識は不要です。学習の進捗は定期的にレポートで共有し、ご家庭での声かけのポイントなどもアドバイスさせていただきます。"
              },
              {
                q: "対象年齢は何歳からですか？",
                a: "主に小学生（3年生〜）から中学生を対象としていますが、やる気があれば小学1年生からでも受講可能です。まずは無料体験で適性をご確認ください。"
              },
              {
                q: "他の英会話スクールとの違いは何ですか？",
                a: "「英語を学ぶ」のではなく「英語で何かを作る」ことに重点を置いている点です。AIという強力な武器を使いこなす過程で、実践的な英語力が自然と身につくカリキュラムになっています。"
              },
              {
                q: "宿題はありますか？",
                a: "基本的には「作りたいものを作る」プロジェクトベースの課題が出ますが、AIを使えば短時間で楽しく取り組める内容です。やらされる宿題ではなく、やりたくなる創作活動です。"
              },
              {
                q: "費用はどのくらいかかりますか？",
                a: "月謝制となっております。コースや受講回数によって異なりますので、詳しくは無料体験授業の際にご説明させていただきます。無理な勧誘は一切ございません。"
              }
            ].map((item, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-colors bg-slate-50 hover:bg-white">
                <h3 className="font-bold text-lg text-slate-900 mb-3 flex items-start gap-3">
                  <span className="text-blue-600 font-black">Q.</span>
                  {item.q}
                </h3>
                <p className="text-slate-600 leading-relaxed pl-8">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Rich Design */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={ctaBg}
            alt="CTA Background"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 leading-tight tracking-tight">
            お子さまの「得意」を、<br />
            AIで最大限に伸ばしませんか？
          </h2>
          <p className="text-xl text-blue-100 mb-12 leading-relaxed max-w-2xl mx-auto">
            今なら、AIを使った"未来の学び"を無料で体験できます。<br />
            席に限りがありますので、お早めにお申し込みください。
          </p>

          <button className="group relative inline-flex items-center justify-center px-12 py-5 text-lg font-bold text-white transition-all duration-200 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full hover:from-orange-400 hover:to-pink-400 hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.6)] hover:scale-110 active:scale-95 animate-bounce-subtle">
            <span className="mr-2">無料体験授業に申し込む</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            <style jsx>{`
              @keyframes poyon {
                0% { transform: scale(1); }
                40% { transform: scale(1.15); }
                50% { transform: scale(0.95); }
                60% { transform: scale(1.05); }
                80% { transform: scale(0.98); }
                100% { transform: scale(1); }
              }
              .group:hover {
                animation: poyon 0.8s ease-in-out both;
              }
            `}</style>
          </button>

          <p className="mt-6 text-slate-400 text-sm">
            勧誘などは一切ございません。安心してお試しください。
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-xl tracking-tight">AI Future Kids Academy</span>
            </div>
            <p className="text-sm text-slate-500">未来を切り拓く力を、すべての子どもたちに。</p>
          </div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-white transition duration-300">運営会社</a>
            <a href="#" className="hover:text-white transition duration-300">プライバシーポリシー</a>
            <a href="#" className="hover:text-white transition duration-300">お問い合わせ</a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white/90 backdrop-blur-lg border-t border-gray-200 md:hidden z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg">
          無料体験に申し込む
        </button>
      </div>
    </div>
  );
};

export default App;
