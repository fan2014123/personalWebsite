import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // 示例图片数据 - 实际使用时请替换为您的图片URL
  const slides = [
    {
      id: 1,
      image: process.env.PUBLIC_URL + '/images/work1.jpg',
      title: "项目展示 1",
      description: "这是我的第一个重要项目"
    },
    {
      id: 2,
      image: process.env.PUBLIC_URL + '/images/work2.png',
      title: "项目展示 2",
      description: "创意设计作品展示"
    },
    {
      id: 3,
      image: process.env.PUBLIC_URL + '/images/work3.png',
      title: "项目展示 3",
      description: "技术实现与创新"
    },
    {
      id: 4,
      image: process.env.PUBLIC_URL + '/images/work4.png',
      title: "项目展示 4",
      description: "团队协作成果"
    }
  ];

  // 自动轮播效果
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="app">
      {/* 导航栏 */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>个人作品集</h2>
          </div>
          <ul className="nav-menu">
            <li><a href="#home">首页</a></li>
            <li><a href="#about">关于</a></li>
            <li><a href="#portfolio">作品</a></li>
            <li><a href="#contact">联系</a></li>
          </ul>
        </div>
      </nav>

      {/* 英雄区域 */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>欢迎来到我的个人空间</h1>
          <p>创意 · 设计 · 技术 · 创新</p>
          <button className="cta-button">了解更多</button>
        </div>
      </section>

      {/* 图片轮播区域 */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <h2 className="section-title">作品展示</h2>
          <div className="carousel">
            <div className="carousel-container">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                >
                  <img src={slide.image} alt={slide.title} />
                  <div className="slide-content">
                    <h3>{slide.title}</h3>
                    <p>{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 导航箭头 */}
            <button className="carousel-btn prev" onClick={prevSlide}>
              &#8249;
            </button>
            <button className="carousel-btn next" onClick={nextSlide}>
              &#8250;
            </button>
            
            {/* 指示器 */}
            <div className="carousel-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 个人介绍区域 */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">关于我</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                我是一名充满激情的创意设计师和开发者，专注于创建美观且功能强大的数字体验。
                拥有多年的行业经验，擅长将复杂的技术概念转化为用户友好的解决方案。
              </p>
              <div className="skills">
                <h3>专业技能</h3>
                <div className="skill-item">
                  <span>java后端开发</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>前端开发</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{width: '85%'}}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <span>运维实施</span>
                  <div className="skill-bar">
                    <div className="skill-progress" style={{width: '80%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式区域 */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">联系我</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <h4>📧 邮箱</h4>
                <p>1124313197@qq.com</p>
              </div>
              <div className="contact-item">
                <h4>📱 电话</h4>
                <p>+86 188 5518 3245</p>
              </div>
              <div className="contact-item">
                <h4>📍 位置</h4>
                <p>安徽.合肥</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 微信公众号区域 */}
      <footer className="wechat-footer">
        <div className="container">
          <div className="wechat-content">
            <div className="wechat-qr">
              <img 
                src={process.env.PUBLIC_URL + '/images/work5.png'} 
                alt="微信公众号二维码" 
              />
            </div>
            <div className="wechat-info">
              <h3>关注我的微信公众号</h3>
              <p>获取最新作品更新和技术分享</p>
              <p>扫描二维码或搜索：Fan2014123</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 个人作品集. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
