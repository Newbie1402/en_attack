import { useState } from 'react';

import { clearSave, defaultSave, readSave, writeSave } from '../game/application/save';

export function SettingsPage(): React.JSX.Element {
  const [save, setSave] = useState(readSave);
  const update = (change: Partial<typeof save>) => {
    const next = { ...save, ...change };
    setSave(next);
    writeSave(next);
  };
  const resetProgress = () => {
    if (!window.confirm('Xóa tiến trình trên thiết bị này và quay về màn L1?')) return;
    clearSave();
    setSave(defaultSave);
  };

  return (
    <section className="content-wrap settings-page">
      <div className="settings-heading">
        <div>
          <p className="eyebrow">SnowGraph · Tùy chọn</p>
          <h1>Cài đặt chuyến bay</h1>
          <p className="section-lede">
            Chỉnh nhịp trải nghiệm theo cách bạn muốn. Mọi thay đổi chỉ lưu trên thiết bị này.
          </p>
        </div>
        <span className="settings-badge">Lưu cục bộ</span>
      </div>
      <div className="settings-layout">
        <div className="settings-card">
          <div className="settings-card-heading">
            <span className="settings-icon">✦</span>
            <div>
              <h2>Trải nghiệm</h2>
              <p>Âm thanh, chuyển động và ngôn ngữ của khu vườn.</p>
            </div>
          </div>
          <label className="setting-select-row">
            <span>
              <strong>Ngôn ngữ</strong>
              <small>Tiếng Việt là lựa chọn mặc định.</small>
            </span>
            <select
              value={save.language}
              onChange={(event) => update({ language: event.target.value === 'en' ? 'en' : 'vi' })}
            >
              <option value="vi">Tiếng Việt</option>
              <option value="en">English (beta)</option>
            </select>
          </label>
          <label className="toggle-row">
            <span>
              <strong>Âm thanh khu vườn</strong>
              <small>Nhạc nền và phản hồi chiến đấu.</small>
            </span>
            <input
              aria-label="Tắt âm thanh"
              type="checkbox"
              checked={save.muted}
              onChange={(event) => update({ muted: event.target.checked })}
            />
          </label>
          <label className="toggle-row">
            <span>
              <strong>Giảm chuyển động</strong>
              <small>Tắt các hiệu ứng không cần thiết.</small>
            </span>
            <input
              aria-label="Giảm chuyển động"
              type="checkbox"
              checked={save.reducedMotion}
              onChange={(event) => update({ reducedMotion: event.target.checked })}
            />
          </label>
          <label className="toggle-row">
            <span>
              <strong>Gợi ý công thức</strong>
              <small>Hiện phím tắt và mẹo khi đang bay.</small>
            </span>
            <input
              aria-label="Hiện gợi ý công thức"
              type="checkbox"
              checked={save.hints}
              onChange={(event) => update({ hints: event.target.checked })}
            />
          </label>
        </div>
        <aside className="settings-aside">
          <p className="eyebrow">Hồ sơ chuyến bay</p>
          <h2>Khu vườn của bạn</h2>
          <div className="save-summary">
            <span>
              <b>{save.wonLevels.length}</b> màn đã thắng
            </span>
            <span>
              <b>{save.unlockedLevels.length}</b> màn đã mở
            </span>
          </div>
          <p>
            Tiến trình không rời khỏi trình duyệt này và có thể khôi phục về mặc định bất cứ lúc
            nào.
          </p>
          <button className="reset-button" type="button" onClick={resetProgress}>
            Đặt lại tiến trình
          </button>
        </aside>
      </div>
      <p className="muted-note">
        Dữ liệu hỏng sẽ tự trở về mặc định an toàn. English đang ở trạng thái beta.
      </p>
    </section>
  );
}
