import { useState } from 'react';

const entries = [
  {
    name: 'Cáo tuyết',
    kind: 'fox',
    group: 'enemy',
    image: '/assets/characters/enemies/fox/portrait.png',
    detail: 'Kẻ địch cơ bản, đi thẳng theo làn.',
  },
  {
    name: 'Lợn đá',
    kind: 'boar',
    group: 'enemy',
    image: '/assets/characters/enemies/armored-boar/portrait.png',
    detail: 'Chậm nhưng nhiều máu, ép bạn đổi góc bắn.',
  },
  {
    name: 'Quạ băng',
    kind: 'raven',
    group: 'enemy',
    image: '/assets/characters/enemies/raven/portrait.png',
    detail: 'Nhanh và có thể đổi làn khi bị đe dọa.',
  },
  {
    name: 'Kẻ nhảy tường',
    kind: 'wall-jumper',
    group: 'enemy',
    image: '/assets/characters/enemies/wall-jumper/wall-jumper.svg',
    detail: 'Nhảy qua vật cản một lần, đổi làn giữa cú bật và né đường bay thẳng.',
  },
  {
    name: 'Vệ binh băng',
    kind: 'ice-guard',
    group: 'enemy',
    image: '/assets/characters/enemies/ice-guard/ice-guard.svg',
    detail: 'Mang khiên pha lê và chỉ bị chậm nhẹ khi Đóng băng tác động.',
  },
  {
    name: 'Hộ vệ băng giá',
    kind: 'guardian',
    group: 'enemy',
    image: '/assets/characters/enemies/boss/guardian.svg',
    detail: 'Boss sáu, đổi pha ở 70% và 30% máu.',
  },
  {
    name: 'Én khiên',
    kind: 'shield',
    group: 'swallow',
    image: '/assets/characters/swallows/shield/swallow-shield.svg',
    detail: 'Chặn một lần kẻ địch thủng cùng làn rồi hồi khiên.',
  },
  {
    name: 'Én mìn',
    kind: 'mine',
    group: 'swallow',
    image: '/assets/characters/swallows/mine/swallow-mine.svg',
    detail: 'Gài tại ô, phát hiện quái đi qua rồi nổ diện rộng một lần.',
  },
  {
    name: 'Én lửa',
    kind: 'fire',
    group: 'swallow',
    image: '/assets/characters/swallows/fire/swallow-fire.svg',
    detail: 'Đốt mục tiêu sau va chạm, gây sát thương theo thời gian.',
  },
  {
    name: 'Én phù thủy',
    kind: 'witch',
    group: 'swallow',
    image: '/assets/characters/swallows/witch/swallow-witch.svg',
    detail: 'Gắn lời nguyền khiến các đòn sau đau hơn.',
  },
];

export function BestiaryPage(): React.JSX.Element {
  const [filter, setFilter] = useState<'all' | 'enemy' | 'swallow'>('all');
  const visibleEntries = entries.filter((entry) => filter === 'all' || entry.group === filter);
  return (
    <section className="content-wrap bestiary-page">
      <div className="bestiary-heading">
        <div>
          <p className="eyebrow">Bách khoa · Dữ liệu đã gặp</p>
          <h1>Sổ tay khu vườn</h1>
          <p className="section-lede">
            Những hình bóng bạn đã gặp, và cách mỗi chúng làm thay đổi một đường bay.
          </p>
        </div>
        <div className="bestiary-stamp">{entries.length} ghi chép</div>
      </div>
      <div className="bestiary-filters" role="group" aria-label="Lọc sổ tay khu vườn">
        {(
          [
            ['all', 'Tất cả'],
            ['enemy', 'Kẻ địch'],
            ['swallow', 'Đội én'],
          ] as const
        ).map(([value, label]) => (
          <button
            className={filter === value ? 'filter-button active' : 'filter-button'}
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="bestiary-grid">
        {visibleEntries.map((entry) => (
          <article className={`bestiary-card ${entry.kind}`} key={entry.kind}>
            <div className="bestiary-portrait">
              <img src={entry.image} alt="" />
              <span className="bestiary-mark" aria-hidden="true" />
            </div>
            <div className="bestiary-card-copy">
              <span className="entry-group">{entry.group === 'enemy' ? 'Kẻ địch' : 'Đội én'}</span>
              <h2>{entry.name}</h2>
            </div>
            <p>{entry.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
