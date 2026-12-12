import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  //상태 및 이벤트 함수 작성
  const [signals, setSignals] = useState(["red"]);
  const signal = signals.at(-1);

  // 문구 변경
  const messages = {
    red: "멈추세요!",
    yellow: "주의하세요!",
    green: "출발하세요!",
  };

  // 신호 변경
  function changeSignal() {
    setSignals((prev) => {
      const currentSignal = prev.at(-1);
      const nextSignal = { red: "yellow", yellow: "green", green: "red" };
      return [...prev, nextSignal[currentSignal]];
    });
  }

  // 이전신호로 변경
  function backSignal() {
    setSignals((prev) => {
      if (prev.length === 1) return prev;
      return prev.slice(0, -1);
    });
  }

  // 아예 처음상태로 초기화
  function resetSignal() {
    setSignals(["red"]);
  }

  return (
    <main className={`traffic-app signal-${signal}`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${signal === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${signal === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">{messages[signal]}</p>

      <div className="actions">
        <button type="button" onClick={changeSignal}>
          신호 변경하기
        </button>
        <button type="button" onClick={backSignal}>
          이전으로
        </button>
        <button type="button" onClick={resetSignal}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
