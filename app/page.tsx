const services = [
  {
    icon: "洗",
    title: "基础洁净洗",
    copy: "温水冲洗、专用香波、吹干梳顺、耳眼基础清洁。",
    price: "¥88 起",
  },
  {
    icon: "剪",
    title: "造型修剪",
    copy: "脚底毛、腹底毛、尾部和脸部轮廓修剪，适合日常清爽造型。",
    price: "¥168 起",
  },
  {
    icon: "护",
    title: "皮毛护理",
    copy: "根据毛发干涩、打结或敏感皮肤选择护理乳和低刺激流程。",
    price: "¥128 起",
  },
  {
    icon: "猫",
    title: "猫咪专场",
    copy: "低噪吹干、双人安抚、分区操作，减少应激和等待时间。",
    price: "¥158 起",
  },
];

const features = [
  {
    title: "可视化洗护间",
    copy: "洗护区保持开放可见，主人可以了解每个步骤的进度。",
  },
  {
    title: "用品独立消毒",
    copy: "毛巾、梳具和浴盆按宠物单独清洁，减少交叉污染。",
  },
  {
    title: "洗后护理建议",
    copy: "针对掉毛、皮屑、泪痕和耳部状态，给出家庭护理建议。",
  },
];

const reviews = [
  {
    copy: "我家柯基以前洗澡很紧张，这里会先陪它适应，洗完还把脚底毛修得很干净。",
    name: "豆包的主人",
  },
  {
    copy: "猫咪吹干过程很温柔，护理师会解释每一步，回家后毛真的顺很多。",
    name: "年糕的主人",
  },
  {
    copy: "店里没有刺鼻味道，预约时间也准。洗后反馈很细，耳朵和皮肤问题都提醒到了。",
    name: "小芝圆的主人",
  },
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="暖爪宠物洗护店首页">
          <span className="brand-mark">爪</span>
          <span>暖爪宠物洗护店</span>
        </a>
        <nav className="nav" aria-label="主导航">
          <a href="#services">洗护项目</a>
          <a href="#care">护理标准</a>
          <a href="#booking">预约到店</a>
          <a href="#reviews">顾客评价</a>
          <a className="nav-cta" href="tel:13800001234">
            电话咨询
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="暖爪宠物洗护店">
          <div className="hero-inner">
            <span className="eyebrow">一宠一巾一消毒 · 透明洗护间</span>
            <h1>暖爪宠物洗护店</h1>
            <p>
              为猫咪和狗狗提供温和洗澡、毛发修剪、皮毛护理和到店美容。我们把安抚、洁净和细节放在同一件事里。
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#booking">
                预约洗护
              </a>
              <a className="button secondary" href="#services">
                查看服务
              </a>
            </div>
          </div>
        </section>

        <section className="section alt" id="services">
          <div className="section-head">
            <h2 className="section-title">常用洗护项目</h2>
            <p className="section-copy">
              按宠物体型、毛量和皮肤状态现场评估报价，所有项目均含基础健康观察和洗后反馈。
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <span className="price">{service.price}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="care">
          <div className="split">
            <div className="photo-stack" aria-label="门店洗护环境图片">
              <img
                src="/assets/premium-pet-salon-interior.png"
                alt="高端宠物洗护店内环境"
              />
              <img
                src="/assets/premium-grooming-station.png"
                alt="高端宠物洗护工位细节"
              />
            </div>
            <div>
              <h2 className="section-title">让宠物舒服，也让主人放心</h2>
              <p className="section-copy">
                每次洗护从适应环境开始，护理师会观察宠物情绪、皮肤、耳道和毛结情况，再选择对应的工具与节奏。
              </p>
              <div className="feature-list">
                {features.map((feature, index) => (
                  <div className="feature" key={feature.title}>
                    <span className="badge">{index + 1}</span>
                    <div>
                      <b>{feature.title}</b>
                      <span>{feature.copy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section booking" id="booking">
          <div>
            <h2 className="section-title">预约到店</h2>
            <p className="section-copy">
              建议提前一天预约。急需洗护可电话确认空位，节假日和周末上午通常较快约满。
            </p>
            <ul className="hours" aria-label="营业时间">
              <li>
                <span>周一至周五</span>
                <strong>10:00 - 20:00</strong>
              </li>
              <li>
                <span>周六至周日</span>
                <strong>09:30 - 21:00</strong>
              </li>
              <li>
                <span>门店地址</span>
                <strong>上海市宜川路街道陕西北路 1620 号</strong>
              </li>
            </ul>
            <div
              className="map-card"
              role="img"
              aria-label="暖爪宠物洗护店位于上海市宜川路街道陕西北路 1620 号的可爱宠物店风格示意地图"
            >
              <div className="map-road main" />
              <div className="map-road cross" />
              <div className="map-road small" />
              <span className="street-label primary">陕西北路</span>
              <span className="street-label vertical">宜川路街道</span>
              <div className="map-place park">口袋公园</div>
              <div className="map-place metro">公交站</div>
              <div className="map-place community">居民区</div>
              <div className="map-place clinic">宠物用品</div>
              <div className="paw-trail" aria-hidden="true">
                <span>爪</span>
                <span>爪</span>
                <span>爪</span>
                <span>爪</span>
              </div>
              <div className="store-pin">
                <div className="pin-bubble">
                  <b>暖爪宠物洗护店</b>
                  <span>到这里</span>
                </div>
                <div className="pin-point" />
              </div>
              <div className="map-address">
                <b>
                  上海市宜川路街道
                  <br />
                  陕西北路 1620 号
                </b>
                <span>店铺已标注</span>
              </div>
            </div>
          </div>
          <div className="booking-panel">
            <form>
              <label>
                主人姓名
                <input type="text" placeholder="请输入姓名" />
              </label>
              <label>
                联系电话
                <input type="tel" placeholder="请输入手机号" />
              </label>
              <label>
                宠物类型
                <select defaultValue="小型犬">
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他宠物</option>
                </select>
              </label>
              <label>
                想预约的项目
                <select defaultValue="基础洁净洗">
                  <option>基础洁净洗</option>
                  <option>造型修剪</option>
                  <option>皮毛护理</option>
                  <option>猫咪专场</option>
                </select>
              </label>
              <label>
                备注
                <textarea placeholder="例如：怕吹风、皮肤敏感、毛发打结等" />
              </label>
              <button className="button primary" type="button">
                提交预约
              </button>
            </form>
          </div>
        </section>

        <section className="section alt" id="reviews">
          <div className="section-head">
            <h2 className="section-title">顾客评价</h2>
            <p className="section-copy">
              我们更在意宠物洗完后的状态：毛发干净蓬松，情绪稳定，愿意下次再来。
            </p>
          </div>
          <div className="reviews">
            {reviews.map((review) => (
              <article className="review" key={review.name}>
                <div className="stars">★★★★★</div>
                <p>{review.copy}</p>
                <b>{review.name}</b>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div>
          <strong>暖爪宠物洗护店</strong>
          <span>把每一次洗护，都做成一次温柔的照顾。</span>
        </div>
        <div>电话：138-0000-1234</div>
      </footer>
    </>
  );
}
