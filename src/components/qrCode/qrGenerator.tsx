"use client";

import { QRCodeCanvas } from "qrcode.react";
import { Button } from "../buttons";

export default function QRGenerator({ publicId }: { publicId: string }) {
  const qrCodeBaseUrl = `${process.env.NEXT_PUBLIC_API_URL}`;

  return (
    <div className="p-4 flex flex-col gap-4 items-center">
      <h1 className="text-xl font-semibold">Partners QR Code</h1>

      {publicId && (
        <div className="mt-4 flex flex-col items-center">
          <div className="flex mb-2 flex-row">
            <input
              type="text"
              placeholder="Enter URL or User ID"
              value={publicId}
              className="border border-gray-300 p-2 rounded w-full max-w-md"
            />
            <Button
              onClick={() => navigator.clipboard.writeText(`${publicId}`)}
            >
              Copy
            </Button>
          </div>
          <QRCodeCanvas value={`${qrCodeBaseUrl}/${publicId}`} size={256} />
          {/* <p className="mt-2 text-sm text-gray-500">Value: {publicId}</p> */}
        </div>
      )}
    </div>
  );
}
