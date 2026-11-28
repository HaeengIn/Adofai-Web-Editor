import { useEffect, useState } from "preact/hooks";

const PREFERENCE_KEY = "adofai-editor-hide-welcome-v1";
const OPEN_EVENT = "adofai:open-welcome";

function readPreference() {
  try {
    return localStorage.getItem(PREFERENCE_KEY) === "1";
  } catch {
    return false;
  }
}

export default function WelcomeNotice() {
  const [neverShow, setNeverShow] = useState(readPreference);
  const [open, setOpen] = useState(() => !readPreference());

  useEffect(() => {
    const handleOpen = () => {
      setNeverShow(readPreference());
      setOpen(true);
    };

    window.addEventListener(OPEN_EVENT, handleOpen);

    return () => {
      window.removeEventListener(OPEN_EVENT, handleOpen);
    };
  }, []);

  const close = () => {
    try {
      localStorage.setItem(PREFERENCE_KEY, neverShow ? "1" : "0");
    } catch (error) {
      console.warn("Could not save welcome notice preference.", error);
    }

    setOpen(false);
  };

  return (
    <div
      id="editor-welcome-overlay"
      className="editor-welcome-overlay"
      hidden={!open}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
    >
      <section
        className="editor-welcome-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-welcome-title"
      >
        <div className="editor-welcome-scroll">
          <section className="editor-welcome-language" lang="en">
            <h2 id="editor-welcome-title">
              Welcome to the ADOFAI Web Level Editor!
            </h2>
            <p>
              This unofficial fan-made editor can create, import, edit, and
              preview A Dance of Fire and Ice custom levels. It was made with
              permission from 7th Beat Games, but it is not an official product
              and is not operated or endorsed by 7th Beat Games.
            </p>
            <p>
              Before publicly sharing a level, video, or stream, please make
              sure the song's artist permits custom-level usage. Respect artists
              who have already allowed or declined usage, and avoid repeatedly
              contacting them for permission.
            </p>
            <p>
              You are responsible for the music, images, and other
              user-generated assets included in your level. Please follow the
              ADOFAI license, user-generated content rules, and each rights
              holder's conditions.
            </p>
            <p className="editor-welcome-note">
              The editor can autosave your latest work in this browser, but
              important projects should still be downloaded as .adofai files and
              backed up separately.
            </p>
          </section>

          <div className="editor-welcome-divider" aria-hidden="true"></div>

          <section className="editor-welcome-language" lang="ko">
            <h2>ADOFAI Web Level Editor에 오신 것을 환영합니다!</h2>
            <p>
              이 비공식 팬메이드 에디터에서는 A Dance of Fire and Ice 커스텀
              레벨을 만들고, 불러오고, 편집하고, 미리 재생할 수 있습니다. 이
              프로젝트는 7th Beat Games의 허가를 받아 제작되었지만 공식 제품은
              아니며, 7th Beat Games가 직접 운영하거나 보증하는 에디터가
              아닙니다.
            </p>
            <p>
              레벨이나 플레이 영상·방송을 공개하기 전에는 곡의 작곡가가 커스텀
              레벨 사용을 허가했는지 확인해주세요. 이미 허가 또는 거부 의사를
              밝힌 작곡가의 결정을 존중하고 반복해서 허가를 요청하지 말아주세요.
            </p>
            <p>
              레벨에 포함한 음악·이미지·기타 사용자 제작 콘텐츠의 권리와 책임은
              해당 콘텐츠를 사용하는 제작자에게 있습니다. ADOFAI 이용약관과
              사용자 제작 콘텐츠 규칙, 각 권리자의 조건을 준수해주세요.
            </p>
            <p className="editor-welcome-note">
              이 웹 에디터는 마지막 작업을 브라우저에 자동 저장할 수 있지만,
              중요한 작업은 주기적으로 .adofai 파일로 내려받아 별도로 백업하는
              것을 권장합니다.
            </p>
          </section>

          <label className="editor-setting-toggle editor-welcome-toggle">
            <input
              type="checkbox"
              checked={neverShow}
              onChange={(event) => setNeverShow(event.currentTarget.checked)}
            />
            <span>Do not show again / 다시 표시하지 않음</span>
          </label>
        </div>

        <button
          className="editor-welcome-continue"
          type="button"
          onClick={close}
        >
          Continue
        </button>
      </section>
    </div>
  );
}
