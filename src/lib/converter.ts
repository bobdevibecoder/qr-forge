import QRCode from "qrcode";

export async function convertForward(input: string): Promise<string> {
  if (!input.trim()) {
    throw new Error("Input is empty");
  }

  try {
    const svg = await QRCode.toString(input, {
      type: "svg",
      margin: 2,
      width: 300,
      errorCorrectionLevel: "M",
    });
    return svg;
  } catch (error) {
    throw new Error(
      `QR generation failed: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

export function convertBackward(input: string): string {
  return "QR code decoding requires image upload. Feature coming soon to Pro users.";
}

export function detectFormat(input: string): "forward" | "backward" | "unknown" {
  if (!input.trim()) {
    return "unknown";
  }

  if (input.includes("<svg") || input.includes("<?xml")) {
    return "backward";
  }

  return "forward";
}
