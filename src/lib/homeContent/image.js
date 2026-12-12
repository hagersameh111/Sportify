const MAX_W = 1600;
const MAX_CHARS = 900_000; // keeps a handful of images inside the ~5MB localStorage quota

/** Reads a File into a compressed data URL (so it survives a refresh). Rejects with a friendly Error. */
export function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    if (file.size > 8 * 1024 * 1024) return reject(new Error("That image is larger than 8MB."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the file."));
    reader.onload = () => {
      const tooBig = () => new Error("Image is too large to store. Use a smaller image or paste an image URL.");
      if (file.type === "image/svg+xml") return reader.result.length > MAX_CHARS ? reject(tooBig()) : resolve(reader.result);
      const img = new Image();
      img.onerror = () => reject(new Error("That image could not be opened."));
      img.onload = () => {
        const s = Math.min(1, MAX_W / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const out = c.toDataURL("image/webp", 0.82);
        out.length > MAX_CHARS ? reject(tooBig()) : resolve(out);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
