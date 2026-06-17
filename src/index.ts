const btn = document.querySelector<HTMLButtonElement>("#btn");
const code = document.querySelector<HTMLCodeElement>("#code");

const _log = console.log;

console.log = (...args) => {
  code.innerText += `\n${args}`;
  _log(...args);
};

async function airdropMediumVideo(videoUrl, title = "video.mp4") {
  try {
    // 1. Alert user to wait (Crucial: 200MB takes a few seconds to buffer)
    console.log("Preparing file for AirDrop...");

    // 2. Fetch directly as a blob - browser optimizes memory placement natively
    const response = await fetch(videoUrl);
    if (!response.ok) throw new Error("Network response failed");

    const blob = await response.blob();

    // 3. Cast to File object immediately
    const file = new File([blob], title, { type: "video/mp4" });

    // 4. Clean up the blob reference from memory early
    window.gc && window.gc();

    // 5. Verify and trigger AirDrop native sheet
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "Share Video",
        text: "Sent via Web App",
      });
      console.log("AirDrop sheet opened successfully");
    } else {
      console.log(
        "AirDrop/Sharing files is not supported on this browser version."
      );
    }
  } catch (error) {
    console.log("AirDrop transfer initiation failed:", error);
    console.log("Could not process video file for sharing.");
  }
}

btn.onclick = () => {
  airdropMediumVideo(
    "https://10.250.0.101/video/files/testing/ocean.mp4",
    "ocean.mp4"
  );
};
// async function init() {}
// init();
