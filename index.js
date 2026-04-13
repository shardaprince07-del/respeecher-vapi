import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

app.post("/", async (req, res) => {
  try {
    const text =
      req.body?.message?.text ||
      req.body?.text ||
      "Hello";

    const response = await axios.post(
      "https://api.respeecher.com/v1/public/tts/en-rt/tts/bytes",
      {
        text: text,
        voice: {
          id: "theo"
        }
      },
      {
        headers: {
          "X-Api-Key": process.env.RESPEECHER_KEY,
          "Content-Type": "application/json"
        },
        responseType: "arraybuffer"
      }
    );

    res.set("Content-Type", "audio/mpeg");
    res.send(response.data);

  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).send("error");
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("running");
});
