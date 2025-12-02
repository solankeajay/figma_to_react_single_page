import React, { useState } from "react";
import "./LoyaltyOnboarding.css"; // Import the CSS file

export default function LoyaltyOnboarding() {
  const [step, setStep] = useState(1);
  const [pointsPercent, setPointsPercent] = useState(5);

  return (
    <div className="wrapper">
      <div className="card">

        {step === 1 ? (
          <div className="step1-container">

            {/* LEFT */}
            <div className="left">
              <h2 className="title">Get more repeat customers</h2>

              <ul className="feature-list">
                <li>
                  <div className="icon-circle">🎁</div>
                  <p>Turn every order into an opportunity for connection.</p>
                </li>

                <li>
                  <div className="icon-circle">❤️</div>
                  <p>Reward customers with points they can redeem for savings.</p>
                </li>

                <li>
                  <div className="icon-circle">🚀</div>
                  <p>Watch your best customers become loyal advocates.</p>
                </li>
              </ul>

              <button className="btn primary" onClick={() => setStep(2)}>
                Get started
              </button>

              <p className="terms">
                By proceeding, you agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
              </p>
            </div>

            {/* RIGHT */}
            <div className="right">
              <img src="../../Screenshot_1.png" alt="Illustration" className="illustration" />
            </div>

          </div>
        ) : (
          <div className="step2-container">
            <h3 className="subtitle">Reward every order with points</h3>
            <p className="desc">
              Every time a customer makes a purchase they will be rewarded with points that can be used as a discount on their next order.
            </p>

            {/* POINT OPTIONS */}
            <div className="options-grid">
              {[3, 5, 10].map((p) => (
                <div
                  key={p}
                  className={`option-box ${pointsPercent === p ? "active" : ""}`}
                  onClick={() => setPointsPercent(p)}
                >
                  <div className="option-title">{p}%</div>
                  <div className="option-text">{p}% back in points on every order</div>
                </div>
              ))}
            </div>

            {/* RECOMMENDATION BOX */}
            <div className="info-box">
              <strong>Recommended for most businesses.</strong>
              <p class="desc-2">If a customer spends $100, they are rewarded with 500 points, which can be redeemed for a $5 discount.</p>
            </div>

            <div className="btn-row">
              <button className="btn primary" onClick={() => alert(`Saved ${pointsPercent}%`)}>Next</button>
            </div>
            <div className="btn-row">
              <span className="hint">You can change this later.</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
