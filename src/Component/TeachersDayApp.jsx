import React, { useState } from "react";
import { Sparkles, Heart, Star } from "lucide-react";

export default function TeachersDayApp() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="main-bg d-flex flex-column justify-content-center align-items-center text-center p-4">
      {/* Header */}
      <h1 className="title-text mb-4">🌸 Happy Teacher's Day 🌸</h1>

      {/* Card */}
      <div className="teacher-card shadow-lg">
        <div className="card-body p-5">
          <div className="mb-3">
            <Sparkles size={50} className="icon-gold" />
          </div>

          <h3 className="subtitle-text">Dear Teacher 💐</h3>
          <p className="card-message animated-text">
  <span>“Happy</span> <span>Teachers'</span> <span>Day</span> <span>to</span> 
  <span>those</span> <span>who</span> <span>sow</span> <span>seeds</span> 
  <span>of</span> <span>knowledge</span> <span>with</span> <span>love.”</span> 
  <br />
  <span>“A</span> <span>teacher's</span> <span>guidance</span> <span>is</span>  
  <span>the</span> <span>most</span> <span>precious</span> <span>gift</span>  
     <span>a</span> <span>student</span> <span>can</span> <span>receive.”</span> 
  <br />
  <span>You</span> <span>are</span> <span>the</span> <span>light</span> 
  <span>that</span> <span>guides</span> <span>us</span> <span>in</span> 
  <span>the</span> <span>dark.</span>
  <br />
  <span>Wishing</span> <span>you</span> <span>all</span> <span>the</span> 
  <span>love</span> <span>and</span> <span>respect</span> <span>in</span> 
  <span>the</span> <span>world.</span>
  <br />
  <span>Today,</span> <span>we</span> <span>celebrate</span> 
<span>  <strong> YOU </strong></span> <span>🎉</span>
</p>


          {!showMessage ? (
            <button
              onClick={() => setShowMessage(true)}
              className="btn-gradient mt-4"
            >
              Show Surprise ✨
            </button>
          ) : (
            <div className="surprise-box mt-4">
              <p className="surprise-text">
                🌟 Thank you for inspiring us, guiding us, and believing in us. 🌟
              </p>
              <div className="icons-row">
                <Heart className="icon-red" size={35} />
                <Star className="icon-gold" size={35} />
                <Sparkles className="icon-blue" size={35} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <p className="footer-text mt-5">
        Made with ❤️ for our beloved Teachers ✨
      </p>
    </div>
  );
}
