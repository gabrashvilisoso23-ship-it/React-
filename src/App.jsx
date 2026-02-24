import { useState } from "react";

import "./App.css";

function Text() {
  const [name, setname] = useState("");
  const [Number, setNumber] = useState("");
  const [mm, setmm] = useState("");
  const [yy, setyy] = useState("");
  const [cvc, setcvc] = useState("");

  return (
    <>
      <div className="main"></div>
      <div className="card">
        <div className="ball">
          <div className="ball_1"></div>
          <div className="ball_2"></div>
        </div>
        <div className="number">
          <p className="num">{Number}</p>
        </div>

        <div className="flex_1">
          <div className="p_name">
            <p className="name">{name}</p>
          </div>
          <div className="dadada">
            <p className="null">
              {mm} <span>/{yy}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="card_1">
        <div className="long"></div>
        <div className="long_1">
          <p className="uaco">{cvc}</p>
        </div>
      </div>

      <div className="class">
        <div className="div">
          <p className="text_1">CARDHOLDER NAME</p>
          <input
            className="input"
            type="text"
            placeholder="e.g. Jane Appleseed"
            onChange={(event) => {
              setname(event.target.value);
            }}
          />
        </div>

        <div className="flexxxxx">
          <div className="flexxxxx">
            <p className="num_1">CARD NUMBER</p>
          </div>
          <div>
            <input
              type="text"
              className="card_n"
              placeholder="e.g. 1234 5678 9123 0000"
              onChange={(e) => setNumber(e.target.value)}
            />
          </div>
        </div>

        <div className="in_flex">
          <div>
            <input
              type="number"
              placeholder="MM"
              className="inp"
              onChange={(e) => setmm(e.target.value)}
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="YY"
              className="inp"
              onChange={(e) => setyy(e.target.value)}
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="e.g. 123"
              className="in"
              onChange={(e) => setcvc(e.target.value)}
            />
          </div>
        </div>

        <div>
          <button className="confirm">Confirm</button>
        </div>
      </div>
    </>
  );
}

export default Text;
