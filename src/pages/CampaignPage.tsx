import { Link } from 'react-router-dom';

import { readSave } from '../game/application/save';

const levels = [
  {
    id: 'L1',
    title: 'Chuyến bay đầu tiên',
    theme: 'Vườn xuân',
    detail: 'Học cách đọc đường bay và giữ nhịp phòng thủ.',
    icon: '/assets/characters/swallows/normal/portrait.png',
  },
  {
    id: 'L2',
    title: 'Tổ may mắn',
    theme: 'Vườn xuân',
    detail: 'Nhặt năng lượng đúng lúc để mở thêm góc bắn.',
    icon: '/assets/nests/lucky-nest/portrait.png',
  },
  {
    id: 'L3',
    title: 'Vòng qua tảng đá',
    theme: 'Vườn xuân',
    detail: 'Đổi vị trí, né vật cản và bẻ cong quỹ đạo.',
    icon: '/assets/characters/enemies/fox/portrait.png',
  },
  {
    id: 'L4',
    title: 'Đường mòn băng giá',
    theme: 'Thung lũng đông',
    detail: 'Làm quen với khiên, băng và những làn hẹp.',
    icon: '/assets/characters/enemies/frost-wolf/portrait.png',
  },
  {
    id: 'L5',
    title: 'Nghĩ khác đi',
    theme: 'Thung lũng đông',
    detail: 'Đối phó kẻ nhảy tường bằng đội hình linh hoạt.',
    icon: '/assets/characters/enemies/ice-guard/ice-guard.svg',
  },
  {
    id: 'L6',
    title: 'Hộ vệ băng giá',
    theme: 'Thung lũng đông',
    detail: 'Khóa công thức, giữ tim và hạ boss qua nhiều pha.',
    icon: '/assets/characters/enemies/boss/guardian.svg',
  },
];

export function CampaignPage(): React.JSX.Element {
  const save = readSave();
  const completedCount = levels.filter((level) => save.wonLevels.includes(level.id)).length;
  return (
    <section className="content-wrap campaign-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Chương 1 · Vườn xuân</p>
          <h1>Hành trình của én tuyết</h1>
          <p className="section-lede">
            Mỗi màn mở thêm một mảnh của khu vườn — và một cách mới để đọc đường cong.
          </p>
        </div>
        <div className="chapter-progress">
          <span className="chapter-badge">{completedCount} / 6 màn đã qua</span>
          <span className="chapter-progress-track" aria-hidden="true">
            <span style={{ width: `${(completedCount / levels.length) * 100}%` }} />
          </span>
        </div>
      </div>
      <div className="journey-line" aria-label="Các màn chơi trong chiến dịch">
        {levels.map((level, index) => (
          <article
            className={
              save.unlockedLevels.includes(level.id) ? 'level-node unlocked' : 'level-node locked'
            }
            key={level.id}
          >
            <div className="node-orb" aria-hidden="true">
              {save.unlockedLevels.includes(level.id) ? (
                <img src={level.icon} alt="" />
              ) : (
                <span className="node-lock" />
              )}
              <b>{level.id}</b>
            </div>
            <div className="level-node-copy">
              <p className="node-theme">{level.theme}</p>
              <h2>{level.title}</h2>
              <p className="node-detail">{level.detail}</p>
              {save.unlockedLevels.includes(level.id) ? (
                <Link className="text-link" to={`/play/${level.id}`}>
                  {save.wonLevels.includes(level.id) ? 'Chơi lại →' : 'Vào màn chơi →'}
                </Link>
              ) : (
                <span className="locked-label">Mở khóa sau khi chiến thắng</span>
              )}
            </div>
            {index < levels.length - 1 && <span className="journey-connector" aria-hidden="true" />}
          </article>
        ))}
      </div>
    </section>
  );
}
