declare module "qrcode" {
  interface QRCodeOptions {
    type?: "svg" | "png" | "utf8";
    margin?: number;
    width?: number;
    errorCorrectionLevel?: "L" | "M" | "Q" | "H";
  }

  function toString(text: string, options?: QRCodeOptions): Promise<string>;
  function toDataURL(text: string, options?: QRCodeOptions): Promise<string>;

  export = {
    toString,
    toDataURL,
  };
}
