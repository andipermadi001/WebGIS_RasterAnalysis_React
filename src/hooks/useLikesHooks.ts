import { useState } from "react";

export const useLikes = () => {
  // <string> --> type data
  const [like, setLike] = useState<string>("👍");

  function toogleLike() {
    // parameter dibawah ini bisa mengambil value sebelum nya
    setLike((prevLike) => (prevLike === "👍" ? "👎" : "👍"));
  }

  return {
    like,
    toogleLike,
  };
};
