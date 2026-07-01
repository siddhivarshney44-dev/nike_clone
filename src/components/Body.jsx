// import Navigation from './Navigation'
import heroImg from '../assets/hero.jpeg'
import amazon from '../assets/amazon.jpeg'
import flipkart from '../assets/flipkart_logo.png'

function Body() {
  return (
    <>
      {/* <Navigation /> */}

      <section style={{ padding: "60px 100px", backgroundColor: "#f5f5f5" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          
          {/* LEFT */}
          <div style={{ maxWidth: "40%" }}>
            <h1
              style={{
                fontSize: "88px",
                fontWeight: "900",
                lineHeight: "0.95",
                letterSpacing: "-2px",
                margin: "0",
              }}
            >
              YOUR FEET <br />
              DESERVE <br />
              THE BEST
            </h1>

            <p
              style={{
                margin: "30px 0",
                color: "#555",
                fontSize: "16px",
                fontWeight: "600",
                maxWidth: "90%",
              }}
            >
              YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
              YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
            </p>

            {/* BUTTONS */}
            <div
              style={{
                display: "flex",
                gap: "25px",
                marginTop: "20px",
              }}
            >
              <button
                style={{
                  background: "#d01c28",
                  color: "white",
                  padding: "12px 28px",
                  border: "none",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Shop Now
              </button>

              <button
                style={{
                  border: "1px solid #333",
                  padding: "12px 28px",
                  background: "transparent",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                Category
              </button>
            </div>

            {/* PLATFORMS */}
            <div style={{ marginTop: "25px" }}>
              <p style={{ color: "#666", fontSize: "14px", marginBottom: "10px" }}>
                Also Available On
              </p>

              <div>
                <img
                  src={flipkart}
                  alt="flipkart"
                  style={{ height: "28px", marginRight: "12px" }}
                />
                <img
                  src={amazon}
                  alt="amazon"
                  style={{ height: "28px" }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <img
              src={heroImg}
              alt="shoe"
              style={{ width: "600px", maxWidth: "100%" }}
            />
          </div>

        </div>
      </section>
    </>
  )
}

export default Body