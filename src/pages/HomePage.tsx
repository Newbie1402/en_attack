import { Link } from 'react-router-dom';

export function HomePage(): React.JSX.Element {
  return (
    <>
      <section className="home-page content-wrap">
        <div className="hero-copy">
          <p className="eyebrow">Mùa xuân · Chuyến bay đầu tiên</p>
          <h1>Bảo vệ tổ chim bằng những đường cong tuyết.</h1>
          <p className="lede">
            Nhập một công thức, phóng tuyết cầu theo đúng đồ thị và giữ khu vườn bình yên trước bầy
            cáo tuyết.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/play/L1">
              Bắt đầu bay
            </Link>
            <Link className="button button-secondary" to="/campaign">
              Xem hành trình
            </Link>
          </div>
          <div className="hero-proof" aria-label="Ba điểm chính của SnowGraph">
            <span>
              <b>01</b> Công thức thật
            </span>
            <span>
              <b>02</b> Phòng thủ theo làn
            </span>
            <span>
              <b>03</b> Khu vườn theo mùa
            </span>
          </div>
        </div>
        <div className="hero-art" aria-label="Minh họa chim én phi công và khu vườn mùa xuân">
          <div className="sun-orb" />
          <div className="cloud cloud-one" />
          <div className="cloud cloud-two" />
          <div className="garden-hill hill-back" />
          <div className="garden-hill hill-front" />
          <div className="hero-bird-frame">
            <img
              src="/assets/characters/swallows/normal/portrait.png"
              alt="Én phi công SnowGraph"
            />
          </div>
          <span className="flight-spark spark-one">✦</span>
          <span className="flight-spark spark-two">✧</span>
          <span className="hero-art-note">Vườn xuân · L1</span>
        </div>
      </section>
      <section className="home-intro content-wrap" aria-labelledby="home-intro-title">
        <div className="home-intro-heading">
          <p className="eyebrow">Một game toán học có nhịp chơi</p>
          <h2 id="home-intro-title">Đọc đường cong. Chọn làn. Giữ khu vườn.</h2>
        </div>
        <div className="home-feature-grid">
          <article>
            <span className="feature-index">01</span>
            <h3>Vẽ để tấn công</h3>
            <p>
              Đường bay của tuyết cầu chính là công thức bạn viết, không phải một đường ngắm giả.
            </p>
          </article>
          <article>
            <span className="feature-index">02</span>
            <h3>Đội hình có lý do</h3>
            <p>Én khiên, én lửa và én phù thủy mở ra cách xử lý riêng cho từng pha quái.</p>
          </article>
          <article>
            <span className="feature-index">03</span>
            <h3>Hành trình có dấu vết</h3>
            <p>Mỗi màn thắng mở khóa một trang mới trong vườn và cuốn sổ bách khoa.</p>
          </article>
        </div>
      </section>
    </>
  );
}
